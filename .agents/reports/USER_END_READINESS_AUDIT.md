# LUMEN Hardware — Complete Project Inspection & User-End Readiness Audit

**Audit Date:** November 8, 2026  
**Audited By:** Senior Full-Stack Software Architect, QA Engineer, Security Reviewer & UI/UX Evaluator  
**Repository:** `LUMEN Hardware E-commerce Platform`  
**Target File:** `USER_END_READINESS_AUDIT.md`  

---

## 1. Executive Summary

### 1.1 Overall Readiness Verdict: **NOT READY FOR ADMIN PANEL DEVELOPMENT**

The customer-facing application presents a modern, visually appealing technology brand aesthetic inspired by high-end PC retailers (NZXT, Framework, Newegg). The user interface is rich with animations, custom SVG icons, and a cohesive Navy/White/Indigo design system. Essential user-facing pages have been drafted, including the **Homepage**, **Shop catalog**, **Product Details**, **Side-by-side Hardware Compare**, **Step-by-step PC Builder**, **Shopping Cart**, **3-Step Checkout**, **Customer Account Portal**, and **About Us page**.

However, a thorough code-level inspection reveals that the application is **architecturally decoupled, functionally fragile, and harbors critical security vulnerabilities**. Starting Admin Panel development immediately on top of the current codebase would compound severe foundational bugs and require subsequent architectural rewrites.

### 1.2 Key Audit Highlights

| Area | Status | Major Findings |
| :--- | :---: | :--- |
| **Security & Authentication** | 🔴 **CRITICAL (P0)** | Backend endpoints are completely unauthenticated (`user_id` in URL with zero token validation). User plaintext passwords are saved to `localStorage` during sign-up. Social logins (Google/Facebook) fail due to an invalid email form pre-check. Password reset links point to a non-existent URL. |
| **API & Backend Integration** | 🔴 **HIGH RISK (P1)** | Hardcoded `http://localhost:5000` base URLs. No Authorization headers sent in frontend requests. Orders do not clear user carts or decrement stock. Multiple incompatible product schemas across different endpoints. |
| **Shopping & E-Commerce Logic** | 🟡 **DEFECTIVE (P1)** | Guest users cannot add items to cart or wishlist (API calls `/users/undefined/cart` returning 404). PC Builder "Add Complete Build to Cart" silently drops unmapped components (coolers, PSUs, cases). Cart coupon system is non-functional static HTML. Tax is $0 in cart but jumps to 8% in checkout without notice. |
| **Frontend Code Quality** | 🟡 **MIXED (P2)** | 22,705 lines of CSS across 76 files with 14 fragmented breakpoints. Mounting 30 product cards triggers 30 simultaneous full-user profile HTTP requests (N+1 network explosion). Over 15 orphaned/commented-out components. |
| **Mobile Navigation & Footer** | 🔴 **BROKEN (P1)** | The mobile hamburger menu button has no click handler or drawer attached. The Footer contains raw HTML links pointing to non-existent `pages/products.html` and dead `#hash` anchors. |
| **Test Coverage** | 🔴 **ZERO (P0)** | 0 unit tests, 0 integration tests, 0 end-to-end tests across both frontend and backend. |

---

## 2. Project Architecture and Structure

### 2.1 Actual Repository File Tree

```
E-commerce-site/
├── .agents/
│   └── rules/completion.md
├── backend/
│   ├── app.py                          # Single monolithic Flask server (2,434 lines, 39 endpoints)
│   ├── requirements.txt                # Python dependencies (missing firebase-admin, pytest)
│   ├── data/
│   │   ├── json/
│   │   │   ├── productData.json        # 203 products (1.2 MB, 8 categories)
│   │   │   ├── userData.json           # User profiles, orders, carts, addresses (60 KB)
│   │   │   ├── siteData.json           # Auth banners and support tickets (18 KB)
│   │   │   └── db.json                 # Unused legacy JSON mockup (291 KB)
│   │   ├── images/banners/             # 5 banner JPGs
│   │   └── manageDataset.js            # Empty 0-byte utility file
│   └── venv/                           # Python 3.10 virtual environment
├── frontend/
│   ├── package.json                    # Dependencies & scripts (Name: "project_1")
│   ├── package-lock.json
│   ├── public/
│   │   ├── index.html
│   │   └── icon.svg
│   ├── design/                         # Static HTML/CSS prototypes (Dead code, ~50+ files)
│   │   ├── admin/                      # HTML mockups for future admin pages
│   │   ├── css/                        # CSS mockups
│   │   ├── Extra/                      # Old design files
│   │   ├── js/                         # Static JS mockups
│   │   └── pages/                      # Static user-end HTML mockups
│   └── src/
│       ├── api/
│       │   └── apiManager.js           # API request blueprint & client methods (625 lines)
│       ├── assets/
│       │   ├── icons/icons.js          # SVG icon library (custom inline icons)
│       │   └── style/
│       │       ├── global.css          # Design tokens & CSS reset (281 lines)
│       │       └── common.css          # Shared UI primitives & buttons (2,007 lines)
│       ├── components/
│       │   ├── Common/                 # Shared components (AnnouncementBar, Breadcrumbs, Functions)
│       │   └── UserEnd/                # Customer-facing features
│       │       ├── About/              # Modular About Us page (8 components + CSS)
│       │       ├── Account/            # Customer account portal (10 sub-views)
│       │       ├── Authentication/     # AuthProvider, AuthService, ProtectedRoute, 5 auth pages
│       │       ├── Blogs/              # Orphaned blog page (commented out in App.js)
│       │       ├── BuildPC/            # Custom PC configurator (Stage, Option, Data)
│       │       ├── Cart/               # Shopping cart page
│       │       ├── Compare/            # Side-by-side hardware comparison page
│       │       ├── Events/             # Orphaned events page (commented out in App.js)
│       │       ├── Footer/             # Global footer (broken HTML links)
│       │       ├── HomePage/           # 24 components (9 active, 15 orphaned/commented out)
│       │       ├── Navbar/             # Global header (search, mega-menu, dead mobile button)
│       │       ├── NavbarMegaMenu/     # Mega menu dropdown
│       │       ├── ProductCard/        # Reusable product card component
│       │       ├── ProductDetails/     # Product single view (848 lines)
│       │       ├── ProductPurchase/    # Checkout flow (Delivery, Payment, Review, Confirmation)
│       │       ├── Shop/               # Shop catalog, sidebar filters, toolbar, search
│       │       ├── Special/            # Orphaned specials page (commented out in App.js)
│       │       └── TempPage/           # Scratch debug page
│       ├── context/
│       │   └── CompareContext.js       # Comparison state management
│       ├── data/
│       │   └── bangladeshDistricts.js  # District list for delivery
│       ├── Firebase/
│       │   └── firebase.config.js      # Firebase client initialization
│       ├── App.js                      # Root router and layout
│       ├── App.css
│       ├── index.js                    # React 19 entry point
│       └── index.css
├── test.txt                            # Empty 0-byte scratch file
└── USER_END_READINESS_AUDIT.md         # This audit report
```

