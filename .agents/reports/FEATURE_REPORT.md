# LUMEN Hardware — Comprehensive Application & Pages Feature Report

> **Generated:** November 21, 2026  
> **Platform Version:** LUMEN Hardware v2.4 (React 19 + Flask 3.1 + Firebase Auth)  
> **Scope:** Full feature inventory of all Customer-Facing Storefront and Administrative Portal modules.

---

## Executive Summary

**LUMEN Hardware** is a full-featured e-commerce platform dedicated to high-performance desktop hardware, components, custom gaming rigs, and enterprise studio peripherals. The system is split into two cleanly decoupled layers:

1. **Customer-Facing Storefront (`UserEnd`):** A high-performance, dark/light hybrid consumer storefront featuring category discovery, live search, parametric filtering, a custom PC builder compatibility engine, hardware comparison matrices, multi-step checkout, and customer account self-service.
2. **Administrative Application (`AdminEnd`):** A dedicated, role-guarded management suite operating at `/admin` featuring executive metrics, catalog CRUD, category taxonomy sync, physical warehouse inventory tracking, order fulfillment with printable packing slips, customer directory insights, review moderation, promo code management, customer support ticket lifecycle, CMS content controls, and store configurations.

---

## Architecture & Technology Stack

| Domain | Technology | Key Libraries / Frameworks |
|---|---|---|
| **Frontend Framework** | React 19.0.0 | React DOM, StrictMode, Hooks |
| **Routing** | React Router DOM v7 | Dynamic routes, nested layouts, protected route guards |
| **Authentication** | Firebase Authentication (Web SDK v11) | Email/Password, Google OAuth, Passwordless email links, JWT tokens |
| **State Management** | React Context API | `AuthContext`, `CheckoutContext`, `CompareContext`, `AdminToastContext` |
| **Styling & Design System** | Pure CSS3 & Custom Variables | Glassmorphism, CSS Grid, Flexbox, custom SVG icon library, CSS `@media print` |
| **Backend API** | Python 3.10 / Flask 3.1 | Modular Blueprints (`admin_bp`), CORS, RESTful JSON |
| **Data Persistence** | File-based JSON Store | Thread-safe `threading.RLock()` in-process concurrency locking |
| **Data Stores** | `productData.json`, `userData.json`, `siteData.json`, `coupons.json`, `settings.json` |

---

## Section I: Administrative Application (`/admin/*`)

```
/admin/login ---------------> Dedicated Console Sign-In (Autofill & Dev Session)
      |
      v (AdminProtectedRoute checks Firebase JWT & /api/auth/me)
      |
/admin ---------------------> Executive Operations Dashboard
  ├── /products ------------> Catalog Grid (Search, Filter, Pagination, CSV Export)
  │     ├── /new -----------> Product Builder (Live SEO Preview, Card Preview)
  │     └── /:id/edit ------> Product Editor (Prepopulated specs & pricing)
  ├── /categories ----------> Taxonomy Tree (Create, Rename with sync, Delete safeguards)
  ├── /inventory -----------> Warehouse Stock Control (Valuation, +/- quick adjusts, CSV Export)
  ├── /orders --------------> Sales Order Stream (Status tabs, Quick modal, CSV Export)
  │     └── /:orderId ------> Standalone Order Fulfillment & Printable Packing Slip
  ├── /customers -----------> Directory & Customer Lifetime Value (Profile modal, CSV Export)
  ├── /coupons -------------> Discount Codes & Rule Engine (% vs $, min spend, limits)
  ├── /reviews -------------> Customer Feedback Moderation (Approve, reject, auto-recalc)
  ├── /support -------------> Support Ticket Lifecycle (Open/Progress/Resolved, notes)
  ├── /content -------------> Storefront CMS (Hero carousel, auth banners, brand ticker)
  └── /settings ------------> Store Preferences, Tax Rates, Fulfillment Thresholds
```

---

### 1. Dedicated Admin Login Console

