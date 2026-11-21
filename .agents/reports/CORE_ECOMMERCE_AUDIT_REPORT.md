# Core E-commerce Functional Audit: LUMEN Hardware Storefront & Admin System

**Audit Date:** November 21, 2026  
**Audited Scope:** Frontend (`frontend/src/`) & Backend (`backend/`)  
**Repository Branch:** `main`  
**Classification Standards:**
- **Fully implemented and working:** Complete, functional frontend and backend integration.
- **Partially implemented:** Functional frontend or backend exists, but missing key integrations, persistence, or sub-flows.
- **UI only / mock functionality:** Visual controls and layout exist, but handlers are no-ops (`console.log`), static mocks, or hardcoded stubs.
- **Not implemented:** Required e-commerce capability is entirely absent.
- **Buggy or disconnected:** Feature exists but suffers from breaking runtime errors, decoupled logic, or critical workflow regressions.

---

## 1. Executive Summary

This functional audit evaluates the core e-commerce capabilities of **LUMEN Hardware**, covering both the customer-facing storefront (**UserEnd**) and the newly implemented administrative dashboard (**AdminEnd**).

### High-Level Assessment
- **Admin Panel Readiness:** The administrative subsystem (`frontend/src/components/AdminEnd` and `backend/admin_api.py`) is **substantially complete and functional**. All 15 administrative modules—including catalog management, inventory tracking, order status updates, coupon authoring, review moderation, customer oversight, and store settings—are properly wired to dedicated REST endpoints with role-based access control (RBAC).
- **Storefront Disconnects & Critical Core Gaps:** While the customer storefront offers rich visual designs, product browsing, dynamic variant selection, and multi-step checkout UI, **the underlying commerce engine suffers from critical structural gaps and disconnections**:
  1. **Zero Inventory Synchronization & Overselling Prevention:** Order creation never validates available stock quantities nor decrements inventory upon successful checkout. Out-of-stock items can still be added to the cart and purchased.
  2. **Client-Trusted Financial Calculations:** Order subtotal, tax, discount, and grand total are calculated exclusively on the client and accepted blindly by the backend without server-side recomputation or verification.
  3. **Broken Post-Checkout Cart Lifecycle:** Completing an order fails to clear the purchased items from the customer's cart (`user["cartList"]`), leaving the cart full after payment.
  4. **Coupon Disconnection:** Coupons created in the Admin Panel (`coupons.json`) are completely unusable in the storefront. The Cart coupon input is an inert mock UI, and the Checkout Review screen hardcodes a single string check (`"LUMEN10"`), which is subsequently wiped out before payment.
  5. **Security Vulnerability in Registration:** The user registration workflow saves raw, plaintext user passwords directly into the browser's `localStorage` (`pendingSignupInfo`). Furthermore, cross-device or new-tab email link verifications fail completely because the signup payload is trapped in the original browser's local storage.
  6. **Lack of Automated Test Coverage:** Neither the frontend nor the backend contains committed automated unit, integration, or end-to-end test suites (0% automated test coverage).

---

## 2. Feature-by-Feature Implementation Status