### 2.2 Dead, Orphaned, and Scratch Files Inventory

1. **`backend/data/json/db.json`** (291 KB): Completely unused by `backend/app.py`. A leftover from an early `json-server` prototyping phase.
2. **`backend/data/manageDataset.js`**: 0 bytes, empty file.
3. **`test.txt`**: 0 bytes, empty file in project root.
4. **`frontend/src/components/UserEnd/Cart/cart1.txt`** (15.4 KB): Full code dump / scratch file sitting inside the production `src/` tree.
5. **`frontend/src/components/UserEnd/ProductDetails/product details page.txt`** (36.1 KB): Code dump sitting in production `src/` tree.
6. **`frontend/src/components/UserEnd/Authentication/Pages/VerifyEmail/temp.txt`** (15.7 KB): Scratch code dump in production `src/` tree.
7. **`frontend/src/components/UserEnd/TempPage/`**: Debug temporary page still registered in `App.js` route `/temppage`.
8. **`frontend/design/`**: 60+ static HTML, JS, and CSS files from the original non-React prototype. Bloats the repository and causes confusion (e.g., developers copying raw `pages/products.html` links into `Footer.js`).
9. **Commented-out Pages**: `Blogs.js`, `Events.js`, `Special.js` are fully coded but commented out in `App.js` and `Navbar.js`.

---

## 3. Technology Stack Verification

### 3.1 Stack Breakdown

| Component | Target / Claimed | Actual Verified Version | Status |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React 19 | `react@19.2.8`, `react-dom@19.2.8` | Verified |
| **Routing** | React Router | `react-router-dom@7.18.3` | Verified (v7) |
| **Build Tool** | Create React App | `react-scripts@5.0.1` | Verified |
| **Auth Client** | Firebase | `firebase@12.18.0` | Verified |
| **Icons** | Custom SVG | Custom SVG in `icons.js` | Verified |
| **CSS System** | Custom Tokens | `global.css` (tokens) + `common.css` + Scoped CSS | Verified |
| **Backend Framework** | Python / Flask | Python 3.10.22, `Flask@3.1.3`, `Werkzeug@3.1.8` | Verified |
| **CORS** | Flask-CORS | `flask-cors@6.0.5` | Verified |
| **Persistence** | JSON Data Files | Python `json` module with atomic `.tmp` file replace | Verified |

### 3.2 Unused and Deprecated Dependencies

- **`@fortawesome/*`** (5 packages):
  - `@fortawesome/fontawesome-svg-core@^7.3.1`
  - `@fortawesome/free-brands-svg-icons@^7.3.1`
  - `@fortawesome/free-regular-svg-icons@^7.3.1`
  - `@fortawesome/free-solid-svg-icons@^7.3.1`
  - `@fortawesome/react-fontawesome@^3.5.0`  
  *Audit Result:* A grep across `frontend/src/` shows **zero** imports of FontAwesome. All icons are custom inline SVG components in `icons.js`. These 5 packages represent pure dead weight in `package.json` and `node_modules`.
- **`json-server@^1.0.0-beta.15`**: Only referenced in `"server": "json-server ./src/FakeData/db.json --port 3001"`. The folder `./src/FakeData/` does not exist, so running this script crashes with `ENOENT`.

---

## 4. User-End Feature Inventory