- **Route:** `/admin/login`
- **Component File:** [`frontend/src/components/AdminEnd/Authentication/AdminLogin.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Authentication/AdminLogin.js)
- **Styling:** [`AdminLogin.css`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Authentication/AdminLogin.css)
- **Access Level:** Public / Unauthenticated visitors redirected here from protected routes.

#### Features & Capabilities
1. **Dedicated Terminal Aesthetic:** Sleek dark-theme console layout (`#0b1120` / `#1e293b`) with glowing LUMEN Admin badge icon.
2. **Credential Authentication:** Direct email and password inputs linked to Firebase Authentication.
3. **Automated Role Verification:** Immediately following Firebase token acquisition, calls `GET /api/auth/me` to ensure the account possesses `role: "admin"`. If customer credentials are used, access is denied with a clear warning.
4. **1-Click Admin Autofill:** Includes the `⚡ Autofill Registered Admin` action button that instantly fills the verified administrative credentials (`admin@lumen.com` / `Admin.123`).
5. **Local Dev Session Bypass:** Includes `🚀 Bypass with Local Dev Admin Session` for offline or local developer testing without requiring external Firebase internet roundtrips.
6. **Storefront Link:** Direct `← Back to Customer Storefront` escape link.

---

### 2. Store Operations Executive Dashboard

- **Route:** `/admin` (Index route)
- **Component File:** [`frontend/src/components/AdminEnd/Dashboard/Dashboard.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Dashboard/Dashboard.js)
- **Styling:** [`Dashboard.css`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Dashboard/Dashboard.css)
- **API Endpoint:** `GET /api/admin/dashboard`

#### Features & Capabilities
1. **Commercial KPI Stat Cards:**
   - **Total Gross Revenue:** Realized revenue aggregated across all completed transactions ($27,946.10).
   - **Total Customer Orders:** Total order volume with pending processing highlight counter.
   - **Hardware Catalog Items:** Count of live products with active category count.
   - **Customer Directory:** Total registered customer accounts.
2. **Pure CSS Monthly Sales Trend Chart:** Scaled monthly bar chart visualizing gross revenue over time with hover tooltips and dynamic maximum height normalization.
3. **Inventory Distribution Matrix:** Visual progress bars displaying warehouse stock distribution across hardware categories (PC Components, Laptops, Monitors, Storage, etc.).
4. **Recent Orders Activity Feed:** Stream of recent transactions with customer name, timestamp, items count, total amount, payment status, and a 1-click **Manage** button.
5. **Critical Low-Stock Alerts Card:** Real-time alert list highlighting hardware items at or below threshold (<= 5 units) with remaining unit counts and direct **Restock** shortcuts.
6. **Header Quick Actions:** Time-period dropdown filter (`Last 7 Days`, `Last 30 Days`, `Last 90 Days`, `All-Time`) and direct **+ Add Product** button.

---

### 3. Product Catalog Management

- **Route:** `/admin/products`
- **Component File:** [`frontend/src/components/AdminEnd/Products/Products.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Products/Products.js)
- **API Endpoints:** `GET /api/admin/products`, `DELETE /api/admin/products/:id`

#### Features & Capabilities
1. **Catalog Table View:** Displays thumbnail image, product title, hardware category, brand, current retail price, compare-at price, physical stock count, stock status badge, and promotional tags.
2. **Real-Time Search & Filtering:**
   - Search by product title, brand, or SKU/ID.
   - Category filter dropdown dynamically populated from active taxonomy.
   - Stock status filter (`All`, `In Stock`, `Low Stock`, `Out of Stock`).
   - Multi-criteria sorting (`Price: Low to High`, `Price: High to Low`, `Name`, `Stock Quantity`).
3. **CSV Data Export:** **📥 Export Catalog CSV** button downloads the full catalog data formatted with IDs, names, brands, categories, prices, and stock levels.
4. **Quick Product Inspector Modal:** Clicking **View** opens [`ProductDetailsModal.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Products/ProductDetailsModal.js) showing full specifications, image gallery, pricing breakdown, and direct storefront links.
5. **Safe Deletion Modal:** Clicking **Delete** opens [`ConfirmationDialog.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/shared/ConfirmationDialog.js) requiring explicit confirmation before permanent deletion.
6. **Server-Side Pagination:** Supports paginated views (20 items/page) with total item count and page jump buttons.

---

### 4. Product Form Builder (Create & Edit)

- **Routes:** `/admin/products/new` (Create) and `/admin/products/:id/edit` (Edit)
- **Component File:** [`frontend/src/components/AdminEnd/Products/ProductForm.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Products/ProductForm.js)
- **API Endpoints:** `GET /api/admin/products/:id`, `POST /api/admin/products`, `PUT /api/admin/products/:id`

#### Features & Capabilities
1. **Hardware Attributes:** Title, Manufacturer/Brand, Category selector, Short Description, and Comma-separated Spec Chips.
2. **Pricing & Margins:** Retail price ($), compare-at strikethrough price ($), and automatic discount percentage calculator.
3. **Warehouse Inventory:** Stock quantity input, SKU (Stock Keeping Unit) identifier, and package weight (kg).
4. **Publishing Controls:** Status selector (`In Stock`, `Low Stock`, `Out of Stock`) and "Feature on Homepage Spotlight" toggle.
5. **Marketing Badges:** Promotional text input (e.g., `HOT`, `NEW`, `FLAGSHIP`) with color theme selector (`Indigo Accent`, `Green Success`, `Orange Warning`).
6. **Live Google Search SEO Preview:** Real-time simulation of Google SERP listing displaying clickable blue headline, green canonical URL (`https://lumenhardware.com/product-details/...`), and meta description snippet as the user types.
7. **Live Storefront Card Preview:** Side-by-side rendering of the exact customer card with image fallback, badges, category, price, and top 3 spec chips.

---

### 5. Category Taxonomy Management

- **Route:** `/admin/categories`
- **Component File:** [`frontend/src/components/AdminEnd/Categories/Categories.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Categories/Categories.js)
- **API Endpoints:** `GET /api/admin/categories`, `POST /api/admin/categories`, `PUT /api/admin/categories/:name`, `DELETE /api/admin/categories/:name`

#### Features & Capabilities
1. **Taxonomy Table:** Displays category name, assigned product count, category slug, and quick action buttons.
2. **Create Category Modal:** Form to add new store departments with validation against duplicate names.
3. **Cascading Category Rename:** Renaming a category automatically cascades and updates all products assigned to that category across `productData.json`.
4. **Deletion Safeguards:** Prevents accidental deletion of categories that have active products assigned, displaying an alert with the number of products that must be reassigned first.

---

### 6. Warehouse Inventory & Physical Stock Control

- **Route:** `/admin/inventory`
- **Component File:** [`frontend/src/components/AdminEnd/Inventory/Inventory.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Inventory/Inventory.js)
- **API Endpoints:** `GET /api/admin/inventory`, `PATCH /api/admin/inventory/:id`

#### Features & Capabilities
1. **Inventory Valuation Metrics:** Gross inventory valuation in USD ($162,277.62), total physical units count, low-stock warnings, and depleted stock items.
2. **Filter Tabs:** Quick filter between `All Hardware`, `Low Stock Alerts`, and `Out of Stock`.
3. **Quick-Adjust Increment Buttons:** Immediate `-1`, `+1`, `+5`, and `+20` unit adjustment buttons that update stock with 1-click.
4. **Inline Stock Editing:** Direct numerical quantity input with instant **Save** checkmark button.
5. **Automatic Status Transitions:** Increasing stock above 5 automatically updates status to `In Stock`; setting to 0 automatically triggers `Out of Stock`.
6. **CSV Stock Export:** **📥 Export Stock CSV** button downloads full inventory valuation and quantities.

---

### 7. Sales Order Management & Fulfillment

- **Route:** `/admin/orders`
- **Component File:** [`frontend/src/components/AdminEnd/Orders/Orders.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Orders/Orders.js)
- **API Endpoints:** `GET /api/admin/orders`, `PATCH /api/admin/orders/:orderId`

#### Features & Capabilities
1. **Aggregated Cross-Customer Stream:** Discovers and aggregates orders nested within user accounts in `userData.json`.
2. **Order Status Tabs:** Filter by `All Orders`, `Processing`, `Pending`, `Shipped`, `Delivered`, and `Cancelled`.
3. **Search:** Search by Order ID (e.g. `ORD-20260916-8415`), customer name, or email.
4. **Quick Modal View:** [`OrderDetailsModal.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Orders/OrderDetailsModal.js) allows inline status changes, tracking updates, and quick reviews without leaving the page.
5. **CSV Orders Export:** **📥 Export CSV** button exports customer, date, total, payment status, and order status.
6. **Full Page Navigation:** **Full Page** button routes directly to the dedicated order details page.

---

### 8. Standalone Order Details & Printable Invoice

- **Route:** `/admin/orders/:orderId`
- **Component File:** [`frontend/src/components/AdminEnd/Orders/OrderDetails.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Orders/OrderDetails.js)
- **Styling:** [`OrderDetails.css`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Orders/OrderDetails.css)
- **API Endpoints:** `GET /api/admin/orders/:orderId`, `PATCH /api/admin/orders/:orderId`

#### Features & Capabilities
1. **Full Order Inspection:**
   - Order ID headline, placement date, and live status badge.
   - Complete itemized list with product image, title, ID, unit price, quantity, and line total.
   - Financial calculation: Subtotal, discount, shipping, sales tax, and grand total paid.
   - Payment information: Method (`COD`, `Card`), transaction ID, and payment status (`pending`, `completed`, `refunded`).
   - Customer profile: Full customer name, email, phone number, and detailed shipping address.
2. **Fulfillment Controls:**
   - Carrier dropdown (`Carbon Neutral Express`, `USPS Priority Mail`, `UPS Ground`, `DHL Express`).
   - Tracking number entry input.
   - Internal administrative notes textarea for warehouse inspection logs.
3. **🖨️ Printable Packing Slip:** Built-in print engine (`window.print()`). Uses `@media print` CSS to render a clean, branded invoice/packing slip with LUMEN Hardware logo, customer order number, date, shipping destination, line items table, and cost summary while hiding navigation bars and buttons.

---

### 9. Customer Directory & Lifetime Spending

- **Route:** `/admin/customers`
- **Component File:** [`frontend/src/components/AdminEnd/Customers/Customers.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Customers/Customers.js)
- **API Endpoints:** `GET /api/admin/customers`, `GET /api/admin/customers/:id`

#### Features & Capabilities
1. **Customer Directory Table:** Displays initials avatar, customer name, user ID, email address, phone, role chip (`admin` / `customer`), account status, total orders placed, lifetime spend, and joined date.
2. **Directory Stat Cards:** Total Customers, Lifetime Revenue, Total Orders Placed, and Average Orders per Customer.
3. **Customer Details Modal:** [`CustomerDetailsModal.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Customers/CustomerDetailsModal.js) displays profile info, saved delivery addresses, security preferences, and a complete historical table of all orders placed by that specific customer.
4. **CSV Directory Export:** **📥 Export Directory CSV** button downloads full customer profiles with lifetime spending.

---

### 10. Coupons & Promotional Discounts

- **Route:** `/admin/coupons`
- **Component File:** [`frontend/src/components/AdminEnd/Coupons/Coupons.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Coupons/Coupons.js)
- **API Endpoints:** `GET /api/admin/coupons`, `POST /api/admin/coupons`, `PUT /api/admin/coupons/:id`, `DELETE /api/admin/coupons/:id`
- **Data File:** [`backend/data/json/coupons.json`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/backend/data/json/coupons.json)

#### Features & Capabilities
1. **Promotions Table:** Displays monospace coupon code (e.g. `WELCOME10`, `RTX50`), discount type/value (`10% OFF` or `$25.00 Flat`), minimum spend requirements, usage redemption progress bar (`X / 500 used`), expiry date, and active toggle.
2. **Create / Edit Coupon Modal:**
   - Coupon code (automatically uppercase).
   - Discount type: `Percentage (%)` or `Fixed Amount ($)`.
   - Discount value with validation (percentage <= 100%).
   - Minimum cart spend requirement.
   - Maximum redemption limit.
   - Expiration date picker.
   - Active immediately checkbox.
3. **Quick Status Toggle:** 1-click status badge toggle to enable or disable any promotional code instantly.
4. **Permanent Delete Confirmation:** Destructive deletion modal to remove retired coupons.

---

### 11. Customer Reviews Moderation

- **Route:** `/admin/reviews`
- **Component File:** [`frontend/src/components/AdminEnd/Reviews/Reviews.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Reviews/Reviews.js)
- **API Endpoints:** `GET /api/admin/reviews`, `PATCH /api/admin/reviews/:id`

#### Features & Capabilities
1. **Cross-Catalog Aggregation:** Aggregates all 406 customer testimonials across `productData.json`.
2. **Review Metrics:** Total reviews count, store average rating score (e.g., `4.8 / 5.0`), approved reviews, and pending reviews.
3. **Filtering & Search:** Filter by status (`Approved`, `Pending`, `Rejected`), star rating (1 to 5 stars), or search by reviewer name, product title, or comment body.
4. **Moderation Actions:**
   - **Approve (✓):** Marks review as approved and immediately live on the storefront.
   - **Reject (✕):** Hides review from customer storefront while retaining moderation record.
   - **Delete (Trash):** Permanently removes the review and automatically recalculates the product's average rating score and total review count in `productData.json`.

---

### 12. Customer Support & Warranty Tickets

- **Route:** `/admin/support`
- **Component File:** [`frontend/src/components/AdminEnd/Support/Support.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Support/Support.js)
- **API Endpoints:** `GET /api/admin/support`, `PATCH /api/admin/support/:id`
- **Data File:** `siteData.json` (`userSupport` array)

#### Features & Capabilities
1. **Tickets Table:** Ticket ID (`SUP-XXXXXXXX`), customer name, email, inquiry topic, related order number, message snippet, priority chip, status badge, and Manage button.
2. **Ticket KPI Metrics:** Open Inquiries count, In Progress count, Resolved / Closed count, and Total Tickets.
3. **Manage Ticket Modal:**
   - View customer contact information and order context.
   - Full customer inquiry message in quote container.
   - Status selector (`Open`, `In Progress`, `Resolved`, `Closed`).
   - Priority selector (`Low`, `Normal`, `High`, `Urgent`).
   - Internal administrative resolution notes textarea for technician logs.

---

### 13. Storefront Content Management (CMS)

- **Route:** `/admin/content`
- **Component File:** [`frontend/src/components/AdminEnd/ContentManagement/ContentManagement.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/ContentManagement/ContentManagement.js)
- **API Endpoints:** `GET /api/admin/site-content`, `PUT /api/admin/site-content`
- **Data File:** `siteData.json` (`heroSlides`, `authBanners`, `aboutSection`)

#### Features & Capabilities
1. **Tab 1: Homepage Hero Slides:**
   - Visual card list of all hero carousel promotions with live thumbnails.
   - Edit slide modal: Headline title, Eyebrow badge pill (e.g., `FLAGSHIP GPU DROP`), Eyebrow subtitle, description copy, main price, original strikethrough price, savings promotional tag, and high-res image URL.
2. **Tab 2: Auth Screen Banners:**
   - Visual card list of banners displayed on sign-in and registration pages.
   - Edit banner modal: Banner title, category badge, subtitle, and image asset path.
3. **Tab 3: Partner Brands & Trust Badges:**
   - Interactive badge chip manager to add and remove partner brands (NVIDIA, AMD, Intel, ASUS, Corsair, etc.) displayed on the storefront ticker.
   - Trust badge guarantee manager (Genuine Hardware, Warranty, Express Shipping).

---

### 14. Store Configurations & Business Settings

- **Route:** `/admin/settings`
- **Component File:** [`frontend/src/components/AdminEnd/Settings/Settings.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Settings/Settings.js)
- **API Endpoints:** `GET /api/admin/settings`, `PATCH /api/admin/settings`
- **Data File:** [`backend/data/json/settings.json`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/backend/data/json/settings.json)

#### Features & Capabilities
1. **Store Profile & Legal Identity:** Store brand name, legal corporate entity name, storefront tagline, customer support email, toll-free phone number, operating hours, and headquarters address.
2. **Commerce & Taxation:** Primary store currency (`USD`, `EUR`, `CAD`, `GBP`), default sales tax rate percentage, and "prices include tax" option.
3. **Shipping Rates & Fulfillment:** Free shipping threshold ($75.00), standard ground shipping fee ($0.00), express 2-day fee ($14.99), and priority overnight fee ($24.99).
4. **Inventory & Alert Thresholds:** Low-stock warning threshold in units (default: 5), admin alert email address, critical stock notification toggle, and "auto-hide out-of-stock items" toggle.

---

### 15. Shared Shell, Layout & Common UI Components

- **Layout Shell:** [`AdminLayout.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Layout/AdminLayout.js) & [`AdminLayout.css`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Layout/AdminLayout.css)
- **Sidebar:** [`AdminSidebar.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Layout/AdminSidebar.js) (collapsible 260px / 72px width, active indicators, live badge counts for pending orders and low stock).
- **Topbar:** [`AdminTopbar.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Layout/AdminTopbar.js) (sidebar collapse toggle, dynamic breadcrumbs, external "View Store" link, profile avatar, and Sign Out).
- **Mobile Sidebar Drawer:** [`AdminMobileSidebar.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/Layout/AdminMobileSidebar.js) (slide-out navigation drawer for mobile and tablet screens < 1024px).
- **Toast Notifications:** [`ToastNotification.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/AdminEnd/shared/ToastNotification.js) & `AdminToastContext` (auto-dismissing toast alerts for feedback across all CRUD operations).

---

## Section II: Customer-Facing Storefront (`UserEnd`)

```
Storefront Home (/) 
  ├── /shop -----------------> Parametric Catalog (Filters, Search, Sorting, Grid/List)
  ├── /product-details/:id --> Product Showcase (Media Gallery, Spec Matrix, Reviews)
  ├── /buildpc --------------> Custom PC Builder & Power / Compatibility Engine
  ├── /compare --------------> Side-by-Side Hardware Comparison Matrix
  ├── /cart -----------------> Hardware Cart, Promo Codes & Cost Breakdown
  │     └── /product-delivery, /product-review, /product-payment --> Checkout Flow
  │           └── /order-confirmation --> Order Placed Summary & Tracking
  ├── /account --------------> Self-Service Customer Account Portal
  │     ├── /myorders -------> Past Orders Stream & Live Order Tracker
  │     ├── /help-support ---> Customer Support Inquiry Submission
  │     └── /addresses ------> Address Book Management
  ├── /wishlist -------------> Saved Hardware Wishlist
  ├── /about ----------------> Story, Guarantees, Verified Authenticity
  └── /authentication -------> Multi-Method Authentication Flow
```

---

### 1. Storefront Homepage

- **Routes:** `/` and `/home`
- **Component File:** [`frontend/src/components/UserEnd/HomePage/Home.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/UserEnd/HomePage/Home.js)

#### Features & Capabilities
1. **Dynamic Hero Banner Carousel:** Interactive flagship slide showcasing high-tier GPUs/CPUs with eyebrow badges, technical specs (CUDA cores, VRAM, clock speed), promotional pricing, and direct "View Product" CTA buttons.
2. **Flash Deals Section:** Limited-time discounted hardware items with countdown timers and stock progress bars.
3. **Category Quick-Nav Cards:** Direct visual navigation into PC Components, Desktop PCs, Laptops, Monitors, Storage, and Accessories.
4. **Top Rated & Featured Hardware Grid:** Interactive product cards with quick-view, add-to-wishlist, and add-to-cart actions.
5. **Partner Brands Ticker:** Animated infinite-scroll brand showcase (NVIDIA, AMD, Intel, ASUS, MSI, Corsair, Samsung).
6. **Community Testimonials:** Customer review carousel with star ratings and verified buyer tags.
7. **Newsletter Subscription:** Email input for promotional drops and hardware restock notifications.

---

### 2. Shop Catalog & Parametric Filtering

- **Route:** `/shop`
- **Component File:** [`frontend/src/components/UserEnd/Shop/Shop.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/UserEnd/Shop/Shop.js)

#### Features & Capabilities
1. **Interactive Filter Sidebar:**
   - Multi-category checkboxes with item counts.
   - Price range dual slider ($0 to $5000+).
   - Brand / Manufacturer filter list.
   - Availability filter (`In Stock Only`).
2. **Catalog Search Bar:** Instant debounced text search matching product titles, specifications, and brands.
3. **View Mode Toggle:** Switch seamlessly between 4-column Grid View and detailed List View.
4. **Sorting Controls:** Sort by Featured, Price: Low to High, Price: High to Low, Customer Rating, or Newest.
5. **Pagination:** Fast page switching with active item counters.

---

### 3. Product Details & Technical Showcase

- **Routes:** `/product-details/:productId` and `/product-details/:productId/:productName`
- **Component File:** [`frontend/src/components/UserEnd/ProductDetails/ProductDetails.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/UserEnd/ProductDetails/ProductDetails.js)

#### Features & Capabilities
1. **Interactive Media Gallery:** Multi-angle thumbnail carousel with high-resolution image zoom.
2. **Pricing & Badges:** Current price, compare-at price, discount savings badge, and stock availability indicator.
3. **Quantity Selector & Purchasing:** Numerical unit selector, **Add to Cart** button, **Buy Now** instant checkout, and **Save to Wishlist** heart toggle.
4. **Technical Specification Matrix:** Formatted table of hardware attributes (Interface, Memory, Clock Speed, TDP, Dimensions, Warranty).
5. **Customer Reviews Section:** Average score display (e.g. 4.9/5), star breakdown bars, verified customer reviews list, and review submission form.
6. **Related Hardware Recommendations:** Dynamic carousel of complementary hardware items in the same category.

---

### 4. Custom PC Builder Compatibility Engine

- **Route:** `/buildpc`
- **Component File:** [`frontend/src/components/UserEnd/BuildPC/BuildPC.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/UserEnd/BuildPC/BuildPC.js)

#### Features & Capabilities
1. **Component Slot Architecture:** Dedicated slots for Processor (CPU), Motherboard, Memory (RAM), Graphics Card (GPU), Storage (SSD/HDD), Power Supply (PSU), Case, and CPU Cooler.
2. **Live Compatibility Verification:** Socket compatibility check (e.g., AM5 vs LGA1700), RAM type check (DDR4 vs DDR5), and form factor clearance checks.
3. **Estimated Wattage Calculator:** Real-time wattage estimation summing component TDPs to recommend minimum PSU capacity.
4. **Total Price Calculator:** Live price sum across all selected build components.
5. **1-Click Actions:** "Add All to Cart", "Export Build List", and "Share Custom Build Link".

---

### 5. Hardware Comparison Matrix

- **Route:** `/compare`
- **Component File:** [`frontend/src/components/UserEnd/Compare/Compare.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/UserEnd/Compare/Compare.js)
- **Context:** [`CompareContext.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/context/CompareContext.js)

#### Features & Capabilities
1. **Side-by-Side Matrix:** Compare up to 4 hardware items simultaneously in a structured table.
2. **Difference Highlighting:** Visual toggle to highlight specification differences between selected products.
3. **Spec Alignment:** Side-by-side comparison of Clock Speeds, VRAM, Power Draw, Core Counts, and Pricing.
4. **Direct Purchase Actions:** Individual "Add to Cart" and "Remove from Compare" buttons for each item.

---

### 6. Customer Cart & Checkout Funnel

- **Cart Route:** `/cart`
- **Checkout Routes:** `/product-delivery`, `/product-review`, `/product-payment`, `/order-confirmation`
- **Context:** [`CheckoutContext.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/UserEnd/ProductPurchase/CheckoutContext/CheckoutContext.js)

#### Features & Capabilities
1. **Shopping Cart View (`/cart`):** Line items list, increment/decrement controls, item deletion, coupon code input with live discount recalculation, and order summary.
2. **Delivery Address Step (`/product-delivery`):** Select from saved addresses in `userData.json` or add a new shipping destination; select delivery method (Standard Ground vs Express Dispatch).
3. **Order Review Step (`/product-review`):** Complete overview of items, delivery timeframes, applied discounts, and sales tax.
4. **Payment Step (`/product-payment`):** Select payment method (Credit/Debit Card, Cash on Delivery, Mobile Wallet); CVV and security validation.
5. **Order Confirmation (`/order-confirmation`):** Success confirmation screen displaying generated Order ID (`ORD-YYYYMMDD-XXXX`), order summary, tracking details, and link to account order history.

---

### 7. Customer Account Portal

- **Route:** `/account/*`
- **Component File:** [`frontend/src/components/UserEnd/Account/Account.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/UserEnd/Account/Account.js)

#### Features & Capabilities
1. **Profile Management:** Edit name, email, phone number, and avatar.
2. **Order History (`/account/myorders`):** Filter past orders, view real-time fulfillment status (Processing, Shipped, Delivered), and track carrier packages.
3. **Customer Support Hub (`/account/help-support`):** Form to submit warranty tickets or order inquiries directly to `siteData.json` with topic selection and order number linking.
4. **Address Book:** Manage saved shipping and billing addresses with default address toggling.
5. **Security & Preferences:** Password change form, active sessions view, and notification preferences.

---

### 8. Customer Authentication Suite

- **Route:** `/authentication/*`
- **Component Files:** [`SignIn.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/UserEnd/Authentication/Pages/SignIn/SignIn.js), [`SignUp.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/UserEnd/Authentication/Pages/SignUp/SignUp.js), [`VerifyEmail.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/UserEnd/Authentication/Pages/VerifyEmail/VerifyEmail.js)

#### Features & Capabilities
1. **Customer Sign In:** Email/Password authentication, Google OAuth popup, demo customer autofill, and automatic redirect detection for admins.
2. **Account Registration:** Full name, email, password strength meter (min length, uppercase, numbers, symbols), and Terms agreement.
3. **Passwordless Email Verification:** Secure sign-in link delivery via Firebase `sendSignInLinkToEmail` and automatic account activation upon link click.
4. **Password Recovery:** Forgot password and password reset email dispatch via Firebase.

---

### 9. Navigation Header (`Navbar`) & Admin Switcher

- **Component File:** [`frontend/src/components/UserEnd/Navbar/Navbar.js`](file:///home/naim/WorkSpace/Projects/eCommerce/E-commerce-site/frontend/src/components/UserEnd/Navbar/Navbar.js)

#### Features & Capabilities
1. **Global Search:** Search bar with category dropdown and keyboard shortcuts.
2. **Navigation Mega-Menu:** Multi-tier dropdown menu linking into PC Components, Desktop PCs, Laptops, Monitors, and Accessories.
3. **Action Badges:** Live count badges for Saved Hardware Wishlist items and Shopping Cart items.
4. **User Profile Dropdown:** Displays user avatar initials and direct links to Account, Orders, and Sign Out.
5. **Admin Navigation Pill:** Authenticated administrators automatically see a distinctive **⚡ Admin** pill badge in the top right of the navigation bar, providing 1-click transitions into `/admin`.

---

## Section III: System Configuration & Verification Matrix

### Verification Test Summary

| Test Suite | File | Checks Passed | Result |
|---|---|:---:|:---:|
| **Admin Read APIs** | `verify_all_admin_apis.py` | 16 / 16 | **100% PASS** |
| **Admin Write & CRUD APIs** | `verify_admin_writes.py` | 11 / 11 | **100% PASS** |
| **Production Frontend Build** | `npm run build` | Zero syntax/compile errors | **100% PASS** |

### Verified Administrative Credentials
- **Email:** `admin@lumen.com`
- **Password:** `Admin.123`
- **Role:** `admin` (Resolved trusted role from `GET /api/auth/me`)
- **Direct Login URL:** `http://localhost:3000/admin/login`
- **Admin Dashboard URL:** `http://localhost:3000/admin`