| Feature / Capability | Subsystem | Implementation Classification | Evidence & File References |
| :--- | :--- | :--- | :--- |
| **Customer Registration & Verification** | UserEnd / Backend | **Buggy or disconnected** | `SignUp.js` saves plaintext password to `localStorage`; fails if verification link is opened in a different browser/tab; `POST /api/users` allows duplicate records. |
| **Customer Authentication (Login / Logout)** | UserEnd | **Fully implemented and working** | `AuthProvider.js`, `SignIn.js`, `AuthService.js`; Firebase session handling and `sessionStorage` caching. |
| **Admin RBAC & Protected Routing** | AdminEnd | **Fully implemented and working** | `AdminLogin.js`, `AdminProtectedRoute.js`, `admin_api.py`; strictly gates `/admin/*` routes by role `'admin'`. |
| **Product Browsing & Catalog Filtering** | UserEnd | **Fully implemented and working** | `Shop.js`, `ShopSidebar.js`, `ShopCatalogToolbar.js`; multi-criteria client-side search, brand, category, price, and availability filtering. |
| **Product Sorting & View Toggle** | UserEnd | **Fully implemented and working** | `Shop.js` lines 178–195; sort by price (asc/desc), rating, bestseller, discount; grid and list view toggles. |
| **Catalog Pagination** | UserEnd | **Not implemented** | `Shop.js` renders all ~203 products in a single pass without server-side or client-side pagination or infinite scroll. |
| **Product Details & Variant Selector** | UserEnd | **Fully implemented and working** | `ProductDetails.js`; dynamic variant attribute selection with accurate price modifier recalculation and image gallery. |
| **Out-of-Stock Button Disable** | UserEnd | **Buggy or disconnected** | `ProductCard.js` (line 230) & `ProductDetails.js` (line 415); "Add to Cart" and "Buy Now" do not check `stock.inStock` or `stock.quantity`. |
| **Wishlist Persistence & Management** | UserEnd / Backend | **Partially implemented** | `WishList.js`, `backend/app.py` lines 952–1150; items persist to `userData.json`, but "Move Available to Cart" does not update local UI state; guest wishlists fail with 404. |
| **Cart Persistence (Authenticated)** | UserEnd / Backend | **Fully implemented and working** | `Cart.js`, `backend/app.py` lines 1191–1455; add, update quantity, remove, and clear cart persisted per user in `userData.json`. |
| **Cart Persistence (Guest Customers)** | UserEnd | **Not implemented** | `App.js` line 110 wraps `/cart` in `<ProtectedRoute>`; guest users cannot view or maintain a cart. |
| **Cart Coupon Code Application** | UserEnd | **UI only / mock functionality** | `Cart.js` lines 330–350; `<input placeholder="Enter coupon code" />` with an `<button>Apply</button>` has zero click handler, no state, and no API connection. |
| **Checkout Delivery & Address Selection** | UserEnd | **Fully implemented and working** | `CheckOutDelivery.js`; displays saved Bangladesh addresses, allows adding new validated addresses, selects shipping tier. |
| **Checkout Review & Terms Validation** | UserEnd | **Partially implemented** | `CheckOutReview.js`; displays breakdown, but hardcodes coupon check to `"LUMEN10"` and fails to pass discount to payment state. |
| **Payment Method Processing (Card / COD)** | UserEnd | **Partially implemented** | `CheckOutPayment.js`; simulated card formatting/validation and COD selection; hardcodes `getDiscount() = 0` and 8% tax rate. |
| **Order Placement & Persistence** | Backend | **Buggy or disconnected** | `backend/app.py` lines 2155–2275; creates order in `userData.json`, but accepts unvalidated client totals, does not clear cart, and does not decrement stock. |
| **Order Post-Checkout Cart Clearance** | Full Stack | **Not implemented** | Neither client (`CheckOutPayment.js`) nor server (`create_order`) clears `user["cartList"]` upon order placement. |
| **Order History & Status Badges** | UserEnd | **Fully implemented and working** | `MyOrders.js`; filters by order status tabs (Processing, Shipped, Delivered, Cancelled) and live order search. |
| **Order Tracking & Timeline** | UserEnd | **Partially implemented** | `OrderDetails.js` lines 280–332; visual fulfillment progress timeline; broken direct route (`/order-details` 404) and state loss on refresh. |
| **Customer Self-Service Cancellation** | UserEnd / Backend | **Not implemented** | No cancel order endpoint or UI button exists in `OrderDetails.js` or `backend/app.py` for customers. |
| **Customer Return / Refund Requests** | UserEnd / Backend | **Not implemented** | No return or refund submission flow exists for customers. |
| **Inventory Stock Check at Checkout** | Backend | **Not implemented** | `backend/app.py` `create_order` does not check inventory levels in `productData.json`. |
| **Inventory Decrement upon Purchase** | Backend | **Not implemented** | `backend/app.py` `create_order` never modifies `stock.quantity` in `productData.json`. |
| **Product Review Submission** | UserEnd / Backend | **Buggy or disconnected** | `ProductDetails.js` line 210, `backend/app.py` lines 594–667; review updates score and distribution, but has a Python `AttributeError` crash on invalid user ID and lacks purchase verification. |
| **Review Moderation Enforcement** | Full Stack | **Buggy or disconnected** | Admin can moderate reviews in `/admin/reviews`, but storefront displays all submitted reviews immediately without filtering by `status === 'published'`. |
| **Admin Product Catalog Management** | AdminEnd | **Fully implemented and working** | `Products.js`, `ProductForm.js`, `admin_api.py` lines 98–310; complete CRUD with image URLs, specs, pricing, and category bindings. |
| **Admin Category Management** | AdminEnd | **Fully implemented and working** | `Categories.js`, `admin_api.py` lines 315–435; category & subcategory CRUD, slug auto-generation, product count aggregation. |
| **Admin Inventory Management** | AdminEnd | **Fully implemented and working** | `Inventory.js`, `admin_api.py` lines 440–530; stock quantity adjustments, low stock badges, restock modal. |
| **Admin Order Management & Fulfillment** | AdminEnd | **Fully implemented and working** | `Orders.js`, `OrderDetails.js`, `admin_api.py` lines 535–640; status transitions, carrier tracking number updates, internal admin notes. |
| **Admin Customer Oversight** | AdminEnd | **Fully implemented and working** | `Customers.js`, `admin_api.py` lines 645–715; customer list, spend analytics, order history, account status toggle. |
| **Admin Coupon Authoring** | AdminEnd | **Fully implemented and working** | `Coupons.js`, `admin_api.py` lines 720–840; create, edit, deactivate, and track coupon usages in `coupons.json`. |
| **Admin Settings & Store Config** | AdminEnd | **Fully implemented and working** | `Settings.js`, `admin_api.py` lines 980–1045; updates store info, tax rate, shipping rates in `settings.json`. |