| Module | Feature | UI Done? | Backend Connected? | Working Correctly? | Edge Cases Handled? |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Header** | Logo & Primary Nav | Yes | Static | Yes | Links valid |
| **Header** | Mega Menu Dropdown | Yes | Static | Yes | Categories valid |
| **Header** | Global Search Bar | Yes | Static Suggestions | Partial | Navigates to `/shop?search=...` |
| **Header** | Mobile Hamburger Menu | Yes | No | 🔴 **Broken** | No click handler / No drawer |
| **Header** | Cart & Wishlist Badges | Yes | No | 🔴 **Broken** | Hardcoded `display: none; 0` |
| **Footer** | Brand Info & Copyright | Yes | Static | Yes | N/A |
| **Footer** | Category & Account Links | Yes | No | 🔴 **Broken** | Raw HTML links (`pages/products.html`) |
| **Homepage** | Hero Banner Slider | Yes | Yes (`/site-data/hero-slides`) | Yes | Auto-rotates & pauses |
| **Homepage** | Quick Categories | Yes | Static | Yes | Routes to shop |
| **Homepage** | Product Tabs Grid | Yes | Yes (`/products/homepage-products`) | Yes | Group 1 & 2 switch |
| **Homepage** | Build PC Banner | Yes | Static | Yes | Routes to `/buildpc` |
| **Homepage** | Trust & About Summary | Yes | Yes (`/site-data/about`) | Yes | Fallback works |
| **Homepage** | Flash Deals / New / Top Rated | Yes | No | 🔴 **Orphaned** | Commented out in `Home.js` |
| **Shop** | Product Catalog Grid | Yes | Yes (`/products/shoppage-products`) | Yes | 203 products render |
| **Shop** | Multi-attribute Filtering | Yes | Client-side `useMemo` | Yes | Category, brand, price, rating |
| **Shop** | Sorting (Price, Rating, Sales) | Yes | Client-side `useMemo` | Yes | Correct sorting |
| **Shop** | Grid / List View Modes | Yes | Client-side | Yes | Responsive layout |
| **Shop** | Active Filter Chips | Yes | Client-side | Yes | Removable individual chips |
| **Product Details** | Image Gallery & Zoom | Yes | Static images | Yes | Thumbnail click works |
| **Product Details** | Variant Selector & Pricing | Yes | Calculates unit + modifier | Yes | Updates price dynamically |
| **Product Details** | Add to Cart | Yes | Yes (`/users/<id>/cart`) | 🟡 **Partial** | 🔴 Fails for unauthenticated users |
| **Product Details** | Add to Wishlist | Yes | Yes (`/users/<id>/wishlist`) | 🟡 **Partial** | 🔴 Fails for unauthenticated users |
| **Product Details** | Submit Review & Rating | Yes | Yes (`/products/<id>/reviews`) | Yes | Appends review to product |
| **Product Details** | Submit Technical FAQ | Yes | Yes (`/products/<id>/faq`) | Yes | Appends question to product |
| **Product Details** | Express 1-Click Buy Now | Yes | `CheckoutContext` | Yes | Direct checkout route |
| **Product Details** | Sticky Bottom Purchase Bar | Yes | Client-side scroll observer | Yes | Triggers at bottom of page |
| **Compare** | Add / Remove from Compare | Yes | `CompareContext` | Yes | Persisted in `localStorage` |
| **Compare** | Category Conflict Modal | Yes | `CompareContext` | Yes | Offers category overwrite |
| **Compare** | Side-by-Side Spec Diffing | Yes | Client-side | Yes | Highlights spec differences |
| **Build PC** | 9-Stage Component Chooser | Yes | Local Builder Data | Yes | Real-time socket & wattage check |
| **Build PC** | Accordion Expand / Collapse | Yes | Client-side state | Yes | Verified |
| **Build PC** | Interactive FAQ | Yes | Client-side state | Yes | Verified |
| **Build PC** | Save Build to Browser | Yes | `localStorage` | Yes | Verified |
| **Build PC** | Add Complete Build to Cart | Yes | Yes (`/users/<id>/cart`) | 🔴 **Broken** | Coolers, PSUs, cases fail (unmapped) |
| **Cart** | Cart Item List & Variants | Yes | Yes (`/users/<id>/cart`) | Yes | Shows selected variants |
| **Cart** | Quantity Update (1-5) | Yes | Yes (`/users/<id>/cart/<id>`) | Yes | Patches quantity |
| **Cart** | Move Item to Wishlist | Yes | Yes (`.../move-to-wishlist`) | Yes | Moves item |
| **Cart** | Clear Cart | Yes | Yes (`DELETE .../cart`) | Yes | Empties list |
| **Cart** | Coupon Promo Code Box | Yes | No | 🔴 **Broken** | Non-functional mock UI |
| **Cart** | Price Breakdown & Tax | Yes | Client-side | 🟡 **Defective**| Shows $0 tax (Checkout adds 8%) |
| **Auth** | Email & Password Sign In | Yes | Firebase Auth | Yes | Verified |
| **Auth** | Google & Facebook OAuth | Yes | Firebase Popup | 🔴 **Broken** | Blocked by form email check |
| **Auth** | Sign Up & Email Verification | Yes | Firebase Passwordless Link | 🔴 **Broken** | P0 security flaw + crashes cross-device |
| **Auth** | Forgot Password Request | Yes | Firebase Auth | Yes | Sends reset email |
| **Auth** | Reset Password Completion | Yes | Firebase Auth | 🔴 **Broken** | Email action URL points to 404 |
| **Checkout** | Step 1: Delivery Address | Yes | Yes (`/users/<id>/addresses`) | Yes | Allows selecting or adding address |
| **Checkout** | Step 1: Delivery Shipping Tier| Yes | `CheckoutContext` | Yes | Standard, Express, Same-Day |
| **Checkout** | Step 2: Order Review | Yes | `CheckoutContext` | Yes | Item breakdown, tax calculation |
| **Checkout** | Step 3: Payment Method | Yes | Simulated (Card, COD) | Yes | Validates card fields |
| **Checkout** | Order Creation | Yes | Yes (`/users/<id>/orders`) | 🟡 **Partial** | Saves order, but cart is NOT cleared |
| **Checkout** | Step 4: Order Confirmation | Yes | `location.state` | 🟡 **Fragile** | F5 refresh kicks user back to Step 1 |
| **Account** | Dashboard Overview | Yes | Yes (`/users/<id>`) | Yes | Displays stats & recent activity |
| **Account** | Personal Info Update | Yes | Yes (`/users/<id>/profile`) | Yes | Updates name & phone |
| **Account** | Shipping Addresses CRUD | Yes | Yes (`/users/<id>/addresses`) | Yes | Add, edit, delete, default |
| **Account** | Payment Methods CRUD | Yes | Yes (`/users/<id>/payment-methods`) | Yes | Add, delete, default |
| **Account** | Order History List | Yes | Yes (`/users/<id>`) | Yes | Displays order cards & badges |
| **Account** | Order Details View | Yes | In-memory `location.state` | 🟡 **Fragile** | F5 refresh boots user to order list |
| **Account** | Notifications View & Read | Yes | Yes (`/users/<id>/notifications`)| Yes | Mark single / all as read |
| **Account** | Password Change | Yes | Firebase Auth | Yes | Reauthenticates & updates |
| **Account** | Help & Support Ticket Submit | Yes | Yes (`/user-support`) | Yes | Creates and lists tickets |
| **Account** | My Reviews List | Yes | Enriches with `/products/<id>` | Yes | Links to product review tab |
| **About Us** | Modular Brand Story & Values | Yes | Content in `aboutContent.js` | Yes | Fully verified, responsive, clean |

---

## 5. Page-by-Page Functional Audit

### 5.1 Main Website & Navigation
- **Navbar (`frontend/src/components/UserEnd/Navbar/Navbar.js`)**:
  - Global Search: Functional. Submitting navigates to `/shop?search=<term>`. Popular search pills work.
  - Mobile Menu Button: Contains `<button className="menu-toggle" id="mobile-menu-open-btn"><MobileMenuIcon /></button>`. Has **no `onClick` handler** and no mobile drawer modal component. On screen widths `< 1024px`, the hamburger icon appears but does nothing.
  - Badges: Wishlist and Cart count badges are hardcoded to `style={{ display: 'none' }}>0</span>`. There is no global cart/wishlist context updating these counters.
- **Footer (`frontend/src/components/UserEnd/Footer/Footer.js`)**:
  - PC Components & Peripherals links are coded as `<a href="pages/products.html?category=processors">`. In a Create React App build, clicking these results in a 404 or resets the application.
  - Account link points to `<a href="pages/account.html">`.
  - Customer Support and Legal links use dead anchor hashes (`#orders`, `#shipping`, `#privacy`, `#terms`).
