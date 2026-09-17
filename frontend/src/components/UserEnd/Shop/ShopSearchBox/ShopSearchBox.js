import React from 'react';
import './ShopSearchBox.css';

const ShopSearchBox = () => {
    return (
        <section className="catalog-main-search-section" aria-label="Catalog Main Search">
            <div className="container">
                <div className="catalog-main-search-box">
                    <div className="catalog-main-search-wrapper">
                        <span className="catalog-main-search-icon">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.3-4.3" />
                            </svg>
                        </span>
                        <input
                            type="search"
                            className="catalog-main-search-input"
                            id="catalog-main-search-input"
                            placeholder="Search all PC hardware, GPUs, CPUs, motherboards, DDR5 RAM, SSDs, peripherals..."
                            aria-label="Main catalog product search"
                        />
                        <button className="btn btn-primary catalog-main-search-btn" id="catalog-main-search-btn">
                            <span>Search Catalog</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>

                    <div className="catalog-search-tags-row">
                        <span className="catalog-search-tag-label">Popular Searches:</span>
                        <button className="catalog-search-tag-chip" data-search="RTX 5080">RTX 5080</button>
                        <button className="catalog-search-tag-chip" data-search="Ryzen 9 9950X">Ryzen 9 9950X</button>
                        <button className="catalog-search-tag-chip" data-search="Samsung 990">Samsung 990 SSD</button>
                        <button className="catalog-search-tag-chip" data-search="4K QD-OLED">4K QD-OLED</button>
                        <button className="catalog-search-tag-chip" data-search="Apex Pro">Apex Pro Keyboard</button>
                        <button className="catalog-search-tag-chip" data-search="DDR5 7200">DDR5 7200MHz</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ShopSearchBox;