---

## 3. Missing Core Features

The following features are standard requirements for production e-commerce applications but are completely missing from the codebase:

### 1. Server-Side Price & Tax Calculation
- **Evidence:** `frontend/src/components/UserEnd/ProductPurchase/CheckOutPayment/CheckOutPayment.js` (lines 206–231) calculates `subtotal`, `discount`, `tax`, and `grandTotal` on the client and submits them to `POST /api/users/<user_id>/orders`.
- **Backend Evidence:** `backend/app.py` (lines 2247–2252):
  ```python
  "cost": {
      "subtotal": float(cost.get("subtotal", 0)),
      "discount": float(cost.get("discount", 0)),
      "tax": float(cost.get("tax", 0)),
      "grandTotal": float(cost.get("grandTotal", 0))
  }
  ```
- **Impact:** The server performs zero verification of product catalog prices. Any client request can tamper with costs (e.g., submitting `grandTotal: 1.00` for a $2,000 GPU) and the order will be permanently recorded at the tampered price.

### 2. Post-Checkout Cart Clearance
- **Evidence:** `frontend/src/components/UserEnd/ProductPurchase/CheckOutPayment/CheckOutPayment.js` (line 240) invokes `clearCheckout()` (which only clears `sessionStorage`), but never invokes `clearCart(user_id)`.
- **Backend Evidence:** `backend/app.py` `create_order` (lines 2155–2275) appends the order to `user["ordersSummary"]` but never touches or empties `user["cartList"]`.
- **Impact:** Customers who purchase their cart items return to find their cart still populated with the items they just bought.

### 3. Inventory Decrement & Stock Reservation
- **Evidence:** `backend/app.py` lines 2155–2275 contains no reference to `PRODUCT_DATA_FILE` or `get_products()`.
- **Impact:** Selling 10 units of an item with a stock of 2 does not decrease inventory. `productData.json` remains completely unmodified when orders are placed, leading to unlimited overselling.

### 4. Dynamic Storefront Settings Consumption
- **Evidence:** `backend/data/json/settings.json` contains `taxRate: 8.0`, `standardRate: 0.0`, `expressRate: 14.99`, and `priorityRate: 24.99`. However, `CheckOutReview.js` (line 90) and `CheckOutPayment.js` (line 103) hardcode `* 0.08` directly into React component logic.
- **Impact:** Admin updates to store tax rates or shipping prices in `/admin/settings` have zero effect on customer checkout totals.