- **Homepage (`frontend/src/components/UserEnd/HomePage/Home.js`)**:
  - The rendered sections (`HomeHero`, `HomeCategory`, `HomeProductsList`, `HomeBuildPC`, `HomeAbout`) work cleanly and fetch real data from `/api/products/homepage-products` and `/api/site-data`.
  - 8 sections are imported but commented out (`HomeFlashDeal`, `HomeNew`, `HomeTopRated`, `HomeRecommand`, `HomeEvents`, `HomeBlogs`, `HomeReview`, `HomeNewsletter`), creating dead code and compiler warnings.

### 5.2 Product Discovery (Shop & Product Details)
- **Shop (`frontend/src/components/UserEnd/Shop/Shop.js`)**:
  - Well-implemented client-side filtering and sorting engine via `useMemo`.
  - Synchronizes URL parameters (`?category=...&subcategory=...&search=...`).
  - Active filter chips can be dismissed individually or cleared in bulk.
  - Responsive layout toggles between grid and list modes cleanly.
- **Product Details (`frontend/src/components/UserEnd/ProductDetails/ProductDetails.js`)**:
  - Dynamic variant price calculations correctly update unit price and total price.
  - Unauthenticated user handling is broken: clicking "Add to Cart" or "Add to Wishlist" passes `user_id = undefined` to the API (`/api/users/undefined/cart`), which returns a 404 error from Flask. It does not prompt the user to sign in or cache items locally.
  - Loading and error fallbacks are raw unstyled text (`<div>{error || 'Loading product details...'}</div>`).

### 5.3 Shopping Features (Compare, Build PC, Cart, Wishlist)
- **Compare (`frontend/src/components/UserEnd/Compare/Compare.js`)**:
  - Robust category conflict detection (e.g., trying to compare a GPU with a CPU opens a modal allowing the user to switch categories).
  - Highlighting specification differences works as expected.
- **Build PC (`frontend/src/components/UserEnd/BuildPC/BuildPC.js`)**:
  - Dynamic socket compatibility filtering (AM5 vs LGA1851 vs LGA1700) works in real time.
  - Estimated wattage calculation and power headroom warnings operate accurately.
  - Accordion expand/collapse and interactive FAQ operate smoothly.
  - **Critical Flaw:** "Add Complete Build to Cart" iterates through selected parts and maps IDs using `BUILDER_TO_STORE_PRODUCT_MAP`. Only CPUs, Motherboards, RAM, GPUs, and SSDs are mapped. Coolers (`cooler-1`), Power Supplies (`psu-1`), and Cases (`case-1`) have no mapping and are sent directly to `/api/users/<user_id>/cart`. Because these IDs do not exist in `productData.json`, the backend rejects them with 404. They are silently omitted from the cart.
- **Cart (`frontend/src/components/UserEnd/Cart/Cart.js`)**:
  - Correctly loads item variants and calculates item totals.
  - Promo coupon code input and "Apply" button are static mock elements without state or click handlers.
  - Tax calculation is hardcoded to `$0.00` in the summary breakdown, whereas checkout charges 8% sales tax.
- **Wishlist (`frontend/src/components/UserEnd/WishList/WishList.js`)**:
  - "Move All to Cart" calls the backend endpoint successfully, but fails to call `setWishList([])` in frontend state upon success. The UI continues to show all items until manually refreshed.

### 5.4 Authentication Flow
- **Sign In (`SignIn.js`)**:
  - Email/password authentication functions properly via Firebase.
  - **Critical Flaw:** `handleLogin(method)` executes `await checkAccountExists(email)` using the form's `email` input state before calling `login()`. When a user clicks "Continue with Google" or "Continue with Facebook" without first typing their email into the text box, `checkAccountExists('')` returns `false`, blocking the social login with *"No account exists with this email"*.
- **Sign Up (`SignUp.js`) & Email Verification (`VerifyEmail.js`)**:
  - **Severe Security Vulnerability (P0):** `SignUp.js` line 106 stores the user's plaintext password in `localStorage.setItem('pendingSignupInfo', JSON.stringify({ firstName, lastName, email, password }))`.
  - **Severe Crash (P0):** If the user opens the verification email link on a different browser, tab, or mobile device, `localStorage.getItem('pendingSignupInfo')` is `null`. Line 80 attempts `pendingSignupInfo.firstName`, crashing with an unhandled `TypeError: Cannot read properties of null`.
- **Password Reset (`ForgetPassword.js` & `ResetPassword.js`)**:
  - `AuthService.js` line 232 hardcodes the password reset action URL to `http://localhost:3000/reset-password`.
  - The actual route in `App.js` is `/authentication/reset-password`. Users clicking the link in their email receive a 404 error.

### 5.5 Checkout & Account Management
- **Checkout (`CheckOutDelivery.js`, `CheckOutPayment.js`, `CheckOutReview.js`)**:
  - The 3-step checkout functions and creates real order records in `userData.json` under `ordersSummary`.
  - **Cart Retention Flaw:** Completing an order clears `CheckoutContext` session storage, but **never calls `clearCart()` or deletes items from the user's cart in the backend**. When customers return to `/cart`, their purchased items are still in their cart.
  - **Stock Deductions:** Creating an order does not decrement `quantity` in `productData.json`.
- **Account Portal (`Account.js` and sub-pages)**:
  - Dashboard overview, personal info updates, address CRUD, payment method CRUD, notifications, and support tickets connect to backend endpoints and persist to `userData.json`.
  - **Fragile State in Order Details:** `OrderDetails.js` reads order data solely from `location.state?.order`. Navigating directly or pressing F5 redirects the user to `/account/my-orders`. There is no `/account/my-orders/:orderId` route.
  - **Unawaited Logout:** In `Account.js`, `const result = logout();` is called without `await`.

---

## 6. Frontend Code Quality Audit

### 6.1 State Management & React Lifecycle Warnings

A full production build (`npm run build`) revealed the following compiler warnings:

1. **`MyOrders.js` (Lines 57, 67, 133)**: Logical expression in `orders` causes `useEffect` and `useMemo` dependencies to destabilize on every render.
2. **`CheckOutPayment.js` (Line 68)**: `checkoutItems` logical expression changes dependency identity every render.
3. **`CheckOutReview.js` (Line 62 & 84)**: `checkoutItems` unstable dependency in `useEffect`; missing `getItemUnitPrice` in `useMemo`.
4. **Context Shadowing**: `App.js` declares `export const AuthContext = createContext();` on line 33, while `AuthProvider.js` declares `export const AuthContext = createContext(null);` on line 5. Components importing from `App.js` would receive an uninitialized context.

