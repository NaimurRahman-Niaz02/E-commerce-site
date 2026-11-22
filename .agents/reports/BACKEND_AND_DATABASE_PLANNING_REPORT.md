# LUMEN Hardware — Comprehensive Backend & Database Planning Report

**Document Title:** Backend Architecture, Database Schema, and API Integration Blueprint  
**Target Project:** LUMEN Hardware E-Commerce Platform  
**Author:** Antigravity AI Systems Architect  
**Date:** November 22, 2026  
**Status:** Architecture Blueprint (Non-Destructive Planning Document)  
**Report Location:** `.agents/reports/BACKEND_AND_DATABASE_PLANNING_REPORT.md`

---

## 1. Executive Summary & Recommended Technology Stack

### 1.1 Executive Summary
The frontend foundation of LUMEN Hardware is now complete, robust, and compiling cleanly (0 ESLint warnings, 0 build errors), providing customer storefront catalog exploration, dynamic PC building, cart and multi-step checkout, customer account self-service, and a comprehensive administrative portal.

However, the existing backend implementation (`backend/app.py` and `backend/admin_api.py`) relies entirely on monolithic JSON flat-files (`productData.json`, `userData.json`, `siteData.json`, `coupons.json`, `settings.json`) that are loaded into memory and rewritten to disk as whole files on every mutating request. This architecture creates severe risks:
1. **Zero ACID Guarantees:** Concurrency race conditions, partial writes, and file corruption during simultaneous checkout operations.
2. **No Concurrency or Stock Control:** Risk of inventory overselling when multiple customers purchase the same SKU simultaneously.
3. **Security Vulnerabilities:** Customer endpoints in `app.py` lack token signature verification and authorization checks, allowing unauthenticated read/write access via arbitrary user IDs.
4. **Denormalized Structural Debt:** Categories do not exist as independent entities (derived on-the-fly from product records), while customer orders and reviews are buried as nested arrays inside user records.

To transition LUMEN Hardware to a production-ready e-commerce platform without modifying existing frontend contracts or breaking the agreed product JSON structure (`fixed` and `variable`), this report outlines a comprehensive backend architecture and relational database implementation blueprint.

### 1.2 Recommended Technology Stack

```
+---------------------------------------------------------------------------------------+
|                                RECOMMENDED TECH STACK                                 |
+---------------------------------------------------------------------------------------+
|  Component             |  Selected Technology         |  Core Justification           |
+------------------------+------------------------------+-------------------------------+
|  Database Engine       |  PostgreSQL 16+              |  ACID compliance, row-level   |
|                        |                              |  locking (SELECT FOR UPDATE), |
|                        |                              |  advanced JSONB support, GIN  |
|                        |                              |  indexes for hardware specs.  |
+------------------------+------------------------------+-------------------------------+
|  ORM & Migrations      |  SQLAlchemy 2.0 + Alembic    |  Industry standard Python ORM |
|                        |                              |  with explicit transaction    |
|                        |                              |  boundaries & migrations.     |
+------------------------+------------------------------+-------------------------------+
|  Backend Framework     |  FastAPI (or Flask 3.1 App   |  FastAPI for native async,    |
|                        |  Factory with Blueprints)    |  Pydantic v2 type safety, and |
|                        |                              |  auto-generated OpenAPI docs. |
+------------------------+------------------------------+-------------------------------+
|  Authentication        |  Firebase Admin SDK (Python) |  Cryptographic RS256 JWT      |
|                        |                              |  verification & custom claims.|
+------------------------+------------------------------+-------------------------------+
|  Caching & Rate Limit  |  Redis 7+                    |  Session cache, cart cache,   |
|                        |                              |  API rate limiting, locks.    |
+------------------------+------------------------------+-------------------------------+
|  Storage Strategy      |  Cloudflare R2 / AWS S3      |  S3-compatible object store   |
|                        |  (Local uploads in dev)      |  for product media & avatars. |
+---------------------------------------------------------------------------------------+
```

---

## 2. Current System Architecture Assessment

An exhaustive inspection of `backend/app.py` (2,548 lines), `backend/admin_api.py` (1,419 lines), and `backend/data/json/` revealed the following structural architecture and shortcomings:

```
CURRENT ARCHITECTURE (FLAT-FILE JSON STORAGE):

  [ Frontend SPA ]
         │  HTTP /api/*
         ▼
  [ Flask 3.1 Server (app.py & admin_api.py) ]
         │
         ├── Reads entire file into memory (json.load)
         ├── In-memory list/dict search and mutation
         └── Rewrites entire file to disk (json.dump)
         │
   ┌─────┴───────────────────────────────────────────────────────┐
   │                     FLAT JSON FILES                         │
   │  • productData.json (1.68 MB, 42,669 lines)                 │
   │  • userData.json    (64.5 KB, 1,856 lines)                  │
   │  • siteData.json    (18.3 KB)                               │
   │  • coupons.json     (1.7 KB)                                │
   │  • settings.json    (1.1 KB)                                │
   └─────────────────────────────────────────────────────────────┘
```

### 2.1 Critical Architectural Deficiencies

1. **Absence of Database Transactions & Concurrency Locks:**
   - On every order creation (`create_order` in `app.py`), the server loads `userData.json`, appends an order to the user's `ordersSummary` array, writes `userData.json`, then loads `productData.json`, decrements stock, and writes `productData.json`.
   - If two checkouts happen concurrently, the second `json.dump` overwrites the first, losing orders or stock updates.
   - If the server crashes between writing `userData.json` and `productData.json`, an order is created without deducting physical stock.
2. **Customer Authorization Bypass Vulnerability:**
   - In `backend/app.py`, endpoints such as `/api/users/<user_id>`, `/api/users/<user_id>/cart`, `/api/users/<user_id>/orders`, and `/api/users/<user_id>/addresses` accept any `user_id` parameter directly from the URL.
   - **Zero token verification** occurs on customer endpoints. Anyone knowing a customer's Firebase UID can read their private profile, addresses, payment references, cart, and orders.
3. **Flawed Admin Authentication Fallback:**
   - `backend/admin_api.py` includes `decode_firebase_jwt()` which performs unverified Base64 decoding of JWT payloads when `firebase_admin` is not initialized. Anyone can craft an unverified JWT with `email: admin@lumen.com` to access admin routes if the Admin SDK is unconfigured.