### 5. Guest Cart & Guest Checkout Pipeline
- **Evidence:** `frontend/src/App.js` (line 110) wraps `/cart` and `/wishlist` in `<ProtectedRoute>`. In `ProductCard.js` (lines 52–67, 100–117), unauthenticated users who click "Add to Cart" trigger network requests to `/users/undefined/cart`, which fail with unhandled 404 errors.
- **Impact:** Prospective buyers who are not yet logged in cannot build a cart or evaluate totals without first creating an account and logging in.

### 6. Customer Self-Service Order Cancellation
- **Evidence:** `frontend/src/components/UserEnd/Account/OrderDetails/OrderDetails.js` contains no action button or API trigger for cancelling an order.
- **Backend Evidence:** `backend/app.py` has no user-accessible endpoint to cancel or request cancellation of an order (only the admin endpoint `PATCH /api/admin/orders/<order_id>/status` can change status).

---

## 4. Partially Implemented or Non-Functional Features

### 1. Storefront Coupon Engine
- **Classification:** **UI only / mock functionality**
- **File References:**
  - `frontend/src/components/UserEnd/Cart/Cart.js` (lines 330–338)
  - `frontend/src/components/UserEnd/ProductPurchase/CheckOutReview/CheckOutReview.js` (lines 97–113)
  - `frontend/src/components/UserEnd/ProductPurchase/CheckOutPayment/CheckOutPayment.js` (lines 96–98)
- **Evidence:**
  - In `Cart.js`, the coupon input is static JSX with no `value`, `onChange`, or `onClick` binding:
    ```jsx
    <input type="text" className="input input-sm" placeholder="Enter coupon code" />
    <button className="btn btn-secondary btn-sm" type="button">Apply</button>
    ```
  - In `CheckOutReview.js`, the handler checks only a hardcoded string `if (code === 'LUMEN10')`. Valid active coupons in `coupons.json` (such as `WELCOME10`, `FREESHIP`, `RTX50`) are rejected as invalid.
  - When proceeding to payment (`handleContinueToPayment`), `discount` is not included in the payload passed to `setCheckout()`.
  - In `CheckOutPayment.js`, line 96 explicitly declares:
    ```javascript
    const getDiscount = () => 0;
    ```
    wiping out any discount previously applied during review.

### 2. Wishlist "Move Available to Cart" Flow
- **Classification:** **Partially implemented**
- **File References:** `frontend/src/components/UserEnd/WishList/WishList.js` (lines 61–77), `backend/app.py` (lines 1091–1150)
- **Evidence:**
  The backend endpoint `POST /api/users/<user_id>/wishlist/move-to-cart` correctly transfers IDs from `wishlist` to `cartList` and sets `user["wishlist"] = []`. However, in `WishList.js`:
  ```javascript
  const handleMoveAllToCart = async () => {
      ...
      const result = await moveWishlistToCart(user_id, wishList);
      if (!result.success) { ... return; }
      setLoading(false); // Does NOT clear local wishList state or navigate to cart!
  };
  ```
  The component never calls `setWishList([])` or updates state with `result.user.wishlist`. The user is left looking at the same items in their wishlist, with no visual confirmation or redirection to the cart.

### 3. Order Details Route Persistence (State Loss on Refresh)
- **Classification:** **Buggy or disconnected**
- **File References:** `frontend/src/components/UserEnd/Account/OrderDetails/OrderDetails.js` (lines 16–25)
- **Evidence:**
  ```javascript
  useEffect(() => {
      const orderData = location.state?.order;
      if (!orderData || !orderData.items || !orderData.items.length) {
          navigate('/account/my-orders', { replace: true });
          return;
      }
      setOrder(orderData);
  }, [location.state, navigate]);
  ```
  `OrderDetails.js` cannot fetch an order by ID because there is no customer endpoint `GET /api/users/<user_id>/orders/<order_id>`. If a customer refreshes the page or copies/pastes the URL, `location.state` is lost and they are immediately redirected back to `/account/my-orders`.