### 6.2 Anti-Patterns & Fragile Code Constructs

1. **Direct DOM Access in React**:
   - `PaymentMethod.js` line 37: `isDefault: document.getElementById('payment-is-default').checked`. Directly querying the DOM instead of using React controlled component state.
   - `Cart.js` lines 185, 206, 214: Multiple elements use hardcoded static IDs (`id="cart-empty-box"`, `id="cart-main-layout"`), risking selector collisions.
2. **N+1 Network Request Explosion**:
   - `ProductCard.js` runs a `useEffect` that calls `checkWishlistCartStatus(user_id, productId)`.
   - `checkWishlistCartStatus` calls `GET /api/users/<user_id>`, which loads the **entire user profile, addresses, order history, and cart**.
   - If a catalog view displays 30 products, the client browser fires **30 simultaneous identical HTTP requests** for the full user record.
3. **Crude Loading States**:
   - `ProtectedRoute.js`: Returns unstyled `<div>Loading...</div>`.
   - `Account.js`: Returns unstyled `<div>Loading...</div>`.
   - `ProductDetails.js`: Returns unstyled `<div>{error || 'Loading product details...'}</div>`.

---

## 7. API and Frontend-Backend Integration Audit

### 7.1 Backend Route Integration Matrix

| Endpoint | Method | Frontend Caller (`apiManager.js`) | Auth Header Checked? | Input Validation | Status |
| :--- | :---: | :--- | :---: | :---: | :--- |
| `/api/health` | GET | None (direct ping) | No | None | Working |
| `/images/<filename>` | GET | `BACKEND_ROOT + path` | No | Path sanitized | Working |
| `/api/products` | GET | None (raw dump) | No | None | Working |
| `/api/products/<id>` | GET | `getProductDataById` | No | Exists check | Working |
| `/api/products/homepage-products` | GET | `getHomepageProducts` | No | None | Working |
| `/api/products/shoppage-products` | GET | `getShoppageProducts` | No | None | Working |
| `/api/products/<id>/similar` | GET | `getProductSimilar` | No | Exists check | Working |
| `/api/products/<id>/reviews` | POST | `submitProductReview` | 🔴 **None** | Basic stars/text | Working (No user verification) |
| `/api/products/<id>/faq` | POST | `submitProductFAQ` | 🔴 **None** | Non-empty check | Working |
| `/api/users/account-exists` | GET | `checkAccountExists` | 🔴 **None** | Query string | 🔴 Email enumeration vulnerability |
| `/api/users` | POST | `createNewUser` | 🔴 **None** | Required fields | Working |
| `/api/users/<id>/profile` | PATCH | `updateUserProfile` | 🔴 **None** | Basic fields | 🔴 Anyone can mutate any profile |
| `/api/users/<id>` | GET | `getUserData` | 🔴 **None** | Exists check | 🔴 PII leak (full profile, orders, addr) |
| `/api/users/<id>/wishlist-cart-status/<pId>` | GET | (Not called; calls `/users/<id>`) | 🔴 **None** | Exists check | Orphaned endpoint |
| `/api/users/<id>/wishlist` | GET | `getWishListByUser` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/wishlist` | POST | `addProductToWishlist` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/wishlist/<pId>` | DELETE | `removeProductFromWishlist` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/wishlist/move-to-cart` | POST | `moveWishlistToCart` | 🔴 **None** | Exists check | Working (UI state not updated) |
| `/api/users/<id>/wishlist` | DELETE | `clearWishlist` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/cart` | GET | `getCartByUser` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/cart` | POST | `addProductToCartlist` | 🔴 **None** | Exists check | 🔴 Fails if product ID unmapped |
| `/api/users/<id>/cart/<pId>` | PATCH | `updateCartItemQuantity` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/cart/<pId>` | DELETE | `removeProductFromCartlist` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/cart/<pId>/move-to-wishlist` | POST | `moveCartItemToWishlist` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/cart` | DELETE | `clearCart` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/addresses` | GET | `getAddresses` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/addresses` | POST | `addShippingAddress` | 🔴 **None** | Basic validation| Working |
| `/api/users/<id>/addresses/<aId>` | PATCH | `updateShippingAddress` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/addresses/<aId>/default` | PATCH | `setDefaultShippingAddress` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/addresses/<aId>` | DELETE | `deleteShippingAddress` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/payment-methods` | GET | `getPaymentMethods` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/payment-methods` | POST | `addPaymentMethod` | 🔴 **None** | Basic fields | Working |
| `/api/users/<id>/payment-methods/<pmId>/default` | PATCH | `setDefaultPaymentMethod` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/payment-methods/<pmId>` | DELETE | `deletePaymentMethod` | 🔴 **None** | Exists check | Working |
| `/api/users/<id>/notifications` | PATCH | `updateUserNotifications` | 🔴 **None** | Basic fields | Working |
| `/api/users/<id>/orders` | POST | `createOrder` | 🔴 **None** | Validates cost/addr | 🔴 Doesn't clear cart / decrement stock |
| `/api/site-data` | GET | Fallback in `apiManager` | No | None | Working |
| `/api/site-data/auth-banners` | GET | `getAuthBanners` | No | None | Working |
| `/api/site-data/hero-slides` | GET | `getHeroSlides` | No | None | Working |
| `/api/site-data/about` | GET | `getAboutSectionData` | No | None | Working |
| `/api/user-support` | POST | `submitUserSupport` | No | Basic fields | Working |
| `/api/user-support` | GET | `getUserSupportTickets` | No | Filter by userId | Working |

### 7.2 Integration Flaws

1. **Zero Authentication Verification (P0)**: Neither `backend/app.py` nor `apiManager.js` uses or validates JWT tokens, session cookies, or Firebase ID tokens. The backend blindly trusts any `user_id` provided in the path.
2. **Hardcoded URLs**: `apiManager.js` hardcodes `http://localhost:5000/api` and `http://localhost:5000/`. No environment variable fallback (`process.env.REACT_APP_API_URL`).
3. **Data Schema Dissonance**:
   - `shoppage-products` returns flattened objects (`currentPrice`, `mainImage`, `cardSpecs`).
   - `products/<id>` returns nested structures (`price: { current }`, `media: { mainImage }`).
   - Raw `productData.json` uses `pricing: { current }`.
   This forces components to write defensive ternary fallbacks like `p.title || p.name` and `p.brand || p.brandPill`.

