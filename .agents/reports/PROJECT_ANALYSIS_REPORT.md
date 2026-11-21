# LUMEN Hardware — Complete Current-State Audit Report

> **Generated:** 2026-09-17
> **Source of truth:** Live source code scan of `/project_1/` (all findings verified against actual files)
> **Scope:** Full-stack audit — frontend (React), backend (Flask), data layer (JSON), design system, security, and architecture

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Project Overview & Goals](#2-project-overview--goals)
3. [High-Level Architecture Diagram](#3-high-level-architecture-diagram)
4. [Project File Tree](#4-project-file-tree)
5. [Technology Stack](#5-technology-stack)
6. [Frontend Architecture](#6-frontend-architecture)
7. [Routing & Navigation](#7-routing--navigation)
8. [Authentication System](#8-authentication-system)
9. [State Management](#9-state-management)
10. [API Layer (apiManager.js)](#10-api-layer-apimanagerjs)
11. [Backend Architecture (Flask)](#11-backend-architecture-flask)
12. [Backend API Routes Reference](#12-backend-api-routes-reference)
13. [Data Layer (JSON Flat-Files)](#13-data-layer-json-flat-files)
14. [User Data Model](#14-user-data-model)
15. [Product Data Model](#15-product-data-model)
16. [Design System & Global Styles](#16-design-system--global-styles)
17. [Component Library Overview](#17-component-library-overview)
18. [HomePage Components](#18-homepage-components)
19. [Shop Page Components](#19-shop-page-components)
20. [Product Details Page](#20-product-details-page)
21. [Cart System](#21-cart-system)
22. [Wishlist System](#22-wishlist-system)
23. [Checkout Flow (3-Step)](#23-checkout-flow-3-step)
24. [Order Confirmation](#24-order-confirmation)
25. [Account Dashboard](#25-account-dashboard)
26. [Authentication Pages](#26-authentication-pages)
27. [Image Serving](#27-image-serving)
28. [Admin Panel](#28-admin-panel)
29. [Commented-Out / Incomplete Features](#29-commented-out--incomplete-features)
30. [Known Issues & Bugs](#30-known-issues--bugs)
31. [Security Observations](#31-security-observations)
32. [Performance Observations](#32-performance-observations)
33. [Recommended Next Steps](#33-recommended-next-steps)

---

## 1. Executive Summary

LUMEN Hardware is a full-stack e-commerce web application for selling computer hardware (currently seeded with 22 laptops). The system consists of:

- A **React 19 SPA** frontend (Create React App) running on port **3000**
- A **Flask 3.1 REST API** backend running on port **5000**
- **Firebase Auth** for identity management
- **JSON flat-files** as the sole persistence mechanism

The project is in **active development** — significant portions of the intended feature set are currently commented out (mega-menu, announcement bar, footer, several nav links, most home sections). The active user-facing flow is:

```
Home (ProductsList only) → Shop → Product Details → [Auth] → Cart → Checkout (3-step) → Order Confirmation
```

The account dashboard is fully built and functional. The authentication system is complete. The backend API is comprehensive (2,359 lines) covering all CRUD for users, orders, cart, wishlist, addresses, payment methods, reviews, FAQs, and support tickets.

**Overall Assessment:** The core commercial loop (browse → cart → checkout → order) is fully implemented. The app is ready for integration testing. Main gaps: UI polish, real product categories (only laptops seeded), Shop page uses hardcoded mock data, and no real payment gateway.

---

## 2. Project Overview & Goals

| Field | Value |
|---|---|
| **Brand Name** | LUMEN Hardware |
| **Project Type** | E-Commerce SPA |
| **Product Domain** | Computer hardware / PC components |
| **Primary Language** | JavaScript (frontend), Python (backend) |
| **Development Mode** | Local-only (no cloud deployment configured) |
| **Data Persistence** | JSON flat-files (prototype/demo tier) |
| **Payment System** | Simulated (COD / card last-4 stored; no gateway) |

---

## 3. High-Level Architecture Diagram

```
+-----------------------------------------------------------------------+
|                          USER'S BROWSER                               |
|                                                                       |
|  +---------------------------------------------------------------+    |
|  |                REACT SPA  (port 3000)                         |    |
|  |                                                               |    |
|  |  [AuthContext (Firebase)]  [CheckoutContext]  [BrowserRouter] |    |
|  |               |                  |                 |          |    |
|  |  +------------------------------------------------------------+|   |
|  |  |         Page Components                                    ||   |
|  |  |  Home | Shop | ProductDetails | Cart | Wishlist           ||   |
|  |  |  Checkout (3-step) | Account (8 sub-routes)               ||   |
|  |  +------------------------------------------------------------+|   |
|  |                               |                               |    |
|  |  +------------------------------------------------------------+|   |
|  |  |     apiManager.js  (fetch wrapper, 772 lines)             ||   |
|  |  |     Base URL: http://localhost:5000/api                   ||   |
|  |  +------------------------------------------------------------+|   |
|  +---------------------------------------------------------------+    |
|                               |                                       |
|                   HTTP / JSON (REST)                                  |
|                               |                                       |
|  +---------------------------------------------------------------+    |
|  |             FLASK API  (port 5000)                            |    |
|  |   Route Handlers (2,359 lines in app.py)                     |    |
|  |   Products | Users | Cart | Wishlist | Addresses             |    |
|  |   Orders | PaymentMethods | SiteData | Support               |    |
|  |               |                                               |    |
|  |   JSON Data Layer  (backend/data/json/)                      |    |
|  |   productData.json | userData.json | siteData.json           |    |
|  |               |                                               |    |
|  |   Static Image Server  (/images/<filename>)                  |    |
|  |   backend/data/images/banners/                               |    |
|  +---------------------------------------------------------------+    |
+-----------------------------------------------------------------------+
                          |
                  +-------+--------+
                  |  FIREBASE AUTH  |
                  |  (Google Cloud) |
                  |  + Google SSO   |
                  |  + Facebook SSO |
                  +----------------+
```

---

## 4. Project File Tree

> Excludes: node_modules/, venv/, .git/, __pycache__/, build/

```
project_1/
+-- .gitignore
+-- PROJECT_ANALYSIS_REPORT.md
+-- test.txt
+-- backend/
|   +-- app.py                         (Flask REST API, 2,359 lines, single-file)
|   +-- requirements.txt               (Python dependencies)
|   +-- data/
|       +-- json/
|       |   +-- db.json                (Legacy json-server file, unused by Flask)
|       |   +-- productData.json       (22 products — Laptops & Notebooks)
|       |   +-- siteData.json          (Auth banners, user support tickets)
|       |   +-- userData.json          (12 seed user records + live data)
|       +-- images/
|           +-- banners/               (Auth page banner images)
+-- frontend/
    +-- package.json                   (React 19, Firebase 12, React Router v7)
    +-- public/
    +-- src/
        +-- App.js                     (Root router & layout definitions)
        +-- index.js                   (React entry point)
        +-- index.css                  (Forwards to assets/style/global.css)
        +-- Firebase/
        |   +-- firebase.config.js     (Firebase SDK init + Auth providers)
        +-- api/
        |   +-- apiManager.js          (All backend API calls, 772 lines)
        +-- assets/
        |   +-- icons/
        |   |   +-- icons.js           (Centralised SVG icon components)
        |   +-- style/
        |       +-- global.css         (CSS reset + design tokens, 282 lines)
        |       +-- common.css         (Shared utility classes, 2,008 lines)
        +-- data/
        |   +-- bangladeshDistricts.js (District list for checkout address form)
        +-- components/
            +-- Common/
            |   +-- AnnouncementBar/   (built, commented out in App.js)
            |   +-- BreadcrumbNavigation/
            |   +-- Footer/            (built, commented out in App.js)
            +-- UserEnd/
                +-- About/
                +-- Account/
                |   +-- Account.js/.css          (Sidebar layout + sub-router)
                |   +-- AccountDashboard/        (Stats overview)
                |   +-- HelpSupport/             (Support ticket submission)
                |   +-- MyOrders/               (Order history & search)
                |   +-- MyReview/               (User's product reviews)
                |   +-- Notifications/          (Notification management)
                |   +-- OrderDetails/           (Single order detail view)
                |   +-- PasswordSecurity/       (Change password form)
                |   +-- PaymentMethod/          (Saved card management)
                |   +-- PersonalInfo/           (Profile edit form)
                |   +-- ShippingAddress/        (Address book management)
                +-- Authentication/
                |   +-- Core/
                |   |   +-- AuthProvider.js     (Context provider, Firebase)
                |   |   +-- AuthService.js      (All Firebase SDK calls)
                |   |   +-- ProtectedRoute.js   (Auth guard wrapper)
                |   |   +-- useAuth.js          (Auth context hook)
                |   +-- Pages/
                |       +-- AuthLayout/         (Auth page shell + banner)
                |       +-- ForgetPassword/
                |       +-- ResetPassword/
                |       +-- SignIn/
                |       +-- SignUp/
                |       +-- VerifyEmail/
                +-- Blogs/
                +-- BuildPC/
                +-- Cart/
                |   +-- Cart.js/.css            (Full cart management)
                +-- Events/
                +-- HomePage/
                |   +-- Home.js/.css            (Page assembler)
                |   +-- HomeAbout/
                |   +-- HomeBlogs/
                |   +-- HomeBuildPC/
                |   +-- HomeCategory/
                |   +-- HomeEvents/
                |   +-- HomeFlashDeal/
                |   +-- HomeHero/
                |   +-- HomeNew/
                |   +-- HomeNewProduct/
                |   +-- HomeNewsletter/
                |   +-- HomeProductsList/       *** ONLY ACTIVE home section ***
                |   +-- HomeRecommand/
                |   +-- HomeReview/
                |   +-- HomeReviewCard/
                |   +-- HomeTopRated/
                |   +-- HomeTopRatedProduct/
                +-- MobileDrawer/
                +-- Navbar/                     (Main navigation header)
                +-- NavbarMegaMenu/             (built, commented out)
                +-- ProductCard/               (Reusable product card)
                +-- ProductDetails/            (Full product detail page)
                +-- ProductPurchase/
                |   +-- CheckoutContext/        (Global checkout state)
                |   +-- CheckOutDelivery/       (Checkout Step 1)
                |   +-- CheckOutPayment/        (Checkout Step 3)
                |   +-- CheckOutReview/         (Checkout Step 2)
                |   +-- OrderConfirmation/      (Post-order success page)
                +-- Shop/
                |   +-- Shop.js/.css            (Shop page, MIXED real+hardcoded data)
                |   +-- ShopCatalogToolbar/
                |   +-- ShopProduct/
                |   +-- ShopQuickCategory/
                |   +-- ShopRecommand/
                |   +-- ShopSearchBox/
                |   +-- ShopSidebar/
                +-- Special/
                +-- TempPage/                  (Development scratch page)
                +-- WishList/
                    +-- WishList.js/.css        (Wishlist management)
```

---

## 5. Technology Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| React | ^19.2.8 | UI framework |
| react-dom | ^19.2.8 | DOM renderer |
| react-router-dom | ^7.18.3 | Client-side routing |
| firebase | ^12.18.0 | Authentication SDK |
| react-scripts (CRA) | 5.0.1 | Build tooling |
| @fortawesome/* | ^7.3.x | Icon library (installed, secondary) |
| json-server | ^1.0.0-beta.15 | Legacy dev server (unused) |
| web-vitals | ^2.1.4 | Performance metrics |

### Backend

| Technology | Version | Purpose |
|---|---|---|
| Python | 3.10 | Runtime |
| Flask | 3.1.3 | Web framework |
| flask-cors | 6.0.5 | CORS handling |
| Werkzeug | 3.1.8 | WSGI utilities |
| python-dotenv | 1.2.3 | Environment variables |

### External Services

| Service | Purpose |
|---|---|
| Firebase Authentication | User identity (email/password, Google SSO, Facebook SSO) |
| Google Fonts | Typography (Plus Jakarta Sans, JetBrains Mono) |

---

## 6. Frontend Architecture

The frontend is a CRA project using React 19 with a functional component + hooks architecture throughout. No class components are present.

### Entry Point Chain

```
index.js  -->  <React.StrictMode>  -->  <App />
App.js    -->  <AuthProvider> --> <CheckoutProvider> --> <BrowserRouter> --> <Routes>
```

### Layout Layers

```
UserLayOut  (Navbar + Outlet)
  +-- Public routes  (Home, Shop, ProductDetails, TempPage)
  +-- ProtectedRoute (Auth guard)
       +-- /wishlist
       +-- /cart
       +-- /account/*
       +-- /product-delivary  [sic — typo in codebase]
       +-- /product-Review    [sic — inconsistent case]
       +-- /product-payment
       +-- /order-confirmation

AuthLayout  (separate shell, no Navbar)
  +-- /authentication/*  (SignIn, SignUp, VerifyEmail, ForgetPassword, ResetPassword)
```

### Key Structural Decisions

- **No Redux / Zustand** — State is managed by React Context (Auth + Checkout) and component-local useState.
- **No TypeScript** — Entire codebase is plain JavaScript.
- **Collocated CSS** — Every component has its own .css file alongside the .js file.
- **Two global CSS files** — global.css (tokens/reset) and common.css (utility classes).
- **Icon system** — Custom SVG icons in src/assets/icons/icons.js; FontAwesome also installed but secondary.

---

## 7. Routing & Navigation

### Route Table (from App.js)

| Path | Component | Auth Required |
|---|---|---|
| /authentication/* | AuthLayout (all auth pages) | No |
| / | Home | No |
| /home | Home | No |
| /shop | Shop | No |
| /product-details/:productId | ProductDetails | No |
| /product-details/:productId/:productName | ProductDetails | No |
| /temppage | TempPage | No |
| /wishlist | WishList | **Yes** |
| /cart | Cart | **Yes** |
| /account/* | Account (sub-router) | **Yes** |
| /product-delivary | CheckOutDelivery | **Yes** |
| /product-Review | CheckOutReview | **Yes** |
| /product-payment | CheckOutPayment | **Yes** |
| /order-confirmation | OrderConfirmation | **Yes** |

> **BUGS IN ROUTE PATHS:** `/product-delivary` (missing 'e' — should be `delivery`) and `/product-Review` (inconsistent capitalisation). These are live in the codebase.

### Account Sub-Routes (/account/*)

| Path | Component |
|---|---|
| /account/ (index) | Redirects to /account/dashboard |
| /account/dashboard | AccountDashboard |
| /account/my-orders | MyOrders |
| /account/shipping-address | ShippingAddress |
| /account/personal-info | PersonalInfo |
| /account/my-reviews | MyReview |
| /account/notifications | Notifications |
| /account/payment-methods | PaymentMethod |
| /account/password-security | PasswordSecurity |
| /account/help-and-support | HelpSupport |
| /account/my-orders/order-details | OrderDetails |

### Active Navbar Links

- **Home** → /home
- **Shop** → /shop (chevron dropdown present but no mega-menu rendered)
- **Wishlist icon** → /wishlist
- **Cart icon** → /cart
- **User avatar** → /account (logged in) or /authentication (not logged in)

---

## 8. Authentication System

### Firebase Project

| Field | Value |
|---|---|
| Project ID | e-commerce-d60a7 |
| Auth Domain | e-commerce-d60a7.firebaseapp.com |
| Storage Bucket | e-commerce-d60a7.firebasestorage.app |
| Config Hardcoded | YES — API key visible in firebase.config.js source |

### Supported Auth Methods

- Email + Password (signInWithEmailAndPassword)
- Google OAuth (signInWithPopup + GoogleAuthProvider)
- Facebook OAuth (signInWithPopup + FacebookAuthProvider)
- Passwordless email link registration (sendSignInLinkToEmail / signInWithEmailLink)
- Password reset (sendPasswordResetEmail)

### Auth Architecture

```
firebase.config.js  -->  exports: auth, googleProvider, facebookProvider
AuthService.js      -->  login(), register(), logout(),
                         sendRegisterLink(), addAccountPassword(),
                         changeAccountPassword(), sendResetEmail(),
                         updateNewProfile(), completePasswordlessSignIn(),
                         getAuthErrorMessage()
AuthProvider.js     -->  React context; subscribes to onAuthStateChanged
useAuth.js          -->  hook; returns useContext(AuthContext)
ProtectedRoute.js   -->  if (!user) redirect to /authentication/signin
```

### Registration Flow

1. User fills SignUp.js form (firstName, lastName, email, password, confirmPassword)
2. `pendingSignupInfo` serialized to localStorage
3. sendRegisterLink(email) sends a Firebase passwordless email link
4. User redirected to /authentication/verify-email
5. User clicks link in email → VerifyEmail.js calls completePasswordlessSignIn()
6. On success → createNewUser() via apiManager.js creates the backend user record

### Error Handling

getAuthErrorMessage() maps 14 Firebase error codes to user-friendly strings with a fallback to error.message.

### Demo Login

SignIn.js has a "Quick Demo Login" button that autofills demo.account@lumen.com / Demo.Password.

---

## 9. State Management

### AuthContext (AuthProvider.js)

Provides: user (Firebase User | null), loading (bool), login(), register(), logout()

### CheckoutContext (CheckoutContext.js)

Provides: checkout ({ checkoutItems, source, delivery, address, payment }), setCheckout

Used by: Cart.js, ProductDetails.js, CheckOutDelivery.js, CheckOutReview.js, CheckOutPayment.js

The `source` field distinguishes 'cart' vs 'buy-now' purchase paths.

### Local Component State

All other state (product data, cart items, wishlist, forms) uses component-level useState / useEffect. Each page fetches its own data independently on mount — no global product cache.

---

## 10. API Layer (apiManager.js)

**File:** frontend/src/api/apiManager.js — 772 lines
**Base URL:** http://localhost:5000/api (hardcoded)

### Generic Request Wrapper

```js
const request = async (endpoint, options = {}) => { ... }
// Returns: { success: boolean, data: any, error: string | null }
```

All fetch calls set Content-Type: application/json. Network failures return { success: false, error: 'Unable to connect to the server' }.

### Exported API Functions

| Function | Method | Endpoint |
|---|---|---|
| createNewUser(userData) | POST | /users |
| getAuthBanners() | GET | /site-data/auth-banners |
| getProductDataById(id) | GET | /products/:id |
| submitProductReview(userId, productId, stars, title, desc) | POST | /products/:id/reviews |
| submitProductFAQ(productId, question) | POST | /products/:id/faq |
| createOrder(userId, orderData) | POST | /users/:id/orders |
| getProductSimilar(productId) | GET | /products/:id/similar |
| getHomepageProducts() | GET | /products/homepage-products |
| getShoppageProducts() | GET | /products/shoppage-products |
| getUserData(userId) | GET | /users/:id |
| updateUserProfile(userId, profileData) | PATCH | /users/:id/profile |
| updateUserNotifications(userId, payload) | PATCH | /users/:id/notifications |
| getWishListByUser(userId) | GET | /users/:id/wishlist |
| checkWishlistCartStatus(userId, productId) | GET | /users/:id (local check) |
| addProductToWishlist(userId, productId) | POST | /users/:id/wishlist |
| removeProductFromWishlist(userId, productId) | DELETE | /users/:id/wishlist/:pid |
| clearWishlist(userId) | DELETE | /users/:id/wishlist |
| moveWishlistToCart(userId) | POST | /users/:id/wishlist/move-to-cart |
| getCartByUser(userId) | GET | /users/:id/cart |
| addProductToCartlist(userId, productId, qty, variant) | POST | /users/:id/cart |
| updateCartItemQuantity(userId, productId, qty) | PATCH | /users/:id/cart/:pid |
| removeProductFromCartlist(userId, productId) | DELETE | /users/:id/cart/:pid |
| clearCart(userId) | DELETE | /users/:id/cart |
| moveCartItemToWishlist(userId, productId) | POST | /users/:id/cart/:pid/move-to-wishlist |
| getAddresses(userId) | GET | /users/:id/addresses |
| addShippingAddress(userId, address) | POST | /users/:id/addresses |
| updateShippingAddress(userId, addressId, data) | PATCH | /users/:id/addresses/:aid |
| setDefaultShippingAddress(userId, addressId) | PATCH | /users/:id/addresses/:aid/default |
| deleteShippingAddress(userId, addressId) | DELETE | /users/:id/addresses/:aid |
| getPaymentMethods(userId) | GET | /users/:id/payment-methods |
| addPaymentMethod(userId, paymentMethod) | POST | /users/:id/payment-methods |
| setDefaultPaymentMethod(userId, pmId) | PATCH | /users/:id/payment-methods/:pmId/default |
| deletePaymentMethod(userId, pmId) | DELETE | /users/:id/payment-methods/:pmId |
| submitUserSupport(supportData) | POST | /user-support |
| getUserSupportTickets(userId) | GET | /user-support?userId=... |

---

## 11. Backend Architecture (Flask)

**File:** backend/app.py — 2,359 lines, single-file monolith

### Application Setup

```python
app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])
# Data files are loaded from disk on every request — no in-memory caching
```

### Data Files

```
BASE_DIR/data/json/siteData.json
BASE_DIR/data/json/productData.json
BASE_DIR/data/json/userData.json
```

### Atomic Write Pattern

```python
def save_json(file_path, data):
    temp_file = file_path.with_suffix(".tmp")
    # Write to .tmp then rename — prevents partial/corrupt writes
    temp_file.replace(file_path)
```

### Collection Helpers

- get_users() — parses userData.json; supports list or {"users":[...]} or {"userData":[...]}
- get_products() — parses productData.json; supports list or {"products":[...]} or {"productData":[...]}
- find_user(users, user_id) — linear scan by id
- find_product(products, product_id) — linear scan by id

### Product Projection Functions

- get_card_product(product) — lightweight card data (title, price, badge, specs, rating)
- get_details_product(product) — full product (all fields for the details page)
- get_homepage_best_seller(product) — minimal best-seller widget data
- get_homepage_top_rated(product) — minimal top-rated widget data

### Order ID Generation

- generate_order_id() → "ORD-YYYYMMDD-NNNN" (4 random digits)
- generate_transaction_id() → "TXN-NNNNNNNN" (8 random digits)

### Server Run

```python
app.run(host="127.0.0.1", port=5000, debug=True)
```
Bound to 127.0.0.1 only. debug=True must be disabled before any deployment.

---

## 12. Backend API Routes Reference

### Health
| Method | Path | Description |
|---|---|---|
| GET | /api/health | Returns server running status |

### Site Data
| Method | Path | Description |
|---|---|---|
| GET | /api/site-data | Full siteData.json |
| GET | /api/site-data/auth-banners | Auth banner images list |
| POST | /api/user-support | Create support ticket |
| GET | /api/user-support?userId=... | Get support tickets (filtered) |

### Images
| Method | Path | Description |
|---|---|---|
| GET | /images/<path:filename> | Serve static image from backend/data/images/ |

### Products
| Method | Path | Description |
|---|---|---|
| GET | /api/products | All products (raw) |
| GET | /api/products/homepage-products | Curated: group1 (lap-001..009), group2 (lap-010..018), bestSellers (lap-019..022), topRated (lap-008..011) |
| GET | /api/products/shoppage-products | Shop listing (lap-001..015) |
| GET | /api/products/<product_id> | Single product — full detail projection |
| GET | /api/products/<product_id>/similar | 5 fixed similar products (lap-001..007 minus current) |
| POST | /api/products/<product_id>/reviews | Add review (persists to productData.json) |
| POST | /api/products/<product_id>/faq | Add FAQ (auto-answer placeholder) |

### Users
| Method | Path | Description |
|---|---|---|
| POST | /api/users | Create user (Firebase UID as id) |
| GET | /api/users/<user_id> | Get full user (enriches reviewsSummary) |
| PATCH/PUT | /api/users/<user_id>/profile | Update firstName, lastName, phone |
| PATCH/PUT | /api/users/<user_id>/notifications | Mark notifications read |

### Wishlist
| Method | Path | Description |
|---|---|---|
| GET | /api/users/<user_id>/wishlist | Get wishlist (array of product IDs) |
| POST | /api/users/<user_id>/wishlist | Add product (deduplication) |
| DELETE | /api/users/<user_id>/wishlist/<product_id> | Remove from wishlist |
| DELETE | /api/users/<user_id>/wishlist | Clear entire wishlist |
| POST | /api/users/<user_id>/wishlist/move-to-cart | Move all wishlist to cart |

### Cart
| Method | Path | Description |
|---|---|---|
| GET | /api/users/<user_id>/cart | Get cartList |
| POST | /api/users/<user_id>/cart | Add/update item (upsert by productId) |
| PATCH | /api/users/<user_id>/cart/<product_id> | Update quantity |
| DELETE | /api/users/<user_id>/cart/<product_id> | Remove item |
| DELETE | /api/users/<user_id>/cart | Clear entire cart |
| POST | /api/users/<user_id>/cart/<product_id>/move-to-wishlist | Move cart item to wishlist |

### Status Check
| Method | Path | Description |
|---|---|---|
| GET | /api/users/<user_id>/wishlist-cart-status/<product_id> | Returns {wishlistStatus, cartStatus, cartData} |

### Orders
| Method | Path | Description |
|---|---|---|
| POST | /api/users/<user_id>/orders | Create order (validates items, address, delivery, cost, payment) |

### Addresses
| Method | Path | Description |
|---|---|---|
| GET | /api/users/<user_id>/addresses | Get address list |
| POST | /api/users/<user_id>/addresses | Add address (first auto-becomes default) |
| PATCH/PUT | /api/users/<user_id>/addresses/<address_id> | Update address |
| PATCH | /api/users/<user_id>/addresses/<address_id>/default | Set as default |
| DELETE | /api/users/<user_id>/addresses/<address_id> | Delete (blocked if isDefault) |

### Payment Methods
| Method | Path | Description |
|---|---|---|
| GET | /api/users/<user_id>/payment-methods | Get payment methods |
| POST | /api/users/<user_id>/payment-methods | Add payment method (first auto-becomes default) |
| PATCH | /api/users/<user_id>/payment-methods/<pm_id>/default | Set as default |
| DELETE | /api/users/<user_id>/payment-methods/<pm_id> | Delete (blocked if isDefault) |

---

## 13. Data Layer (JSON Flat-Files)

| File | Contents |
|---|---|
| productData.json | 22 laptop products (~20K lines) |
| userData.json | 12 seed users + live appended data |
| siteData.json | Auth banners + support tickets array |
| db.json | Legacy json-server format (NOT used by Flask) |

### Persistence Characteristics

- No database server — plain JSON files on disk
- Atomic writes via temp file rename
- Full-file load on every request — O(n) per call; adequate for prototype scale
- No migrations — schema changes require manual JSON edits
- No transactions — concurrent writes could theoretically collide
- Data grows — every order, review, address, notification appends to userData.json

---

## 14. User Data Model

Each user object (set by create_user route, keyed to Firebase UID):

```json
{
  "id": "<Firebase UID>",
  "accountStatus": "active",
  "profile": {
    "firstName": "", "lastName": "", "email": "",
    "phone": "", "avatarInitials": "NR", "avatarUrl": "", "joinedDate": ""
  },
  "security": {
    "twoFactorEnabled": false, "lastPasswordChange": "", "activeSessions": []
  },
  "preferences": {
    "currency": "USD", "marketingEmails": false,
    "orderUpdatesSms": false, "theme": "light"
  },
  "addresses": [],
  "paymentMethods": [],
  "wishlist": ["product-id-1"],
  "cartList": [{"id": "product-id", "quantity": 2, "variant": [...]}],
  "recentOrdersSummary": [],
  "ordersSummary": [
    {
      "orderId": "ORD-20260917-4821",
      "items": [...], "address": {...}, "delivery": {...},
      "cost": {"subtotal": 0, "discount": 0, "tax": 0, "grandTotal": 0},
      "payment": {"method": "cod", "status": "pending", "transaction": "TXN-..."},
      "orderStatus": "processing",
      "orderDate": "2026-09-17T..."
    }
  ],
  "reviewsSummary": [{"productId": "...", "reviewId": "..."}],
  "notifications": [{"id": "...", "isRead": false}]
}
```

User `id` = Firebase UID. The frontend passes user.uid as userId in all API calls.

---

## 15. Product Data Model

```json
{
  "id": "lap-001",
  "title": "Full product title",
  "name": "short-slug",
  "sku": "LAP-...",
  "brandPill": "Brand pill text",
  "category": "Laptops & Notebooks",
  "mainImage": "/images/...",
  "thumbnails": [...],
  "badge": {"text": "FLASH SALE", "type": "flash"},
  "price": {"current": 999, "old": 1199, "discount": "17%"},
  "cardSpecs": ["spec1", "spec2"],
  "variants": [
    {"type": "RAM", "options": [
      {"name": "16GB", "priceModifier": 0, "isDefault": true},
      {"name": "32GB", "priceModifier": 150}
    ]}
  ],
  "quickOverview": [...],
  "specs": [...],
  "description": {"heading": "", "paragraphs": [], "boxContents": []},
  "compatibilityChecks": [],
  "review": {"score": 4.8, "count": 128, "bars": [...], "list": [...]},
  "faq": [{"q": "...", "a": "..."}],
  "salesMetrics": {
    "unitsSoldThisMonth": 42,
    "flashDeal": {"sold": 85, "total": 100, "remaining": 15}
  }
}
```

**Current Catalogue:** All 22 products are "Laptops & Notebooks". Shop shows lap-001 through lap-015.

---

## 16. Design System & Global Styles

### Fonts (global.css)

- Body: Plus Jakarta Sans (400/500/600/700/800 weights, Google Fonts)
- Mono: JetBrains Mono (spec values, code)
- Fallbacks: system-ui, -apple-system, Segoe UI, Roboto...

### Color Palette

| Token | Value | Use |
|---|---|---|
| --color-primary | #0f172a | Dark navy — primary actions |
| --color-accent | #4f46e5 | Indigo — CTAs, focus rings |
| --color-background | #ffffff | Page background |
| --color-text-primary | #0f172a | Headings |
| --color-text-secondary | #475569 | Body text |
| --color-text-muted | #64748b | Labels, captions |
| --color-success | #059669 | In-stock, success states |
| --color-error | #dc2626 | Errors, out-of-stock |
| --color-warning | #d97706 | Low-stock, warnings |

### Typography Scale

| Token | Value |
|---|---|
| --font-size-display | clamp(2.25rem, 4vw + 1rem, 3.5rem) |
| --font-size-h1 | clamp(1.75rem, 2.5vw + 0.75rem, 2.5rem) |
| --font-size-h2 | clamp(1.35rem, 1.8vw + 0.5rem, 1.875rem) |
| --font-size-body | 0.9375rem (15px) |
| --font-size-caption | 0.75rem (12px) |

### Layout Tokens

| Token | Value |
|---|---|
| --container-max-width | 1280px |
| --container-padding | clamp(16px, 3vw, 32px) |
| --header-height | 60px |
| --admin-sidebar-width | 260px |

### Accessibility

- prefers-reduced-motion: disables all animations system-wide
- :focus-visible: 2px solid --color-accent outline

### common.css (2,008 lines)

Reusable classes for containers, typography, buttons (btn-primary, btn-secondary), form controls, badges, modals, toasts, tabs, skeleton loaders, and empty states.

---

## 17. Component Library Overview

### Shared / Common

| Component | Purpose |
|---|---|
| AnnouncementBar | Top promo strip (built, inactive) |
| BreadcrumbNavigation | Breadcrumb trail (used in Shop) |
| Footer | Site footer (built, inactive — commented in App.js) |
| ProductCard | Reusable card (Home, Shop, WishList) |

### Navigation

| Component | Status |
|---|---|
| Navbar | Active — logo, links, wishlist/cart/user icons |
| NavbarMegaMenu | Built, commented out in Navbar.js |
| MobileDrawer | Mobile slide-in nav drawer |

---

## 18. HomePage Components

Home.js is a section assembler. Only HomeProductsList is active — all others are commented out.

| Section | Status | Description |
|---|---|---|
| HomeHero | Inactive | Hero banner/slider |
| HomeCategory | Inactive | Category quick-links |
| HomeFlashDeal | Inactive | Flash deal countdown |
| HomeNew | Inactive | New arrivals |
| HomeTopRated | Inactive | Top-rated products |
| **HomeProductsList** | **ACTIVE** | Main listing (GET /api/products/homepage-products) |
| HomeRecommand | Inactive | Recommended products |
| HomeBuildPC | Inactive | Build-your-PC configurator |
| HomeEvents | Inactive | Events showcase |
| HomeBlogs | Inactive | Blog post cards |
| HomeAbout | Inactive | About brand section |
| HomeNewsletter | Inactive | Email newsletter sign-up |

---

## 19. Shop Page Components

Shop.js (591 lines) mixes hardcoded mock data with real API integration.

| Sub-Component | Data Source |
|---|---|
| ShopSearchBox | Client-side filtering (on hardcoded data) |
| ShopQuickCategory | Static category chips |
| ShopSidebar | Filter panel UI (no functional filtering wired) |
| ShopCatalogToolbar | Sort / view toggle |
| ShopProduct | Product grid (ProductCard) |
| ShopRecommand | "Recommended" section |

**DATA ISSUE:** activeFilters and catalogProducts are hardcoded arrays with Unsplash image URLs. getShoppageProducts() is imported but not connected to the primary product listing. The real backend data is not displayed in the shop grid.

---

## 20. Product Details Page

File: ProductDetails.js — 813 lines

### Features

- Fetches product by :productId via getProductDataById()
- Checks wishlist/cart status on load via checkWishlistCartStatus()
- Product image gallery with thumbnail selector
- Variant selector (RAM, storage, etc.) with price modification
- Quantity selector
- "Add to Cart" / "Buy Now" buttons
- "Add to Wishlist" / "Remove from Wishlist" toggle
- Review section with star histogram and review list
- "Write a Review" modal → submitProductReview()
- FAQ section with "Ask a Question" → submitProductFAQ()
- Similar products section (5 fixed products via backend)
- Auth-aware: unauthenticated users prompted to sign-in on cart/wishlist actions

### Buy-Now Flow

Clicking "Buy Now" sets checkout.checkoutItems and checkout.source = 'buy-now', navigates to /product-delivary.

---

## 21. Cart System

File: Cart.js — 402 lines

### Features

- Loads cart by Firebase UID via getCartByUser(user_id)
- Fetches full product data for each item via Promise.all
- Quantity increment/decrement via updateCartItemQuantity()
- Remove item via removeProductFromCartlist()
- Move item to wishlist via moveCartItemToWishlist()
- Clear entire cart via clearCart()
- Price: basePrice + sum(variant.priceModifier)
- cartSubtotal computed with useMemo
- "Proceed to Checkout" sets checkout context and navigates to /product-delivary

---

## 22. Wishlist System

File: WishList.js — 197 lines

### Features

- Loads wishlist via getWishListByUser(user_id)
- Renders items as ProductCard
- Remove individual items
- Clear all items
- Move all to cart

### BUG: Hardcoded User ID

```js
// WishList.js line 8:
const user_id = 'usr_998811223';
```

Every authenticated user sees the same hardcoded seed user's wishlist. This is a critical functional bug.

---

## 23. Checkout Flow (3-Step)

State is passed between steps via CheckoutContext.

### Step 1: Delivery (CheckOutDelivery.js — 854 lines)

- Loads user's saved addresses
- Select existing or add new address
- New address form uses BANGLADESH_DISTRICTS dropdown
- Shipping methods: Standard ($0), Express ($14.99), Same-Day ($24.99)
- Sets checkout.delivery and checkout.address → navigates to /product-Review

### Step 2: Review (CheckOutReview.js)

- Order summary (items, quantities, variants, prices)
- Delivery method and address display
- Subtotal, delivery cost, tax, grand total calculation
- Navigates to /product-payment

### Step 3: Payment (CheckOutPayment.js)

- Payment options: Cash on Delivery or Credit/Debit Card
- Card: collects number (last 4 only stored), expiry, CVV, name
- Calls createOrder(userId, orderData) → POST /api/users/:id/orders
- On success → navigates to /order-confirmation with {state: {order}}

### Checkout Context Structure

```js
checkout = {
  checkoutItems: [{id, quantity, variant, product}],
  source: 'cart' | 'buy-now',
  delivery: {name, price},
  address: {...addressObject},
  payment: {method: 'cod' | 'card', ...}
}
```

---

## 24. Order Confirmation

File: OrderConfirmation.js — 799 lines

- Receives order from location.state.order
- No order in state → redirects to /product-delivary
- Displays: order ID, items, delivery address, payment info, cost breakdown
- Delivery date estimate:
  - Same-day: today
  - Express: +1 to +2 days
  - Standard: +3 to +5 days

---

## 25. Account Dashboard

Account.js (222 lines) renders a 260px sidebar with navigation + dynamic content via nested Routes.

### Account Sub-Pages

| Section | Key Features |
|---|---|
| AccountDashboard (431 lines) | Stats cards (orders, addresses, wishlist, cart count), recent orders, default address |
| MyOrders (727 lines) | Order history, search, status filter tabs (All/Processing/Shipped/Delivered/Cancelled) |
| ShippingAddress | Address book — add, edit, delete, set default |
| PersonalInfo | Edit name, phone, avatar initials; update Firebase display name |
| MyReview | List of submitted product reviews |
| Notifications | Notification list, mark-read, mark-all-read |
| PaymentMethod | Saved payment methods — add, delete, set default |
| PasswordSecurity | Change password (re-authentication required) |
| HelpSupport | Support ticket submit + view past tickets |
| OrderDetails | Single order detail view |

### Avatar Logic

```js
avatarInitials = userData?.profile?.avatarInitials
  || `${firstName[0]}${lastName[0]}`.toUpperCase()
  || 'LU'
```

### BUG: Logout Not Awaited

```js
// Account.js line 54:
const result = logout();  // MISSING await
// result.success is undefined — success check never works
```

---

## 26. Authentication Pages

All share AuthLayout (split-panel: rotating banner image + form).

| Page | Route | Description |
|---|---|---|
| SignIn | /authentication/signin | Email/password + Google + Facebook + demo autofill |
| SignUp | /authentication/signup | Registration form → sends passwordless link |
| VerifyEmail | /authentication/verify-email | Completes passwordless sign-in + creates backend user |
| ForgetPassword | /authentication/forget-password | Sends password reset email |
| ResetPassword | /authentication/reset-password | New password form |

### Password Requirements (client-validated)

1. At least 8 characters
2. At least one uppercase letter (A-Z)
3. At least one number (0-9)
4. At least one special symbol

---

## 27. Image Serving

Backend serves images via:

```python
@app.get("/images/<path:filename>")
def serve_image(filename):
    return send_from_directory(IMAGE_DIR, filename)
```

- Images from: backend/data/images/ (currently only banners/)
- Auth banners fetched via /api/site-data/auth-banners, served via /images/
- Product images in productData.json currently use /images/ paths (stored locally)
- Shop page hardcoded mock data uses external Unsplash URLs

---

## 28. Admin Panel

The design tokens in global.css include:

```css
--admin-sidebar-width: 260px;
--admin-header-height: 64px;
```

**No admin panel components or routes were found** in the current codebase. These tokens suggest an admin panel is planned but not yet built in this repository.

---

## 29. Commented-Out / Incomplete Features

| Feature | Location | Status |
|---|---|---|
| AnnouncementBar | App.js L44 | Component exists, commented in layout |
| Footer | App.js L47 | Component exists, commented in layout |
| NavbarMegaMenu | Navbar.js L51 | Component exists, commented in nav |
| Global search input | Navbar.js L61-67 | UI commented out |
| /special route | App.js L63 | Special component exists |
| /buildpc route | App.js L64 | BuildPC component exists |
| /blogs route | App.js L65 | Blogs component exists |
| /events route | App.js L66 | Events component exists |
| /about route | App.js L67 | About component exists |
| HomeHero | Home.js L21 | Built, inactive |
| HomeCategory | Home.js L22 | Built, inactive |
| HomeFlashDeal | Home.js L23 | Built, inactive |
| HomeNew | Home.js L24 | Built, inactive |
| HomeTopRated | Home.js L25 | Built, inactive |
| HomeRecommand | Home.js L27 | Built, inactive |
| HomeBuildPC | Home.js L28 | Built, inactive |
| HomeEvents | Home.js L29 | Built, inactive |
| HomeBlogs | Home.js L30 | Built, inactive |
| HomeAbout | Home.js L31 | Built, inactive |
| HomeNewsletter | Home.js L32 | Built, inactive |
| Nav: Specials/BuildPC/Blogs/Events/About links | Navbar.js L53-57 | Commented |
| Duplicate email check | app.py L733-739 | Logic present, commented out |
| json-server script | package.json | Legacy "server" script (not used) |
| db.json | backend/data/json/ | Legacy json-server file (not used by Flask) |

---

## 30. Known Issues & Bugs

| Severity | Location | Issue |
|---|---|---|
| HIGH | WishList.js L8 | Hardcoded user ID 'usr_998811223' — all users see the same wishlist |
| HIGH | Account.js L54 | Missing await on logout() — result.success never reads correctly |
| MEDIUM | App.js L75 | Typo: /product-delivary (missing 'e') |
| MEDIUM | App.js L76 | Typo: /product-Review (inconsistent capitalisation) |
| MEDIUM | AuthService.js L250 | Reset URL hardcoded to http://localhost:3000/reset-password |
| MEDIUM | Shop.js | Hardcoded mock product data — real API products not integrated into shop listing |
| MEDIUM | AccountDashboard.js L34 | Hardcoded fallback user ID 'usr_998811223' for live counts |
| LOW | ProtectedRoute.js L10 | Loading state is bare <div>Loading...</div> — no styled loader |
| LOW | app.py L2356 | debug=True in app.run() — exposes Werkzeug debugger |
| LOW | firebase.config.js | API key hardcoded in source — should use environment variables |
| LOW | apiManager.js L1 | API base URL hardcoded — should use .env |
| LOW | app.py L503 | datetime.now().strftime("%-d") uses Linux-only format — fails on Windows |
| LOW | Various | "Recommand" misspelled throughout — HomeRecommand, ShopRecommand, etc. |

---

## 31. Security Observations

| Area | Finding | Risk |
|---|---|---|
| API Authorization | **No auth token validation on Flask backend** — any request with a valid-looking UID succeeds | CRITICAL |
| Firebase API Key | Hardcoded in firebase.config.js source | Low (Firebase keys are designed to be public; security enforced by Firebase Rules) |
| CORS | Restricted to http://localhost:3000 only | OK for development |
| Payment Data | Only card last4 stored — no full PAN | Good |
| Password Reset URL | Hardcoded to localhost:3000 | Medium — breaks on staging/production |
| Image Serving | send_from_directory limits scope to IMAGE_DIR | Good |
| Input Validation | Backend validates required fields for orders, addresses, tickets | Good |
| Default Address Delete | Backend blocks deletion of isDefault address | Good |
| Debug Mode | Flask debug=True exposes interactive Werkzeug debugger | High if deployed |
| Rate Limiting | None — any IP can hammer the API | Medium for production |

**Critical Finding:** The Flask API performs no Firebase token verification. Any client that knows a user's Firebase UID can read/write that user's cart, wishlist, orders, and addresses. For production, the backend MUST verify Firebase ID tokens on every protected endpoint using firebase-admin.

---

## 32. Performance Observations

| Area | Finding |
|---|---|
| Backend reads | Full JSON file load on every request — fast for 22 products / ~12 users, will slow as data grows |
| Frontend fetching | Each page independently fetches on mount — no shared cache or prefetch |
| Cart page | N+1 pattern: 1 cart fetch + 1 product fetch per item |
| Product Details | Parallel Promise.all for product + wishlist/cart status — well optimised |
| AccountDashboard | 2 parallel live API calls + parent getUserData call on mount |
| MyOrders | Deduplicates product IDs before parallel fetch — good pattern |
| Images | Auth banners served by Flask; product images use /images/ local paths |
| Font loading | Google Fonts loaded in global.css — can delay first paint if CDN is slow |
| Code splitting | No React.lazy() or Suspense — all components eagerly imported in App.js |
| Memoisation | useMemo used only in Cart.js for subtotal; no React.memo on cards |
| CSS size | common.css is 2,008 lines — large but all utility classes are potentially used |

---

## 33. Recommended Next Steps

### Immediate / Critical

1. **Fix WishList user ID** — Replace hardcoded 'usr_998811223' with user?.uid from useAuth() hook
2. **Fix missing await on logout** — Add await to logout() call in Account.js line 54
3. **Add Firebase token verification to Flask** — Use firebase-admin SDK to decode/verify ID tokens on every protected route
4. **Fix route path typos** — Rename /product-delivary to /product-delivery and /product-Review to /product-review
5. **Move secrets to environment variables** — Firebase config and API base URL should use .env / process.env.REACT_APP_*
6. **Disable Flask debug mode** — Set debug=False or use environment variable

### Short-Term Improvements

7. **Integrate real product data into Shop page** — Replace hardcoded catalogProducts with getShoppageProducts() response
8. **Wire ShopSidebar filtering** — Connect filter state to actual product list rendering
9. **Add loading skeletons** — Replace bare Loading... divs with styled skeleton loaders from common.css
10. **Activate Home sections** — Uncomment and wire remaining home sections (Hero, Category, Flash Deal, etc.)
11. **Activate Navbar mega-menu** — Uncomment NavbarMegaMenu and implement category-based navigation

### Medium-Term Architecture

12. **Introduce a real database** — Replace JSON flat-files with PostgreSQL or MongoDB for concurrent write safety and scalability
13. **Add React.lazy() code splitting** — Lazy-load heavy pages (ProductDetails, Account, Checkout)
14. **Implement server-side search and filtering** — Move product search/filter to backend for scalability
15. **Standardise product image management** — Move all product images to backend/CDN; normalise URLs in productData.json
16. **Build the Admin panel** — Design tokens (--admin-sidebar-width) confirm this is planned
17. **Expand product catalogue** — Add GPU, CPU, RAM, storage, and peripherals categories

### Production Readiness

18. **Integrate a real payment gateway** — Stripe or similar; replace simulated payment
19. **Add rate limiting** — Flask-Limiter or reverse proxy (nginx)
20. **Update CORS for production** — Change origins to the actual production domain
21. **Fix password reset URL** — Use window.location.origin dynamically (same pattern as sendRegisterLink)
22. **Add SEO** — meta descriptions, page titles, Open Graph tags per route
23. **Add React error boundaries** — Prevent white-screen crashes from uncaught render errors

---

*End of Report — LUMEN Hardware Current-State Audit*
*All findings sourced directly from live code at time of scan (2026-09-17).*