### 4. Review Moderation Storefront Disconnect
- **Classification:** **Buggy or disconnected**
- **File References:** `backend/app.py` (lines 293–304, 594–647), `backend/admin_api.py` (lines 845–910)
- **Evidence:**
  `admin_api.py` provides moderation functionality to flag reviews as `"published"`, `"pending"`, or `"rejected"`. However, `app.py` (`get_details_product`) returns `reviews.get("list", [])` directly to the storefront without filtering for `status == 'published'`. Newly submitted reviews via `add_product_review` are inserted into the product list immediately and become publicly visible before admin approval.

---

## 5. Broken or Disconnected Workflows

### Workflow 1: Track Package Link Routing 404
- **Location:** `frontend/src/components/UserEnd/Account/MyOrders/MyOrders.js` (line 268)
- **Bug:** The "Track Package" button links to `/order-details`:
  ```jsx
  <Link to="/order-details" state={{ order }} className="btn btn-sm btn-primary">
      Track Package
  </Link>
  ```
- **Reality:** In `frontend/src/App.js`, there is no route configured for `/order-details`. The nested route configured in `Account.js` is `/account/my-orders/order-details`. Clicking "Track Package" loads a blank page or unmatched route.

### Workflow 2: Account Sign-Out Modal Dead Link
- **Location:** `frontend/src/components/UserEnd/Account/Account.js` (lines 200–211)
- **Bug:** The sign-out confirmation modal markup contains an unmigrated legacy prototype anchor tag:
  ```html
  <a href="login.html" className="btn btn-primary">Log Out</a>
  ```
  Clicking this directs the browser to a non-existent `login.html` static file instead of triggering Firebase logout and React Router navigation.

### Workflow 3: Buy Again Action in Order History
- **Location:** `frontend/src/components/UserEnd/Account/MyOrders/MyOrders.js` (lines 135–137, 286–293)
- **Bug:** In `MyOrders.js`, clicking "Buy Again" executes:
  ```javascript
  const handleBuyAgain = (order) => {
      console.log('Buy Again:', order);
  };
  ```
  While `OrderDetails.js` implements a functional `handleBuyAgain` that loops through items and adds them to cart, `MyOrders.js` leaves it as a console mock.

### Workflow 4: Cross-Device Registration Breakdown
- **Location:** `frontend/src/components/UserEnd/Authentication/Pages/SignUp/SignUp.js` & `VerifyEmail/VerifyEmail.js`
- **Bug:** In `SignUp.js`, the temporary registration payload is written to `localStorage.setItem('pendingSignupInfo', ...)` before sending the Firebase email link.
- **Breakdown:** When a user opens the verification email on a different device (e.g., phone instead of laptop) or in a private browsing window, `localStorage.getItem('pendingSignupInfo')` evaluates to `null`. `VerifyEmail.js` crashes or aborts with `"Registration information is missing"`, permanently preventing account creation.

---

## 6. Critical Bugs and Security Concerns

### 1. Plaintext Passwords in Browser LocalStorage (Security: Critical)
- **Location:** `frontend/src/components/UserEnd/Authentication/Pages/SignUp/SignUp.js` (line 106)
- **Code:**
  ```javascript
  localStorage.setItem('pendingSignupInfo', JSON.stringify({ firstName, lastName, email, password }));
  ```
- **Vulnerability:** Unhashed, plaintext customer passwords are saved directly into the browser's persistent `localStorage`. Any third-party script, browser extension, or Cross-Site Scripting (XSS) exploit can extract user credentials directly from storage.

### 2. Python Backend Crash on Review Submission (Bug: High)
- **Location:** `backend/app.py` (lines 612–615)
- **Code:**
  ```python
  users = get_users()
  user = find_user(users, user_id)
  userProfile = user.get("profile", {})
  if not user:
      return jsonify({"success": False, "error": "User not found"}), 404
  ```
