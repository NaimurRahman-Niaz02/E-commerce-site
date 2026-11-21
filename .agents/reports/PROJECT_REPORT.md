# LUMEN Hardware — Comprehensive Project Inspection & Current-State Audit Report

**Report Generated:** November 20, 2026  
**Auditor:** Antigravity Engineering Intelligence (Full-Stack Architecture & Security Audit)  
**Target Repository:** `/home/naim/WorkSpace/Projects/eCommerce/E-commerce-site`  
**Git Branch / Commit:** `main` @ `c8496115` (*build page and about*)  
**Output Document:** `PROJECT_REPORT.md`  

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Project Identity & High-Level Architecture](#2-project-identity--high-level-architecture)
3. [Codebase Composition & Metrics](#3-codebase-composition--metrics)
4. [Repository File Tree & Asset Inventory](#4-repository-file-tree--asset-inventory)
5. [Technology Stack & Dependency Health](#5-technology-stack--dependency-health)
6. [Backend Architecture & API Specification (Flask)](#6-backend-architecture--api-specification-flask)
7. [Frontend Architecture & Component Tree (React 19)](#7-frontend-architecture--component-tree-react-19)
8. [Critical Security & Vulnerability Analysis](#8-critical-security--vulnerability-analysis)
9. [Core E-Commerce Flows & Business Logic Audit](#9-core-e-commerce-flows--business-logic-audit)
10. [Data Layer, Schema Dissonance & Persistence Audit](#10-data-layer-schema-dissonance--persistence-audit)
11. [Design System, Styling & Responsive UI Review](#11-design-system-styling--responsive-ui-review)
12. [Testing, Quality Assurance & Technical Debt](#12-testing-quality-assurance--technical-debt)
13. [Admin Panel Readiness Assessment](#13-admin-panel-readiness-assessment)
14. [Feature Completion Scorecard](#14-feature-completion-scorecard)
15. [Prioritized Remediation Roadmap](#15-prioritized-remediation-roadmap)

---

## 1. Executive Summary

### 1.1 Overall Health Verdict: **FUNCTIONAL PROTOTYPE — NOT PRODUCTION READY (64/100)**

**LUMEN Hardware** is a custom full-stack e-commerce web platform engineered for high-performance computer hardware, custom desktop PC configuration, and boutique computing peripherals. 

The client-facing frontend displays high aesthetic quality: a modern Navy/White/Indigo design language, custom SVG typography and iconography, dynamic hardware specification filters, a 3-step checkout flow, a responsive side-by-side hardware comparison engine, and a multi-stage PC configurator.

However, an exhaustive line-by-line inspection of the underlying application reveals **severe architectural vulnerabilities, broken core purchasing pathways, and missing authentication controls**. Building an administrative dashboard or deploying the system to public traffic in its current state would create immediate security exposures and critical operational failures.

### 1.2 Executive Findings Dashboard

| Dimension | Rating | Primary Status & Findings |
| :--- | :---: | :--- |
| **Security & Auth** | 🔴 **CRITICAL (P0)** | Backend has **zero** token authentication; all `/api/users/<user_id>/*` endpoints are wide open (IDOR). Plaintext passwords saved in browser `localStorage` during registration. Social logins (Google/Facebook) fail due to empty form validation check. Password reset link targets dead port/URL. |
| **Purchasing & Orders** | 🔴 **BROKEN (P1)** | Completing an order **never clears the user's cart** and **never decrements product inventory**. Adding PC builds to cart silently drops coolers, PSUs, and cases due to catalog omissions. Guest users cannot add items to cart or wishlist (crashes with 404). Cart tax is hardcoded to $0.00 while checkout charges 8%. Applied coupon discounts in review are wiped to $0 during payment. |
| **API & Data Layer** | 🟡 **FRAGILE (P1)** | Persistence relies exclusively on 4 flat JSON files with atomic rename but **no concurrency locking** (prone to lost updates). 3 incompatible product schemas exist across backend endpoints. Hardcoded `http://localhost:5000` URLs with no environment variables. |
| **Navigation & UI** | 🔴 **DEFECTIVE (P1)** | Mobile hamburger button has **no click handler**; `MobileDrawer.js` exists but is completely orphaned. Footer contains dead static HTML links (`pages/products.html`). Wishlist and cart header badges are hardcoded to `display: none; 0`. |
| **Performance** | 🟡 **POOR (P2)** | Product cards suffer from an **N+1 network waterfall**: mounting 30 cards triggers 30 simultaneous full-user profile requests to verify wishlist/cart status. Zero route-level code splitting (`React.lazy`). |
| **Automated Testing** | 🔴 **ZERO (P0)** | 0 unit tests, 0 integration tests, 0 end-to-end tests across the entire repository. |

---

## 2. Project Identity & High-Level Architecture

### 2.1 Project Profile

- **Brand:** LUMEN Hardware Technologies Inc.
- **Product Domain:** High-end desktop computing (GPUs, CPUs, Motherboards, RAM, NVMe SSDs, Laptops, Displays, Custom Keyboards).
- **Frontend Target:** Single-Page Application (SPA) built with React 19 and React Router v7.
- **Backend Target:** RESTful API service built with Python 3.10 and Flask 3.1.
- **Authentication Service:** Firebase Authentication (Email/Password, Email Link Passwordless, Google OAuth, Facebook OAuth).
- **Data Persistence:** Local JSON flat files (`backend/data/json/`).

### 2.2 System Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                                 CLIENT TIER                                       |
|                                                                                   |
|  +-----------------------------------------------------------------------------+  |
|  |                           React 19 Single Page App                          |  |
|  |                                                                             |  |
|  |  +-------------------+  +-------------------+  +-------------------------+  |  |
|  |  |   AuthProvider    |  |  CheckoutContext  |  |     CompareContext      |  |  |
|  |  | (Firebase Client) |  |  (sessionStorage) |  |      (localStorage)     |  |  |
|  |  +-------------------+  +-------------------+  +-------------------------+  |  |
|  |                                                                             |  |
|  |  [Pages]: Home | Shop | Details | Compare | BuildPC | Cart | Checkout | Account|
|  +---------------------------------------+-------------------------------------+  |
+------------------------------------------|----------------------------------------+
                                           | HTTP / JSON (CORS Enabled)
                                           | Hardcoded: http://localhost:5000/api
                                           v
+-----------------------------------------------------------------------------------+
|                                 SERVER TIER                                       |
|                                                                                   |
|  +-----------------------------------------------------------------------------+  |
|  |                     Flask 3.1 Monolith (backend/app.py)                     |  |
|  |                                                                             |  |
|  |  [Endpoints]:                                                               |  |
|  |  - /api/products/*       (Catalog, Details, Reviews, FAQs, Filters)         |  |
|  |  - /api/users/<id>/*     (Profiles, Cart, Wishlist, Addresses, Orders)     |  |
|  |  - /api/site-data/*      (Hero slides, Auth banners, About section)         |  |
|  |  - /api/user-support     (Customer service ticket submission)               |  |
|  |                                                                             |  |
|  |  [Security Status]: ZERO Authentication Headers / Token Verification        |  |
|  +---------------------------------------+-------------------------------------+  |
+------------------------------------------|----------------------------------------+
                                           | Python File I/O (.tmp rename)
                                           v
+-----------------------------------------------------------------------------------+
|                              PERSISTENCE TIER                                     |
|                                                                                   |
|  +----------------------+ +----------------------+ +---------------------------+  |
|  |  productData.json    | |    userData.json     | |       siteData.json       |  |
|  | (203 product records)| |  (13 user profiles,  | |   (Banners, hero slides,  |  |
|  | (8 categories)       | |   carts, addresses)  | |    support tickets)       |  |
|  +----------------------+ +----------------------+ +---------------------------+  |
|  |  db.json (Unused legacy json-server file, 291 KB)                           |  |
|  +-----------------------------------------------------------------------------+  |
+-----------------------------------------------------------------------------------+
```

---

## 3. Codebase Composition & Metrics

### 3.1 Lines of Code & Language Breakdown

A comprehensive line-count scan of active project files (excluding `node_modules`, `.git`, `venv`, and build artifacts) yields the following metrics:

| Language / Format | File Count | Total Lines of Code | Description / Primary Usage |
| :--- | :---: | :---: | :--- |
| **JSON (`.json`)** | 7 | 72,336 | Product catalog (51K lines), user data, site banners, package locks |
| **CSS (`.css`)** | 87 | 35,763 | Global tokens, reset styles, component stylesheets |
| **JavaScript (`.js`)** | 115 | 24,677 | React components, API manager, contexts, icons, PC builder data |
| **HTML (`.html`)** | 45 | 20,248 | Static prototype mockups (`frontend/design/`), CRA template |
| **Python (`.py`)** | 3 | 4,390 | Flask server (`backend/app.py`: 2,434 lines), scratch utility scripts |
| **Markdown (`.md`)** | 3 | 1,803 | Project audit reports and documentation |
| **Text (`.txt`)** | 6 | 1,517 | Scratch notes, requirements specifications |
| **SVG (`.svg`)** | 2 | 8 | Vector assets |
| **Images (`.jpeg`)**| 5 | N/A (Binary) | Marketing banners (`backend/data/images/banners/`) |
| **TOTAL** | **266** | **160,742** | Complete Project Source Footprint |

### 3.2 Volume Distribution by Subsystem

- **Frontend Active Source (`frontend/src/`):** 92 JS files, 76 CSS files (~48,500 lines)
- **Frontend Design Prototypes (`frontend/design/`):** 60+ static HTML, JS, and CSS files (~32,000 lines)
- **Backend Application (`backend/`):** 1 Python service, 4 JSON data files (~74,500 lines)

---

## 4. Repository File Tree & Asset Inventory

```
E-commerce-site/
├── .agents/                                # Workspace agent guidance
│   └── rules/
│       └── completion.md                   # Rule requiring bold task finished marker
├── backend/                                # Flask Backend Service
│   ├── app.py                              # Monolithic Flask server (2,434 lines, 38 endpoints)
│   ├── requirements.txt                    # Python package manifest
│   ├── data/
│   │   ├── images/
│   │   │   └── banners/                    # 5 promotional banner JPG files
│   │   ├── json/
│   │   │   ├── productData.json            # Primary catalog (203 products, 51K+ lines)
│   │   │   ├── userData.json               # 13 user accounts (orders, carts, addresses)
│   │   │   ├── siteData.json               # Marketing slides, auth banners, support tickets
│   │   │   └── db.json                     # UNUSED legacy prototype mock data (291 KB)
│   │   └── manageDataset.js                # EMPTY 0-byte utility file
│   └── venv/                               # Python 3.10 virtual environment
├── frontend/                               # React Frontend Application
│   ├── package.json                        # Dependencies, scripts (Named: "project_1")
│   ├── package-lock.json                   # Dependency lockfile
│   ├── public/                             # Public static assets
│   │   ├── index.html                      # HTML5 root template
│   │   └── icon.svg                        # Brand favicon
│   ├── build/                              # Production build bundle (generated)
│   ├── design/                             # LEGACY STATIC PROTOTYPE (Dead Code, ~60 files)
│   │   ├── admin/                          # 10 static HTML mockups for future Admin Portal
│   │   ├── css/                            # Prototype stylesheets
│   │   ├── Extra/                          # Unused asset drafts
│   │   ├── js/                             # Prototype vanilla scripts
│   │   ├── pages/                          # Static customer-facing HTML pages
│   │   └── scratch/                        # Prototype update scripts
│   └── src/                                # Active React Application Source
│       ├── api/
│       │   └── apiManager.js               # Centralized fetch client (625 lines)
│       ├── assets/
│       │   ├── icons/icons.js              # Inline SVG icon library
│       │   └── style/
│       │       ├── global.css              # Design tokens, variables & reset (281 lines)
│       │       └── common.css              # Shared button, card, layout styles (2,007 lines)
│       ├── components/
│       │   ├── Common/                     # Shared UI components
│       │   │   ├── AnnouncementBar/        # Promo banner (commented out in App.js)
│       │   │   ├── BreadcrumbNavigation/   # Reusable route breadcrumb
│       │   │   └── Functions.js            # Utility helpers (slug generation, price formatting)
│       │   └── UserEnd/                    # Customer-Facing Functional Modules
│       │       ├── About/                  # 8 modular components + content file
│       │       ├── Account/                # Customer portal (10 sub-views)
│       │       ├── Authentication/         # Auth provider, auth service, 5 view routes
│       │       ├── Blogs/                  # Orphaned blog page (commented out)
│       │       ├── BuildPC/                # Multi-stage custom PC builder
│       │       ├── Cart/                   # Shopping cart page
│       │       ├── Compare/                # Side-by-side hardware comparison
│       │       ├── Events/                 # Orphaned events page (commented out)
│       │       ├── Footer/                 # Main site footer (broken HTML links)
│       │       ├── HomePage/               # 24 components (9 active, 15 orphaned)
│       │       ├── MobileDrawer/           # Orphaned mobile drawer (never imported)
│       │       ├── Navbar/                 # Main navigation bar
│       │       ├── NavbarMegaMenu/         # Multi-column category dropdown
│       │       ├── ProductCard/            # Universal product card component
│       │       ├── ProductDetails/         # Product view with variants & tabs
│       │       ├── ProductPurchase/        # 3-step checkout & order confirmation
│       │       ├── Shop/                   # Catalog with multi-filter sidebar
│       │       ├── Special/                # Orphaned specials page (commented out)
│       │       ├── TempPage/               # Debug testing route
│       │       └── WishList/               # User wishlist manager
│       ├── context/
│       │   └── CompareContext.js           # Context for hardware comparison state
│       ├── data/
│       │   └── bangladeshDistricts.js      # District array for delivery dropdown
│       ├── Firebase/
│       │   └── firebase.config.js          # Hardcoded Firebase configuration
│       ├── App.js                          # Root routing table
│       ├── App.css
│       ├── index.js                        # React entry point
│       └── index.css
├── scratch/
│   └── fix_site_data.py                    # Data formatting scratch script
├── test.txt                                # 0-byte empty file in project root
├── PROJECT_ANALYSIS_REPORT.md              # Historical audit report (Sep 2026)
├── USER_END_READINESS_AUDIT.md             # Readiness audit report (Nov 8, 2026)
└── PROJECT_REPORT.md                       # Current Complete Inspection Report (This file)
```

---

## 5. Technology Stack & Dependency Health

### 5.1 Stack Versions & Verification

| Layer | Declared Package | Verified Version | Runtime Status | Health Assessment |
| :--- | :--- | :--- | :---: | :--- |
| **Frontend Framework** | `react` | `19.2.8` | Verified | Modern React 19 concurrent features |
| **DOM Renderer** | `react-dom` | `19.2.8` | Verified | React 19 client DOM |
| **Client Router** | `react-router-dom` | `7.18.3` | Verified | React Router v7 data routing architecture |
| **Build Pipeline** | `react-scripts` | `5.0.1` | Verified | CRA Webpack 5 pipeline; compiles cleanly |
| **Auth Client** | `firebase` | `12.18.0` | Verified | Modern modular Firebase SDK v12 |
| **Backend Runtime** | Python | `3.10.12` | Verified | Linux standard runtime |
| **Backend Framework** | `Flask` | `3.1.3` | Verified | Flask 3.1 synchronous WSGI server |
| **CORS Middleware** | `flask-cors` | `6.0.5` | Verified | Enables cross-origin requests |
| **HTTP Server Engine** | `Werkzeug` | `3.1.8` | Verified | WSGI utility library |
| **Template Engine** | `Jinja2` | `3.1.6` | Verified | Flask dependency (unused directly) |

### 5.2 Dependency Bloat & Manifest Defects

1. **Dead Weight: FontAwesome Packages (`@fortawesome/*`)**
   - The frontend `package.json` installs 5 FontAwesome packages:
     - `@fortawesome/fontawesome-svg-core: ^7.3.1`
     - `@fortawesome/free-brands-svg-icons: ^7.3.1`
     - `@fortawesome/free-regular-svg-icons: ^7.3.1`
     - `@fortawesome/free-solid-svg-icons: ^7.3.1`
     - `@fortawesome/react-fontawesome: ^3.5.0`
   - **Verification:** An AST scan across `frontend/src/` demonstrates that **zero components import or use FontAwesome**. All 80+ icons across the application are custom inline SVG functional components defined in `frontend/src/assets/icons/icons.js`. These packages bloat `node_modules` by several megabytes with zero runtime value.

2. **Crashing Script: `json-server`**
   - `package.json` includes `"server": "json-server ./src/FakeData/db.json --port 3001"`.
   - **Verification:** The path `./src/FakeData/db.json` does not exist in the repository. Running `npm run server` crashes immediately with `ENOENT`.

3. **Missing Critical Dependencies**
   - `backend/requirements.txt` lacks `firebase-admin` (required to decode and verify JWT ID tokens).
   - Lacks `pytest` or `unittest-xml-reporting` for backend automated test suites.

---

## 6. Backend Architecture & API Specification (Flask)

### 6.1 Architectural Structure

The backend consists of a single monolithic script: `backend/app.py` (2,434 lines of code). It defines **38 endpoints** handling products, user data, site banners, and support tickets.

```
+-------------------------------------------------------------------------------+
|                       backend/app.py (2,434 Lines)                            |
+-------------------------------------------------------------------------------+
|  - Imports & Flask Initialization (CORS enabled)                              |
|  - File Path Resolvers (Pathlib references to data/json/)                     |
|  - Atomic JSON File Loaders & Writers (save_json with .tmp rename)            |
|  - Helper Serializers: get_card_product, get_details_product                   |
|  - 38 API Endpoint Handlers (GET, POST, PATCH, PUT, DELETE)                    |
|  - Flask Development Server Runner (port 5000, debug=True)                    |
+-------------------------------------------------------------------------------+
```

### 6.2 Complete REST API Endpoint Directory

#### Product Catalog Endpoints
| HTTP Method | Route Endpoint | Purpose | Query / Body Params | Response Structure |
| :---: | :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check | None | `{"status": "ok", "service": "ecommerce-backend"}` |
| `GET` | `/images/<path:filename>` | Serve static banners | URL path | Static file stream |
| `GET` | `/api/products` | Get all raw products | None | Full array of 203 raw JSON product objects |
| `GET` | `/api/products/<product_id>` | Detailed product view | URL param | Enriched product with variants, tabs, review breakdown |
| `GET` | `/api/products/homepage-products` | Homepage featured sets | None | Curated sets: `group1` (8 items), `group2` (8 items) |
| `GET` | `/api/products/shoppage-products` | Full shop listing | None | 203 card-serialized product objects |
| `GET` | `/api/products/<id>/similar` | Category-matched items | URL param | Up to 4 products matching category/brand |
| `POST` | `/api/products/<id>/reviews` | Submit product review | `userId`, `stars`, `title`, `description` | Appends review to product, updates score |
| `POST` | `/api/products/<id>/faq` | Post technical question | `question`, `askedBy` | Appends FAQ question to product |

#### User & Customer Account Endpoints (ALL UNPROTECTED — ZERO TOKEN VALIDATION)
| HTTP Method | Route Endpoint | Purpose | Payload Requirements | Data Modified |
| :---: | :--- | :--- | :--- | :--- |
| `GET` | `/api/users/account-exists` | Verify email existence | `?email=...` | None (returns `{"exists": bool}`) |
| `POST` | `/api/users` | Create customer profile | `firebaseUid`, `profile: {firstName, lastName, email}` | Creates new object in `userData.json` |
| `GET` | `/api/users/<user_id>` | Full user document | None | Returns profile, addresses, orders, cart |
| `PATCH/PUT` | `/api/users/<user_id>/profile` | Update profile info | `firstName`, `lastName`, `phone`, `avatarUrl` | Updates user profile fields |
| `GET` | `/api/users/<user_id>/wishlist-cart-status/<product_id>` | Check item status | URL params | `{"wishlistStatus": bool, "cartStatus": bool}` |
| `GET` | `/api/users/<user_id>/wishlist` | Fetch user wishlist | None | Array of full product objects |
| `POST` | `/api/users/<user_id>/wishlist` | Add item to wishlist | `{"productId": "..."}` | Appends `productId` to `user.wishlist` |
| `DELETE` | `/api/users/<user_id>/wishlist/<product_id>` | Remove from wishlist | URL param | Deletes `productId` from `user.wishlist` |
| `POST` | `/api/users/<user_id>/wishlist/move-to-cart` | Transfer wishlist to cart | None | Copies wishlist items to cart, empties wishlist |
| `DELETE` | `/api/users/<user_id>/wishlist` | Clear entire wishlist | None | Sets `user.wishlist = []` |
| `GET` | `/api/users/<user_id>/cart` | Fetch user cart | None | Array of enriched cart items with quantities |
| `POST` | `/api/users/<user_id>/cart` | Add product to cart | `{"productId": "...", "quantity": 1, "variant": []}` | Appends or increments item in `cartList` |
| `PATCH` | `/api/users/<user_id>/cart/<product_id>` | Modify item quantity | `{"quantity": 3}` | Updates quantity for item in `cartList` |
| `DELETE` | `/api/users/<user_id>/cart/<product_id>` | Remove cart item | URL param | Deletes item from `cartList` |
| `POST` | `/api/users/<user_id>/cart/<id>/move-to-wishlist` | Move cart item to wishlist | URL param | Removes from cart, appends to wishlist |
| `DELETE` | `/api/users/<user_id>/cart` | Clear entire cart | None | Sets `user.cartList = []` |
| `GET` | `/api/users/<user_id>/addresses` | List saved addresses | None | Array of saved customer addresses |
| `POST` | `/api/users/<user_id>/addresses` | Add shipping address | Address object | Generates ID, appends to `user.addresses` |
| `PATCH/PUT` | `/api/users/<user_id>/addresses/<address_id>` | Update shipping address | Address object | Modifies target address fields |
| `PATCH` | `/api/users/<user_id>/addresses/<address_id>/default` | Set default address | URL param | Sets default flag, clears others |
| `DELETE` | `/api/users/<user_id>/addresses/<address_id>` | Remove saved address | URL param | Deletes address from array |
| `GET` | `/api/users/<user_id>/payment-methods` | List payment methods | None | Array of stored payment methods |
| `POST` | `/api/users/<user_id>/payment-methods` | Add payment card | Payment method object | Generates ID, appends to `paymentMethods` |
| `PATCH` | `/api/users/<user_id>/payment-methods/<id>/default` | Set default card | URL param | Sets default flag, clears others |
| `DELETE` | `/api/users/<user_id>/payment-methods/<id>` | Remove card | URL param | Deletes payment method |
| `PATCH/PUT` | `/api/users/<user_id>/notifications` | Update notification pref | `{"preferences": {...}}` or `{"markAllAsRead": bool}` | Modifies notification settings |
| `POST` | `/api/users/<user_id>/orders` | Create customer order | `items`, `address`, `delivery`, `cost`, `payment` | Appends order to `user.ordersSummary` |

#### Site Content & Support Endpoints
| HTTP Method | Route Endpoint | Purpose | Response Structure |
| :---: | :--- | :--- | :--- |
| `GET` | `/api/site-data` | Complete site metadata | Returns banners, support, hero slides, about section |
| `GET` | `/api/site-data/auth-banners` | Authentication carousel slides | Array of 5 marketing slides with badges & copy |
| `GET` | `/api/site-data/hero-slides` | Homepage hero carousel slides | Array of 4 hardware showcase slides |
| `GET` | `/api/site-data/about` | About section statistics | Brand statistics, lab specs, core values |
| `POST` | `/api/user-support` | Submit support ticket | Appends ticket to `siteData.json["userSupport"]` |
| `GET` | `/api/user-support` | Query support tickets | Filtered tickets matching `?userId=...` |

### 6.3 Concurrency & File System Race Conditions

The data persistence layer relies on `save_json(file_path, data)`:
```python
def save_json(file_path, data):
    try:
        temp_file = file_path.with_suffix(".tmp")
        with open(temp_file, "w", encoding="utf-8") as file:
            json.dump(data, file, indent=4, ensure_ascii=False)
        temp_file.replace(file_path)
        return True
    except Exception:
        return False
```
**Critical Risk:** While writing to a `.tmp` file and renaming it via `replace()` is atomic at the filesystem inode level on POSIX operating systems, it **does not provide application-level concurrency control or file locking**:
1. Request A reads `userData.json` (User 1 updating cart).
2. Request B reads `userData.json` (User 2 placing an order).
3. Request A updates its in-memory list and writes back to `userData.json`.
4. Request B updates its in-memory list and writes back to `userData.json`, completely clobbering and wiping Request A's cart changes (**Lost Update Anomaly**).

---

## 7. Frontend Architecture & Component Tree (React 19)

### 7.1 Router & Page Structure (`App.js`)

The application router uses React Router DOM v7 with a structured layout hierarchy:

```
<AuthProvider>
  <CheckoutProvider>
    <CompareProvider>
      <BrowserRouter>
        <Routes>
          {/* Authentication Sub-Router */}
          <Route path="/authentication/*" element={<AuthLayout />}>
            ├── /signin                -> SignIn
            ├── /create-new-account    -> SignUp
            ├── /forgot-password       -> ForgetPassword
            ├── /reset-password        -> ResetPassword
            └── /verify-email          -> VerifyEmail
          </Route>

          {/* Customer Storefront Layout (UserLayOut: Navbar + Outlet + Footer) */}
          <Route element={<UserLayOut />}>
            ├── /                      -> Home
            ├── /home                  -> Home
            ├── /shop                  -> Shop
            ├── /compare               -> Compare
            ├── /buildpc               -> BuildPC
            ├── /about                 -> About
            ├── /product-details/:productId              -> ProductDetails
            ├── /product-details/:productId/:productName -> ProductDetails
            ├── /temppage              -> TempPage (Debug scratch route)
            │
            {/* Protected Customer Routes (Requires Auth) */}
            └── <ProtectedRoute>
                ├── /wishlist            -> WishList
                ├── /cart                -> Cart
                ├── /account/*           -> Account (Dashboard, Orders, Addresses, etc.)
                ├── /product-delivery    -> CheckOutDelivery (Step 1)
                ├── /product-review      -> CheckOutReview (Step 2)
                ├── /product-payment     -> CheckOutPayment (Step 3)
                └── /order-confirmation  -> OrderConfirmation
            </ProtectedRoute>
          </Route>
        </Routes>
      </BrowserRouter>
    </CompareProvider>
  </CheckoutProvider>
</AuthProvider>
```

### 7.2 Context Providers & State Hierarchy

1. **`AuthProvider` (`frontend/src/components/UserEnd/Authentication/Core/AuthProvider.js`):**
   - Subscribes to Firebase `onAuthStateChanged`.
   - Caches active user object in `sessionStorage` under key `authUser`.
   - Exposes `{ user, userId, loading }`.
2. **`CheckoutProvider` (`frontend/src/components/UserEnd/ProductPurchase/CheckoutContext/CheckoutContext.js`):**
   - Manages checkout state across the 3 checkout steps.
   - Synchronizes with `sessionStorage` under key `checkoutData`.
   - State holds: `{ source: '', checkoutItems: [], address: null, delivery: null }`.
   - **Flaw:** Does not store discounts, coupons, or tax rates.
3. **`CompareProvider` (`frontend/src/context/CompareContext.js`):**
   - Manages side-by-side hardware comparison state.
   - Persists up to 4 items in `localStorage` under key `lumen_hardware_compare`.
   - Handles category conflict detection modal.

### 7.3 Frontend Production Build & Bundle Metrics

A complete execution of `npm run build` in `frontend/` produces:
- **Build Outcome:** Successful (Exit Code 0).
- **JavaScript Bundle:** `main.d69ebb9d.js` — **197.54 kB** (gzipped).
- **CSS Bundle:** `main.caec97c2.css` — **48.1 kB** (gzipped).
- **Total Production Payload:** **~245.6 kB** (gzipped).

#### ESLint Warnings Emitted During Build:
```
[eslint] 
src/App.js:
  - 'AnnouncementBar', 'Special', 'Blogs', 'Events' defined but never used
src/components/UserEnd/Account/Account.js:
  - 'error' assigned a value but never used
src/components/UserEnd/Account/HelpSupport/HelpSupport.js:
  - 'isLoadingTickets' assigned a value but never used
src/components/UserEnd/Account/MyOrders/MyOrders.js:
  - Lines 57, 67, 133: 'orders' logical expression creates unstable dependencies for useEffect & useMemo
src/components/UserEnd/Authentication/Pages/VerifyEmail/VerifyEmail.js:
  - 'useNavigate' defined but never used
src/components/UserEnd/HomePage/Home.js:
  - 'HomeFlashDeal', 'HomeTopRated', 'HomeEvents', 'HomeRecommand', 'HomeBlogs', 'HomeReview', 'HomeNewsletter', 'HomeNew' defined but never used
src/components/UserEnd/HomePage/HomeProductsList/HomeProductsList.js:
  - 'HomeInlineCompare', 'loading', 'setLoading', 'error', 'setError' defined but never used
src/components/UserEnd/ProductPurchase/CheckOutPayment/CheckOutPayment.js:
  - Line 68: 'checkoutItems' logical expression creates unstable useEffect dependency
src/components/UserEnd/ProductPurchase/CheckOutReview/CheckOutReview.js:
  - Line 62: 'checkoutItems' unstable useEffect dependency
  - Line 84: React Hook useMemo has a missing dependency: 'getItemUnitPrice'
```

---

## 8. Critical Security & Vulnerability Analysis

```
+========================================================================================+
| ID     | SEVERITY | VULNERABILITY SUMMARY                                | AFFECTED COMPONENT  |
+========================================================================================+
| SEC-01 | P0 CRIT  | Plaintext Password in Browser LocalStorage           | SignUp.js           |
| SEC-02 | P0 CRIT  | Zero Authentication / IDOR on all Backend API Routes | backend/app.py      |
| SEC-03 | P0 CRIT  | Passwordless Verification Flow Cross-Device Crash     | VerifyEmail.js      |
| SEC-04 | P1 HIGH  | Social OAuth Lockout via Form Validation Pre-Check   | SignIn.js           |
| SEC-05 | P1 HIGH  | Dead Port / Non-Existent Password Reset Callback URL | AuthService.js      |
| SEC-06 | P1 HIGH  | Hardcoded Localhost API Base URLs & Public Keys      | apiManager / Config |
| SEC-07 | P1 HIGH  | User Enumeration Endpoint                            | app.py / SignIn.js  |
+========================================================================================+
```

### 8.1 Detailed Vulnerability Breakdowns

#### SEC-01 [P0 Critical]: User Plaintext Passwords Saved in Browser `localStorage`
- **Location:** `frontend/src/components/UserEnd/Authentication/Pages/SignUp/SignUp.js` (Line 106)
- **Vulnerable Code:**
  ```javascript
  localStorage.setItem('pendingSignupInfo', JSON.stringify({ firstName, lastName, email, password }));
  ```
- **Exploitation Vector:** Any third-party script, Cross-Site Scripting (XSS) flaw, or malicious browser extension running in the user's browser can read `localStorage.getItem('pendingSignupInfo')` and exfiltrate the user's unhashed, plaintext master password.
- **Remediation:** Remove password persistence in `localStorage`. Transition account creation to standard Firebase `createUserWithEmailAndPassword(auth, email, password)` on form submit.

#### SEC-02 [P0 Critical]: Complete Absence of Backend Authentication (Universal IDOR)
- **Location:** `backend/app.py` (Lines 795–2150)
- **Vulnerable Code:**
  ```python
  @app.get("/api/users/<user_id>")
  def get_user_data(user_id):
      users = get_users()
      user = find_user(users, user_id)
      return jsonify(user)
  ```
- **Exploitation Vector:** None of the user endpoints check an `Authorization` header, session cookie, or Firebase ID token. Any external client can execute `GET /api/users/<victim_user_id>` to harvest full customer profiles, home addresses, phone numbers, and past purchase records. An attacker can execute `POST /api/users/<victim_user_id>/orders` to forge fraudulent orders, or `DELETE /api/users/<victim_user_id>/addresses/<id>` to delete customer addresses.
- **Remediation:** Install `firebase-admin` in Python. Create a `@require_auth` decorator that decodes `Authorization: Bearer <id_token>` and rejects any request where `token.uid != user_id`.

#### SEC-03 [P0 Critical]: Unhandled Null Dereference on Cross-Device Verification
- **Location:** `frontend/src/components/UserEnd/Authentication/Pages/VerifyEmail/VerifyEmail.js` (Line 80)
- **Vulnerable Code:**
  ```javascript
  const pendingSignupRaw = localStorage.getItem('pendingSignupInfo');
  ...
  const newUserData = {
      profile: {
          firstName: pendingSignupInfo.firstName, // CRASHES if pendingSignupInfo is null
          lastName: pendingSignupInfo.lastName,
          email: pendingSignupInfo.email
      },
      firebaseUid: firebaseUser.uid
  };
  ```
- **Exploitation Vector:** If a customer registers on a desktop computer and clicks the verification email link on their smartphone (or in a private browsing window), `localStorage.getItem('pendingSignupInfo')` is `null`. Accessing `pendingSignupInfo.firstName` throws an uncaught `TypeError: Cannot read properties of null`, breaking the registration process and leaving the account in an orphaned state.

#### SEC-04 [P1 High]: Social OAuth Logins Blocked by Pre-Check Form Gate
- **Location:** `frontend/src/components/UserEnd/Authentication/Pages/SignIn/SignIn.js` (Lines 25–35)
- **Vulnerable Code:**
  ```javascript
  const handleLogin = async (method) => {
      setError('');
      setLoading(method);

      const resultExist = await checkAccountExists(email); // email is "" when clicking Social Login
      if (!resultExist.success || !resultExist.exists) {
          setError('No account exists with this email.');
          setLoading(false);
          return;
      }

      const result = await login({ method, email, password });
  ```
- **Exploitation Vector:** When a user clicks "Continue with Google" or "Continue with Facebook", the form `email` state is empty. `checkAccountExists("")` runs, fails, and displays *"No account exists with this email"*, completely preventing the OAuth popup from opening.

#### SEC-05 [P1 High]: Dead Password Reset Redirect URL
- **Location:** `frontend/src/components/UserEnd/Authentication/Core/AuthService.js` (Line 227)
- **Vulnerable Code:**
  ```javascript
  const actionCodeSettings = {
      url: 'http://localhost:3000/reset-password',
      handleCodeInApp: false
  };
  ```
- **Exploitation Vector:** The application's reset password route is `/authentication/reset-password`. Directing users to `http://localhost:3000/reset-password` produces a 404 Not Found error upon clicking the reset link sent by Firebase.

---

## 9. Core E-Commerce Flows & Business Logic Audit

### 9.1 Flow-by-Flow Status Summary

```
[Catalog Discovery] ----> [Product Details] ----> [Shopping Cart] ----> [3-Step Checkout] ----> [Confirmation]
        |                        |                       |                     |                       |
        v                        v                       v                     v                       v
  ✅ 203 Products          ✅ Variants OK         🔴 Guest Add Fails    🔴 Coupon Dropped      🔴 Cart Not Cleared
  ✅ Multi-filtering       🔴 Guest Fails         🔴 Tax is $0.00       🔴 Tax Jumps to 8%     🔴 Stock Not Deducted
  ✅ Responsive Grid       ✅ Reviews Work        🔴 Static Coupon      ✅ Order Saved         ✅ Summary Renders
```

### 9.2 Critical Purchase Deficiencies

#### 1. Cart Retention After Order Completion
- **Location:** `frontend/src/components/UserEnd/ProductPurchase/CheckOutPayment/CheckOutPayment.js` (Lines 240–241) & `backend/app.py` (Line 2235)
- **Issue:** When `createOrder` succeeds, `clearCheckout()` is executed. This only empties the session checkout context. Neither the frontend nor the backend calls `DELETE /api/users/<user_id>/cart`. 
- **User Impact:** When a customer returns to `/cart` after spending hundreds or thousands of dollars, every single purchased product is still sitting in their cart.

#### 2. Inventory Stock Disconnection
- **Location:** `backend/app.py` (`def create_order`)
- **Issue:** Orders are saved exclusively into `user["ordersSummary"]` inside `userData.json`. The backend **never touches `productData.json`**. Product stock (`quantity`) is never checked before order placement and never decremented after purchase. Overselling is guaranteed under concurrent traffic.

#### 3. PC Builder Cart Export Drops Hardware Components
- **Location:** `frontend/src/components/UserEnd/BuildPC/BuildPC.js` (Lines 13–35, 145–152)
- **Issue:** The builder allows users to select 8 stages: CPU, Motherboard, RAM, GPU, Storage, CPU Cooler, Power Supply, and Case. When the customer clicks "Add Complete Build to Cart", the code maps parts via `BUILDER_TO_STORE_PRODUCT_MAP`.
- **Finding:** The map **only covers CPUs, Motherboards, RAM, GPUs, and SSDs**. Coolers (`cooler-1`), PSUs (`psu-1`), and Cases (`case-1`) have no mapping and fallback to their raw ID. Because `productData.json` does not contain any Coolers, PSUs, or Cases, the backend rejects them with `404 Product not found`. They are silently dropped, and the customer only receives a partial computer build in their cart.

#### 4. Tax Calculation Inconsistency
- **In Cart (`Cart.js` line 369):** Hardcoded to `<span>$0.00</span>`.
- **In Checkout Review (`CheckOutReview.js` line 90):** Calculated dynamically as `(subtotal - discount) * 0.08` (8% sales tax).
- **In Checkout Payment (`CheckOutPayment.js` line 103):** Calculated dynamically as `(subtotal - discount) * 0.08`.
- **User Impact:** A customer sees a total of $1,000 in their cart. Upon reaching Step 2 of checkout, the price unexpectedly jumps to $1,080 with an added $80 tax charge, causing shopping cart abandonment.

#### 5. Coupon Discount Obliteration Between Step 2 and Step 3
- **In Checkout Review (`CheckOutReview.js`):** A customer enters coupon `SAVE10` and receives a 10% discount on their subtotal.
- **In Checkout Payment (`CheckOutPayment.js` line 96):**
  ```javascript
  const getDiscount = () => {
      return 0;
  };
  ```
- **Issue:** `CheckoutContext` does not persist coupon or discount states. When the user navigates from Review to Payment, the discount is completely erased, and the customer is billed the full original price.

#### 6. Geographic Discrepancy
- The platform presents itself as an American tech hardware retailer: prices in USD, customer service line `1-800-555-LUMEN (Mon-Fri 8AM - 8PM EST)`, local delivery in `Bay Area Only`.
- **Contradiction:** In `CheckOutDelivery.js`, the State/Province dropdown is hardcoded to `BANGLADESH_DISTRICTS` (`Dhaka`, `Chattogram`, `Sylhet`, `Khulna`, etc.). Customers cannot enter California, New York, or any other US state.

---

## 10. Data Layer, Schema Dissonance & Persistence Audit

### 10.1 Active JSON Data Files

| File Name | File Size | Record Count | Schema Structure | Health & Status |
| :--- | :---: | :---: | :--- | :--- |
| `productData.json` | 1.2 MB | 203 items | Array of objects (`pricing`, `media`, `specifications`, `salesMetrics`) | Primary live catalog; valid JSON |
| `userData.json` | 60 KB | 13 users | Array of objects (`profile`, `security`, `addresses`, `cartList`, `wishlist`, `ordersSummary`) | Live user store; unencrypted passwords in seed |
| `siteData.json` | 18 KB | 4 sections | Object (`authBanners`, `heroSlides`, `aboutSection`, `userSupport`) | Marketing content store; valid JSON |
| `db.json` | 291 KB | Legacy | Object (`userData`, `productData`, `$schema`) | **UNUSED** leftover from initial setup |

### 10.2 Triple Schema Dissonance

There are **three conflicting product data representations** across the application:

```
[Raw Catalog JSON (productData.json)]
  ├── pricing: { current: 1299.99, old: 1499.99, discount: 13 }
  ├── media: { mainImage: "/images/...", gallery: [...] }
  └── specifications: { cardSpecs: [...] }

[Card Serializer (GET /api/products/shoppage-products)]
  ├── currentPrice: 1299.99
  ├── oldPrice: 1499.99
  ├── mainImage: "/images/..."
  └── cardSpecs: [...]

[Detail Serializer (GET /api/products/<id>)]
  ├── price: { current: 1299.99, old: 1499.99, discount: "-13%" }
  ├── media: { mainImage: "/images/...", gallery: [...] }
  └── specs: [...]
```

Because serializers rename keys (`pricing` vs `price` vs `currentPrice`), frontend components must constantly use defensive fallbacks:
```javascript
const price = product.currentPrice || product.pricing?.current || product.price?.current || 0;
const image = product.mainImage || product.media?.mainImage || '';
```

### 10.3 Hardware Category Gaps in `productData.json`

The store holds 203 products distributed across 8 categories:
- **Accessories:** 50 items
- **PC Components:** 48 items
- **Storage & Backup:** 30 items
- **Desktop Computers:** 22 items
- **Printers & Office:** 20 items
- **Networking:** 13 items
- **Monitors:** 10 items
- **Laptops & Notebooks:** 10 items

**Critical Catalog Omission:** Within the 48 items under **PC Components**, the products are strictly:
- 10 Processors (`comp-cpu-*`)
- 10 Motherboards (`comp-mb-*`)
- 10 Memory Kits (`comp-ram-*`)
- 8 Graphics Cards (`comp-gpu-*`)
- 10 Solid State Drives (`comp-ssd-*`)
- **0 CPU Coolers**
- **0 Power Supplies (PSUs)**
- **0 Desktop PC Cases**

This catalog gap is the root cause of the PC Builder checkout failure.

---

## 11. Design System, Styling & Responsive UI Review

### 11.1 Design System Strengths

- **Typography:** Uses Plus Jakarta Sans with fallbacks to system sans-serif. Consistent line-heights and font weights (400, 500, 600, 700).
- **Color Palette:** Professional hardware brand colors defined in CSS custom properties (`--bg-body`, `--text-primary: #0f172a`, `--brand-primary: #4f46e5`, `--brand-navy: #0f172a`, `--border-light: #e2e8f0`).
- **Iconography:** Cohesive visual style using custom 24x24 stroke-based SVG icons across all navigation, badges, and action buttons.

### 11.2 CSS Fragmentation & Breakpoint Chaos

- **Scale:** 87 distinct CSS files totaling **35,763 lines of CSS**.
- **Breakpoint Inconsistency:** Across the component stylesheets, **14 different media query breakpoints** are declared:
  `1200px`, `1100px`, `1040px`, `1024px`, `992px`, `860px`, `768px`, `640px`, `600px`, `580px`, `560px`, `540px`, `520px`, `480px`.
  This absence of standardized responsive tiers produces awkward layout shifting and overflow glitches on tablet and intermediate viewports.

### 11.3 Broken Navigation UI Elements

1. **Dead Hamburger Button:**
   - In `Navbar.js` (Line 62):
     ```jsx
     <button className="icon-btn icon-btn-ghost menu-toggle" id="mobile-menu-open-btn">
         <MobileMenuIcon />
     </button>
     ```
   - **Flaw:** Has no `onClick` handler. The file `frontend/src/components/UserEnd/MobileDrawer/MobileDrawer.js` exists in the repository, but is **never imported or rendered** anywhere. Mobile users on screens under 1024px cannot open navigation links.
2. **Broken Footer Links:**
   - In `Footer.js`: Contains raw HTML links referencing non-existent files from the static prototype folder:
     - `<a href="pages/products.html?category=processors">`
     - `<a href="pages/products.html?category=graphics-cards">`
     - `<a href="pages/account.html">`
     - Dead `#hash` anchors: `#orders`, `#shipping`, `#privacy`, `#terms`.
   - Clicking these links either triggers a 404 or causes full-page browser reloading outside the React router.
3. **Hardcoded Navbar Badges:**
   - In `Navbar.js`: Wishlist and Cart count badges are hardcoded to `style={{ display: 'none' }}>0</span>`. There is no global cart state updating these counts when items are added.

---

## 12. Testing, Quality Assurance & Technical Debt

### 12.1 Automated Test Coverage: 0.0%

- **Backend:** 0 unit tests, 0 integration tests (no `tests/` directory, no `pytest` or `unittest` scripts).
- **Frontend:** 0 unit tests, 0 component tests, 0 integration tests. All `@testing-library/*` dependencies in `package.json` are completely unused.
- **CI/CD:** No GitHub Actions workflows or automated build/test pipelines exist in `.github/`.

### 12.2 Performance Anti-Pattern: N+1 Network Explosion

- In `ProductCard.js` (Lines 50–65):
  ```javascript
  useEffect(() => {
      const loadWishCartStatus = async () => {
          if (!user_id) return;
          const statusResult = await checkWishlistCartStatus(user_id, productId);
          ...
      };
      loadWishCartStatus();
  }, [productId, user_id]);
  ```
- In `backend/app.py`: `/api/users/<user_id>/wishlist-cart-status/<product_id>` reads `userData.json` from disk, deserializes the entire file, searches for the user, and parses their cart and wishlist.
- **Impact:** Rendering the Shop catalog (which displays 30–50 products per view) triggers **30 to 50 simultaneous HTTP requests** to the Flask backend, hammering disk I/O and creating network waterfalls in the browser.

### 12.3 Orphaned & Commented-Out Assets

1. **`frontend/design/` (60+ files, 32,000 lines):** Old static HTML/CSS/JS mockups that bloat the repository and create link confusion.
2. **Commented-Out Pages in `App.js`:**
   - `Special.js` (`/special` route commented out)
   - `Blogs.js` (`/blogs` route commented out)
   - `Events.js` (`/events` route commented out)
   - `AnnouncementBar.js` (commented out in `UserLayOut`)
3. **Commented-Out Sections in `Home.js`:**
   - 8 major homepage sections are imported but commented out: `HomeFlashDeal`, `HomeNew`, `HomeTopRated`, `HomeRecommand`, `HomeEvents`, `HomeBlogs`, `HomeReview`, `HomeNewsletter`.
4. **Scratch & Empty Files:**
   - `test.txt` (0 bytes, root)
   - `backend/data/manageDataset.js` (0 bytes)
   - `backend/data/json/db.json` (291 KB unused file)
   - `frontend/src/components/UserEnd/TempPage/` (scratch debug page still registered in router)

---

## 13. Admin Panel Readiness Assessment

### 13.1 Readiness Verdict: **NOT READY FOR ADMIN PANEL IMPLEMENTATION**

The repository contains static HTML prototypes for an admin panel in `frontend/design/admin/`:
- `index.html` (Dashboard overview)
- `products.html` & `product-form.html` (Catalog management & product creation)
- `orders.html` & `order-details.html` (Order fulfillment & status tracking)
- `inventory.html` (Stock levels & low stock alerts)
- `customers.html` (User list & profile viewing)
- `coupons.html` (Promotional discount codes)
- `categories.html` (Taxonomy management)
- `reviews.html` (Customer rating moderation)
- `settings.html` (Store configuration)

### 13.2 Foundational Blockers Before Admin Development

Starting Admin Panel development on top of the current codebase would immediately fail due to the following architectural blockers:

1. **Absence of Role-Based Access Control (RBAC):**
   - The user data model has no `role` attribute (`"admin"` vs `"customer"`).
   - The backend has no authentication middleware. Any administrative endpoint created would be publicly accessible to anyone on the internet without credentials.
2. **Decentralized Order Storage:**
   - Orders do not exist in an independent orders collection. They are buried inside individual user records in `userData.json` under `user["ordersSummary"]`.
   - To list recent store orders, an admin endpoint would have to iterate over every single customer object in `userData.json`, sort orders in memory, and re-serialize them.
3. **Static Inventory Model:**
   - Products do not support dynamic stock decrements or reservations. Adding an admin "Inventory Management" screen would be cosmetic because placing orders does not affect stock levels.
4. **Data Race Risks:**
   - If an admin is editing a product description while multiple customers are placing orders or updating carts, flat-file writes will cause severe data corruption and lost updates.

---

## 14. Feature Completion Scorecard

```
+========================================================================================+
| MODULE / COMPONENT               | COMPLETION | AUDIT STATUS VERDICT                   |
+========================================================================================+
| Desktop Navigation Bar           |    90%     | Visually complete; hardcoded badges    |
| Mobile Drawer Navigation         |    15%     | Non-functional; drawer not connected   |
| Footer Navigation & Links        |    40%     | Broken static HTML links & dead hashes |
| Homepage (Active Sections)       |    90%     | Hero, categories, products live        |
| Homepage (Orphaned Sections)     |    40%     | 8 sections coded but commented out     |
| Shop Catalog & Filter Engine     |    95%     | Excellent client-side filtering/search |
| Product Details View             |    85%     | Variants working; guest purchase fails |
| Hardware Comparison Tool         |    95%     | Conflict modal & diffing complete      |
| Custom PC Builder                |    75%     | Sockets match; cart drops 3 categories |
| Shopping Cart                    |    65%     | Subtotals work; coupon & tax broken    |
| 3-Step Checkout Flow             |    70%     | Orders save; cart retained, coupon lost|
| Customer Account Dashboard       |    85%     | Profile, addresses, orders functional  |
| Modular About Us Page            |   100%     | Clean, responsive, fully verified      |
| Authentication (Email/Password)  |    80%     | Sign-in works; signup leaks passwords  |
| Authentication (Social & Reset)  |    20%     | OAuth locked out; reset URL 404s       |
| Backend REST API Service         |    65%     | 38 routes; zero auth verification      |
| Data Persistence & Integrity     |    50%     | Flat JSON; schema mismatch, race risks |
| Automated Testing & CI/CD        |     0%     | Zero automated test coverage           |
+========================================================================================+
| OVERALL PLATFORM READINESS SCORE |    64%     | FUNCTIONAL PROTOTYPE                   |
+========================================================================================+
```

---

## 15. Prioritized Remediation Roadmap

### Phase 1: Critical Security & Blocker Fixes (P0 — Immediate Action)
- [ ] **SEC-01:** Remove plaintext password storage in `localStorage` in `SignUp.js`. Refactor to standard Firebase client registration.
- [ ] **SEC-02:** Integrate Firebase Admin SDK (`firebase-admin`) in Python. Implement token authentication middleware on all `/api/users/*` endpoints.
- [ ] **SEC-03:** Refactor `VerifyEmail.js` to handle cross-device/null-storage email verification gracefully without crashing.
- [ ] **SEC-04:** Fix `SignIn.js` social login handler to bypass email form validation when triggering Google or Facebook popups.
- [ ] **SEC-05:** Correct password reset action URL in `AuthService.js` to point to `/authentication/reset-password`.

### Phase 2: Core E-Commerce Purchasing Repairs (P1 — High Priority)
- [ ] **ECOM-01:** Update `create_order` in `backend/app.py` and `CheckOutPayment.js` to automatically clear `user["cartList"]` upon order completion.
- [ ] **ECOM-02:** Add CPU Coolers, Power Supplies, and PC Cases to `productData.json` and complete `BUILDER_TO_STORE_PRODUCT_MAP` in `BuildPC.js`.
- [ ] **ECOM-03:** Connect mobile menu button in `Navbar.js` to `MobileDrawer.js` and provide full touch navigation.
- [ ] **ECOM-04:** Replace broken HTML links (`pages/products.html`, `pages/account.html`) in `Footer.js` with React Router `<Link>` components.
- [ ] **ECOM-05:** Implement guest cart support in `localStorage` and redirect unauthenticated users to login during checkout.
- [ ] **ECOM-06:** Harmonize sales tax calculations between Cart ($0.00) and Checkout (8%).
- [ ] **ECOM-07:** Preserve applied coupon codes and discount amounts in `CheckoutContext` across all 3 checkout steps.
- [ ] **ECOM-08:** Correct shipping address state dropdown to support US states instead of Bangladesh districts.

### Phase 3: Architecture & Performance Optimization (P2 — Medium Priority)
- [ ] **PERF-01:** Eliminate the N+1 network request explosion in `ProductCard.js` by creating a centralized `CartContext` and `WishlistContext`.
- [ ] **PERF-02:** Implement dynamic code-splitting with `React.lazy()` and `<Suspense>` for secondary routes (`/account/*`, `/compare`, `/buildpc`, `/about`).
- [ ] **CLEAN-01:** Remove dead dependencies (`@fortawesome/*`, `json-server`) from `frontend/package.json`.
- [ ] **CLEAN-02:** Archive or purge legacy static prototype directories (`frontend/design/`) and unused files (`db.json`, `test.txt`).
- [ ] **DATA-01:** Normalize product data schemas across backend endpoints to eliminate defensive frontend ternary mappings.

### Phase 4: Database Migration & Admin Panel Architecture (P3 — Future Milestone)
- [ ] **DB-01:** Migrate from flat JSON files to a relational database (PostgreSQL or SQLite with SQLAlchemy).
- [ ] **RBAC-01:** Add `role: "admin"` flag to user data schema and enforce admin authorization middleware.
- [ ] **ADMIN-01:** Port static admin mockups from `frontend/design/admin/` into dedicated React admin routes (`/admin/*`).
- [ ] **TEST-01:** Establish automated test suites using `pytest` for backend API routes and `vitest` / `@testing-library/react` for frontend flows.

---
*Report compiled and certified for LUMEN Hardware repository inspection.*