4. **Denormalized Structural Debt:**
   - **Categories:** There is no categories collection. `/admin/categories` scans all 42,000+ lines of `productData.json` on every call, aggregating distinct categories on the fly. `POST /admin/categories` returns a mock success message without saving anything to disk!
   - **Orders:** Orders do not exist as independent entities. They are embedded inside individual user objects in `userData.json`. To generate the admin orders table (`get_admin_orders`), the backend loops through every user, extracts their orders, and joins customer names in memory.
   - **Reviews:** Stored twice: once inside `productData.json` (`variable.review.list`) and once inside `userData.json` (`reviewsSummary`), leading to desynchronization bugs.
5. **Catalog Gaps for PC Builder:**
   - `productData.json` only contains catalog SKUs for 5 subcategories (`Processors`, `Graphics Cards`, `Motherboards`, `Memory`, `Storage`). Dedicated records for `Coolers`, `Power Supplies`, and `Cases` are absent, preventing customers from checking out full custom PC configurations.

---

## 3. Complete Feature and API Requirements

### 3.1 Authentication, RBAC & Identity Management
* **Required Capabilities:**
  * Synchronize Firebase Authentication credentials with local relational customer profiles.
  * Role-based access control (RBAC): `customer`, `admin`, `support_agent`.
  * Pre-flight account existence check (`GET /api/users/account-exists?email=...`).
  * Account creation hook (`POST /api/users`) storing profile, communication preferences, and security settings.
  * Role and claims verification endpoint (`GET /api/auth/me`).
* **Validation & Business Logic:**
  * Reject requests where the Bearer token's `sub` / `uid` does not match the URL parameter `:user_id`, unless the requester possesses `role: admin`.
  * Verify token cryptographic signatures against Google's public JWKS certificates with RS256.

### 3.2 Product Catalog, Specifications & Variant Matrix
* **Required Capabilities:**
  * Support the agreed product JSON structure with distinct `fixed` and `variable` schemas:
    * **Fixed Schema:** Product ID, shared SKU across variants, URL slug, Name, Brand array, Category, Subcategory, Media (main image and up to 3 thumbnails), Structured Specifications (card highlight chips, quick overview key-value pairs, grouped specification tables with category names and spec rows), Description (heading, paragraphs array, box contents array), Customer Assurances (warranty, guarantee, service durations), and Variant Attribute definitions (id, label, options with default indicator).
    * **Variable Schema:** Badge (text, type), Pricing (regular price, discount percentage 0–100, auto-calculated current price), Stock (physical quantity, total sold units), Variant-specific stock and price modifiers mapped by variant ID, Promotion metadata (code, text), Reviews summary (score, count, rating distribution), and FAQs.
  * Multi-faceted filtering: category, subcategory, brand, price range (`minPrice`, `maxPrice`), stock status (`in_stock`, `low_stock`, `out_of_stock`), and rating.
  * Dynamic sorting: `price_asc`, `price_desc`, `rating`, `newest`, `popular`.
  * Full-text hardware keyword search across name, brand, card specs, and SKU.
  * Related/similar products recommendation algorithm based on shared subcategory and brand.

### 3.3 Inventory & Warehouse Stock Management
* **Required Capabilities:**
  * Real-time stock level tracking per product and per variant option.
  * Atomic stock deduction upon order placement with rollback on failure.
  * Low-stock threshold alerts (`stock_quantity <= low_stock_threshold`).
  * Admin inventory adjustment endpoint (`PATCH /api/admin/inventory/:id`).

### 3.4 Cart, Wishlist & Product Comparison
* **Required Capabilities:**
  * Persistent database storage of customer cart items, selected variant configurations, and quantities.
  * Wishlist storage with one-click "Move to Cart" and "Move Cart Item to Wishlist" capabilities.
  * Real-time stock validation when viewing or updating cart quantities.
  * Post-checkout automated cart clearance (`DELETE /api/users/:user_id/cart`).

### 3.5 Checkout, Pricing Engine, Coupons & Orders
* **Required Capabilities:**
  * **Server-Side Financial Re-Calculation:** Never trust client-calculated subtotals, taxes, or discounts. The backend must independently compute unit prices, variant price modifiers, coupon discounts, shipping tiers, and taxes.
  * **Coupon Engine:** Validates coupon codes (`WELCOME10`, `LUMEN10`), discount types (`percentage` vs `fixed`), minimum spend thresholds, usage limits (`usedCount < maxUses`), and expiration dates.
  * **Shipping Rules:** Standard (৳0 / Free above threshold), Express (৳120), Priority (৳250).
  * **Taxation:** Configurable store tax rate (e.g., 5% or 8%) calculated on the discounted subtotal.
  * **Order Creation:** Atomically generates unique `orderId` (e.g. `ORD-YYYYMMDD-XXXX`), captures shipping address snapshot, delivery option snapshot, pricing snapshot, and payment method details.

### 3.6 Payment Methods & Status Management
* **Required Capabilities:**
  * Payment method support: Cash on Delivery (`cod`), Credit/Debit Card (`card`), Digital Mobile Banking (`bkash`, `nagad`).
  * PCI-DSS Compliance: Only store tokenized payment references, card brand, and `last4` digits. Never store CVV or full PANs.
  * Payment status lifecycle: `pending` -> `authorized` -> `paid` -> `failed` -> `refunded`.

### 3.7 Order Fulfillment, Tracking & Cancellation
* **Required Capabilities:**
  * Order status pipeline: `pending` -> `processing` -> `shipped` -> `delivered` -> `cancelled`.
  * Customer-facing order cancellation endpoint (`PATCH /api/users/:user_id/orders/:order_id/cancel`) for orders in `pending` status, restoring physical stock atomically.
  * Admin status updater (`PATCH /api/admin/orders/:order_id/status`) with tracking number allocation and timestamp logging.

### 3.8 Customer Reviews & Community Moderation
* **Required Capabilities:**
  * Customer review submission (`POST /api/products/:productId/reviews`) capturing star rating (1–5), review title, and review description.
  * Verified buyer flag check (verifying if user has a delivered order containing the product).
  * Admin review moderation queue (`GET /api/admin/reviews`, `PATCH /api/admin/reviews/:review_id`) to approve, reject, or delete feedback.
  * Real-time recalculation of product review score, count, and star distribution on review approval.