- **Bug:** `user.get("profile", {})` is evaluated on line 613 *before* checking `if not user:` on line 614. If an invalid or unauthenticated `user_id` is supplied, Python immediately raises an unhandled `AttributeError: 'NoneType' object has no attribute 'get'`, returning a 500 server crash instead of a 404 error response.

### 3. Duplicate User Creation & Missing Role Attribute (Bug: Medium)
- **Location:** `backend/app.py` (lines 730–799)
- **Code:** `create_user()` appends `new_user` directly to `users` list without checking if a record with the same `email` or `firebaseUid` already exists. Furthermore, it does not set `"role": "customer"` explicitly, relying on undefined fallback behavior.

### 4. Hardcoded Mock Fallback User ID (Bug: Medium)
- **Location:**
  - `frontend/src/components/UserEnd/Account/PersonalInfo/PersonalInfo.js` (line 53)
  - `frontend/src/components/UserEnd/Account/OrderDetails/OrderDetails.js` (line 161)
- **Code:**
  ```javascript
  const userId = user?.id || user?.uid || 'usr_998811223';
  ```
- **Bug:** If authentication context is momentarily lost or undefined, customer mutations (profile updates, re-purchases) default to modifying the static record of `'usr_998811223'`.

---

## 7. Existing Test Coverage and Untested Workflows

### Current Test Suite Status
A thorough scan of the repository confirms that **no automated test suites exist** in the repository:
- **Frontend Tests:** There are 0 test files matching `*.test.js` or `*.spec.js` in `frontend/src/`. While `@testing-library/react` and `jest-dom` are installed in `package.json`, default tests were either removed or never created. Running `npm test -- --watchAll=false` reports no tests found.
- **Backend Tests:** There are 0 test files in `backend/` (`pytest` / `unittest`).
- **Committed Test Assets:** Only manual scratch scripts created during development (`verify_all_admin_apis.py`, `verify_admin_writes.py`) exist in local runtime scratch directories.

### Untested Critical Workflows
Because automated test coverage is 0%, the following critical paths are completely unprotected against regressions:
1. **Financial Checkout Calculations:** Verifying subtotal, tax rate, shipping rates, and discount math across varying product quantities and variant price modifiers.
2. **Order Placement Consistency:** Verifying that `create_order` atomically stores the order, clears the user cart, and decrements catalog stock.
3. **Cart & Wishlist Mutation APIs:** Verifying quantity boundaries (rejecting `<= 0`, rejecting `> stock`), variant handling, and duplicate item suppression.
4. **RBAC Security Boundaries:** Verifying that non-admin tokens cannot access `admin_api.py` endpoints (`/api/admin/*`).
5. **Form Validation & Input Sanitization:** Verifying customer addresses, phone formats, coupon codes, and card numbers.

---

## 8. Prioritized Recommendations

The following recommendations are strictly limited to core e-commerce functionality required to make the existing storefront and admin panel function as a stable, complete, and reliable system.

### Critical Priority (Must Fix Immediately)

1. **Implement Server-Side Price & Order Total Calculation**
   - **File:** `backend/app.py` (`create_order`)
   - **Action:** Stop accepting `cost.subtotal`, `cost.tax`, `cost.discount`, and `cost.grandTotal` from client input. Fetch product prices from `productData.json`, calculate variant modifiers, compute tax from `settings.json`, and calculate grand total securely on the backend.

2. **Enforce Inventory Stock Validation & Decrement on Purchase**
   - **Files:** `backend/app.py` (`add_to_cart`, `create_order`), `frontend/src/components/UserEnd/ProductCard/ProductCard.js`, `ProductDetails.js`
   - **Action:**
     - In `backend/app.py`: Validate that `stock.quantity >= quantity` before creating an order. Decrement `stock.quantity` and update `stock.inStock = False` if quantity reaches 0 in `productData.json`.
     - In `ProductCard.js` & `ProductDetails.js`: Disable "Add to Cart" and "Buy Now" buttons when `product.stock?.inStock === false` or `product.stock?.quantity === 0`.