---

## 8. UI/UX and Responsive Design Audit

### 8.1 Design System & Typography
- **Strengths**: Plus Jakarta Sans is applied uniformly. The brand palette (`#0f172a` Navy, `#ffffff` White, `#4f46e5` Indigo) is consistent across product cards, buttons, badges, and headers.
- **Weaknesses**:
  - **Breakpoint Fragmentation**: 14 distinct pixel widths are used across CSS files (`1200px`, `1100px`, `1040px`, `1024px`, `992px`, `860px`, `768px`, `640px`, `600px`, `580px`, `560px`, `540px`, `520px`, `480px`). This causes erratic layout transitions when resizing windows.
  - **CSS Token Bypassing**: While `global.css` defines spacing tokens (`--space-1` through `--space-16`), numerous component CSS files use arbitrary pixel values like `padding: 13px 27px;` and `margin-top: 19px;`.

### 8.2 Broken Interactive States
1. **Navbar Mobile Menu Button**: Present on mobile screen widths, but clicking it produces no action (missing click handler, missing drawer).
2. **Cart Coupon Section**: Input and button render cleanly, but cannot be submitted or validated.
3. **Announcement Bar Dismiss**: Has an `&times;` close button with no click handler.
4. **Account Modal**: `Account.js` contains an unrendered modal with hardcoded `<a href="login.html">`.

---

## 9. Business Logic Audit

### 9.1 Calculations and Formulations

| Business Logic | Location | Implemented Logic | Audit Verdict |
| :--- | :--- | :--- | :--- |
| **Product Variant Pricing** | `ProductDetails.js` | Base price + sum of selected option modifiers | ✅ Correct |
| **Cart Subtotal** | `Cart.js` | $\sum (\text{Base} + \text{Variant}) \times \text{Quantity}$ | ✅ Correct |
| **Sales Tax** | `Cart.js` vs `CheckOutReview.js` | Cart: $0.00; Checkout: $(\text{Subtotal} - \text{Discount}) \times 8\%$ | 🔴 **Inconsistent** (Customer surprises) |
| **Shipping Costs** | `CheckOutDelivery.js` | Standard: $0, Express: $14.99, Same-Day: $24.99 | ✅ Correct |
| **Order Total** | `CheckOutPayment.js` | $\text{Subtotal} - \text{Discount} + \text{Shipping} + \text{Tax}$ | ✅ Correct |
| **PC Builder Wattage** | `BuildPC.js` | $\sum \text{Part Watts} \times 1.25$ recommended PSU wattage | ✅ Correct |
| **PC Builder Socket Match** | `BuildPCStage.js` | Cross-references CPU socket vs Motherboard socket | ✅ Correct |
| **PC Builder Cart Export** | `BuildPC.js` | Maps builder part IDs to store SKUs | 🔴 **Fails** (Cooler/PSU/Case dropped) |
| **Inventory Stock Deduction**| `backend/app.py` | Orders created in `userData.json` | 🔴 **Missing** (`productData.json` stock unchanged) |

### 9.2 Geographic & Regional Inconsistencies
The application presents itself as an American/International computer hardware retailer:
- Currency: USD (`$`)
- Support Phone: `1-800-555-LUMEN (Mon-Fri 8AM - 8PM EST)`
- Shipping: `Same-Day Priority Courier (Bay Area Only)`
- Sales Tax: `8.0%`
- **Contradiction:** In `CheckOutDelivery.js` line 8, the state/province dropdown is hardcoded to `BANGLADESH_DISTRICTS` (`Dhaka`, `Chattogram`, `Sylhet`, etc.). A customer selecting US shipping cannot enter a US state or ZIP code.

---

## 10. Security and Privacy Audit

### 10.1 Vulnerability Summary

```
========================================================================================
SEVERITY     VULNERABILITY DESCRIPTION                                      STATUS
========================================================================================
[P0] CRITICAL Plaintext user passwords stored in browser localStorage       VERIFIED
[P0] CRITICAL Complete absence of authentication on backend user endpoints    VERIFIED
[P1] HIGH     User enumeration vulnerability via /api/users/account-exists  VERIFIED
[P1] HIGH     Full PII disclosure (names, phones, addresses) via GET /users VERIFIED
[P1] HIGH     Social login lockout caused by form validation gate           VERIFIED
[P2] MEDIUM   Hardcoded API URLs and Firebase keys directly in source code   VERIFIED
[P2] MEDIUM   CORS origins hardcoded to single localhost port               VERIFIED
========================================================================================
```

### 10.2 Vulnerability Details

#### SEC-01 (P0): Plaintext Passwords in Browser Storage
- **File:** `frontend/src/components/UserEnd/Authentication/Pages/SignUp/SignUp.js` (Line 106)
- **Code:** `localStorage.setItem('pendingSignupInfo', JSON.stringify({ firstName, lastName, email, password }));`
- **Risk:** Any client-side XSS vulnerability, malicious browser extension, or shared computer allows complete credential theft of raw user passwords before account creation is even finalized.
- **Required Fix:** Never store raw passwords in `localStorage`. Use standard Firebase `createUserWithEmailAndPassword` directly, or store a cryptographic state token.

#### SEC-02 (P0): Unauthenticated Backend Endpoints
- **File:** `backend/app.py` (Lines 795–2150)
- **Code:** No `@require_auth` decorator or token validation exists.
- **Risk:** Endpoints such as `GET /api/users/<user_id>`, `PATCH /api/users/<user_id>/profile`, and `DELETE /api/users/<user_id>/addresses/<address_id>` accept any user ID. An attacker can write a 5-line script to harvest all customer addresses, phone numbers, and order histories, or wipe another user's cart.
- **Required Fix:** Integrate Firebase Admin SDK (`firebase-admin`) in Python. Validate `Authorization: Bearer <token>` on all `/api/users/*` routes and ensure the decoded token's UID matches the URL `user_id`.

#### SEC-03 (P1): Account Enumeration
- **File:** `backend/app.py` (Line 699) & `SignIn.js` (Line 27)
- **Code:** `GET /api/users/account-exists?email=...` returns `{"exists": true/false}`.
- **Risk:** Enables automated scraping to verify whether specific individuals have an account on LUMEN Hardware.

---

## 11. Performance Audit

