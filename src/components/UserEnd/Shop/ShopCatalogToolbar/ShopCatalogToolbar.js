import React from 'react';
import './ShopCatalogToolbar.css';

const ShopCatalogToolbar = () => {
    return (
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
    );
};

export default ShopCatalogToolbar;