3. **Clear Cart Post-Checkout**
   - **Files:** `backend/app.py` (`create_order`), `frontend/src/components/UserEnd/ProductPurchase/CheckOutPayment/CheckOutPayment.js`
   - **Action:** In `create_order`, set `user["cartList"] = []` (or remove ordered item IDs) upon successful order creation. In `CheckOutPayment.js`, invoke `clearCart(user_id)` after order completion.

4. **Eliminate Plaintext Password Storage in LocalStorage**
   - **Files:** `frontend/src/components/UserEnd/Authentication/Pages/SignUp/SignUp.js`, `VerifyEmail/VerifyEmail.js`
   - **Action:** Remove plaintext password persistence in `localStorage`. Use Firebase's standard `createUserWithEmailAndPassword` directly, followed by `sendEmailVerification(user)` so credentials are never exposed in browser storage and email verification works seamlessly across any device.

5. **Fix Python AttributeError in Review Endpoint**
   - **File:** `backend/app.py` (`add_product_review`, lines 612–615)
   - **Action:** Move `if not user:` check immediately after `find_user(users, user_id)` before calling `user.get("profile", {})`.

---

### High Priority (Core Workflow Stability)

6. **Connect Storefront to Dynamic Admin Settings & Coupons**
   - **Files:** `frontend/src/components/UserEnd/ProductPurchase/CheckOutReview/CheckOutReview.js`, `CheckOutPayment.js`, `backend/app.py`
   - **Action:**
     - Replace hardcoded 8% tax with dynamic tax loaded from `settings.json`.
     - Implement a public `POST /api/coupons/validate` endpoint that validates coupon codes against `coupons.json` (checking expiration date, minimum spend, and remaining uses).
     - Wire the coupon input in `Cart.js` and `CheckOutReview.js` to this endpoint and pass the validated discount through checkout.

7. **Fix Broken Order Tracking Link & Implement Route Persistence**
   - **Files:** `frontend/src/components/UserEnd/Account/MyOrders/MyOrders.js`, `Account/OrderDetails/OrderDetails.js`, `backend/app.py`
   - **Action:**
     - Fix line 268 in `MyOrders.js`: Change link target from `/order-details` to `/account/my-orders/order-details`.
     - Add backend endpoint `GET /api/users/<user_id>/orders/<order_id>` so `OrderDetails.js` can reload order details on refresh using URL search parameters instead of depending entirely on volatile `location.state`.

8. **Fix Wishlist State Update on "Move All to Cart"**
   - **File:** `frontend/src/components/UserEnd/WishList/WishList.js`
   - **Action:** After `moveWishlistToCart(user_id)` resolves successfully, execute `setWishList([])` and provide visual confirmation.

9. **Enforce Review Moderation in Storefront**
   - **File:** `backend/app.py` (`get_details_product`)
   - **Action:** Filter `reviews["list"]` to only include reviews where `review.get("status") == "published"` (or legacy reviews without a status flag).

---

### Medium Priority (Reliability & Cleanliness)

10. **Implement Core Unit Test Coverage**
    - **Files:** `backend/tests/test_commerce.py`, `frontend/src/__tests__/checkout.test.js`
    - **Action:** Implement automated integration tests covering the end-to-end shopping cycle: add to cart -> validate stock -> apply coupon -> create order -> verify inventory decrement -> verify cart clearance.

11. **Remove Prototype Legacy Artifacts**
    - **File:** `frontend/src/components/UserEnd/Account/Account.js` (line 209)
    - **Action:** Remove `<a href="login.html">` from the logout modal and bind it to `handleSignOut`.

12. **Remove Hardcoded Fallback User IDs**
    - **Files:** `PersonalInfo.js`, `OrderDetails.js`
    - **Action:** Remove `'usr_998811223'` fallbacks. If `user_id` is missing, display an authentication error or redirect to login.

13. **Catalog Pagination**
    - **File:** `frontend/src/components/UserEnd/Shop/Shop.js`
    - **Action:** Introduce pagination (e.g., 24 products per page) to improve rendering performance and mobile responsiveness.

---

*Report prepared by Antigravity Senior Engineering Audit Team.*