1. **N+1 Network Query Pattern**:
   - As documented in Section 6.2, `ProductCard.js` queries `GET /api/users/<user_id>` for every product card rendered. A shop page with 40 products generates 40 heavy requests fetching identical user records.
2. **Missing Code Splitting**:
   - `App.js` imports every page statically (`import Home`, `import Shop`, `import ProductDetails`, etc.).
   - Initial JavaScript bundle size is ~197.5 KB (gzipped), which parses and evaluates every customer view upon first load. `React.lazy()` and `<Suspense>` should be introduced for secondary routes (`/account/*`, `/compare`, `/buildpc`, `/about`).
3. **CSS Bundle Overhead**:
   - 22,705 lines of CSS across 76 files. `common.css` alone is 2,007 lines. Many component stylesheets duplicate reset rules and utility classes.

---

## 12. Accessibility (a11y) Audit

- **Positive Findings**:
  - Proper heading hierarchy (`h1` -> `h2` -> `h3`) in major templates.
  - `@media (prefers-reduced-motion: reduce)` rules are present in `global.css` and `About.css`.
  - Form inputs have associated `<label>` tags with matching `htmlFor` attributes.
- **Deficiencies**:
  - **Color Contrast**: Subtle muted text colors like `#94a3b8` on white surfaces fail WCAG AA contrast ratio (requires 4.5:1, achieves ~2.9:1).
  - **Focus Indicators**: `:focus-visible` outline is disabled or overridden in several component stylesheets.
  - **Modals**: Logout modal in `Account.js` and Category Conflict modal in `CompareContext.js` lack focus trapping and Escape key listeners.
  - **Icon Buttons**: Icon buttons in `Navbar.js` lack discernible `aria-label` tags for screen readers when only SVG children are rendered.

---

## 13. Missing Features (Customer-Facing Scope)

The following customer-facing features are currently missing or incomplete:

1. **Guest Cart & Checkout**: Unauthenticated users cannot add products to cart or proceed to checkout without an account.
2. **Mobile Navigation Drawer**: Mobile users cannot access navigation links (Shop, Compare, Build PC, About).
3. **Order by ID Route**: `/account/my-orders/:orderId` route to allow direct linking, email confirmation links, or bookmarking of order details.
4. **Promo & Coupon System**: Backend API and frontend validation logic to apply discount codes.
5. **Real-time Cart & Wishlist Counters**: Global context or badge sync to show item quantities in the navbar.
6. **Stock Decrementing on Purchase**: Real-time decrement of product quantity when an order is submitted.
7. **Review Modification / Deletion**: In `Account > My Reviews`, users can only view their reviews, with no ability to edit or delete them.
8. **Two-Factor Authentication (2FA) & Session Termination**: Fields exist in `userData.json` but have no customer-facing controls.

---

## 14. Verified Bugs and Issues List

| Issue ID | Priority | Module | File & Line | Description | Actual Behavior | Expected Behavior | Complexity |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- | :---: |
| **BUG-01** | **P0** | Auth | `SignUp.js:106` | Plaintext password in `localStorage` | Stored in raw text | Never stored in browser storage | Low |
| **BUG-02** | **P0** | Security | `backend/app.py:795` | Unauthenticated user endpoints | Any caller can access/mutate any user | Requires valid bearer token | Medium |
| **BUG-03** | **P0** | Auth | `VerifyEmail.js:80` | Email verification crash cross-device | Crashes with TypeError if `pendingSignupInfo` is null | Handles missing local storage gracefully | Medium |
| **BUG-04** | **P0** | Auth | `SignIn.js:27` | Social login blocked by empty email form | "Continue with Google" checks empty form input | Bypasses local form validation for OAuth | Low |
| **BUG-05** | **P1** | Auth | `AuthService.js:232` | Password reset URL points to 404 | Points to `http://localhost:3000/reset-password` | Points to `/authentication/reset-password` | Low |
| **BUG-06** | **P1** | PC Builder | `BuildPC.js:147` | Unmapped components dropped on cart add | Coolers, PSUs, cases fail with 404 | All components map to catalog products | Medium |
| **BUG-07** | **P1** | Checkout | `CheckOutPayment.js:240` | Cart not cleared after order creation | Cart retains all items after checkout | Cart items removed upon order creation | Low |
| **BUG-08** | **P1** | Navigation | `Navbar.js:62` | Mobile hamburger menu dead | Button clicks do nothing | Opens sliding mobile navigation drawer | Medium |
| **BUG-09** | **P1** | Navigation | `Footer.js:37` | Broken raw HTML links in footer | Navigates to `pages/products.html` | Uses React Router `<Link to="/shop?...">` | Low |
| **BUG-10** | **P1** | Wishlist | `WishList.js:69` | "Move All to Cart" doesn't clear state | UI still shows wishlist items | Calls `setWishList([])` on success | Low |
| **BUG-11** | **P1** | Shopping | `ProductDetails.js:193`| Guest Add-to-Cart fails with 404 | Calls `/users/undefined/cart` | Prompts login or stores in guest cart | Medium |
| **BUG-12** | **P1** | Account | `OrderDetails.js:17` | Order details page crashes on refresh | F5 kicks user back to order list | Loads order by ID from URL parameter | Medium |
| **BUG-13** | **P2** | Performance| `ProductCard.js:56` | N+1 network requests for user profile | 30 cards fire 30 full profile fetches | Single user context provides status | Medium |
| **BUG-14** | **P2** | Checkout | `CheckOutDelivery.js:8`| Address dropdown locked to BD districts | Bangladesh districts only | Matches target regional market (e.g. US) | Low |
| **BUG-15** | **P2** | Account | `Account.js:55` | Unawaited `logout()` promise | `logout()` called synchronously | `await logout()` before navigation | Low |
| **BUG-16** | **P2** | Cart | `Cart.js:342` | Coupon code input is non-functional | "Apply" button has no click handler | Validates coupon or shows error | Medium |
| **BUG-17** | **P2** | Pricing | `Cart.js:368` | Tax shown as $0 in cart, 8% in checkout | Subtotal jumps unexpectedly | Consistent tax estimation | Low |
| **BUG-18** | **P3** | Header | `Navbar.js:182` | Wishlist/Cart badge count hidden | Badges have `display: none` | Displays dynamic item count | Low |
| **BUG-19** | **P3** | Account | `Account.js:200` | Dead static HTML modal in JSX | Displays hidden modal with `login.html` | Removed from template | Low |
| **BUG-20** | **P3** | CSS | Multiple files | 14 fragmented media query breakpoints | Inconsistent responsive behavior | Standardized on 4 clean breakpoints | Medium |