### 3.9 Customer Support, Ticketing & Notifications
* **Required Capabilities:**
  * Customer support ticket creation (`POST /api/user-support`) and history lookup (`GET /api/user-support?userId=...`).
  * PC Builder technical inquiry submission routed directly into the support ticketing system.
  * In-app customer notifications (`order_update`, `security_alert`, `price_drop`, `promotional`) with read/unread tracking.
  * Admin ticket management (`GET /api/admin/support`, `PATCH /api/admin/support/:ticket_id`).

### 3.10 Admin Dashboard, CMS & Store Settings
* **Required Capabilities:**
  * Dashboard analytical metrics: Total Revenue in ৳, Total Orders, Active Customers, Low Stock Alerts, and recent sales trends.
  * CMS Site Content management (`GET /api/admin/site-content`, `PUT /api/admin/site-content`) for hero carousel slides, promotional banners, and about section.
  * Store Settings management (`GET /api/admin/settings`, `PATCH /api/admin/settings`) for currency (BDT `৳`), tax rates, shipping rules, and contact information.

### 3.11 PC Builder Hardware Compatibility Engine
* **Required Capabilities:**
  * Component compatibility checking:
    * CPU socket matching Motherboard socket (`AM5`, `LGA1851`, `LGA1700`).
    * Motherboard RAM type matching Memory (`DDR5`, `DDR4`).
    * Total estimated wattage calculation vs selected Power Supply rating.
    * Physical dimension clearance (GPU length vs Chassis max GPU length).
  * Add Complete Build to Cart endpoint transferring all selected builder components into the customer's cart.

---

## 4. Database Design & Entity-Relationship Model

### 4.1 Database Technology Comparison & Recommendation

| Database Engine | ACID & Consistency | JSON / Hardware Spec Flexibility | Concurrency & Row Locking | Recommendation |
| :--- | :--- | :--- | :--- | :--- |
| **PostgreSQL 16+** | **Full ACID**; robust multi-table transactions. | **Superior (JSONB)**; binary JSON with GIN indexing for specs. | **Pessimistic row-level locking** (`SELECT FOR UPDATE`) prevents overselling. | **RECOMMENDED** |
| **MySQL 8.0** | Full ACID with InnoDB. | Basic JSON; lacks binary GIN indexing for deeply nested specs. | Row-level locking supported. | Secondary Choice |
| **MongoDB 7.0** | Document-level ACID; multi-document transactions slower. | Native document storage matches JSON structure. | Lacks relational integrity; requires application-level joins for orders/stock. | Not Recommended |
| **SQLite 3** | Full ACID (single writer). | JSON functions available. | File-level lock blocks concurrent web requests; unsuitable for web server. | Development Only |

**Final Recommendation:** **PostgreSQL 16+**. PostgreSQL provides the exact hybrid balance required by LUMEN Hardware: strict relational integrity for financial orders, payments, customers, and inventory, combined with high-performance `JSONB` for deeply nested, category-dependent hardware specifications.

---

