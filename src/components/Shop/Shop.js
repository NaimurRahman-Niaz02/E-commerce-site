import React from 'react';
import './Shop.css'

const Shop = () => {
    return (

        <main>

            {/* ========================================================================= */}
                {/* 3. BREADCRUMB NAVIGATION
                ========================================================================= --> */}
            <div class="catalog-breadcrumb-wrapper">
            <div class="container">
                <nav class="catalog-breadcrumb" aria-label="Breadcrumb">
                <ol>
                    <li><a href="../index.html">Home</a></li>
                    <li class="catalog-sep">/</li>
                    <li><a href="products.html">Catalog</a></li>
                    <li class="catalog-sep">/</li>
                    <li aria-current="page" id="breadcrumb-current-cat">PC Hardware & Components</li>
                </ol>
                </nav>
            </div>
            </div>

            {/* ========================================================================= */}
                {/* 4. CATALOG INTRODUCTION & TRUST BADGES
                ========================================================================= --> */}
            {/* <section class="catalog-intro-section">
            <div class="container">
                <div class="catalog-intro-card">
                <div class="catalog-intro-content">
                    <span class="catalog-intro-eyebrow">STORE CATALOG</span>
                    <h1 class="catalog-intro-title">Explore Computer Hardware & Components</h1>
                    <p class="catalog-intro-desc">
                    Browse next-generation processors, high-framerate graphics cards, ultra-fast PCIe Gen5 storage, mechanical keyboards, and 4K displays with guaranteed manufacturer authenticity.
                    </p>
                    <div class="catalog-intro-trust">
                    <span class="catalog-trust-tag"><span class="catalog-dot"></span> 1,248 Products in Stock</span>
                    <span class="catalog-trust-tag">🛡️ 100% Genuine Hardware</span>
                    <span class="catalog-trust-tag">📜 Official Manufacturer Warranty</span>
                    <span class="catalog-trust-tag">⚡ Fast Tracked Delivery</span>
                    </div>
                </div>
                </div>
            </div>
            </section> */}

            {/* ========================================================================= */}
                {/* 4. MAIN CATALOG SEARCH BOX (PRIMARY SEARCH)
                ========================================================================= --> */}
            <section class="catalog-main-search-section" aria-label="Catalog Main Search">
            <div class="container">
                <div class="catalog-main-search-box">
                <div class="catalog-main-search-wrapper">
                    <span class="catalog-main-search-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                        stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                    </span>
                    <input type="search" class="catalog-main-search-input" id="catalog-main-search-input"
                    placeholder="Search all PC hardware, GPUs, CPUs, motherboards, DDR5 RAM, SSDs, peripherals..."
                    aria-label="Main catalog product search"/>
                    <button class="btn btn-primary catalog-main-search-btn" id="catalog-main-search-btn">
                    <span>Search Catalog</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                    </button>
                </div>
                <div class="catalog-search-tags-row">
                    <span class="catalog-search-tag-label">Popular Searches:</span>
                    <button class="catalog-search-tag-chip" data-search="RTX 5080">RTX 5080</button>
                    <button class="catalog-search-tag-chip" data-search="Ryzen 9 9950X">Ryzen 9 9950X</button>
                    <button class="catalog-search-tag-chip" data-search="Samsung 990">Samsung 990 SSD</button>
                    <button class="catalog-search-tag-chip" data-search="4K QD-OLED">4K QD-OLED</button>
                    <button class="catalog-search-tag-chip" data-search="Apex Pro">Apex Pro Keyboard</button>
                    <button class="catalog-search-tag-chip" data-search="DDR5 7200">DDR5 7200MHz</button>
                </div>
                </div>
            </div>
            </section>

            {/* ========================================================================= */}
                {/* 5. QUICK CATEGORY JUMP TILES
                ========================================================================= --> */}
            <section class="catalog-category-strip-section" aria-label="Quick Category Jump">
            <div class="container">
                <div class="catalog-category-strip">
                <a href="products.html?category=all" class="catalog-cat-pill active">
                    <span>All Hardware</span>
                    <small>(1,248)</small>
                </a>
                <a href="products.html?category=graphics-cards" class="catalog-cat-pill">
                    <span>🎮 GPUs</span>
                    <small>(124)</small>
                </a>
                <a href="products.html?category=processors" class="catalog-cat-pill">
                    <span>⚡ CPUs</span>
                    <small>(98)</small>
                </a>
                <a href="products.html?category=motherboards" class="catalog-cat-pill">
                    <span>🔌 Motherboards</span>
                    <small>(86)</small>
                </a>
                <a href="products.html?category=memory" class="catalog-cat-pill">
                    <span>🧠 DDR5 RAM</span>
                    <small>(72)</small>
                </a>
                <a href="products.html?category=storage" class="catalog-cat-pill">
                    <span>💾 NVMe SSDs</span>
                    <small>(110)</small>
                </a>
                <a href="products.html?category=cooling" class="catalog-cat-pill">
                    <span>❄️ Cooling</span>
                    <small>(64)</small>
                </a>
                <a href="products.html?category=cases" class="catalog-cat-pill">
                    <span>🖥️ Cases</span>
                    <small>(55)</small>
                </a>
                <a href="products.html?category=power-supplies" class="catalog-cat-pill">
                    <span>🔋 PSUs</span>
                    <small>(48)</small>
                </a>
                <a href="products.html?category=displays" class="catalog-cat-pill">
                    <span>📺 Monitors</span>
                    <small>(82)</small>
                </a>
                <a href="products.html?category=keyboards" class="catalog-cat-pill">
                    <span>⌨️ Keyboards</span>
                    <small>(142)</small>
                </a>
                <a href="products.html?category=mice" class="catalog-cat-pill">
                    <span>🖱️ Mice</span>
                    <small>(96)</small>
                </a>
                </div>
            </div>
            </section>

            {/* ========================================================================= */}
                {/* 6. MAIN CATALOG AREA (280px Filter Sidebar + Toolbar + Product Grid)
                ========================================================================= --> */}
            <section class="catalog-main-section">
            <div class="container">

                <div class="catalog-layout">

                {/* FILTER SIDEBAR (Desktop Sticky & Mobile Drawer Content) --> */}
                <aside class="catalog-filter-sidebar" id="catalog-filter-sidebar">
                    <div class="catalog-sidebar-header">
                    <h3 class="catalog-sidebar-title">Filters</h3>
                    <button class="catalog-clear-link" id="catalog-clear-filters-btn">Clear All</button>
                    </div>

                    {/* Filter Group 1: Hardware Categories --> */}
                    <div class="catalog-filter-group">
                    <div class="catalog-filter-heading">
                        <span>Categories</span>
                    </div>
                    <div class="catalog-filter-options">
                        <label class="catalog-radio-item">
                        <input type="radio" name="cat-filter" value="all" checked/>
                        <span>All Components & Peripherals</span>
                        <small>1,248</small>
                        </label>
                        <label class="catalog-radio-item">
                        <input type="radio" name="cat-filter" value="graphics-cards"/>
                        <span>Graphics Cards (GPUs)</span>
                        <small>124</small>
                        </label>
                        <label class="catalog-radio-item">
                        <input type="radio" name="cat-filter" value="processors"/>
                        <span>Processors (CPUs)</span>
                        <small>98</small>
                        </label>
                        <label class="catalog-radio-item">
                        <input type="radio" name="cat-filter" value="motherboards"/>
                        <span>Motherboards (Z890, X870)</span>
                        <small>86</small>
                        </label>
                        <label class="catalog-radio-item">
                        <input type="radio" name="cat-filter" value="memory"/>
                        <span>Memory (DDR5 & DDR4)</span>
                        <small>72</small>
                        </label>
                        <label class="catalog-radio-item">
                        <input type="radio" name="cat-filter" value="storage"/>
                        <span>Storage (PCIe Gen5 NVMe)</span>
                        <small>110</small>
                        </label>
                        <label class="catalog-radio-item">
                        <input type="radio" name="cat-filter" value="cooling"/>
                        <span>Cooling & AIO Radiators</span>
                        <small>64</small>
                        </label>
                        <label class="catalog-radio-item">
                        <input type="radio" name="cat-filter" value="displays"/>
                        <span>Gaming & Studio Monitors</span>
                        <small>82</small>
                        </label>
                        <label class="catalog-radio-item">
                        <input type="radio" name="cat-filter" value="keyboards"/>
                        <span>Mechanical Keyboards</span>
                        <small>142</small>
                        </label>
                    </div>
                    </div>

                    {/* Filter Group 2: Brand Checklist --> */}
                    <div class="catalog-filter-group">
                    <div class="catalog-filter-heading">
                        <span>Hardware Brand</span>
                    </div>
                    <div class="catalog-filter-options">
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="brand-filter" value="NVIDIA" checked/>
                        <span>NVIDIA</span>
                        <small>148</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="brand-filter" value="AMD"/>
                        <span>AMD</span>
                        <small>132</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="brand-filter" value="Intel"/>
                        <span>Intel</span>
                        <small>95</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="brand-filter" value="ASUS ROG" checked/>
                        <span>ASUS ROG</span>
                        <small>114</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="brand-filter" value="MSI"/>
                        <span>MSI</span>
                        <small>88</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="brand-filter" value="Corsair"/>
                        <span>Corsair</span>
                        <small>76</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="brand-filter" value="Samsung"/>
                        <span>Samsung</span>
                        <small>62</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="brand-filter" value="Logitech"/>
                        <span>Logitech G</span>
                        <small>84</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="brand-filter" value="Keychronix"/>
                        <span>Keychronix</span>
                        <small>45</small>
                        </label>
                    </div>
                    </div>

                    {/* Filter Group 3: Price Range Slider & Inputs --> */}
                    <div class="catalog-filter-group">
                    <div class="catalog-filter-heading">
                        <span>Price Range</span>
                    </div>
                    <div class="catalog-price-slider-box">
                        <input type="range" min="20" max="1500" step="10" value="1200" class="catalog-range-input"
                        id="catalog-price-slider" aria-label="Max Price Range"/>
                        <div class="catalog-price-row-display">
                        <span class="catalog-min-label">$20</span>
                        <span class="catalog-cur-label" id="catalog-price-cur">Max: $1,200</span>
                        <span class="catalog-max-label">$1,500</span>
                        </div>
                        <div class="catalog-price-inputs">
                        <div class="catalog-input-field">
                            <span>$</span>
                            <input type="number" value="20" min="0" max="1500" class="input input-sm"
                            aria-label="Minimum Price"/>
                        </div>
                        <span class="catalog-to-sep">to</span>
                        <div class="catalog-input-field">
                            <span>$</span>
                            <input type="number" value="1200" min="0" max="1500" class="input input-sm"
                            id="catalog-price-max-input" aria-label="Maximum Price"/>
                        </div>
                        </div>
                    </div>
                    </div>

                    {/* Filter Group 4: Stock Availability --> */}
                    <div class="catalog-filter-group">
                    <div class="catalog-filter-heading">
                        <span>Availability</span>
                    </div>
                    <div class="catalog-filter-options">
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="stock-filter" value="in-stock" checked/>
                        <span class="catalog-stock-pill in-stock">● In Stock (Warehouse Ready)</span>
                        <small>1,180</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="stock-filter" value="low-stock"/>
                        <span class="catalog-stock-pill low-stock">● Low Stock (&lt; 10 left)</span>
                        <small>42</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="stock-filter" value="preorder"/>
                        <span class="catalog-stock-pill preorder">● Pre-Order Next Batch</span>
                        <small>26</small>
                        </label>
                    </div>
                    </div>

                    {/* Filter Group 5: Customer Rating --> */}
                    <div class="catalog-filter-group">
                    <div class="catalog-filter-heading">
                        <span>Customer Rating</span>
                    </div>
                    <div class="catalog-filter-options">
                        <label class="catalog-radio-item">
                        <input type="radio" name="rating-filter" value="4.8"/>
                        <span class="star-rating">★★★★★</span>
                        <span>4.8 & Above</span>
                        <small>512</small>
                        </label>
                        <label class="catalog-radio-item">
                        <input type="radio" name="rating-filter" value="4.5"/>
                        <span class="star-rating">★★★★☆</span>
                        <span>4.5 & Above</span>
                        <small>890</small>
                        </label>
                        <label class="catalog-radio-item">
                        <input type="radio" name="rating-filter" value="4.0"/>
                        <span class="star-rating">★★★★☆</span>
                        <span>4.0 & Above</span>
                        <small>1,150</small>
                        </label>
                    </div>
                    </div>

                    {/* Filter Group 6: Hardware-Specific Specs (VRAM / Sockets) --> */}
                    <div class="catalog-filter-group">
                    <div class="catalog-filter-heading">
                        <span>Hardware Technical Specs</span>
                    </div>
                    <div class="catalog-filter-options">
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="spec-filter" value="16gb-vram"/>
                        <span>16GB+ GDDR7/GDDR6X VRAM</span>
                        <small>68</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="spec-filter" value="am5-socket"/>
                        <span>Socket AM5 (Ryzen 9000/7000)</span>
                        <small>54</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="spec-filter" value="pcie5-interface"/>
                        <span>PCIe Gen5 Interface</span>
                        <small>92</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="spec-filter" value="atx31-ready"/>
                        <span>ATX 3.1 & 12V-2x6 Cable</span>
                        <small>41</small>
                        </label>
                    </div>
                    </div>

                    {/* Filter Group 7: Discount & Rebates --> */}
                    <div class="catalog-filter-group">
                    <div class="catalog-filter-heading">
                        <span>Promotions & Deals</span>
                    </div>
                    <div class="catalog-filter-options">
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="deal-filter" value="on-sale"/>
                        <span>On Sale & Rebates</span>
                        <small>218</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="deal-filter" value="20-off"/>
                        <span>20% Off or More</span>
                        <small>64</small>
                        </label>
                        <label class="catalog-checkbox-item">
                        <input type="checkbox" name="deal-filter" value="free-bundle"/>
                        <span>Free Game/Item Bundle</span>
                        <small>32</small>
                        </label>
                    </div>
                    </div>

                    {/* Filter Actions --> */}
                    <div class="catalog-sidebar-actions">
                    <button class="btn btn-primary btn-block" id="catalog-apply-btn">Apply Filters</button>
                    <button class="btn btn-secondary btn-block" id="catalog-reset-btn">Reset All</button>
                    </div>
                </aside>

                {/* CATALOG CONTENT AREA --> */}
                <div class="catalog-content-col">

                    {/* Active Filter Chips --> */}
                    <div class="catalog-active-filters-row">
                    <div class="catalog-active-chips" id="catalog-active-chips-box">
                        <span class="catalog-chips-label">Active Filters:</span>
                        <button class="catalog-filter-chip" data-filter="brand" data-val="ASUS ROG">ASUS ROG
                        <span>&times;</span></button>
                        <button class="catalog-filter-chip" data-filter="brand" data-val="NVIDIA">NVIDIA
                        <span>&times;</span></button>
                        <button class="catalog-filter-chip" data-filter="stock" data-val="In Stock">In Stock
                        <span>&times;</span></button>
                        <button class="catalog-filter-chip" data-filter="price" data-val="Under $1,200">Under $1,200
                        <span>&times;</span></button>
                        <button class="catalog-clear-all-chip" id="clear-all-chips-btn">Clear All</button>
                    </div>
                    </div>

                    {/* Product Toolbar (Count, Layout Switcher, Sort) --> */}
                    <div class="catalog-toolbar">

                    <div class="catalog-toolbar-left">
                        {/* Mobile Filter Trigger Button --> */}
                        <button class="btn btn-secondary catalog-mobile-filter-btn" id="mobile-filter-open-btn"
                        aria-label="Open filter sidebar">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="4" x2="20" y1="21" y2="21" />
                            <line x1="4" x2="20" y1="3" y2="3" />
                            <line x1="4" x2="20" y1="12" y2="12" />
                            <circle cx="14" cy="21" r="2" />
                            <circle cx="8" cy="12" r="2" />
                            <circle cx="16" cy="3" r="2" />
                        </svg>
                        <span>Filters (4)</span>
                        </button>

                        <div class="catalog-count-info">
                        Showing <strong id="catalog-showing-count">12</strong> of <strong>1,248</strong> products
                        </div>
                    </div>

                    <div class="catalog-toolbar-right">

                        {/* Grid vs List Layout Toggle Buttons --> */}
                        <div class="catalog-view-toggle-group" role="group" aria-label="View Mode">
                        <button class="catalog-view-btn active" id="view-grid-btn" aria-label="Switch to Grid View"
                            title="Grid View">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect width="7" height="7" x="3" y="3" rx="1" />
                            <rect width="7" height="7" x="14" y="3" rx="1" />
                            <rect width="7" height="7" x="14" y="14" rx="1" />
                            <rect width="7" height="7" x="3" y="14" rx="1" />
                            </svg>
                        </button>
                        <button class="catalog-view-btn" id="view-list-btn" aria-label="Switch to List View"
                            title="List View">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="8" x2="21" y1="6" y2="6" />
                            <line x1="8" x2="21" y1="12" y2="12" />
                            <line x1="8" x2="21" y1="18" y2="18" />
                            <line x1="3" x2="3.01" y1="6" y2="6" />
                            <line x1="3" x2="3.01" y1="12" y2="12" />
                            <line x1="3" x2="3.01" y1="18" y2="18" />
                            </svg>
                        </button>
                        </div>

                        {/* Sort Dropdown --> */}
                        <div class="catalog-sort-group">
                        <label for="catalog-sort-select" class="catalog-sort-label">Sort By:</label>
                        <select id="catalog-sort-select" class="catalog-sort-select" aria-label="Sort products">
                            <option value="recommended" selected>Recommended</option>
                            <option value="newest">Newest Arrivals</option>
                            <option value="bestselling">Best Selling</option>
                            <option value="rating">Top Customer Rated</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="discount">Biggest Discount</option>
                        </select>
                        </div>

                    </div>

                    </div>

                    {/* PRODUCT GRID (12 STATIC HARDWARE CARDS WITH SPECS & REAL DETAILS) --> */}
                    <div class="catalog-product-grid" id="catalog-products-container">

                    {/* CARD 1: RTX 5080 GPU --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-error">FLAGSHIP DROP</span>
                        <span class="badge badge-warning">SAVE $200</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1"
                        aria-label="Wishlist RTX 5080">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-1" class="product-image-container">
                        <img
                            src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80"
                            alt="NVIDIA GeForce RTX 5080 16GB GDDR7 Graphics Card" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">NVIDIA &bull; ASUS ROG</span>
                            <span class="catalog-stock-status in-stock">In Stock</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-1">ASUS ROG Strix GeForce RTX 5080
                            16GB GDDR7</a></h2>

                        {/* Hardware Spec Chips --> */}
                        <div class="catalog-specs-line">
                            <span>16GB GDDR7</span>
                            <span>10,752 CUDA</span>
                            <span>PCIe 5.0</span>
                            <span>2.65 GHz Boost</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.9 (128 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-1"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$999.00</span>
                            <span class="price-original">$1,199.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    {/* CARD 2: Ryzen 9 9950X CPU --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-success">ZEN 5</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-2"
                        aria-label="Wishlist Ryzen 9 9950X">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-2" class="product-image-container">
                        <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&auto=format&fit=crop&q=80"
                            alt="AMD Ryzen 9 9950X 16-Core Processor" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">AMD</span>
                            <span class="catalog-stock-status in-stock">In Stock</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-2">AMD Ryzen™ 9 9950X 16-Core
                            32-Thread AM5 Processor</a></h2>

                        <div class="catalog-specs-line">
                            <span>16C / 32T</span>
                            <span>5.7 GHz Boost</span>
                            <span>80MB Cache</span>
                            <span>Socket AM5</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.9 (94 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-2"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$599.00</span>
                            <span class="price-original">$649.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-2">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    {/* CARD 3: Samsung 990 EVO Plus Gen5 SSD --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-accent">GEN 5 NVMe</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-3"
                        aria-label="Wishlist 990 EVO SSD">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-3" class="product-image-container">
                        <img
                            src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&auto=format&fit=crop&q=80"
                            alt="Samsung 990 EVO Plus 4TB PCIe Gen5 NVMe" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">Samsung V-NAND</span>
                            <span class="catalog-stock-status in-stock">In Stock</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-3">Samsung 990 EVO Plus 4TB PCIe Gen5
                            x4 NVMe M.2 SSD</a></h2>

                        <div class="catalog-specs-line">
                            <span>14,500 MB/s</span>
                            <span>4TB Capacity</span>
                            <span>PCIe 5.0</span>
                            <span>2400 TBW</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.8 (210 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-3"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$289.00</span>
                            <span class="price-original">$349.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-3">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    {/* CARD 4: Clarity Pro 32 4K QD-OLED Monitor --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-warning">240Hz QD-OLED</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-4"
                        aria-label="Wishlist 4K QD-OLED">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-4" class="product-image-container">
                        <img
                            src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80"
                            alt="Clarity Pro 32-inch 4K QD-OLED Studio Monitor" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">ViewMaster Tech</span>
                            <span class="catalog-stock-status in-stock">In Stock</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-4">Clarity Pro 32" 4K UHD 240Hz 0.03ms
                            QD-OLED Studio Gaming Monitor</a></h2>

                        <div class="catalog-specs-line">
                            <span>3840 x 2160</span>
                            <span>240Hz OLED</span>
                            <span>0.03ms GtG</span>
                            <span>90W USB-C</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.9 (86 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-4"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$849.00</span>
                            <span class="price-original">$999.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-4">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    {/* CARD 5: Apex Pro Mechanical Keyboard --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-error">-20% OFF</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1"
                        aria-label="Wishlist Apex Pro">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-1" class="product-image-container">
                        <img
                            src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80"
                            alt="Apex Pro CNC Aluminum Mechanical Keyboard" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">Keychronix</span>
                            <span class="catalog-stock-status in-stock">In Stock</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-1">Apex Pro Solid CNC Aluminum Gasket
                            Wireless Keyboard</a></h2>

                        <div class="catalog-specs-line">
                            <span>Gasket Mount</span>
                            <span>Hot-Swap MX</span>
                            <span>2.4GHz / BT 5.3</span>
                            <span>RGB Backlit</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.9 (128 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-1"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$183.20</span>
                            <span class="price-original">$229.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    {/* CARD 6: Aerox 59g Ultralight Mouse --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-success">59 GRAMS</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-8"
                        aria-label="Wishlist Aerox">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-8" class="product-image-container">
                        <img
                            src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80"
                            alt="Aerox Ultralight Wireless Gaming Mouse" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">AeroTech</span>
                            <span class="catalog-stock-status in-stock">In Stock</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-8">Aerox 59g Ultra-Lightweight 26K DPI
                            Optical Switch Mouse</a></h2>

                        <div class="catalog-specs-line">
                            <span>59g Weight</span>
                            <span>26K PixArt Sensor</span>
                            <span>90M Click Optical</span>
                            <span>80h Battery</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.7 (164 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-8"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$79.00</span>
                            <span class="price-original">$99.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-8">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    {/* CARD 7: Corsair Dominator Titanium 64GB DDR5 --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-accent">DDR5 7200</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-9" aria-label="Wishlist DDR5">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-9" class="product-image-container">
                        <img src="https://images.unsplash.com/photo-1562976540-1502c2145186?w=800&auto=format&fit=crop&q=80"
                            alt="Corsair Dominator Titanium 64GB DDR5 RAM Kit" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">Corsair Memory</span>
                            <span class="catalog-stock-status in-stock">In Stock</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-9">Corsair Dominator Titanium 64GB
                            (2x32GB) DDR5 7200MHz CL34</a></h2>

                        <div class="catalog-specs-line">
                            <span>64GB (2x32GB)</span>
                            <span>7200 MT/s</span>
                            <span>CL34 Latency</span>
                            <span>XMP & EXPO</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.9 (78 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-9"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$249.00</span>
                            <span class="price-original">$289.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-9">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    {/* CARD 8: ASUS ROG Thor 1000W ATX 3.1 PSU --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-warning">PLATINUM II</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-10" aria-label="Wishlist PSU">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-10" class="product-image-container">
                        <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80"
                            alt="ASUS ROG Thor 1000W ATX 3.1 Power Supply" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">ASUS ROG</span>
                            <span class="catalog-stock-status in-stock">In Stock</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-10">ASUS ROG Thor 1000W Platinum II
                            ATX 3.1 Modular Power Supply</a></h2>

                        <div class="catalog-specs-line">
                            <span>1000 Watts</span>
                            <span>80+ Platinum</span>
                            <span>PCIe Gen5 12V-2x6</span>
                            <span>OLED Power Meter</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.8 (64 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-10"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$329.00</span>
                            <span class="price-original">$369.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-10">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    {/* CARD 9: NZXT Kraken Elite 360 RGB AIO --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-success">360MM AIO</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-11"
                        aria-label="Wishlist Kraken">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-11" class="product-image-container">
                        <img
                            src="https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&auto=format&fit=crop&q=80"
                            alt="NZXT Kraken Elite 360 RGB AIO Liquid CPU Cooler" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">NZXT</span>
                            <span class="catalog-stock-status in-stock">In Stock</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-11">NZXT Kraken Elite 360 RGB 360mm
                            AIO Liquid Cooler with LCD Display</a></h2>

                        <div class="catalog-specs-line">
                            <span>360mm Radiator</span>
                            <span>2.36" LCD Screen</span>
                            <span>AM5 / LGA1851</span>
                            <span>PWM F120 Core</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.9 (112 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-11"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$279.00</span>
                            <span class="price-original">$309.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-11">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    {/* CARD 10: Nova ANC Gaming Headset --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-error">-25% OFF</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-2"
                        aria-label="Wishlist Nova Headset">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-2" class="product-image-container">
                        <img
                            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80"
                            alt="Nova ANC Spatial Audio Headset" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">Acoustix</span>
                            <span class="catalog-stock-status in-stock">In Stock</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-2">Nova ANC Spatial Audio 2.4GHz
                            Lossless Gaming Headset</a></h2>

                        <div class="catalog-specs-line">
                            <span>40mm Beryllium</span>
                            <span>Hybrid ANC</span>
                            <span>2.4GHz + BT 5.3</span>
                            <span>45h Battery</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.8 (94 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-2"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$279.00</span>
                            <span class="price-original">$329.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-2">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    {/* CARD 11: ErgoFlow MagSpeed Mouse --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-warning">BEST SELLER</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-3"
                        aria-label="Wishlist ErgoFlow">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-3" class="product-image-container">
                        <img
                            src="https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80"
                            alt="ErgoFlow MagSpeed Wireless Mouse" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">LogiTech</span>
                            <span class="catalog-stock-status low-stock">Only 4 left</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-3">ErgoFlow 8,000 DPI MagSpeed
                            Darkfield Ergonomic Mouse</a></h2>

                        <div class="catalog-specs-line">
                            <span>8,000 DPI Glass</span>
                            <span>MagSpeed Wheel</span>
                            <span>Multi-Device Flow</span>
                            <span>USB-C Quick</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.9 (210 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-3"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$99.00</span>
                            <span class="price-original">$119.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-3">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    {/* CARD 12: Custom Coiled Aviator Cable --> */}
                    <article class="product-card catalog-card">
                        <div class="product-badge-group">
                        <span class="badge badge-accent">CUSTOM CRAFT</span>
                        </div>
                        <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-7"
                        aria-label="Wishlist Aviator Cable">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path
                            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        </button>
                        <a href="product-details.html?id=prod-7" class="product-image-container">
                        <img
                            src="https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80"
                            alt="Custom Aviator USB-C Fast Charge Cable" class="product-image" loading="lazy"/>
                        </a>
                        <div class="product-info">
                        <div class="catalog-card-header-line">
                            <span class="product-brand">LUMEN Craft</span>
                            <span class="catalog-stock-status in-stock">In Stock</span>
                        </div>
                        <h2 class="product-title"><a href="product-details.html?id=prod-7">Custom Double-Sleeved GX16 Aviator
                            USB-C Braided Fast Charge Cable</a></h2>

                        <div class="catalog-specs-line">
                            <span>GX16 Metal Quick</span>
                            <span>PET Double Sleeve</span>
                            <span>6-Inch Coiled</span>
                            <span>Gold USB-C</span>
                        </div>

                        <div class="product-rating">
                            <span class="star-rating">★★★★★</span>
                            <span class="rating-text">4.9 (310 reviews)</span>
                        </div>

                        <div class="catalog-compare-bar">
                            <label class="catalog-compare-label">
                            <input type="checkbox" name="compare" value="prod-7"/>
                            <span>Compare</span>
                            </label>
                        </div>

                        <div class="product-price-row">
                            <div>
                            <span class="price-current">$34.00</span>
                            <span class="price-original">$42.00</span>
                            </div>
                            <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-7">Add to
                            Cart</button>
                        </div>
                        </div>
                    </article>

                    </div>

                    {/* UI STATE: EMPTY STATE (Hidden by default, ready for filter states) --> */}
                    <div class="catalog-state-box catalog-empty-state" id="catalog-empty-state" style={{display: 'none'}}>
                    <div class="catalog-state-icon">🔍</div>
                    <h3 class="catalog-state-title">No Matching Hardware Found</h3>
                    <p class="catalog-state-desc">We couldn't find any PC components matching your active filters. Try
                        loosening your price limit or clearing specific brand filters.</p>
                    <button class="btn btn-primary" id="catalog-empty-clear-btn">Clear All Filters</button>
                    </div>

                    {/* UI STATE: LOADING SKELETON (Hidden by default, ready for transitions) --> */}
                    <div class="catalog-product-grid catalog-skeleton-grid" id="catalog-skeleton-grid" style={{display: 'none'}}>
                    <div class="catalog-skeleton-card"></div>
                    <div class="catalog-skeleton-card"></div>
                    <div class="catalog-skeleton-card"></div>
                    <div class="catalog-skeleton-card"></div>
                    </div>

                    {/* PAGINATION BAR --> */}
                    <div class="catalog-pagination-wrapper">
                    <nav class="catalog-pagination" aria-label="Catalog Page Navigation">
                        <button class="catalog-page-btn prev disabled" aria-disabled="true" aria-label="Previous page">&larr;
                        Previous</button>
                        <div class="catalog-page-numbers">
                        <button class="catalog-page-num active" aria-current="page">1</button>
                        <button class="catalog-page-num">2</button>
                        <button class="catalog-page-num">3</button>
                        <button class="catalog-page-num">4</button>
                        <span class="catalog-page-ellipsis">&hellip;</span>
                        <button class="catalog-page-num">52</button>
                        </div>
                        <button class="catalog-page-btn next" aria-label="Next page">Next &rarr;</button>
                    </nav>
                    </div>

                </div>

                </div>

            </div>
            </section>

            {/* ========================================================================= */}
                {/* 7. RECENTLY VIEWED / RECOMMENDED HARDWARE ROW
                ========================================================================= --> */}
            <section class="home-section home-section-subtle" aria-label="Recommended Hardware">
            <div class="container">

                <div class="home-section-header">
                <div>
                    <span class="home-section-eyebrow">BASED ON YOUR BROWSING</span>
                    <h2 class="home-section-title">Recommended Components For You</h2>
                </div>
                <a href="products.html" class="home-view-all-link">Browse Full Store &rarr;</a>
                </div>

                <div class="home-product-grid">

                <div class="product-card home-product-card">
                    <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-8" aria-label="Wishlist">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path
                        d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                    </button>
                    <a href="product-details.html?id=prod-8" class="product-image-container">
                    <img src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80"
                        alt="Aerox Gaming Mouse" class="product-image" loading="lazy"/>
                    </a>
                    <div class="product-info">
                    <div class="product-brand">AeroTech</div>
                    <h3 class="product-title"><a href="product-details.html?id=prod-8">Aerox 59g Ultralight 26K DPI Wireless
                        Mouse</a></h3>
                    <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.7
                        (164)</span></div>
                    <div class="product-price-row">
                        <span class="price-current">$79.00</span>
                        <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-8">Add to
                        Cart</button>
                    </div>
                    </div>
                </div>

                <div class="product-card home-product-card">
                    <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-6" aria-label="Wishlist">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path
                        d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                    </button>
                    <a href="product-details.html?id=prod-6" class="product-image-container">
                    <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80"
                        alt="Merino Wool Desk Mat" class="product-image" loading="lazy"/>
                    </a>
                    <div class="product-info">
                    <div class="product-brand">NordicCraft</div>
                    <h3 class="product-title"><a href="product-details.html?id=prod-6">Merino Wool Acoustic XXL Desk Pad
                        (900x400)</a></h3>
                    <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.8
                        (220)</span></div>
                    <div class="product-price-row">
                        <span class="price-current">$45.00</span>
                        <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-6">Add to
                        Cart</button>
                    </div>
                    </div>
                </div>

                <div class="product-card home-product-card">
                    <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1" aria-label="Wishlist">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path
                        d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                    </button>
                    <a href="product-details.html?id=prod-1" class="product-image-container">
                    <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80"
                        alt="Apex Pro Keyboard" class="product-image" loading="lazy"/>
                    </a>
                    <div class="product-info">
                    <div class="product-brand">Keychronix</div>
                    <h3 class="product-title"><a href="product-details.html?id=prod-1">Apex Pro Aluminum Wireless Keyboard</a>
                    </h3>
                    <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9
                        (128)</span></div>
                    <div class="product-price-row">
                        <span class="price-current">$183.20</span>
                        <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to
                        Cart</button>
                    </div>
                    </div>
                </div>

                <div class="product-card home-product-card">
                    <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-4" aria-label="Wishlist">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path
                        d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                    </button>
                    <a href="product-details.html?id=prod-4" class="product-image-container">
                    <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80"
                        alt="Clarity 27 4K Studio Display" class="product-image" loading="lazy"/>
                    </a>
                    <div class="product-info">
                    <div class="product-brand">ViewMaster</div>
                    <h3 class="product-title"><a href="product-details.html?id=prod-4">Clarity 27" 4K UHD 90W USB-C
                        Display</a></h3>
                    <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9
                        (86)</span></div>
                    <div class="product-price-row">
                        <span class="price-current">$549.00</span>
                        <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-4">Add to
                        Cart</button>
                    </div>
                    </div>
                </div>

                </div>

            </div>
            </section>

            {/* ========================================================================= */}
                {/* 8. TRUST STRIP (AUTHENTIC HARDWARE GUARANTEE)
                ========================================================================= --> */}
            <section class="catalog-trust-strip-section" aria-label="Store Guarantees">
            <div class="container">
                <div class="catalog-trust-strip">
                <div class="catalog-trust-item">
                    <span class="catalog-trust-icon">🛡️</span>
                    <div>
                    <strong>100% Genuine Hardware</strong>
                    <small>Authorized retailer direct from manufacturers</small>
                    </div>
                </div>
                <div class="catalog-trust-item">
                    <span class="catalog-trust-icon">📜</span>
                    <div>
                    <strong>Manufacturer Warranty</strong>
                    <small>Full brand warranty on every part</small>
                    </div>
                </div>
                <div class="catalog-trust-item">
                    <span class="catalog-trust-icon">🚚</span>
                    <div>
                    <strong>Fast Insured Shipping</strong>
                    <small>Anti-static boxed with signature required</small>
                    </div>
                </div>
                <div class="catalog-trust-item">
                    <span class="catalog-trust-icon">🔄</span>
                    <div>
                    <strong>30-Day Easy Returns</strong>
                    <small>No hassle refund & exchange policy</small>
                    </div>
                </div>
                </div>
            </div>
            </section>

        </main>

    );
};

export default Shop;