---

## 15. Potential Risks and Untested Areas

1. **Untested with Live Firebase Auth Domain**: Local tests use development localhost tokens. Production Firebase domains, authorized redirect URLs, and OAuth consent screens (Google/Facebook) must be tested on a live staging URL.
2. **Concurrent JSON File Mutations**: `save_json` in `backend/app.py` writes to a `.tmp` file and replaces the target JSON. If multiple concurrent users place orders or update carts simultaneously, Python's file write will experience race conditions and potential data loss without a proper ACID database (e.g., PostgreSQL or SQLite).
3. **Payment Processing**: Currently simulated with a 2-second `setTimeout`. Integration with a real gateway (Stripe, PayPal, SSLCommerz) is completely unbuilt and requires webhook handlers.

---

## 16. Prioritized Improvement Roadmap

### Must Fix Before Admin Panel (Milestone 1 — Blockers)
> *Essential for security, core user authentication, and basic functional stability.*
- [ ] **P0:** Remove plaintext password storage in `localStorage` (`SignUp.js`).
- [ ] **P0:** Fix OAuth login flow in `SignIn.js` to allow Google and Facebook login without pre-filling the email field.
- [ ] **P0:** Resolve email verification crash in `VerifyEmail.js` when accessed on a secondary device.
- [ ] **P0:** Implement token validation middleware in `backend/app.py` for `/api/users/<user_id>/*` endpoints.
- [ ] **P1:** Correct password reset link in `AuthService.js` to point to `/authentication/reset-password`.
- [ ] **P1:** Fix `BuildPC.js` component catalog mapping so coolers, power supplies, and cases can be added to cart.
- [ ] **P1:** Clear user cart items in backend upon successful order creation (`CheckOutPayment.js` / `backend/app.py`).
- [ ] **P1:** Replace broken HTML links (`pages/products.html`) in `Footer.js` with React Router `<Link>` components.
- [ ] **P1:** Connect mobile menu toggle in `Navbar.js` to a functional slide-over drawer navigation.

### Should Fix Before Admin Panel (Milestone 2 — High Priority)
> *Critical for e-commerce UX, customer retention, and accurate order management.*
- [ ] **P1:** Support guest cart and prompt login when proceeding to checkout.
- [ ] **P1:** Add `/account/my-orders/:orderId` route to allow order details to be reloaded on page refresh.
- [ ] **P1:** Fix `WishList.js` to clear state upon "Move All to Cart".
- [ ] **P2:** Eliminate the N+1 network request explosion in `ProductCard.js` by using a centralized cart/wishlist context.
- [ ] **P2:** Reconcile sales tax display between Cart ($0.00) and Checkout (8%).
- [ ] **P2:** Harmonize regional shipping settings (resolve US marketing copy vs Bangladesh district dropdown).
- [ ] **P2:** Clean up orphaned imports and dead code in `Home.js`, `App.js`, and `Account.js`.
- [ ] **P2:** Remove dead dependencies (`@fortawesome/*`, `json-server`) from `package.json`.

### Optional Improvements (Milestone 3 — Medium Priority)
- [ ] Standardize media query breakpoints across all 76 CSS files to 4 responsive tiers (`1280px`, `1024px`, `768px`, `480px`).
- [ ] Replace raw `<div>Loading...</div>` fallbacks with branded skeleton screens.
- [ ] Implement active badge counters in `Navbar.js` for cart and wishlist items.
- [ ] Implement coupon code validation logic or gracefully hide the coupon box until built.

### Future Enhancements (Post-Admin Panel)
- [ ] Transition from JSON file storage to a relational database (PostgreSQL / SQLite with SQLAlchemy).
- [ ] Live payment gateway integration (Stripe / PayPal webhooks).
- [ ] Automated end-to-end integration test suite using Cypress or Playwright.

---

## 17. User-End Completion Assessment

Based on rigorous source inspection across 76 CSS files, 50+ JavaScript components, 39 backend API routes, and 4 data stores:

```
========================================================================================
MODULE / AREA                      COMPLETION  VERDICT
========================================================================================
Main Layout & Navigation (Web)       85%       Visually polished; mobile menu broken
Main Layout (Mobile Navigation)      30%       Hamburger button is non-functional
Homepage (Active Sections)           90%       Core sections live; 8 sections orphaned
Product Catalog (Shop)               95%       Complete filtering, sorting & search
Product Single View (Details)        85%       Functional; guest add-to-cart broken
Side-by-Side Comparison              95%       Complete with conflict modal & diffing
Custom PC Builder                    85%       Socket logic works; cart add drops parts
Shopping Cart                        75%       Quantity works; coupon & tax defective
Authentication (Email/Password)      85%       Sign-in works; verification fragile
Authentication (OAuth & Reset)       20%       Google/FB locked out; reset URL 404
3-Step Checkout Flow                 80%       Orders created; cart retention broken
User Account Portal                  85%       Profile/Address/Orders/Support active
About Us Page                        100%      Modular, responsive, adheres to standards
Backend API & Endpoints              70%       Routes exist; 0 auth checks, JSON race
Data Consistency & Schemas           60%       3 conflicting schemas; stock not deducted
Testing & Verification                0%       0 automated tests across entire repo
----------------------------------------------------------------------------------------
OVERALL CUSTOMER-FACING READINESS:   72%       (UI Complete: ~90% | Logic/Security: ~55%)
========================================================================================
```

---

## 18. Recommended Next Steps Before Admin Panel Development

1. **Resolve P0 Security Vulnerabilities**: Fix the plaintext password storage and social login lockout immediately.
2. **Secure the Backend API**: Implement Firebase token verification in `backend/app.py` so that user data cannot be freely harvested by unauthenticated clients.
3. **Fix Critical E-Commerce Purchase Breaks**: Correct the PC builder cart mapping and ensure that placed orders empty the user's cart.
4. **Repair Navigation**: Fix the footer links and attach a mobile navigation drawer to the navbar hamburger button.
5. **Establish Clean Data Schemas**: Normalize product data attributes (`price` vs `pricing`, `mainImage` vs `media.mainImage`) before developing admin product creation/edit forms.

*Once Milestones 1 and 2 are resolved, the customer-facing application will provide a stable, secure foundation for building the Admin Panel.*