### 4.2 Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    USERS ||--o{ ADDRESSES : owns
    USERS ||--o{ USER_PAYMENT_METHODS : saves
    USERS ||--o{ CART_ITEMS : contains
    USERS ||--o{ WISHLIST_ITEMS : saves
    USERS ||--o{ ORDERS : places
    USERS ||--o{ REVIEWS : writes
    USERS ||--o{ SUPPORT_TICKETS : opens
    USERS ||--o{ NOTIFICATIONS : receives

    CATEGORIES ||--o{ SUBCATEGORIES : divides
    CATEGORIES ||--o{ PRODUCTS : categorizes
    SUBCATEGORIES ||--o{ PRODUCTS : classifies

    PRODUCTS ||--o{ PRODUCT_VARIANTS : defines
    PRODUCT_VARIANTS ||--o{ VARIANT_OPTIONS : provides
    PRODUCTS ||--o{ INVENTORY : tracks
    PRODUCTS ||--o{ REVIEWS : receives
    PRODUCTS ||--o{ CART_ITEMS : added_to
    PRODUCTS ||--o{ WISHLIST_ITEMS : saved_to
    PRODUCTS ||--o{ ORDER_ITEMS : ordered_as

    ORDERS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--|| PAYMENTS : settled_by
    COUPONS ||--o{ ORDERS : applies_to

    USERS {
        string id PK "Firebase UID"
        string email UK
        string role "customer | admin | support"
        string account_status "active | suspended"
        string first_name
        string last_name
        string phone
        string avatar_url
        timestamp created_at
        timestamp updated_at
    }

    CATEGORIES {
        int id PK
        string name UK
        string slug UK
        string description
        string icon_url
        boolean is_active
    }

    SUBCATEGORIES {
        int id PK
        int category_id FK
        string name
        string slug UK
        boolean is_active
    }

    PRODUCTS {
        string id PK "e.g. comp-gpu-001"
        string sku UK "Shared Base SKU"
        string slug UK
        string name
        int category_id FK
        int subcategory_id FK
        jsonb brand "['ASUS', 'ROG']"
        decimal regular_price "৳ BDT"
        int discount_pct "0-100"
        int stock_quantity
        int total_sold
        string badge_text
        string badge_type
        jsonb media "mainImage, thumbnails"
        jsonb specifications "cardSpecs, quickOverview, specs"
        jsonb description "heading, paragraphs, boxContents"
        jsonb assurance "warranty, guarantee"
        boolean is_featured
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }

    PRODUCT_VARIANTS {
        string id PK "e.g. var-memory"
        string product_id FK
        string label "e.g. Unified Memory"
        int sort_order
    }

    VARIANT_OPTIONS {
        int id PK
        string variant_id FK
        string name "e.g. 64GB Unified"
        boolean is_default
        decimal price_modifier "e.g. +300.00"
        int stock_quantity
    }

    ORDERS {
        string id PK "e.g. ORD-20261122-8921"
        string user_id FK
        int coupon_id FK
        string order_status "pending | processing | shipped | delivered | cancelled"
        decimal subtotal "৳ BDT"
        decimal discount_amount "৳ BDT"
        decimal shipping_cost "৳ BDT"
        decimal tax_amount "৳ BDT"
        decimal grand_total "৳ BDT"
        jsonb shipping_address_snapshot
        jsonb delivery_method_snapshot
        timestamp order_date
        timestamp updated_at
    }

    ORDER_ITEMS {
        int id PK
        string order_id FK
        string product_id FK
        string product_name_snapshot
        string product_sku_snapshot
        decimal unit_price_snapshot
        int quantity
        decimal total_price_snapshot
        jsonb selected_variants_snapshot
    }

    PAYMENTS {
        string id PK "TXN-UUID"
        string order_id FK UK
        string payment_method "cod | card | bkash | nagad"
        string payment_status "pending | paid | failed | refunded"
        decimal amount "৳ BDT"
        string card_last4
        jsonb gateway_response
        timestamp created_at
    }

    COUPONS {
        int id PK
        string code UK
        string discount_type "percentage | fixed"
        decimal discount_value
        decimal min_spend
        int max_uses
        int used_count
        timestamp start_date
        timestamp expiry_date
        boolean is_active
    }

    REVIEWS {
        int id PK
        string product_id FK
        string user_id FK
        int rating "1-5"
        string title
        text description
        string status "pending | approved | rejected"
        boolean is_verified_purchase
        timestamp created_at
    }

    SUPPORT_TICKETS {
        string id PK "TCK-UUID"
        string user_id FK
        string topic
        string subject
        text message
        string status "open | in_progress | resolved | closed"
        string priority "low | medium | high"
        jsonb replies
        timestamp created_at
        timestamp updated_at
    }
```

---

### 4.3 Detailed Relational Schema Definition

#### Table: `users`
Represents customer and administrative accounts synchronized with Firebase Authentication.
* `id` (VARCHAR(128), PRIMARY KEY): Firebase UID.
* `email` (VARCHAR(255), UNIQUE, NOT NULL): Normalized lowercase email.
* `role` (VARCHAR(32), NOT NULL, DEFAULT `'customer'`): Values: `'customer'`, `'admin'`, `'support'`.
* `account_status` (VARCHAR(32), NOT NULL, DEFAULT `'active'`): Values: `'active'`, `'suspended'`, `'deactivated'`.
* `first_name` (VARCHAR(100), NOT NULL).
* `last_name` (VARCHAR(100), NOT NULL).
* `phone` (VARCHAR(32), NULLABLE).
* `avatar_url` (VARCHAR(512), NULLABLE).
* `created_at` (TIMESTAMP WITH TIME ZONE, DEFAULT `NOW()`).
* `updated_at` (TIMESTAMP WITH TIME ZONE, DEFAULT `NOW()`).
* **Indexes:** `idx_users_email` (BTREE), `idx_users_role` (BTREE).

#### Table: `addresses`
Multi-address customer shipping book.
* `id` (SERIAL, PRIMARY KEY).
* `user_id` (VARCHAR(128), NOT NULL, REFERENCES `users(id)` ON DELETE CASCADE).
* `type` (VARCHAR(32), DEFAULT `'Home'`): e.g. `'Home'`, `'Office'`, `'HQ'`.
* `recipient_name` (VARCHAR(150), NOT NULL).
* `street` (VARCHAR(255), NOT NULL).
* `city` (VARCHAR(100), NOT NULL).
* `state` (VARCHAR(100), NOT NULL).
* `zip` (VARCHAR(32), NOT NULL).
* `country` (VARCHAR(100), DEFAULT `'Bangladesh'`).
* `phone` (VARCHAR(32), NOT NULL).
* `is_default` (BOOLEAN, DEFAULT `FALSE`).
* **Indexes:** `idx_addresses_user` (`user_id`).

#### Table: `categories` & `subcategories`
Explicit normalized categorization hierarchy.
* **`categories`:**
  * `id` (SERIAL, PRIMARY KEY).
  * `name` (VARCHAR(100), UNIQUE, NOT NULL): e.g. `'PC Components'`.
  * `slug` (VARCHAR(100), UNIQUE, NOT NULL): e.g. `'pc-components'`.
  * `is_active` (BOOLEAN, DEFAULT `TRUE`).
* **`subcategories`:**
  * `id` (SERIAL, PRIMARY KEY).
  * `category_id` (INT, NOT NULL, REFERENCES `categories(id)` ON DELETE CASCADE).
  * `name` (VARCHAR(100), NOT NULL): e.g. `'Graphics Cards'`.
  * `slug` (VARCHAR(100), UNIQUE, NOT NULL): e.g. `'graphics-cards'`.
  * `is_active` (BOOLEAN, DEFAULT `TRUE`).
  * **Constraints:** `UNIQUE(category_id, name)`.

#### Table: `products`
The core hardware catalog entity implementing the agreed `fixed` and `variable` product model.
* `id` (VARCHAR(64), PRIMARY KEY): e.g. `'comp-gpu-001'`.
* `sku` (VARCHAR(64), UNIQUE, NOT NULL): Shared base SKU across all variant combinations.
* `slug` (VARCHAR(255), UNIQUE, NOT NULL): URL-friendly name.
* `name` (VARCHAR(255), NOT NULL): Official hardware title.
* `category_id` (INT, NOT NULL, REFERENCES `categories(id)`).
* `subcategory_id` (INT, NULLABLE, REFERENCES `subcategories(id)`).
* `brand` (JSONB, NOT NULL, DEFAULT `'[]'`): e.g. `["ASUS", "ROG"]`.
* `regular_price` (NUMERIC(12, 2), NOT NULL): Base retail price in BDT.
* `discount_pct` (INT, NOT NULL, DEFAULT `0`, CHECK (`discount_pct BETWEEN 0 AND 100`)).
* `stock_quantity` (INT, NOT NULL, DEFAULT `0`, CHECK (`stock_quantity >= 0`)).
* `total_sold` (INT, NOT NULL, DEFAULT `0`).
* `badge_text` (VARCHAR(50), NULLABLE): e.g. `'NEW'`, `'HOT'`, `'-15%'`.
* `badge_type` (VARCHAR(32), DEFAULT `'accent'`): `'accent'`, `'hot'`, `'success'`, `'warning'`.
* `media` (JSONB, NOT NULL): `{ "mainImage": "...", "thumbnails": ["...", "..."] }`.
* `specifications` (JSONB, NOT NULL): `{ "cardSpecs": [...], "quickOverview": [...], "specs": [...] }`.
* `description` (JSONB, NOT NULL): `{ "heading": "...", "paragraphs": [...], "boxContents": [...] }`.
* `assurance` (JSONB, NOT NULL, DEFAULT `'[]'`): `[{"type": "warranty", "time": "3 Years"}]`.
* `is_featured` (BOOLEAN, DEFAULT `FALSE`).
* `is_active` (BOOLEAN, DEFAULT `TRUE`).
* `created_at` (TIMESTAMP WITH TIME ZONE, DEFAULT `NOW()`).
* `updated_at` (TIMESTAMP WITH TIME ZONE, DEFAULT `NOW()`).
* **Indexes:**
  * `idx_products_sku` (BTREE, UNIQUE).
  * `idx_products_slug` (BTREE, UNIQUE).
  * `idx_products_cat_sub` (`category_id`, `subcategory_id`).
  * `idx_products_price` (`regular_price`).
  * `idx_products_specs_gin` (GIN ON `specifications`).
  * `idx_products_name_trgm` (GIN trigram search for fuzzy catalog search).

#### Tables: `product_variants` & `variant_options`
Normalizes variant attributes while enforcing the rule of a single shared product SKU.
* **`product_variants`:**
  * `id` (VARCHAR(64), PRIMARY KEY): e.g. `'var-gpu-mem'`.
  * `product_id` (VARCHAR(64), NOT NULL, REFERENCES `products(id)` ON DELETE CASCADE).
  * `label` (VARCHAR(100), NOT NULL): e.g. `'VRAM Capacity'`.
  * `sort_order` (INT, DEFAULT `0`).
* **`variant_options`:**
  * `id` (SERIAL, PRIMARY KEY).
  * `variant_id` (VARCHAR(64), NOT NULL, REFERENCES `product_variants(id)` ON DELETE CASCADE).
  * `name` (VARCHAR(100), NOT NULL): e.g. `'16GB GDDR7'`.
  * `is_default` (BOOLEAN, DEFAULT `FALSE`).
  * `price_modifier` (NUMERIC(12, 2), DEFAULT `0.00`): Price adjustment added to product `regular_price`.
  * `stock_quantity` (INT, DEFAULT `0`, CHECK (`stock_quantity >= 0`)).

#### Tables: `orders` & `order_items`
Encapsulates financial transactions with immutable historical snapshots.
* **`orders`:**
  * `id` (VARCHAR(64), PRIMARY KEY): e.g. `'ORD-20261122-8921'`.
  * `user_id` (VARCHAR(128), NOT NULL, REFERENCES `users(id)`).
  * `coupon_id` (INT, NULLABLE, REFERENCES `coupons(id)`).
  * `order_status` (VARCHAR(32), NOT NULL, DEFAULT `'pending'`): `'pending'`, `'processing'`, `'shipped'`, `'delivered'`, `'cancelled'`.
  * `subtotal` (NUMERIC(12, 2), NOT NULL).
  * `discount_amount` (NUMERIC(12, 2), DEFAULT `0.00`).
  * `shipping_cost` (NUMERIC(12, 2), DEFAULT `0.00`).
  * `tax_amount` (NUMERIC(12, 2), DEFAULT `0.00`).
  * `grand_total` (NUMERIC(12, 2), NOT NULL).
  * `shipping_address_snapshot` (JSONB, NOT NULL): Immutable copy of address at checkout.
  * `delivery_method_snapshot` (JSONB, NOT NULL): Name, price, tracking information.
  * `cancellation_reason` (TEXT, NULLABLE).
  * `order_date` (TIMESTAMP WITH TIME ZONE, DEFAULT `NOW()`).
  * `updated_at` (TIMESTAMP WITH TIME ZONE, DEFAULT `NOW()`).
  * **Indexes:** `idx_orders_user` (`user_id`), `idx_orders_status` (`order_status`), `idx_orders_date` (`order_date` DESC).
* **`order_items`:**
  * `id` (SERIAL, PRIMARY KEY).
  * `order_id` (VARCHAR(64), NOT NULL, REFERENCES `orders(id)` ON DELETE CASCADE).
  * `product_id` (VARCHAR(64), NOT NULL, REFERENCES `products(id)`).
  * `product_name_snapshot` (VARCHAR(255), NOT NULL).
  * `product_sku_snapshot` (VARCHAR(64), NOT NULL).
  * `unit_price_snapshot` (NUMERIC(12, 2), NOT NULL).
  * `quantity` (INT, NOT NULL, CHECK (`quantity > 0`)).
  * `total_price_snapshot` (NUMERIC(12, 2), NOT NULL).
  * `selected_variants_snapshot` (JSONB, DEFAULT `'[]'`): Exact variant names and price modifiers applied.

---

### 4.4 Stock Consistency & Atomic Checkout Transactions

To eliminate overselling and race conditions, order placement must be executed within a strict database transaction with row-level locking:

```sql
-- ATOMIC CHECKOUT TRANSACTION (PostgreSQL)
BEGIN;

-- 1. Lock the product row against concurrent updates
SELECT id, stock_quantity, regular_price, discount_pct 
FROM products 
WHERE id = 'comp-gpu-001' 
FOR UPDATE;

-- 2. Verify stock availability
-- If stock_quantity < requested_quantity, ROLLBACK and return 400 Out of Stock.

-- 3. Atomically decrement stock and increment sold count
UPDATE products 
SET stock_quantity = stock_quantity - 1,
    total_sold = total_sold + 1,
    updated_at = NOW()
WHERE id = 'comp-gpu-001' AND stock_quantity >= 1;

-- 4. Insert order and order items
INSERT INTO orders (id, user_id, order_status, subtotal, grand_total, ...)
VALUES ('ORD-20261122-8921', 'usr_123', 'processing', ...);

INSERT INTO order_items (order_id, product_id, quantity, unit_price_snapshot, ...)
VALUES ('ORD-20261122-8921', 'comp-gpu-001', 1, ...);

-- 5. Record payment transaction
INSERT INTO payments (id, order_id, payment_method, payment_status, amount, ...)
VALUES ('TXN-998822', 'ORD-20261122-8921', 'cod', 'pending', ...);

-- 6. Commit transaction atomically
COMMIT;
```

---

## 5. Proposed Backend Architecture & Project Structure

### 5.1 Layered Architecture Pattern

```
┌─────────────────────────────────────────────────────────────┐
│                 ROUTERS / CONTROLLERS                       │
│  - Endpoint routing, HTTP parameter parsing, status codes   │
│  - Examples: product_router.py, order_router.py             │
└──────────────────────────────┬──────────────────────────────┘
                               │ Calls
┌──────────────────────────────▼──────────────────────────────┐
│                  SERVICES (BUSINESS LOGIC)                  │
│  - Pricing calculation, coupon rules, stock verification    │
│  - Order state machine, payment gateway coordination        │
│  - Examples: checkout_service.py, catalog_service.py        │
└──────────────────────────────┬──────────────────────────────┘
                               │ Calls
┌──────────────────────────────▼──────────────────────────────┐
│               REPOSITORIES / DATA ACCESS LAYER              │
│  - SQLAlchemy queries, transaction bounds, row locks        │
│  - Examples: product_repo.py, order_repo.py                 │
└──────────────────────────────┬──────────────────────────────┘
                               │ Operates on
┌──────────────────────────────▼──────────────────────────────┐
│                      DATABASE MODELS                        │
│  - SQLAlchemy ORM Entities (Product, Order, User, etc.)     │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Proposed Directory Layout

```
backend/
├── alembic/                      # Database migration scripts
│   ├── versions/
│   └── env.py
├── app/
│   ├── __init__.py               # Application factory
│   ├── config.py                 # Pydantic BaseSettings (DB URL, Firebase credentials)
│   ├── core/
│   │   ├── database.py           # Engine & SessionLocal pool
│   │   ├── security.py           # Firebase Admin token verification & RBAC guard
│   │   └── exceptions.py         # Global error handlers
│   ├── models/                   # SQLAlchemy ORM Models
│   │   ├── user.py
│   │   ├── product.py
│   │   ├── category.py
│   │   ├── order.py
│   │   ├── coupon.py
│   │   ├── review.py
│   │   └── support.py
│   ├── schemas/                  # Pydantic Schemas / DTOs
│   │   ├── product_schema.py     # Product fixed & variable schemas
│   │   ├── order_schema.py
│   │   ├── user_schema.py
│   │   └── coupon_schema.py
│   ├── services/                 # Business Logic Services
│   │   ├── catalog_service.py
│   │   ├── cart_service.py
│   │   ├── pricing_service.py    # Server-side tax, coupon, shipping calculator
│   │   ├── order_service.py      # Checkout transaction & cancellation
│   │   └── pc_builder_service.py # Compatibility verification engine
│   ├── routers/                  # API Controllers
│   │   ├── auth.py               # /api/auth/me, account check
│   │   ├── products.py           # /api/products/*
│   │   ├── users.py              # /api/users/* (cart, wishlist, profile, addresses)
│   │   ├── orders.py             # /api/users/:id/orders/*
│   │   ├── support.py            # /api/user-support
│   │   └── admin/                # /api/admin/*
│   │       ├── dashboard.py
│   │       ├── products.py
│   │       ├── orders.py
│   │       ├── inventory.py
│   │       ├── categories.py
│   │       ├── coupons.py
│   │       └── settings.py
│   └── utils/
│       ├── formatting.py         # Currency & slug utilities
│       └── file_storage.py       # Image upload handlers
├── data/                         # Existing JSON data (source for migration)
├── tests/                        # Pytest suite
│   ├── test_pricing.py
│   ├── test_orders.py
│   └── test_rbac.py
├── alembic.ini
├── requirements.txt
└── run.py                        # Entrypoint script
```

---

## 6. Frontend–Backend Integration Matrix

Below is the verified matrix mapping every API service module in `frontend/src/api/` to its corresponding backend endpoint, payload contract, and current status:

| Module & Function | HTTP Method & Path | Auth & Role | Request Payload / Params | Response Format | Status & Action Required |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **productsApi.js**<br/>`getHomepageProducts` | `GET /api/products/homepage-products` | Public | None | `{ success: true, hero: [...], featured: [...], deals: [...] }` | **Working**; maintain exact response envelope. |
| **productsApi.js**<br/>`getShoppageProducts` | `GET /api/products/shoppage-products` | Public | Query: `category`, `subCategory`, `brand`, `minPrice`, `maxPrice`, `stock`, `sort`, `page`, `limit` | `{ success: true, products: [...], total: int, totalPages: int, page: int }` | **Working**; migrate query filters to SQL `WHERE` clauses. |
| **productsApi.js**<br/>`getProductDataById` | `GET /api/products/:id` | Public | Path: `:id` | `{ success: true, product: { fixed: {...}, variable: {...} } }` | **Working**; ensure full dual-schema is returned. |
| **productsApi.js**<br/>`getProductSimilar` | `GET /api/products/:id/similar` | Public | Path: `:id` | `{ success: true, similarProducts: [...] }` | **Working**; replace in-memory filter with SQL query. |
| **productsApi.js**<br/>`submitProductReview` | `POST /api/products/:id/reviews` | Customer | `{ userId, stars, title, description }` | `{ success: true, product: {...} }` | **Blocker BLK-03**; currently creates reviews in-memory without persistent review moderation. |
| **productsApi.js**<br/>`submitProductFAQ` | `POST /api/products/:id/faq` | Public/Customer | `{ question }` | `{ success: true, product: {...} }` | **Working** in Flask; persist to product FAQ table. |
| **usersApi.js**<br/>`checkAccountExists` | `GET /api/users/account-exists` | Public | Query: `email` | `{ success: true, exists: bool }` | **Working**; query `SELECT EXISTS` on `users.email`. |
| **usersApi.js**<br/>`createNewUser` | `POST /api/users` | Customer | `{ firebaseUid, profile: { firstName, lastName, email } }` | `{ success: true, user: {...} }` | **Working**; insert into `users` table. |
| **usersApi.js**<br/>`getUserData` | `GET /api/users/:userId` | Customer (Own UID) | Path: `:userId` | `{ success: true, user: {...} }` | **Security Flaw**; currently lacks auth check. Must verify `sub == :userId`. |
| **usersApi.js**<br/>`updateUserProfile` | `PATCH /api/users/:userId/profile` | Customer (Own UID) | `{ firstName, lastName, phone, avatarUrl }` | `{ success: true, user: {...}, profile: {...} }` | **Working**; update `users` table. |
| **usersApi.js**<br/>`getCartByUser` | `GET /api/users/:userId/cart` | Customer (Own UID) | Path: `:userId` | `{ success: true, cart: [...] }` | **Working**; migrate from user JSON array to `cart_items` table. |
| **usersApi.js**<br/>`addProductToCartlist` | `POST /api/users/:userId/cart` | Customer (Own UID) | `{ productId, quantity, variants }` | `{ success: true, cart: [...] }` | **Working**; upsert into `cart_items` table. |
| **usersApi.js**<br/>`updateCartItemQuantity`| `PATCH /api/users/:userId/cart/:productId` | Customer (Own UID) | `{ quantity }` | `{ success: true, cart: [...] }` | **Working**; update `cart_items.quantity`. |
| **usersApi.js**<br/>`removeProductFromCartlist` | `DELETE /api/users/:userId/cart/:productId` | Customer (Own UID) | Path params | `{ success: true, cart: [...] }` | **Working**; delete from `cart_items`. |
| **usersApi.js**<br/>`clearCart` | `DELETE /api/users/:userId/cart` | Customer (Own UID) | Path params | `{ success: true, message: "..." }` | **Working**; delete all user rows in `cart_items`. |
| **usersApi.js**<br/>`getWishListByUser` | `GET /api/users/:userId/wishlist` | Customer (Own UID) | Path: `:userId` | `{ success: true, wishlist: [...] }` | **Working**; query `wishlist_items` table. |
| **usersApi.js**<br/>`addProductToWishlist` | `POST /api/users/:userId/wishlist` | Customer (Own UID) | `{ productId }` | `{ success: true, wishlist: [...] }` | **Working**; insert into `wishlist_items`. |
| **usersApi.js**<br/>`removeProductFromWishlist` | `DELETE /api/users/:userId/wishlist/:productId` | Customer (Own UID) | Path params | `{ success: true, wishlist: [...] }` | **Working**; delete from `wishlist_items`. |
| **usersApi.js**<br/>`createOrder` | `POST /api/users/:userId/orders` | Customer (Own UID) | `{ items, address, delivery, cost, payment }` | `{ success: true, order: {...} }` | **Working with Flaws**; currently trusts client pricing. Must re-calculate server-side in transaction. |
| **usersApi.js**<br/>`cancelUserOrder` | `PATCH /api/users/:userId/orders/:orderId/cancel` | Customer (Own UID) | `{ reason: string }` | `{ success: true, order: {...}, message: "..." }` | **Blocker BLK-02**; endpoint was missing. Must implement status transition and inventory restocking. |
| **siteApi.js**<br/>`submitUserSupport` | `POST /api/user-support` | Public/Customer | `{ userId, userName, userEmail, topic, subject, message }` | `{ success: true, ticket: {...} }` | **Working**; insert into `support_tickets`. |
| **authApi.js**<br/>`getAuthMe` | `GET /api/auth/me` | Authenticated | None (Bearer header) | `{ success: true, authenticated: true, role: "...", isAdmin: bool, user: {...} }` | **Working**; replace fallback decode with Firebase Admin SDK verification. |
| **adminProductsApi.js**<br/>`createAdminProduct` | `POST /api/admin/products` | Admin Only | Full product payload (fixed & variable) | `{ success: true, product: {...} }` | **Working** in frontend; backend currently only saved flat fields. Must save full JSON schema to DB. |
| **adminProductsApi.js**<br/>`updateAdminProduct` | `PUT /api/admin/products/:id` | Admin Only | Full product payload (fixed & variable) | `{ success: true, product: {...} }` | **Working** in frontend; backend currently dropped variants/specs on update. Must persist full schema. |
| **adminCategoriesApi.js**<br/>`getAdminCategories` | `GET /api/admin/categories` | Admin Only | None | `{ success: true, categories: [...] }` | **Deficient**; currently scanned products dynamically. Must query `categories` table. |
| **adminOrdersApi.js**<br/>`updateAdminOrderStatus` | `PATCH /api/admin/orders/:orderId/status` | Admin Only | `{ status: "shipped", trackingNumber: "..." }` | `{ success: true, order: {...} }` | **Working**; update `orders.order_status`. |
| **adminInventoryApi.js**<br/>`updateAdminStock` | `PATCH /api/admin/inventory/:id` | Admin Only | `{ quantity: int }` | `{ success: true, inventory: {...} }` | **Working**; update `products.stock_quantity`. |
| **adminCouponsApi.js**<br/>`createAdminCoupon` | `POST /api/admin/coupons` | Admin Only | `{ code, discountType, discountValue, minSpend, maxUses, expiryDate }` | `{ success: true, coupon: {...} }` | **Working**; insert into `coupons` table. |

---

## 7. Data Migration Strategy from Existing JSON Files

A dedicated Python ETL migration script (`scripts/migrate_json_to_postgres.py`) will safely extract, transform, and load existing JSON data into PostgreSQL:

```
+-----------------------------------------------------------------------------------+
|                            ETL MIGRATION PIPELINE                                 |
+-----------------------------------------------------------------------------------+
|  1. BACKUP: Create timestamped snapshots of all JSON files in backend/data/json/  |
|  2. CATEGORIES: Extract distinct category names from productData.json -> Seed     |
|  3. PRODUCTS: Parse productData.json fixed & variable objects -> Insert products  |
|  4. VARIANTS: Extract variants array -> Populate product_variants & options       |
|  5. USERS: Extract userData.json -> Insert users, addresses, preferences          |
|  6. ORDERS: Unnest ordersSummary from each user -> Insert into orders & items     |
|  7. REVIEWS: Extract review.list from products -> Insert into reviews table       |
|  8. COUPONS: Load coupons.json -> Populate coupons table                          |
|  9. CONTENT & SETTINGS: Load siteData.json and settings.json into relational tables|
| 10. RECONCILE: Verify record counts, foreign keys, and stock consistency          |
+-----------------------------------------------------------------------------------+
```

### Migration Verification Rules:
* Verify that all 42+ existing products from `productData.json` import with zero truncated specifications.
* Reconcile customer orders: Confirm that the total orders in `orders` matches the sum of all `ordersSummary` arrays across `userData.json`.
* Seed missing PC Builder subcategories (`Coolers`, `Power Supplies`, `Cases`) with at least 3-4 initial SKUs to resolve Blocker BLK-01.

---

## 8. Security and Reliability Blueprint

1. **Cryptographic JWT Verification:**
   * Integrate Firebase Admin SDK (`firebase_admin.auth.verify_id_token(token, check_revoked=True)`).
   * Verify token signatures against Google's public certificates. Reject expired, malformed, or unverified tokens immediately with HTTP 401.
2. **Server-Side Financial Security:**
   * Never accept pricing or grand totals calculated by the browser. The backend pricing engine queries product base prices, evaluates active coupon validity, computes tax and delivery fees, and enforces the final total.
3. **PCI-DSS Compliance for Payments:**
   * Cardholder numbers, CVVs, and expiration dates must never touch persistent storage.
   * Store only gateway reference tokens, transaction IDs, card brands, and masked card identifiers (e.g. `**** **** **** 4242`).
4. **Inventory Concurrency & Overselling Prevention:**
   * Employ PostgreSQL pessimistic row locking (`SELECT stock_quantity FROM products WHERE id = :id FOR UPDATE`) within checkout transactions.
   * Ensure stock quantity can never drop below zero via database constraint: `CHECK (stock_quantity >= 0)`.
5. **Rate Limiting & Abuse Prevention:**
   * Protect sensitive endpoints (`/api/users/account-exists`, `/api/users/:id/orders`, `/api/admin/login`) with Redis-backed sliding window rate limiters (e.g., maximum 10 attempts per minute per IP).

---

## 9. Prioritized Implementation Roadmap

The backend and database transition is structured into 8 sequential phases:

```
+-----------------------------------------------------------------------------------+
|                           PHASED IMPLEMENTATION TIMELINE                          |
+-----------------------------------------------------------------------------------+
|  PHASE 1: Database Setup, Schema Migration & JSON ETL                              |
|  - Provision PostgreSQL 16 database.                                              |
|  - Configure Alembic migration environment and generate DDL tables.               |
|  - Execute migrate_json_to_postgres.py ETL pipeline.                              |
+-----------------------------------------------------------------------------------+
|  PHASE 2: Backend Foundation, Firebase Auth & RBAC                                |
|  - Initialize FastAPI / modular Flask application structure.                      |
|  - Implement Firebase Admin SDK token verification middleware.                    |
|  - Implement RBAC guards (@require_admin, @require_auth, verify_ownership).       |
|  - Connect GET /api/auth/me and account existence routes.                         |
+-----------------------------------------------------------------------------------+
|  PHASE 3: Catalog Exploration & Customer Management API                           |
|  - Build Category & Subcategory repository and endpoints.                         |
|  - Implement Product catalog queries with multi-faceted filtering & search.       |
|  - Build User Profile, Address Book, and Preferences services.                    |
+-----------------------------------------------------------------------------------+
|  PHASE 4: Cart, Wishlist, Inventory & Pricing Engine                              |
|  - Implement Cart & Wishlist persistence with variant selection.                  |
|  - Build server-side Pricing Engine (coupon validation, tax, shipping rates).     |
|  - Implement inventory threshold alerts.                                          |
+-----------------------------------------------------------------------------------+
|  PHASE 5: Orders, Checkout & Payment Integration                                  |
|  - Implement atomic checkout transaction with row-level stock locking.            |
|  - Build customer Order Cancellation endpoint (BLK-02).                           |
|  - Implement Payment status tracking (COD, Card token, Mobile Banking).           |
+-----------------------------------------------------------------------------------+
|  PHASE 6: Reviews, Support & Notification Services                                |
|  - Implement Customer Review submission (BLK-03) and verified buyer checking.     |
|  - Build Support Ticketing system and PC Builder FAQ integration.                 |
|  - Implement In-App Customer Notifications dispatcher.                            |
+-----------------------------------------------------------------------------------+
|  PHASE 7: Administrative Control Panel Integration                                |
|  - Connect Admin Dashboard analytical metrics aggregations.                       |
|  - Connect upgraded ProductForm.js (fixed & variable schema) to DB repository.    |
|  - Connect Admin Orders, Inventory, Coupons, Reviews, CMS, and Settings APIs.     |
+-----------------------------------------------------------------------------------+
|  PHASE 8: Testing, Security Hardening & Deployment Preparation                    |
|  - Execute unit and integration tests with pytest.                                |
|  - Conduct load testing on concurrent checkouts.                                  |
|  - Containerize application with Docker & docker-compose (App, Postgres, Redis).  |
|  - Configure automated database daily backup routines.                           |
+-----------------------------------------------------------------------------------+
```

---

## 10. Unresolved Design Decisions & Architectural Assumptions

1. **Base Currency Standardization:**
   * *Observation:* The frontend has been standardized to Bangladeshi Taka (`৳` / BDT). However, `settings.json` still lists `"currency": "USD"`.
   * *Decision Required:* Confirm whether the database stores prices natively in BDT (`৳`), or if it should support multi-currency conversion with BDT as the primary display currency. *(Recommendation: Store natively in BDT NUMERIC(12,2) to prevent floating-point rounding errors).*
2. **Payment Gateway Integration Mode:**
   * *Observation:* Current payment forms simulate gateway transactions locally.
   * *Decision Required:* Identify the target payment gateway for live deployment (e.g. SSLCommerz, bKash Merchant API, or Stripe) so corresponding webhook listener endpoints and signature validation secrets can be scaffolded.
3. **Product Media Hosting:**
   * *Observation:* Images currently reference local paths (`/images/...`) and external Unsplash URLs.
   * *Decision Required:* In production, should product images be served from local static storage, or migrated to an S3-compatible bucket (e.g., Cloudflare R2 / AWS S3) with an image optimization CDN?

---

**Report Finished**
