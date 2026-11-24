# LUMEN Hardware — Backend Documentation

## 1. Overview
The LUMEN Hardware backend is built using **Python 3.10+**, **FastAPI**, **Pydantic v2**, **PostgreSQL**, and synchronous **SQLAlchemy 2.0**.

It replaces the legacy flat-file JSON storage with an ACID-compliant PostgreSQL database while retaining 100% contract compatibility with existing frontend APIs, preserving the agreed `fixed` and `variable` product schema, and enforcing strict role-based access control.

---

## 2. Project Directory Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                     # FastAPI application factory, CORS, and router registration
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py               # Pydantic Settings (.env configuration loader)
│   │   ├── database.py             # SQLAlchemy 2.0 Engine, sessionmaker, and get_db dependency
│   │   ├── firebase.py             # Firebase Admin SDK initialization & ID token verification
│   │   └── security.py             # get_current_user, require_admin, and authorization guards
│   ├── models/                     # Central declarative SQLAlchemy models (21 tables)
│   │   ├── __init__.py             # Exports all models for Base.metadata registration
│   │   ├── user.py                 # users, addresses, notifications
│   │   ├── category.py             # categories, subcategories
│   │   ├── brand.py                # brands, product_brands
│   │   ├── product.py              # products, product_variants, variant_options, reviews, product_faqs
│   │   ├── cart.py                 # cart_items, wishlist_items
│   │   ├── order.py                # orders, order_items, payments
│   │   ├── coupon.py               # coupons
│   │   ├── support.py              # support_tickets
│   │   └── site.py                 # site_content, store_settings
│   ├── schemas/                    # Pydantic request and response schemas
│   │   ├── __init__.py
│   │   ├── user.py                 # UserCreate, UserProfileUpdate, AuthMeResponse
│   │   ├── address.py              # AddressCreate, AddressUpdate, AddressResponse
│   │   ├── product.py              # ProductCreateAdmin, CategoryCreateAdmin, StockUpdateAdmin, ReviewCreate, FAQCreate
│   │   ├── cart.py                 # CartItemAdd, CartItemUpdate, WishlistAdd
│   │   ├── order.py                # OrderCreate, OrderCancelPayload, AdminOrderStatusUpdate, CouponCreateAdmin
│   │   ├── support.py              # SupportTicketCreate, SupportTicketUpdateAdmin
│   │   ├── site.py                 # SiteContentUpdateAdmin, StoreSettingsUpdateAdmin
│   │   └── pc_builder.py           # PcBuildValidateRequest, PcBuildAddToCartRequest
│   ├── services/                   # Authoritative business and calculation logic
│   │   ├── __init__.py
│   │   ├── product_service.py      # Catalog querying, multi-filtering, search, sorting, formatters
│   │   ├── pricing_service.py      # Authoritative pricing, 8% tax, shipping, and coupon validation engine
│   │   └── pc_builder_service.py   # Hardware socket, RAM, PSU wattage, and case clearance compatibility engine
│   └── api/
│       ├── __init__.py
│       └── routes/
│           ├── __init__.py
│           ├── health.py           # GET /api/health with database ping & status check
│           ├── auth.py             # GET /api/auth/me (authenticated role context)
│           ├── users.py            # User profile, existence check, addresses, notifications
│           ├── products.py         # Public storefront product catalog, details, reviews, FAQs
│           ├── admin_products.py   # Admin catalog CRUD, category management, inventory stock patching
│           ├── cart.py             # Customer cart & wishlist management (persisted in PostgreSQL)
│           ├── orders.py           # Customer checkout, row-locking transactions, orders & coupon validation
│           ├── admin_orders.py     # Admin order fulfillment, status updates, and coupon management
│           ├── admin_dashboard.py  # Admin BI analytics, sales trend, category distribution, customer directory
│           ├── admin_reviews.py    # Admin review moderation, rating recalculation, product FAQs
│           ├── support.py          # Customer & admin support ticket helpdesk
│           ├── site.py             # CMS site content (hero, auth banners, about) and store settings
│           └── pc_builder.py       # PC Builder hardware validation and cart transfer
├── scripts/
│   ├── __init__.py
│   ├── init_db.py                  # Database initialization script (executes Base.metadata.create_all())
│   ├── test_step2_auth.py          # Step 2 verification test suite (9 comprehensive tests)
│   ├── import_products.py          # Step 3 idempotent JSON to PostgreSQL product migration script
│   ├── test_step3_products.py      # Step 3 verification test suite (14 comprehensive tests)
│   ├── import_orders_coupons.py    # Step 4 idempotent coupons seeding & historical orders migration
│   ├── test_step4_orders.py        # Step 4 verification test suite (11 comprehensive test suites)
│   ├── seed_step5_content.py       # Step 5 CMS content, store settings, and support ticket seeding script
│   └── test_step5_final.py         # Step 5 verification test suite (9 comprehensive integration test suites)
├── .env.example                    # Template environment variables
├── .env                            # Active environment configuration
├── requirements.txt                # Minimal production and development dependencies
├── app.py                          # Existing Flask customer backend (preserved)
├── admin_api.py                    # Existing Flask admin backend (preserved)
└── data/                           # Existing JSON files (preserved)
```

---

## 3. Authentication & Authorization

### 3.1 Firebase Token Verification
The backend accepts the Firebase ID token in the `Authorization: Bearer <token>` header. It validates the token's cryptographic signature, expiration, and revocation status using the Firebase Admin SDK (`firebase-admin`).

### 3.2 Role-Based Access Control
- Supported roles: `'user'` (customer) and `'admin'` (store administrator).
- Regular customers can access and modify **only their own** profile, addresses, cart, and orders.
- Self-assigning the `'admin'` role upon registration or profile updates is strictly rejected; role defaults to `'user'`.
- Access to administrative routes (`/admin/...` and `/api/admin/...`) is guarded by the `require_admin` dependency.

---

## 4. Setup and Execution Instructions

### 4.1 Prerequisites
- Python 3.10+
- PostgreSQL 14+ installed and running
- Dedicated database created (e.g. `lumen_db`)

### 4.2 Installation
Activate the virtual environment and install the required dependencies:

```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
```

### 4.3 Configure Environment Variables
Copy `.env.example` to `.env` and adjust the PostgreSQL and Firebase credentials:

```bash
cp .env.example .env
```

Ensure `DATABASE_URL` or `POSTGRES_*` variables match your PostgreSQL instance:
```ini
POSTGRES_SERVER=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=lumen_db

