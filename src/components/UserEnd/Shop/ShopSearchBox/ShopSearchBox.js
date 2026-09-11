import React from 'react';
import './ShopSearchBox.css';

const ShopSearchBox = () => {
    return (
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
                            aria-label="Main catalog product search" />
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
    );
};

export default ShopSearchBox;