import React from 'react';
import './ShopSidebar.css';

const ShopSidebar = () => {
    const filterCategories = [
        { value: "all", label: "All Components & Peripherals", count: 1248, isChecked: false },
        { value: "graphics-cards", label: "Graphics Cards (GPUs)", count: 124, isChecked: true },
        { value: "processors", label: "Processors (CPUs)", count: 98, isChecked: false },
        { value: "motherboards", label: "Motherboards (Z890, X870)", count: 86, isChecked: false },
        { value: "memory", label: "Memory (DDR5 & DDR4)", count: 72, isChecked: false },
        { value: "storage", label: "Storage (PCIe Gen5 NVMe)", count: 110, isChecked: false },
        { value: "cooling", label: "Cooling & AIO Radiators", count: 64, isChecked: false },
        { value: "displays", label: "Gaming & Studio Monitors", count: 82, isChecked: false },
        { value: "keyboards", label: "Mechanical Keyboards", count: 142, isChecked: false }
    ];

    const filterBrands = [
        { value: "NVIDIA", label: "NVIDIA", count: 148, isChecked: true },
        { value: "AMD", label: "AMD", count: 132, isChecked: false },
        { value: "Intel", label: "Intel", count: 95, isChecked: false },
        { value: "ASUS ROG", label: "ASUS ROG", count: 114, isChecked: true },
        { value: "MSI", label: "MSI", count: 88, isChecked: false },
        { value: "Corsair", label: "Corsair", count: 76, isChecked: false },
        { value: "Samsung", label: "Samsung", count: 62, isChecked: false },
        { value: "Logitech", label: "Logitech G", count: 84, isChecked: false },
        { value: "Keychronix", label: "Keychronix", count: 45, isChecked: false }
    ];

    const filterAvailability = [
        { value: "in-stock", label: "● In Stock (Warehouse Ready)", count: 1180, isChecked: true, statusClass: "in-stock" },
        { value: "low-stock", label: "● Low Stock (< 10 left)", count: 42, isChecked: false, statusClass: "low-stock" },
        { value: "preorder", label: "● Pre-Order Next Batch", count: 26, isChecked: false, statusClass: "preorder" }
    ];

    const filterCustomerRatings = [
        { value: "4.8", stars: "★★★★★", label: "4.8 & Above", count: 512 },
        { value: "4.5", stars: "★★★★☆", label: "4.5 & Above", count: 890 },
        { value: "4.0", stars: "★★★★☆", label: "4.0 & Above", count: 1150 }
    ];

    const filterTechnicalSpecs = [
        { value: "16gb-vram", label: "16GB+ GDDR7/GDDR6X VRAM", count: 68, isChecked: false },
        { value: "am5-socket", label: "Socket AM5 (Ryzen 9000/7000)", count: 54, isChecked: false },
        { value: "pcie5-interface", label: "PCIe Gen5 Interface", count: 92, isChecked: false },
        { value: "atx31-ready", label: "ATX 3.1 & 12V-2x6 Cable", count: 41, isChecked: false }
    ];

    const filterPromotions = [
        { value: "on-sale", label: "On Sale & Rebates", count: 218, isChecked: false },
        { value: "20-off", label: "20% Off or More", count: 64, isChecked: false },
        { value: "free-bundle", label: "Free Game/Item Bundle", count: 32, isChecked: false }
    ];

    return (
        <aside class="catalog-filter-sidebar" id="catalog-filter-sidebar">
            <div class="catalog-sidebar-header">
                <h3 class="catalog-sidebar-title">Filters</h3>
                <button class="catalog-clear-link" id="catalog-clear-filters-btn">Clear All</button>
            </div>

            {/* Filter Group 1: Hardware Categories --> */}
            {/* <div class="catalog-filter-group">
                <div class="catalog-filter-heading">
                    <span>Categories</span>
                </div>
                <div class="catalog-filter-options">
                    {filterCategories.map(cat => (
                        <label class="catalog-radio-item">
                            <input type="radio" name="cat-filter" value={cat.value} checked={cat.isChecked} />
                            <span>{cat.label}</span>
                            <small>{cat.count}</small>
                        </label>
                    ))}
                </div>
            </div> */}

            {/* Filter Group 2: Brand Checklist --> */}
            {/* <div class="catalog-filter-group">
                <div class="catalog-filter-heading">
                    <span>Hardware Brand</span>
                </div>
                <div class="catalog-filter-options">
                    {filterBrands.map(brands => (
                        <label class="catalog-checkbox-item">
                            <input type="checkbox" name="brand-filter" value={brands.value} checked={brands.isChecked} />
                            <span>{brands.label}</span>
                            <small>{brands.count}</small>
                        </label>
                    ))}

                </div>
            </div> */}

            {/* Filter Group 3: Price Range Slider & Inputs --> */}
            {/* <div class="catalog-filter-group">
                <div class="catalog-filter-heading">
                    <span>Price Range</span>
                </div>
                <div class="catalog-price-slider-box">
                    <input type="range" min="20" max="1500" step="10" value="1200" class="catalog-range-input"
                        id="catalog-price-slider" aria-label="Max Price Range" />
                    <div class="catalog-price-row-display">
                        <span class="catalog-min-label">$20</span>
                        <span class="catalog-cur-label" id="catalog-price-cur">Max: $1,200</span>
                        <span class="catalog-max-label">$1,500</span>
                    </div>
                    <div class="catalog-price-inputs">
                        <div class="catalog-input-field">
                            <span>$</span>
                            <input type="number" value="20" min="0" max="1500" class="input input-sm"
                                aria-label="Minimum Price" />
                        </div>
                        <span class="catalog-to-sep">to</span>
                        <div class="catalog-input-field">
                            <span>$</span>
                            <input type="number" value="1200" min="0" max="1500" class="input input-sm"
                                id="catalog-price-max-input" aria-label="Maximum Price" />
                        </div>
                    </div>
                </div>
            </div> */}

            {/* Filter Group 4: Stock Availability --> */}
            {/* <div class="catalog-filter-group">
                <div class="catalog-filter-heading">
                    <span>Availability</span>
                </div>
                <div class="catalog-filter-options">
                    {filterAvailability.map(avl => (
                        <label class="catalog-checkbox-item">
                            <input type="checkbox" name="stock-filter" value={avl.value} checked />
                            <span class={`catalog-stock-pill ${avl.statusClass}`}>{avl.label}</span>
                            <small>{avl.count}</small>
                        </label>
                    ))}
                </div>
            </div> */}

            {/* Filter Group 5: Customer Rating --> */}
            {/* <div class="catalog-filter-group">
                <div class="catalog-filter-heading">
                    <span>Customer Rating</span>
                </div>
                <div class="catalog-filter-options">
                    {filterCustomerRatings.map(rating => (
                        <label class="catalog-radio-item">
                            <input type="radio" name="rating-filter" value={rating.value} />
                            <span class="star-rating">{rating.stars}</span>
                            <span>{rating.label}</span>
                            <small>{rating.count}</small>
                        </label>
                    ))}
                </div>
            </div> */}

            {/* Filter Group 6: Hardware-Specific Specs (VRAM / Sockets) --> */}
            {/* <div class="catalog-filter-group">
                <div class="catalog-filter-heading">
                    <span>Hardware Technical Specs</span>
                </div>
                <div class="catalog-filter-options">
                    {filterTechnicalSpecs.map(specs => (
                        <label class="catalog-checkbox-item">
                            <input type="checkbox" name="spec-filter" value={specs.value} checked={specs.isChecked} />
                            <span>{specs.label}</span>
                            <small>{specs.count}</small>
                        </label>
                    ))}
                </div>
            </div> */}

            {/* Filter Group 7: Discount & Rebates --> */}
            {/* <div class="catalog-filter-group">
                <div class="catalog-filter-heading">
                    <span>Promotions & Deals</span>
                </div>
                <div class="catalog-filter-options">
                    {filterPromotions.map(cat => (
                        <label class="catalog-checkbox-item">
                            <input type="checkbox" name="deal-filter" value={cat.value} checked={cat.isChecked}/>
                            <span>{cat.label}</span>
                            <small>{cat.count}</small>
                        </label>
                    ))}
                </div>
            </div> */}

            {/* Filter Actions --> */}
            {/* <div class="catalog-sidebar-actions">
                <button class="btn btn-primary btn-block" id="catalog-apply-btn">Apply Filters</button>
                <button class="btn btn-secondary btn-block" id="catalog-reset-btn">Reset All</button>
            </div> */}
        </aside>
    );
};

export default ShopSidebar;