# Firebase Configuration
FIREBASE_PROJECT_ID=e-commerce-d60a7
# FIREBASE_CREDENTIALS_PATH=/path/to/serviceAccountKey.json
```

### 4.4 Initialize Database Tables
Run the database initialization script to execute `Base.metadata.create_all(bind=engine)`:

```bash
python scripts/init_db.py
```

### 4.5 Seed Database & Content
Run the migration and seeding scripts:

```bash
# 1. Product Catalog Migration (Step 3)
python scripts/import_products.py

# 2. Promotional Coupons & Historical Orders (Step 4)
python scripts/import_orders_coupons.py

# 3. CMS Site Content, Global Settings & Support Tickets (Step 5)
python scripts/seed_step5_content.py
```

### 4.6 Verification Test Suites
Run individual step test suites or the entire regression suite:

```bash
# Step 2: Firebase Auth & User Management
python scripts/test_step2_auth.py

# Step 3: Product Catalog & Inventory
python scripts/test_step3_products.py

# Step 4: Cart, Wishlist, Checkout, Orders & Payments
python scripts/test_step4_orders.py

# Step 5: Admin Features, Remaining Modules & PC Builder Integration
python scripts/test_step5_final.py

# Full Regression Suite (All 4 Suites Sequentially)
python scripts/test_step2_auth.py && python scripts/test_step3_products.py && python scripts/test_step4_orders.py && python scripts/test_step5_final.py
```

### 4.7 Start the FastAPI Development Server
Start the server using `uvicorn`:

```bash
cd backend
uvicorn app.main:app --host 0.0.0.0 --port 5000 --reload
```

---

## 5. API Reference

All endpoints are registered under both `/api/...` prefix and direct root paths for seamless backwards compatibility.

### 5.1 System & Authentication Endpoints
- **Interactive Swagger UI:** [http://localhost:5000/docs](http://localhost:5000/docs)
- **Health-Check API:** `GET /api/health`
- **Identity & Role Status:** `GET /api/auth/me` (requires Bearer token)
- **Account Existence Check:** `GET /api/users/account-exists?email=user@example.com`

### 5.2 Public Storefront Product APIs
| Endpoint | Method | Description |
|---|---|---|
| `/api/products` | GET | Paginated catalog with multi-filter (`category`, `subCategory`, `brand`, `minPrice`, `maxPrice`, `stockStatus`, `rating`, `search`, `sort`) |
| `/api/products/homepage-products` | GET | Aggregated homepage slices (`group1`, `group2`, `bestSellers`, `topRated`) |
| `/api/products/shoppage-products` | GET | Flat JSON array of product cards for `Shoppage.js` |
| `/api/products/{id_or_slug}` | GET | Full product details containing specifications, pricing, variants, assurances, reviews, and FAQs |
| `/api/products/{id_or_slug}/similar` | GET | Up to 5 similar products from the same category |
| `/api/products/{id}/reviews` | POST | Customer product review and star rating submission |
| `/api/products/{id}/faq` | POST | Community FAQ question submission |

### 5.3 Customer Cart, Wishlist & Orders APIs
| Endpoint | Method | Description |
|---|---|---|
| `/api/users/{user_id}/cart` | GET | Get customer shopping cart with database-verified unit prices, item totals, and subtotal |
| `/api/users/{user_id}/cart` | POST | Add product and selected variants to cart (validates inventory stock) |
| `/api/users/{user_id}/cart/{product_id}` | PATCH / PUT | Update line item quantity or variant configuration |
| `/api/users/{user_id}/cart/{product_id}` | DELETE | Remove product line item from cart |
| `/api/users/{user_id}/cart/{product_id}/move-to-wishlist` | POST | Atomically move cart item to customer wishlist |
| `/api/users/{user_id}/cart` | DELETE | Empty customer shopping cart |
| `/api/users/{user_id}/wishlist` | GET | Get customer saved wishlist product IDs |
| `/api/users/{user_id}/wishlist` | POST | Add product to wishlist |
| `/api/users/{user_id}/wishlist/{product_id}` | DELETE | Remove product from wishlist |
| `/api/users/{user_id}/wishlist/move-to-cart` | POST | Move all wishlist items to cart and empty wishlist |
| `/api/users/{user_id}/wishlist` | DELETE | Empty customer wishlist |
| `/api/users/{user_id}/wishlist-cart-status/{product_id}` | GET | Combined status check (`wishlistStatus`, `cartStatus`, `cartData`) |
| `/api/users/{user_id}/orders` | POST | Place order with row-locking (`with_for_update`), atomic stock decrement, and demo payment |
| `/api/users/{user_id}/orders` | GET | List customer's order history sorted newest first |
| `/api/users/{user_id}/orders/{order_id}` | GET | Retrieve full order details with item snapshots and delivery status |
| `/api/users/{user_id}/orders/{order_id}/cancel` | PATCH | Cancel eligible order, restoring inventory stock and coupon usage |
| `/api/coupons/validate` | POST | Public validation of promotional coupon code against subtotal |
| `/api/coupons/{code}` | GET | Public query of promotional coupon discount details |

### 5.4 PC Builder Compatibility Engine APIs
| Endpoint | Method | Description |
|---|---|---|
| `/api/pc-builder/validate` | POST | Validates CPU-motherboard socket, RAM standard, power consumption vs PSU wattage, and GPU clearance vs chassis |
| `/api/pc-builder/add-to-cart` | POST | Transfers validated custom build hardware parts directly into customer shopping cart |

### 5.5 Support & CMS Site Data APIs
| Endpoint | Method | Description |
|---|---|---|
| `/api/user-support` | POST | Submit customer helpdesk inquiry ticket |
| `/api/user-support` | GET | List customer support tickets filtered by user ID |
| `/api/site-data` | GET | Get all CMS content sections (heroSlides, authBanners, aboutSection) |
| `/api/site-data/hero-slides` | GET | Storefront carousel hero slides |
| `/api/site-data/auth-banners` | GET | Authentication screen promotional banners |
| `/api/site-data/about` | GET | Company about section data and partners |
| `/api/settings` | GET | Public store settings (store, commerce, shipping, inventory) |

### 5.6 Administrative Management APIs
*All administrative endpoints require an authenticated user with role `'admin'`.*

| Endpoint | Method | Description |
|---|---|---|
| `/api/admin/dashboard` | GET | Commercial gross revenue, order volume, pending queue, sales trend, category distribution, recent orders, low stock alerts |
| `/api/admin/customers` | GET | Customer account directory with order counts, total spent, and search |
| `/api/admin/customers/{user_id}` | GET | Customer profile details, shipping addresses, and full order history |
| `/api/admin/orders` | GET | Administrative orders listing with pagination, customer metadata, search, and status filter |
| `/api/admin/orders/{order_id}` | GET | Retrieve single order details with customer contact profile |
| `/api/admin/orders/{order_id}` | PATCH | Update order fulfillment (`orderStatus`, `paymentStatus`, `trackingNumber`, `adminNotes`) |
| `/api/admin/coupons` | GET | List promotional discount coupons |
| `/api/admin/coupons` | POST | Create new promotional discount coupon |
| `/api/admin/coupons/{id_or_code}` | PUT | Update discount coupon rules |
| `/api/admin/coupons/{id_or_code}` | DELETE | Delete promotional coupon |
| `/api/admin/reviews` | GET | List customer reviews for moderation with status & rating filters |
| `/api/admin/reviews/{review_id}` | PATCH | Approve or reject review (automatically recalculates product rating average and count) |
| `/api/admin/reviews/{review_id}` | DELETE | Permanently delete review and recalculate product ratings |
| `/api/admin/faqs` | GET | List customer technical questions |
| `/api/admin/faqs/{faq_id}` | PATCH | Submit administrative answer and update publication visibility |
| `/api/admin/support` | GET | List all helpdesk support inquiries |
| `/api/admin/support/{ticket_id}` | PATCH | Update support inquiry status, priority, and administrative response |
| `/api/admin/site-content` | GET | Retrieve all CMS content sections for administrative editor |
| `/api/admin/site-content` | PUT | Update CMS section content (`heroSlides`, `authBanners`, `aboutSection`) |
| `/api/admin/settings` | GET | Retrieve comprehensive e-commerce store settings |
| `/api/admin/settings` | PATCH | Update store settings (`store`, `commerce`, `shipping`, `inventory`) |
| `/api/admin/products` | GET | Administrative catalog listing with pagination, search, and stock status filters |
| `/api/admin/products` | POST | Create new product supporting the agreed `fixed` and `variable` schemas |
| `/api/admin/products/{id}` | GET | Fetch single product for admin edit modal |
| `/api/admin/products/{id}` | PUT | Update existing product details, pricing, media, and variants |
| `/api/admin/products/{id}` | DELETE | Soft-delete / deactivate product from storefront |
| `/api/admin/categories` | GET | List categories with subcategories and live product counts |
| `/api/admin/categories` | POST | Create new category and subcategories |
| `/api/admin/categories/{id}` | PUT | Update category name, icon, image, display order, and subcategories |
| `/api/admin/categories/{id}` | DELETE | Delete category (safely guarded against non-empty categories) |
| `/api/admin/inventory` | GET | Inventory dashboard summary (`totalProducts`, `totalUnits`, `totalValuation`, stock health counts) and item list |
| `/api/admin/inventory/{id}` | PATCH | Live stock quantity adjustment (`{"stockQuantity": N}`) |
