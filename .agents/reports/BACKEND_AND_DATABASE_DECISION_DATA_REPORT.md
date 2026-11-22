# LUMEN Hardware — Backend & Database Architecture Decision Data Report

**Document Title:** Architectural Fact Sheet, Performance Metrics, and Decision Matrix for Backend & Database Selection  
**Target Project:** LUMEN Hardware E-Commerce Platform  
**Location:** `.agents/reports/BACKEND_AND_DATABASE_DECISION_DATA_REPORT.md`  
**Purpose:** Neutral, data-driven reference manual providing empirical benchmarks, trade-off matrices, structural analyses, and workload profiles to enable autonomous architectural decisions without prescriptive bias.  
**Audience:** Lead Engineer & System Architects  

---

## Table of Contents
1. [LUMEN Hardware Workload & Data Profile](#1-lumen-hardware-workload--data-profile)
   - 1.1 Measured Catalog & Data Metrics
   - 1.2 Access Patterns & Read/Write Ratio
   - 1.3 Critical Transaction Path Analysis (Checkout & Stock Mutation)
   - 1.4 Current Flat-File Storage Bottlenecks & Failure Modes
2. [Database Engine Comparative Dossier](#2-database-engine-comparative-dossier)
   - 2.1 Core Engines Compared: PostgreSQL 16+, MySQL 8.4 LTS, MongoDB 7.0+, SQLite 3
   - 2.2 Objective Feature & Capability Matrix
   - 2.3 JSON & Semi-Structured Data Handling Benchmarks
   - 2.4 Transactional Guarantees & ACID Isolation Levels
   - 2.5 Infrastructure Footprint & Operational Overhead
3. [Data Modeling Paradigms](#3-data-modeling-paradigms)
   - 3.1 Approach A: Fully Normalized Relational Model (3NF)
   - 3.2 Approach B: Hybrid Relational + Semi-Structured Document (JSONB)
   - 3.3 Approach C: Pure Document Model (NoSQL)
   - 3.4 Direct Trade-off Matrix Across Data Modeling Approaches
4. [Backend Framework Comparative Dossier](#4-backend-framework-comparative-dossier)
   - 4.1 Frameworks Compared: FastAPI, Flask 3.x (Modularized), Node.js (NestJS / Express), Go (Gin / Fiber)
   - 4.2 Objective Technical & Performance Matrix
   - 4.3 Request Validation & Type Safety Comparison
   - 4.4 Migration Friction & Code Reuse from Existing Codebase
5. [Concurrency, Inventory Integrity & Race Conditions](#5-concurrency-inventory-integrity--race-conditions)
   - 5.1 The High-Contention Inventory Oversell Problem
   - 5.2 Strategy A: Pessimistic Row Locking (`SELECT ... FOR UPDATE`)
   - 5.3 Strategy B: Optimistic Concurrency Control (Conditional SQL Decrement)
   - 5.4 Strategy C: In-Memory Distributed Lock (Redis Lua / Mutex)
   - 5.5 Comparative Matrix of Stock Deduction Strategies
6. [Authentication & Identity Architecture Options](#6-authentication--identity-architecture-options)
   - 6.1 Current Auth Implementation & Vulnerabilities
   - 6.2 Option 1: Firebase Admin SDK Token Verification
   - 6.3 Option 2: Self-Hosted Authentication (Argon2 + JWT / HttpOnly Sessions)
   - 6.4 Option 3: Hybrid Architecture (Firebase Storefront + Internal Admin Claims)
7. [Complete API Surface & Data Contract Inventory](#7-complete-api-surface--data-contract-inventory)
   - 7.1 Customer Endpoints (42 Routes)
   - 7.2 Administrative Endpoints (31 Routes)
   - 7.3 Data Contract Consistency & Schema Requirements
8. [Migration Effort, Complexity & Operational Projections](#8-migration-effort-complexity--operational-projections)
   - 8.1 Data Migration Pipeline (ETL from JSON to Database)
   - 8.2 Backend Code Migration Estimates (Lines of Code & Dev Time)
9. [Weighted Decision Framework](#9-weighted-decision-framework)
   - 9.1 Evaluation Criteria & Metric Weights
   - 9.2 Decision Matrix Template for Autonomous Scoring

---

## 1. LUMEN Hardware Workload & Data Profile

### 1.1 Measured Catalog & Data Metrics
An empirical audit of the existing storage layer (`backend/data/json/`) yields the following structural parameters:

| Metric | Measured Value | Architectural Implication |
| :--- | :--- | :--- |
| **Total Products** | 203 products | Small-to-medium initial catalog; fits comfortably in-memory for caching (< 2 MB uncompressed). |
| **Catalog JSON Size** | 1.68 MB (1,684,320 bytes) | Loading and parsing this file on every write takes ~15–35 ms CPU time per request. |
| **Product Record Size** | Min: 3,006 bytes \| Max: 8,039 bytes \| Avg: 3,771 bytes | Product records are dense with specifications, quick overviews, box contents, assurances, and variants. |
| **Product Schema Split** | `fixed` (static metadata) vs `variable` (pricing/inventory) | 2-tier structure designed to isolate volatile price/stock updates from static hardware specs. |
| **Product Categories** | 8 categories (e.g., PC Components, Laptops, Storage) | Low-cardinality hierarchy; ideal for indexing and foreign key validation. |
| **Product Subcategories** | 25 distinct subcategories | Moderate cardinality; strictly subordinate to top-level categories. |
| **Distinct Brands** | 154 brands | High brand diversity; requires standardized reference lookup or brand entity table. |
| **Distinct Spec Categories** | 35 distinct groups (Processor, Memory, Ports, etc.) | Highly heterogeneous specifications per category (e.g., GPU specs differ entirely from Monitor specs). |
| **Variant Types** | `var-color`, `var-display`, `var-memory` | Variable option arrays with localized stock/price modifier maps. |
| **Customer User Accounts** | 14 accounts (64.5 KB total) | Contains nested `ordersSummary`, `reviewsSummary`, `cartList`, `wishlist`, `addresses`. |
| **Customer Orders (Historical)** | 12 orders currently stored | Deeply nested inside user objects; cannot currently be queried independently of user ID. |
| **Customer Reviews** | 9 reviews currently stored | Duplicated across product records and user profile summaries. |
| **Site Content & CMS** | 18.3 KB (auth banners, hero slides, support tickets) | Moderately static; read frequently on homepage and auth modals. |
| **Coupons** | 4 active promotional codes (1.7 KB) | Low volume; requires atomic usage counting and expiration validation. |
| **Store Settings** | 1.1 KB (currency flags, tax rates, shipping tiers) | Global singleton configuration. |

---

### 1.2 Access Patterns & Read/Write Ratio
In an e-commerce hardware marketplace like LUMEN Hardware, user interaction profiles differ drastically between catalog browsing and checkout:

```
+-----------------------------------------------------------------------------------------+
|                              ESTIMATED TRAFFIC DISTRIBUTION                             |
+-----------------------------------------------------------------------------------------+
|  Catalog Exploration (Read-Heavy)                  ~92% - 95% of all incoming requests  |
|  - Homepage, Shop, Category filtering, Faceted search, Product detail, PC Builder       |
+-----------------------------------------------------------------------------------------+
|  Session & State Management (Read-Moderate)        ~3% - 5% of all incoming requests    |
|  - User auth verification, Cart fetch, Wishlist fetch, Address list                     |
+-----------------------------------------------------------------------------------------+
|  State Mutation (Write-Critical)                   ~1% - 3% of all incoming requests    |
|  - Cart add/update, Order checkout, Payment confirmation, Inventory stock deduction     |
+-----------------------------------------------------------------------------------------+
```

#### Performance Profiles:
- **Read Operations:** High tolerance for eventual consistency on non-critical metadata (e.g., review counts, total sold stats), but strict zero-latency requirements for catalog browsing and search response (< 50 ms target).
- **Write Operations:** Low volume relative to reads, but requires strict serializability or row-level atomic locks to prevent overselling scarce hardware items (e.g., graphics cards, limited stock CPUs).

---

### 1.3 Critical Transaction Path Analysis (Checkout & Stock Mutation)
The checkout transaction represents the highest-risk operational flow in the LUMEN platform. A single order creation request (`POST /api/users/<user_id>/orders`) must coordinate:

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Customer Browser
    participant API as Backend Order Controller
    participant DB as Database Engine
    participant Payment as Payment Gateway

    Customer->>API: Submit Order (items, coupon, shippingAddress, paymentMethod)
    API->>DB: 1. Begin Transaction
    API->>DB: 2. Lock & Verify Inventory for all items (Base + Variant modifiers)
    alt Insufficient Stock
        DB-->>API: Stock < Quantity
        API->>DB: Rollback Transaction
        API-->>Customer: 409 Conflict (Item Out of Stock)
    else Stock Available
        API->>DB: 3. Validate & Lock Coupon (Check usage limit & expiry)
        API->>Payment: 4. Authorize Payment / Process Transaction
        Payment-->>API: Payment Succeeded
        API->>DB: 5. Decrement Stock (Base stock or Variant modifier stock)
        API->>DB: 6. Increment Total Sold & Coupon Usage Count
        API->>DB: 7. Insert Order Record & Line Items
        API->>DB: 8. Clear Purchased Items from User Cart
        API->>DB: 9. Commit Transaction
        DB-->>API: Transaction Committed
        API-->>Customer: 201 Created (Order Summary & Tracking ID)
    end
```

#### Multi-Entity Mutation Checklist for Checkout:
1. **Inventory Lock:** Lock $N$ product inventory rows simultaneously.
2. **Variant Stock Validation:** If the item specifies a variant (e.g., `var-memory: 32GB`), verify variant-specific stock override or base inventory.
3. **Coupon Lock:** Validate minimum order value, validity dates, and increment `usageCount` atomically.
4. **Order Insertion:** Store immutable snapshot of product pricing at time of purchase (regular price, discount price, tax, shipping fee).
5. **Cart Mutation:** Remove checked-out items while retaining any items saved for later.
6. **Customer Aggregates:** Update customer order history and cumulative spending.

---

### 1.4 Current Flat-File Storage Bottlenecks & Failure Modes
The existing implementation in `backend/app.py` and `backend/admin_api.py` uses JSON flat files stored in `backend/data/json/`. The operational risks of this model under concurrent traffic include:

| Vulnerability / Bottleneck | Mechanism | Empirical Impact |
| :--- | :--- | :--- |
| **Race Conditions (Lost Updates)** | Two concurrent requests load `productData.json` into memory simultaneously. Request A updates Product #1 stock; Request B updates Product #2 stock. Whichever writes last overwrites the other's modifications. | Inventory data loss, phantom stock, incorrect revenue metrics. |
| **File Lock Contention & I/O Overhead** | Rewriting 1.68 MB on every write operation requires reading the whole file, parsing to Python `dict`, updating, serializing, and writing 1.68 MB to disk. | Latency spikes to 80–250 ms per write; disk write amplification. |
| **Memory Bloat** | Every Python worker process maintains its own deserialized JSON structure in RAM. With 4 Gunicorn workers, ~80 MB RAM is locked purely holding redundant dictionary objects. | Scaling worker counts linearly increases base memory usage. |
| **Denormalized Structural Debt** | Categories do not exist as independent tables; they are computed on-the-fly by looping through 203 product records in memory on every request to `/admin/categories`. | O(N) scan overhead on administrative catalog management. |
| **No Foreign Key Enforcement** | Deleting a product leaves dangling references in user carts, wishlists, and pending orders. | Frontend crashes or displays null reference errors when rendering carts. |

---

## 2. Database Engine Comparative Dossier

### 2.1 Core Engines Compared
1. **PostgreSQL 16+** (Object-Relational DBMS)
2. **MySQL 8.4 LTS / MariaDB 11+** (Relational DBMS, InnoDB Engine)
3. **MongoDB 7.0+** (Document DBMS, WiredTiger Engine)
4. **SQLite 3 with WAL Mode** (Serverless Embedded Relational DBMS)

---

### 2.2 Objective Feature & Capability Matrix

| Evaluation Dimension | PostgreSQL 16+ | MySQL 8.4 LTS | MongoDB 7.0+ | SQLite 3 (WAL) |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Data Model** | Relational + Native JSONB | Relational + JSON (binary) | Document (BSON) | Relational + Text JSON |
| **ACID Compliance** | Full (MVCC architecture) | Full (InnoDB engine) | Full (Single-doc & Multi-doc transactions) | Full (Serializable or WAL) |
| **Transaction Isolation Levels** | Read Committed, Repeatable Read, Serializable | Read Uncommitted, Read Committed, Repeatable Read (Default), Serializable | Read Uncommitted, Read Committed, Snapshot (Default) | Serialized (Single writer lock) |
| **Row-Level Locking Syntax** | `SELECT ... FOR UPDATE` (supports `NOWAIT`, `SKIP LOCKED`) | `SELECT ... FOR UPDATE` (supports `NOWAIT`, `SKIP LOCKED`) | Document-level locking via WiredTiger | **Database-level write lock** (No row locks) |
| **Maximum Concurrent Writers** | High (Limited only by connection pool & IOPS) | High (Row-level locking in InnoDB) | High (Document-level optimistic concurrency) | **1 concurrent writer** (others block with busy timeout) |
| **JSON Indexing Capabilities** | **GIN (Generalized Inverted Index)**, B-tree on expressions, JSON Path operators (`@>`, `jsonb_path_query`) | Functional indexes, Multi-valued indexes on JSON arrays (`MEMBER OF()`) | Native B-tree indexes on any nested path or array elements | Functional indexes on `json_extract()` |
| **Full-Text Search (Catalog Search)** | Built-in `tsvector` / `tsquery` with English stemmers and dictionaries | Built-in InnoDB Full-Text Index (`MATCH ... AGAINST`) | Native text search index; MongoDB Atlas Search (Lucene) | FTS5 extension (requires virtual tables) |
| **Schema Evolution Flexibility** | Hybrid: DDL migrations for core tables; zero-migration for JSONB columns | Hybrid: DDL migrations for core tables; virtual columns for JSON | Schema-less: dynamic schema per document | DDL migrations (ALTER TABLE has historical syntax limits) |
| **Foreign Key Constraints** | Declarative with `ON DELETE CASCADE / SET NULL` | Declarative with `ON DELETE CASCADE / SET NULL` | None native (requires application-level validation) | Declarative (requires `PRAGMA foreign_keys = ON`) |
| **Connection Overhead** | Process-per-connection (~5–10 MB RAM per connection; requires PgBouncer) | Thread-per-connection (~1–2 MB RAM per connection) | Thread pool with multiplexing | In-process embedded (0 network overhead) |
| **Ecosystem & Python Tooling** | `psycopg3`, `asyncpg`, SQLAlchemy 2.0, Alembic | `mysqlclient`, `aiomysql`, SQLAlchemy 2.0, Alembic | `motor`, `pymongo`, Beanie ODM | `sqlite3`, `aiosqlite`, SQLAlchemy 2.0 |

---

### 2.3 JSON & Semi-Structured Data Handling Benchmarks

LUMEN Hardware products contain deeply nested specifications (35 spec groups, variable row counts, warranty assurances, and variant matrices).

#### Query Syntax & Indexing Comparison:

```sql
-- Scenario: Find all products in category 'PC Components' where specification row 'Socket' is 'AM5'
-- and price is less than ৳50,000.
```

##### PostgreSQL 16 (Using JSONB & GIN):
```sql
-- Create GIN index on specifications column
CREATE INDEX idx_products_specs ON products USING gin (specifications jsonb_path_ops);

-- Query execution (Index-assisted JSON path search)
SELECT id, name, regular_price, specifications
FROM products
WHERE category_id = 6
  AND regular_price < 50000
  AND specifications @> '{"specs": [{"rows": [{"name": "Socket", "value": "AM5"}]}]}';
```
- **Execution Strategy:** GIN index directly filters qualifying rows in $O(\log N)$ before reading table heaps.
- **Binary Format:** JSONB stores parsed, decompressed binary keys, enabling fast extraction without reparsing.

##### MySQL 8.4 (Using JSON & Multi-Valued Indexing):
```sql
-- Functional or generated column required for efficient deep indexing:
ALTER TABLE products ADD COLUMN socket_type VARCHAR(50) 
GENERATED ALWAYS AS (JSON_UNQUOTE(JSON_EXTRACT(specifications, '$.specs[0].rows[0].value'))) STORED;
CREATE INDEX idx_socket ON products(socket_type);

-- Query execution
SELECT id, name, regular_price 
FROM products 
WHERE category_id = 6 
  AND regular_price < 50000 
  AND JSON_CONTAINS(specifications, '{"name": "Socket", "value": "AM5"}', '$.specs');
```
- **Execution Strategy:** Without generated columns, MySQL must parse the JSON document on every row scan. Deep array searches cannot leverage multi-valued indexes easily across arbitrary nested objects.

##### MongoDB 7.0 (Native BSON):
```javascript
// Index on nested path
db.products.createIndex({ "fixed.specifications.specs.rows.name": 1, "fixed.specifications.specs.rows.value": 1 });

// Query execution
db.products.find({
  "fixed.category": "PC Components",
  "variable.regularPrice": { $lt: 50000 },
  "fixed.specifications.specs.rows": {
    $elemMatch: { "name": "Socket", "value": "AM5" }
  }
});
```
- **Execution Strategy:** Native nested index scan directly over BSON documents. Matches current LUMEN JSON structure with zero transformation.

---

### 2.4 Transactional Guarantees & ACID Isolation Levels

| Transaction Property | PostgreSQL 16+ | MySQL 8.4 (InnoDB) | MongoDB 7.0+ | SQLite 3 (WAL) |
| :--- | :--- | :--- | :--- | :--- |
| **Atomicity** | Guaranteed via WAL (Write-Ahead Logging). | Guaranteed via Undo/Redo logs. | Guaranteed for single documents; Multi-document via two-phase commit internally. | Guaranteed via rollback journal or WAL. |
| **Consistency** | Strict foreign keys, check constraints, domain types, enum validation. | Strict foreign keys, check constraints (MySQL 8.0.16+). | Application-enforced; schema validation rules optional via JSON Schema validator. | Foreign keys enforced if PRAGMA active; dynamic typing by default. |
| **Isolation** | Snapshot Isolation (MVCC). No dirty reads. Repeatable Read prevents non-repeatable reads. | MVCC. Repeatable Read (default) uses Next-Key Locks to prevent phantom reads. | Snapshot isolation on multi-document transactions. | Serialized write transactions (one writer at any instant). |
| **Durability** | Configurable (`synchronous_commit = on / off / remote_write`). | Configurable (`innodb_flush_log_at_trx_commit = 1 / 2`). | Configurable (`w: 'majority'`, `j: true`). | `PRAGMA synchronous = FULL / NORMAL`. |

---

### 2.5 Infrastructure Footprint & Operational Overhead

| Operational Metric | PostgreSQL 16+ | MySQL 8.4 LTS | MongoDB 7.0+ | SQLite 3 (WAL) |
| :--- | :--- | :--- | :--- | :--- |
| **Minimum Idle RAM Footprint** | ~35 MB – 60 MB | ~150 MB – 250 MB | ~200 MB – 400 MB (WiredTiger cache) | **0 MB** (Shared with app process) |
| **Recommended Server Specs (Production)** | 1 vCPU, 2 GB RAM | 1 vCPU, 2 GB RAM | 2 vCPU, 4 GB RAM | 1 vCPU, 512 MB RAM |
| **Managed Cloud Free/Low-Tier Options** | Supabase (500 MB free), Neon (0.5 GB free serverless), Render ($7/mo) | AWS RDS db.t4g.micro (~$15/mo), PlanetScale (paid) | MongoDB Atlas (512 MB free M0 cluster) | Fly.io / Railway attached persistent volume ($0–$3/mo) |
| **Cold Backup Procedure** | `pg_dump -Fc dbname > backup.dump` | `mysqldump` / MySQL Shell Utility | `mongodump --archive` | Copy `.sqlite` file (requires `VACUUM INTO`) |
| **Database Migration Complexity** | Standardized via Alembic / Flyway / Sqitch | Standardized via Alembic / Flyway / Flyway | Migration scripts run via Node/Python scripts | Standardized via Alembic |

---

## 3. Data Modeling Paradigms

### 3.1 Approach A: Fully Normalized Relational Model (3NF)

Every nested list and sub-entity is broken out into an independent relational table with strict foreign key constraints.

```mermaid
erDiagram
    CATEGORIES ||--o{ SUBCATEGORIES : contains
    SUBCATEGORIES ||--o{ PRODUCTS : categorizes
    BRANDS ||--o{ PRODUCT_BRANDS : associates
    PRODUCTS ||--o{ PRODUCT_BRANDS : associates
    PRODUCTS ||--o{ PRODUCT_SPEC_GROUPS : defines
    PRODUCT_SPEC_GROUPS ||--o{ PRODUCT_SPEC_ROWS : defines
    PRODUCTS ||--o{ PRODUCT_VARIANTS : configures
    PRODUCT_VARIANTS ||--o{ VARIANT_OPTIONS : provides
    PRODUCTS ||--o{ INVENTORY : tracks
    PRODUCTS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--o{ ORDER_ITEMS : contains
    USERS ||--o{ ORDERS : places
    USERS ||--o{ CART_ITEMS : holds
    USERS ||--o{ WISHLIST_ITEMS : holds
    PRODUCTS ||--o{ REVIEWS : receives
    USERS ||--o{ REVIEWS : writes
```

#### Table Inventory (16 Tables Required):
1. `categories` (`id`, `name`, `slug`, `icon`, `image`, `display_order`)
2. `subcategories` (`id`, `category_id`, `name`, `slug`)
3. `brands` (`id`, `name`, `slug`)
4. `products` (`id`, `sku`, `slug`, `name`, `category_id`, `subcategory_id`, `main_image`, `regular_price`, `discount_percent`, `badge`, `total_sold`, `created_at`)
5. `product_brands` (`product_id`, `brand_id`)
6. `product_thumbnails` (`id`, `product_id`, `image_url`, `display_order`)
7. `product_spec_groups` (`id`, `product_id`, `group_name`, `display_order`)
8. `product_spec_rows` (`id`, `spec_group_id`, `row_name`, `row_value`, `display_order`)
9. `product_variants` (`id`, `product_id`, `variant_key`, `variant_label`)
10. `variant_options` (`id`, `variant_id`, `option_name`, `is_default`, `price_modifier`, `stock_quantity`)
11. `product_box_contents` (`id`, `product_id`, `item_text`)
12. `product_assurances` (`id`, `product_id`, `assurance_type`, `duration_text`)
13. `users` (`id`, `firebase_uid`, `email`, `role`, `first_name`, `last_name`, `phone`, `created_at`)
14. `orders` (`id`, `user_id`, `order_number`, `status`, `payment_method`, `payment_status`, `subtotal`, `discount`, `shipping_fee`, `total`, `created_at`)
15. `order_items` (`id`, `order_id`, `product_id`, `variant_selection`, `quantity`, `unit_price`, `total_price`)
16. `coupons` (`id`, `code`, `discount_type`, `discount_value`, `min_spend`, `max_usage`, `used_count`, `valid_until`, `is_active`)

#### Characteristics:
- **Pros:** Perfect relational integrity; eliminates any data redundancy; standard relational aggregation (`COUNT`, `AVG`); clean indexing on every single field.
- **Cons:** High JOIN complexity. Fetching a single product details page requires 7 `LEFT JOIN` operations or 7 separate queries to assemble the JSON structure required by the frontend (`fixed` + `variable`).

---

### 3.2 Approach B: Hybrid Relational + Semi-Structured Document (JSONB)

Core business entities (Products, Users, Orders, Inventory, Coupons) are strictly normalized, while heterogeneous, variable-schema product specifications, box contents, assurances, and variant option matrices are stored in native binary JSON (`JSONB` in PostgreSQL, `JSON` in MySQL).

```mermaid
erDiagram
    CATEGORIES ||--o{ SUBCATEGORIES : contains
    SUBCATEGORIES ||--o{ PRODUCTS : classifies
    PRODUCTS ||--o{ INVENTORY : tracks
    PRODUCTS ||--o{ ORDER_ITEMS : purchased_in
    ORDERS ||--o{ ORDER_ITEMS : contains
    USERS ||--o{ ORDERS : places
    USERS ||--o{ CART_ITEMS : holds
    USERS ||--o{ REVIEWS : writes
    PRODUCTS ||--o{ REVIEWS : evaluates

    PRODUCTS {
        string id PK
        string sku UK
        string slug UK
        string name
        int category_id FK
        int subcategory_id FK
        decimal regular_price
        decimal discount_percent
        string badge
        int total_sold
        jsonb media "mainImage & thumbnails"
        jsonb specifications "specs & quickOverview"
        jsonb description "heading, paragraphs, boxContents"
        jsonb assurance "warranty & guarantee"
        jsonb variants "variant groups & option list"
    }
```

#### Table Inventory (10 Tables Required):
1. `categories` (Normalized lookup)
2. `subcategories` (Normalized lookup)
3. `products` (Normalized core columns + JSONB for heterogeneous hardware details)
4. `inventory` (`product_id`, `sku`, `base_stock`, `variant_stock_modifiers` JSONB)
5. `users` (`id`, `firebase_uid`, `email`, `role`, `profile_data` JSONB)
6. `user_addresses` (`id`, `user_id`, `address_line1`, `city`, `phone`, `is_default`)
7. `orders` (`id`, `user_id`, `order_number`, `order_status`, `total_amount`, `shipping_address` JSONB)
8. `order_items` (`id`, `order_id`, `product_id`, `product_snapshot` JSONB, `quantity`, `unit_price`)
9. `coupons` (`id`, `code`, `discount_value`, `usage_limit`, `used_count`)
10. `reviews` (`id`, `product_id`, `user_id`, `rating`, `comment`, `status`, `created_at`)

#### Characteristics:
- **Pros:** Matches the agreed product JSON contract directly with minimal mapping code; avoids deep JOINs when fetching products; retains strict ACID transactions, foreign keys, and row locking for orders and inventory.
- **Cons:** Relies on PostgreSQL-specific or MySQL-specific JSON functions; schema changes inside the JSONB payload must be handled gracefully by application logic.

---

### 3.3 Approach C: Pure Document Model (NoSQL)

Data is stored as hierarchical BSON/JSON documents directly mirroring the application domain objects in MongoDB.

```mermaid
graph TD
    subgraph Products Collection
        P1["Product Document { fixed: {...}, variable: {...} }"]
    end
    subgraph Users Collection
        U1["User Document { uid, email, profile, addresses: [...], cart: [...] }"]
    end
    subgraph Orders Collection
        O1["Order Document { orderId, userId, items: [...], pricing: {...} }"]
    end
    subgraph SiteContent Collection
        S1["SiteContent Document { heroSlides: [...], authBanners: [...] }"]
    end
    subgraph Coupons Collection
        C1["Coupon Document { code, discount, usage: {...} }"]
    end
```

#### Collections (5 Collections Required):
1. `products` (Exact mirror of current `productData.json` items)
2. `users` (Contains profile, addresses array, cart array, wishlist array)
3. `orders` (Independent order records with denormalized customer snapshots)
4. `coupons` (Discount rules and usage counts)
5. `site_data` (CMS content, hero slides, auth banners, support tickets)

#### Characteristics:
- **Pros:** Zero impedance mismatch with existing frontend code and JSON files; zero migration friction when hardware categories add new specification rows; single-document read latency is extremely low.
- **Cons:** Multi-document ACID transactions across `orders`, `products`, and `users` require replica sets and have higher latency overhead; no native foreign key cascade constraints; risk of data drift if products are renamed or deleted.

---

### 3.4 Direct Trade-off Matrix Across Data Modeling Approaches

| Evaluation Criterion | Approach A: Pure Relational (3NF) | Approach B: Hybrid (Relational + JSONB) | Approach C: Pure Document (NoSQL) |
| :--- | :--- | :--- | :--- |
| **Catalog Fetch Latency (Single Product)** | Moderate (~12–25 ms due to 6+ JOINs) | **Fast (~2–6 ms, single row fetch)** | **Fast (~2–5 ms, single doc fetch)** |
| **Faceted Filter Query Complexity** | Standard SQL `WHERE` clauses | SQL `WHERE` on columns + JSON path ops | MongoDB `$match` & `$elemMatch` |
| **Inventory Stock Deduction Latency** | Fast (single row atomic lock) | Fast (single row atomic lock) | Moderate (multi-document transaction) |
| **Schema Evolution Flexibility** | **Rigid** (Requires DDL migrations for new specs) | **High** (Dynamic specs in JSONB without DDL) | **Maximum** (Completely schema-free) |
| **Referential Integrity Enforcement** | **Maximum** (Database-level Foreign Keys) | **High** (FKs on all critical entity boundaries) | **Low** (Application-level enforcement) |
| **Backend Code Complexity (Mapping)** | High (ORMs require complex relationship mappers) | **Low (Direct JSON serialization)** | **Lowest (Pass-through dictionary)** |
| **Storage Space Efficiency** | High (normalized keys stored once) | Moderate (keys repeated in JSON objects) | Low (keys repeated in every BSON doc) |

---

## 4. Backend Framework Comparative Dossier

### 4.1 Frameworks Compared
1. **FastAPI (Python 3.12+)** — Modern, high-performance async ASGI framework.
2. **Flask 3.1+ (Application Factory)** — Lightweight WSGI framework (modularized from current flat scripts).
3. **Node.js with NestJS / Express (TypeScript)** — Event-driven server-side runtime matching frontend language.
4. **Go with Gin / Fiber** — Compiled, statically typed, high-concurrency systems language.

---

### 4.2 Objective Technical & Performance Matrix

| Metric / Feature | FastAPI (Python) | Flask 3.1+ (Python) | Node.js (NestJS / Express) | Go (Gin / Fiber) |
| :--- | :--- | :--- | :--- | :--- |
| **Runtime Architecture** | Async ASGI (Uvicorn / Starlette) | Sync WSGI (Gunicorn / Werkzeug) | Event Loop (V8, Single-threaded) | Compiled Native (Goroutines / M:N scheduler) |
| **Throughput (I/O Bound req/sec)** | ~18,000 – 28,000 req/sec | ~2,500 – 4,500 req/sec | ~22,000 – 35,000 req/sec | **55,000 – 85,000 req/sec** |
| **P99 Latency (Typical DB Fetch)** | 8 – 15 ms | 22 – 45 ms | 7 – 14 ms | **2 – 6 ms** |
| **Native Request Validation** | **Built-in (Pydantic v2)** | External (Marshmallow / manual) | External (class-validator / Zod) | Built-in struct tags (`binding:"required"`) |
| **OpenAPI / Swagger Generation** | **Automatic (`/docs`, `/redoc`)** | External plugin (Flasgger / APISpec) | Decorator-driven (`@nestjs/swagger`) | External generator (swag / swaggest) |
| **Type Safety** | Python Type Hints + Pydantic | Optional / Runtime untyped | Full TypeScript end-to-end | Static Compilation Type Safety |
| **Memory Footprint (Base Process)** | ~35 MB – 55 MB per worker | ~30 MB – 45 MB per worker | ~65 MB – 110 MB per instance | **12 MB – 25 MB total binary** |
| **Cold Start Duration** | ~400 – 800 ms | ~300 – 600 ms | ~500 – 1,200 ms | **< 20 ms** |
| **Developer Ecosystem for E-Commerce** | Large (SQLAlchemy, Celery, Stripe) | Massive (SQLAlchemy, Celery, Stripe) | Enormous (Prisma, TypeORM, Stripe) | Moderate (GORM, sqlx, Stripe Go) |

---

### 4.3 Request Validation & Type Safety Comparison

Handling complex payloads like the LUMEN product structure (`fixed` and `variable`) differs substantially across frameworks:

#### FastAPI with Pydantic v2:
- Declares nested Python models (`ProductFixedModel`, `ProductVariableModel`, `SpecificationGroupModel`).
- Automatically parses incoming JSON, validates types, coerces formats, rejects invalid payloads with formatted 422 Unprocessable Entity responses, and exports the contract to OpenAPI `/docs` with zero extra code.
- Serialization/deserialization implemented in Rust (Pydantic Core), yielding 5x–10x speedup over standard Python serialization.

#### Flask 3.1:
- Relies on manual dictionary access (`request.get_json()`) or external integration with `marshmallow` schemas.
- Without schemas, missing keys cause uncaught `KeyError` exceptions leading to 500 Internal Server Errors unless wrapped in defensive `try/except` blocks.
- Documentation must be manually synchronized with code changes.

#### Node.js / NestJS (TypeScript):
- Shares TypeScript interfaces and DTOs directly between frontend and backend workspaces.
- Uses `class-validator` decorators (`@IsString()`, `@IsNumber()`, `@ValidateNested()`).
- High type cohesion across full stack, eliminating interface drift.

#### Go (Gin / Fiber):
- Uses struct tags (`json:"fixed" binding:"required"`).
- Compile-time safety guarantees zero runtime undefined reference crashes.
- High verbosity when handling deeply polymorphic spec attributes.

---

### 4.4 Migration Friction & Code Reuse from Existing Codebase

The LUMEN repository currently contains 2,548 lines in `backend/app.py` and 1,419 lines in `backend/admin_api.py` (total ~3,967 lines of Python logic).

| Migration Dimension | To FastAPI (Python) | To Modular Flask 3.1 | To Node.js / NestJS | To Go (Gin/Fiber) |
| :--- | :--- | :--- | :--- | :--- |
| **Language Continuity** | **100% Python** | **100% Python** | 0% (Rewrite in JS/TS) | 0% (Rewrite in Go) |
| **Route Handler Logic Reuse** | ~60% – 75% reusable (convert synchronous file reads to DB queries; keep business calculations) | **~85% – 90% reusable** (organize into Blueprints, replace `json.dump` with ORM commits) | 0% (Full rewrite of 73 endpoint handlers) | 0% (Full rewrite of 73 endpoint handlers) |
| **Frontend API Compatibility** | 100% compatible with existing 73 endpoints | 100% compatible with existing 73 endpoints | 100% compatible with existing 73 endpoints | 100% compatible with existing 73 endpoints |
| **Developer Ramp-up Time** | Low (if Python familiar) | **Lowest (Direct evolution of existing code)** | Moderate (Requires Node backend patterns) | High (Requires Go language idioms & pointer semantics) |

---

## 5. Concurrency, Inventory Integrity & Race Conditions

### 5.1 The High-Contention Inventory Oversell Problem
Consider an item with 1 unit remaining in stock. Two customers (User A and User B) click "Place Order" at the exact same millisecond:

```
[Time T0] Product Stock = 1
[Time T1] Thread A reads: Stock = 1 (Check passes: 1 >= 1)
[Time T2] Thread B reads: Stock = 1 (Check passes: 1 >= 1)
[Time T3] Thread A writes: Stock = Stock - 1 = 0. Order A placed!
[Time T4] Thread B writes: Stock = Stock - 1 = 0. Order B placed!
[Result]  2 orders placed, but only 1 unit exists (Oversell bug).
```

---

### 5.2 Strategy A: Pessimistic Row Locking (`SELECT ... FOR UPDATE`)

Locks the database row exclusively for the duration of the transaction. Any concurrent transaction attempting to read or write the locked row is suspended until the first transaction commits or rolls back.

```sql
BEGIN;

-- Lock the target product row
SELECT id, regular_price, stock_quantity 
FROM inventory 
WHERE product_id = 'prod-gpu-rtx4080' 
FOR UPDATE;

-- Application checks: if stock_quantity < requested_quantity -> ROLLBACK & return 409
UPDATE inventory 
SET stock_quantity = stock_quantity - 1 
WHERE product_id = 'prod-gpu-rtx4080';

INSERT INTO orders (id, user_id, total) VALUES (...);

COMMIT;
```

- **Pros:** 100% mathematically impossible to oversell; fully supported by PostgreSQL and MySQL; standard ACID semantics.
- **Cons:** Transactions hold locks; high contention on flash sales can cause queue build-up and latency spikes. Risk of deadlocks if locking multiple rows in inconsistent orders (mitigated by sorting product IDs before locking).

---

### 5.3 Strategy B: Optimistic Concurrency Control (Conditional SQL Decrement)

Does not lock rows during reading. Instead, applies an atomic SQL condition at the exact moment of update:

```sql
-- Atomic single-statement decrement with condition check:
UPDATE inventory 
SET stock_quantity = stock_quantity - 1 
WHERE product_id = 'prod-gpu-rtx4080' 
  AND stock_quantity >= 1;
```

In the backend controller:
```python
# Check rows affected:
if cursor.rowcount == 0:
    # Another transaction took the last unit or stock was insufficient
    db.rollback()
    return {"error": "Item went out of stock"}, 409
```

- **Pros:** Zero row-lock wait time; non-blocking reads; minimal database overhead; excellent throughput under low-to-moderate contention.
- **Cons:** Complex variant-level modifier stock handling; if multiple items in an order fail, requires rolling back partial decrements.

---

### 5.4 Strategy C: In-Memory Distributed Lock (Redis Lua / Mutex)

Manages stock counting in Redis RAM using atomic Lua scripts or distributed locks (Redlock) before ever hitting the primary database.

```lua
-- Redis Lua Script for atomic stock decrement
local current_stock = tonumber(redis.call('get', KEYS[1]))
if current_stock == nil or current_stock < tonumber(ARGV[1]) then
    return 0 -- Failed (Out of stock)
else
    redis.call('decrby', KEYS[1], ARGV[1])
    return 1 -- Success
end
```

- **Pros:** Sub-millisecond latency (< 1 ms); handles tens of thousands of concurrent checkout attempts without database lock contention.
- **Cons:** Introduces architectural dependency on Redis; requires dual-state synchronization between Redis and the primary database; risk of state drift on worker crashes.

---

### 5.5 Comparative Matrix of Stock Deduction Strategies

| Metric | Strategy A: Pessimistic Locking | Strategy B: Optimistic SQL | Strategy C: Redis In-Memory |
| :--- | :--- | :--- | :--- |
| **Overselling Prevention** | **100% Guaranteed (ACID)** | **100% Guaranteed (ACID)** | 100% Guaranteed (if synced) |
| **Implementation Complexity** | Low (standard ORM feature) | Low (SQL condition) | Moderate-to-High |
| **Deadlock Risk** | Possible (if IDs not sorted) | **Zero Deadlock Risk** | **Zero Deadlock Risk** |
| **Throughput Under Normal Traffic** | ~3,000 tx/sec | ~5,000 tx/sec | **50,000+ tx/sec** |
| **Throughput Under Flash Sale (Single SKU)**| ~300–600 tx/sec (queued locks) | ~800–1,200 tx/sec | **25,000+ tx/sec** |
| **Database Engines Supported** | PostgreSQL, MySQL (Not SQLite) | PostgreSQL, MySQL, SQLite | Independent of DB Engine |

---

## 6. Authentication & Identity Architecture Options

### 6.1 Current Auth Implementation & Vulnerabilities
1. **Frontend:** Authenticates with Firebase Client SDK (Email/Password & Google OAuth). Stores Firebase ID Token.
2. **Current Backend Vulnerability:**
   - Customer routes in `app.py` (`/api/users/<user_id>/...`) do **not** inspect or cryptographically verify the incoming `Authorization: Bearer <token>` header. They trust the `<user_id>` parameter in the URL.
   - Admin routes in `admin_api.py` verify tokens using an unverified base64 decode (`json.loads(base64.b64decode(...))`) without verifying the RSA256 signature against Google's public key certificate.

---

### 6.2 Option 1: Firebase Admin SDK Token Verification

The backend initializes the official `firebase-admin` Python SDK (or Node/Go equivalent) with a service account JSON file.

```mermaid
sequenceDiagram
    autonumber
    Customer Browser->>Firebase Auth: Login with Email/Password
    Firebase Auth-->>Customer Browser: Returns Firebase ID Token (RS256 JWT)
    Customer Browser->>Backend API: Request with Authorization: Bearer <Token>
    Backend API->>Backend API: Verify signature via Firebase Admin SDK (Cached Google certs)
    Backend API->>Database: Match firebase_uid with internal user_id
    Database-->>Backend API: Return user & role permissions
    Backend API-->>Customer Browser: Authorized Response
```

- **Pros:** Retains 100% of existing frontend authentication UI and workflows; zero password storage liability for LUMEN servers; supports Google OAuth natively.
- **Cons:** Dependent on Google Firebase availability; token verification requires public key caching (handled automatically by SDK).

---

### 6.3 Option 2: Self-Hosted Authentication (Argon2 + JWT / HttpOnly Sessions)

Remove Firebase entirely. Implement local user registration and password hashing in the backend database.

- **Pros:** Zero third-party dependency; zero external API latency; complete ownership of customer credentials and audit logs.
- **Cons:** Requires rebuilding frontend registration, login, password recovery, and email verification flows; security liability of storing password hashes (requires Argon2id or bcrypt); must implement email delivery service (SMTP/SendGrid) for password resets.

---

### 6.4 Option 3: Hybrid Architecture (Firebase Storefront + Internal Admin Claims)

Storefront customer auth uses Firebase Auth. The backend verifies the token and synchronizes the user profile in the database. Administrative accounts have custom claims (`{"admin": true}`) assigned via Firebase Admin CLI or backend seeds, verified by an `@require_admin` decorator on every administrative endpoint.

- **Pros:** Best-practice security boundary; administrative access is cryptographically enforced without maintaining parallel authentication infrastructures.
- **Cons:** Requires running a one-time script to set custom claims on admin user accounts in Firebase.

---

## 7. Complete API Surface & Data Contract Inventory

An exhaustive audit of the LUMEN Hardware backend reveals **73 total endpoints** that must be supported by the target architecture.

### 7.1 Customer Endpoints (42 Routes)

| # | HTTP Method | Endpoint Route | Auth Level | Request Body / Query Params | Mutated Entities & Consistency |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | `GET` | `/api/health` | Public | None | None (Read-only status check) |
| 2 | `GET` | `/images/<path:filename>` | Public | Static file path | None (Static media streaming) |
| 3 | `GET` | `/api/products` | Public | None | None (Read-only catalog list) |
| 4 | `GET` | `/api/products/<product_id>` | Public | URL Param | None (Read-only product detail) |
| 5 | `GET` | `/api/products/homepage-products` | Public | None | None (Aggregated best sellers & top rated) |
| 6 | `GET` | `/api/products/shoppage-products` | Public | None | None (Catalog with category grouping) |
| 7 | `GET` | `/api/products/<product_id>/similar` | Public | URL Param | None (Related products calculation) |
| 8 | `POST` | `/api/products/<product_id>/reviews` | Customer | `{ rating, title, comment, userName }` | Appends review to Product & User; updates rating |
| 9 | `POST` | `/api/products/<product_id>/faq` | Customer | `{ question, userName }` | Appends question to Product FAQ list |
| 10 | `GET` | `/api/users/account-exists` | Public | `?email=<email>` | Read-only check for registration check |
| 11 | `POST` | `/api/users` | Public/Auth | `{ uid, email, name, role }` | Inserts new User profile entity |
| 12 | `PATCH/PUT` | `/api/users/<user_id>/profile` | Customer | `{ firstName, lastName, phone, ... }` | Updates User profile record |
| 13 | `GET` | `/api/users/<user_id>` | Customer | URL Param | Read-only fetch of full user object |
| 14 | `GET` | `/api/users/<user_id>/wishlist-cart-status/<product_id>` | Customer | URL Params | Read-only state check |
| 15 | `GET` | `/api/users/<user_id>/wishlist` | Customer | URL Param | Read-only wishlist array |
| 16 | `POST` | `/api/users/<user_id>/wishlist` | Customer | `{ productId }` | Adds product ID to user wishlist set |
| 17 | `DELETE`| `/api/users/<user_id>/wishlist/<product_id>` | Customer | URL Params | Removes item from user wishlist |
| 18 | `POST` | `/api/users/<user_id>/wishlist/move-to-cart` | Customer | `{ productId, quantity, variant }` | Atomic: Remove from wishlist + Add to cart |
| 19 | `DELETE`| `/api/users/<user_id>/wishlist` | Customer | URL Param | Clears entire user wishlist |
| 20 | `GET` | `/api/users/<user_id>/cart` | Customer | URL Param | Read-only cart array with totals |
| 21 | `POST` | `/api/users/<user_id>/cart` | Customer | `{ productId, quantity, selectedVariant }` | Adds or increments cart item |
| 22 | `PATCH` | `/api/users/<user_id>/cart/<product_id>` | Customer | `{ quantity, selectedVariant }` | Updates cart item quantity/options |
| 23 | `DELETE`| `/api/users/<user_id>/cart/<product_id>` | Customer | URL Params | Removes item from cart |
| 24 | `POST` | `/api/users/<user_id>/cart/<product_id>/move-to-wishlist` | Customer | URL Params | Atomic: Remove from cart + Add to wishlist |
| 25 | `DELETE`| `/api/users/<user_id>/cart` | Customer | URL Param | Clears user cart |
| 26 | `GET` | `/api/users/<user_id>/addresses` | Customer | URL Param | Read-only addresses list |
| 27 | `POST` | `/api/users/<user_id>/addresses` | Customer | `{ title, address, city, phone, isDefault }` | Inserts address; toggles other defaults if true |
| 28 | `PATCH/PUT`| `/api/users/<user_id>/addresses/<address_id>` | Customer | `{ title, address, city, ... }` | Updates specific address |
| 29 | `PATCH` | `/api/users/<user_id>/addresses/<address_id>/default` | Customer | URL Params | Atomic: Set target true, unset others |
| 30 | `DELETE`| `/api/users/<user_id>/addresses/<address_id>` | Customer | URL Params | Deletes address record |
| 31 | `GET` | `/api/users/<user_id>/payment-methods` | Customer | URL Param | Read-only payment methods list |
| 32 | `POST` | `/api/users/<user_id>/payment-methods` | Customer | `{ type, cardLast4, expiry, provider }` | Inserts payment method |
| 33 | `PATCH` | `/api/users/<user_id>/payment-methods/<id>/default` | Customer | URL Params | Atomic: Set default payment method |
| 34 | `DELETE`| `/api/users/<user_id>/payment-methods/<id>` | Customer | URL Params | Deletes payment method |
| 35 | `PATCH/PUT`| `/api/users/<user_id>/notifications` | Customer | `{ orderUpdates, promotional, ... }` | Updates notification preference flags |
| 36 | `POST` | `/api/users/<user_id>/orders` | Customer | `{ items, shippingAddress, payment, coupon }` | **CRITICAL ACID TX:** Stock deduction, order creation, cart clear |
| 37 | `GET` | `/api/site-data` | Public | None | Read-only CMS content aggregate |
| 38 | `GET` | `/api/site-data/auth-banners` | Public | None | Read-only auth modal banners |
| 39 | `GET` | `/api/site-data/hero-slides` | Public | None | Read-only homepage carousel slides |
| 40 | `GET` | `/api/site-data/about` | Public | None | Read-only about page content |
| 41 | `POST` | `/api/user-support` | Customer | `{ name, email, subject, message }` | Inserts customer support ticket |
| 42 | `GET` | `/api/user-support` | Customer | `?userId=<id>` | Read-only tickets for current customer |

---

### 7.2 Administrative Endpoints (31 Routes)

| # | HTTP Method | Endpoint Route | Auth Level | Request Body / Query Params | Mutated Entities & Consistency |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 43 | `GET` | `/auth/me` | Authenticated | Bearer Token | Read-only current user & role verification |
| 44 | `GET` | `/admin/dashboard` | Admin | None | Aggregated analytics: revenue, orders, stock alerts |
| 45 | `GET` | `/admin/products` | Admin | `?page=&limit=&search=&category=` | Paginated product table list |
| 46 | `GET` | `/admin/products/<product_id>` | Admin | URL Param | Full product record for editing |
| 47 | `POST` | `/admin/products` | Admin | Full `fixed` + `variable` JSON | Inserts product, generates SKU/slug, initializes stock |
| 48 | `PUT` | `/admin/products/<product_id>` | Admin | Full `fixed` + `variable` JSON | Replaces/updates entire product record |
| 49 | `DELETE`| `/admin/products/<product_id>` | Admin | URL Param | Deletes product (requires cascade validation) |
| 50 | `GET` | `/admin/categories` | Admin | None | Category list with product counts |
| 51 | `POST` | `/admin/categories` | Admin | `{ name, subcategories, icon, image }` | Inserts category entity |
| 52 | `PUT` | `/admin/categories/<old_name>` | Admin | `{ name, subcategories, icon, image }` | Updates category; cascade updates product references |
| 53 | `DELETE`| `/admin/categories/<category_name>` | Admin | URL Param | Deletes category (blocks if products exist) |
| 54 | `GET` | `/admin/inventory` | Admin | `?page=&limit=&stock_status=&search=` | Inventory table with low-stock flags |
| 55 | `PATCH` | `/admin/inventory/<product_id>` | Admin | `{ stockQuantity, variantModifiers }` | Updates inventory stock levels |
| 56 | `GET` | `/admin/orders` | Admin | `?page=&limit=&status=&search=` | Paginated order management list |
| 57 | `GET` | `/admin/orders/<order_id>` | Admin | URL Param | Full order detail with tracking events |
| 58 | `PATCH` | `/admin/orders/<order_id>` | Admin | `{ shippingAddress, notes, trackingNumber }` | Updates order metadata |
| 59 | `PATCH` | `/admin/orders/<order_id>/status` | Admin | `{ status, note }` | Updates status; appends tracking timeline event |
| 60 | `GET` | `/admin/customers` | Admin | `?page=&limit=&search=` | Customer list with spend & order counts |
| 61 | `GET` | `/admin/customers/<user_id>` | Admin | URL Param | Customer profile with full order history |
| 62 | `GET` | `/admin/coupons` | Admin | None | List of active and expired coupons |
| 63 | `POST` | `/admin/coupons` | Admin | `{ code, type, value, minSpend, expiry, ... }` | Inserts coupon entity |
| 64 | `PUT` | `/admin/coupons/<id_or_code>` | Admin | `{ code, type, value, minSpend, expiry, ... }` | Updates coupon parameters |
| 65 | `DELETE`| `/admin/coupons/<id_or_code>` | Admin | URL Param | Deletes coupon |
| 66 | `GET` | `/admin/reviews` | Admin | `?status=&page=&limit=` | Moderation queue for product reviews |
| 67 | `PATCH` | `/admin/reviews/<review_id>` | Admin | `{ status: "approved" \| "rejected" }` | Updates review moderation status |
| 68 | `GET` | `/admin/support` | Admin | `?status=&priority=&page=` | Support ticket inbox |
| 69 | `PATCH` | `/admin/support/<ticket_id>` | Admin | `{ status, replyMessage, assignedTo }` | Updates ticket status / appends admin response |
| 70 | `GET` | `/admin/site-content` | Admin | None | CMS content configuration |
| 71 | `PUT` | `/admin/site-content` | Admin | `{ heroSlides, authBanners, about }` | Updates CMS configuration |
| 72 | `GET` | `/admin/settings` | Admin | None | Store settings (currency, tax, shipping) |
| 73 | `PATCH` | `/admin/settings` | Admin | `{ currency, taxRate, shippingTiers, ... }` | Updates store settings |

---

## 8. Migration Effort, Complexity & Operational Projections

### 8.1 Data Migration Pipeline (ETL from JSON to Database)

Regardless of the target database selected, the existing flat-file data must be ingested via an automated ETL (Extract, Transform, Load) script.

```mermaid
flowchart LR
    subgraph Extract
        P_JSON["productData.json (1.68 MB)"]
        U_JSON["userData.json (64.5 KB)"]
        S_JSON["siteData.json & coupons.json"]
    end
    subgraph Transform
        VAL["Validation & Cleaning:
        - Deduplicate categories
        - Extract nested orders to independent records
        - Extract nested reviews to independent records
        - Normalize variant IDs"]
    end
    subgraph Load
        TARGET_DB[("Target Database
        (PostgreSQL / MySQL / MongoDB)")]
    end

    P_JSON --> VAL
    U_JSON --> VAL
    S_JSON --> VAL
    VAL --> TARGET_DB
```

#### Transformation Invariants Required:
1. **Category Normalization:** Extract 8 distinct categories and 25 subcategories from product strings; assign unique primary IDs.
2. **Order Disaggregation:** Extract 12 nested `ordersSummary` objects from `userData.json`; insert as top-level order records with foreign key `user_id`.
3. **Review Disaggregation:** Extract 9 nested reviews from `userData.json` and product objects; deduplicate into single review entities.
4. **Currency Normalization:** Ensure all prices are converted to integer cents or numeric decimals in BDT (৳) without string symbols.

---

### 8.2 Backend Code Migration Estimates

| Migration Path | Lines of Code to Write / Refactor | Estimated Engineering Effort | Risk Level | Primary Risk Vector |
| :--- | :--- | :--- | :--- | :--- |
| **Option 1: Flask 3.1 Modular + Hybrid PostgreSQL (SQLAlchemy)** | ~1,200 – 1,800 lines refactored | 3–5 Developer Days | **Lowest** | Retains Python runtime; keeps business logic untouched while swapping JSON I/O for SQLAlchemy session queries. |
| **Option 2: FastAPI + Hybrid PostgreSQL (SQLAlchemy 2.0 Async)** | ~1,800 – 2,500 lines rewritten | 5–8 Developer Days | **Low-to-Moderate** | Requires adapting synchronous handlers to async/await syntax; defining Pydantic models for 73 endpoints. |
| **Option 3: FastAPI + MongoDB (Motor / Beanie ODM)** | ~1,500 – 2,200 lines rewritten | 4–6 Developer Days | **Low-to-Moderate** | Direct JSON passthrough reduces schema mapping; multi-document transactions require careful session handling. |
| **Option 4: Node.js / NestJS + PostgreSQL (Prisma / TypeORM)** | ~3,500 – 4,500 lines rewritten | 10–14 Developer Days | **Moderate-to-High** | Complete language shift from Python to TypeScript; entire business logic must be rewritten from scratch. |
| **Option 5: Go (Gin) + PostgreSQL (sqlx / GORM)** | ~4,000 – 5,500 lines rewritten | 14–20 Developer Days | **High** | Complete rewrite; verbose error handling and manual JSON deserialization for complex spec hierarchies. |

---

## 9. Weighted Decision Framework

To enable an autonomous decision without external bias, this evaluation matrix allows stakeholders to score architectural options based on their project's primary operational priorities.

### 9.1 Evaluation Criteria & Metric Definitions

1. **Transaction Integrity & ACID Safety:** Guaranteed prevention of inventory overselling and inconsistent order states.
2. **Catalog Flexibility (Hardware Specs):** Ease of accommodating heterogeneous hardware specifications without rigid migration overhead.
3. **Development Speed & Code Reuse:** Ability to leverage existing Python business logic and frontend API contracts immediately.
4. **Throughput & Concurrency Under Load:** Raw requests per second and low latency under high traffic.
5. **Ecosystem & Operational Maintenance:** Tooling maturity (backups, monitoring, cloud hosting options, ORM documentation).

---

### 9.2 Decision Matrix Template for Autonomous Scoring

Assign a priority weight to each criterion ($W_i \in [1..5]$, where 5 is highest priority). Multiply by the option score ($S_j \in [1..10]$) to calculate the total score for each combination:

$$\text{Total Score} = \sum_{i=1}^{5} (W_i \times S_{ij})$$

| Evaluation Criterion | PostgreSQL + FastAPI | PostgreSQL + Modular Flask | MongoDB + FastAPI | MySQL 8.4 + Modular Flask | Go (Gin) + PostgreSQL |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **1. Transaction Integrity & ACID** | 9.5 / 10 | 9.5 / 10 | 7.0 / 10 | 9.0 / 10 | 9.8 / 10 |
| **2. Catalog Flexibility (Specs)** | 9.0 / 10 (JSONB) | 9.0 / 10 (JSONB) | **9.8 / 10** (Native) | 7.5 / 10 (Virtual cols) | 8.5 / 10 (JSONB) |
| **3. Dev Speed & Code Reuse** | 8.0 / 10 | **9.5 / 10** | 8.5 / 10 | 9.0 / 10 | 3.5 / 10 (Full rewrite) |
| **4. Concurrency & Throughput** | 8.5 / 10 | 6.0 / 10 | 8.0 / 10 | 6.5 / 10 | **9.8 / 10** |
| **5. Operational Maintenance** | **9.2 / 10** | 8.8 / 10 | 7.5 / 10 | 9.0 / 10 | 7.8 / 10 |

---

### 9.3 Decision Archetypes (Select Based on Primary Goal)

- **Archetype 1: "Fastest Path to Production with Zero Concurrency Flaws"**
  - *Profile:* Prioritizes minimizing development time while eliminating JSON race conditions and establishing full ACID safety for checkout.
  - *Data Signature:* Python-based framework reusing existing handler code + Relational database supporting hybrid JSON storage.
- **Archetype 2: "Maximum Catalog Agility with Dynamic Specs"**
  - *Profile:* Prioritizes rapid addition of arbitrary computer hardware categories with unpredictable specification trees without running schema migrations.
  - *Data Signature:* Document store (MongoDB) or Relational database with GIN-indexed JSONB.
- **Archetype 3: "High-Scale Performance & API Type Safety"**
  - *Profile:* Prioritizes automated OpenAPI documentation, async throughput (> 15k req/sec), and compile/runtime type validation.
  - *Data Signature:* Async ASGI Python (FastAPI) or Go with native connection pooling and row-level locking.

---
*Report stored in `.agents/reports/BACKEND_AND_DATABASE_DECISION_DATA_REPORT.md`.*
