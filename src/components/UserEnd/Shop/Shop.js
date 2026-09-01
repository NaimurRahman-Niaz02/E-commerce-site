import React from 'react';
import './Shop.css'
import BreadcrumbNavigation from '../../Common/BreadcrumbNavigation/BreadcrumbNavigation';
import ShopSearchBox from './ShopSearchBox/ShopSearchBox';
import ShopQuickCategory from './ShopQuickCategory/ShopQuickCategory';
import ShopSidebar from './ShopSidebar/ShopSidebar';
import ShopCatalogToolbar from './ShopCatalogToolbar/ShopCatalogToolbar';
import ShopProduct from './ShopProduct/ShopProduct';
import ShopRecommand from './ShopRecommand/ShopRecommand';

const Shop = () => {
    const breadcrumbSections = [
        "Home",
        "Catalog",
        "PC Hardware & Components"
    ];
    const activeFilters = [
        {
            id: "chip-brand-asus",
            type: "brand",
            value: "ASUS ROG",
            label: "ASUS ROG"
        },
        {
            id: "chip-brand-nvidia",
            type: "brand",
            value: "NVIDIA",
            label: "NVIDIA"
        },
        {
            id: "chip-stock-in",
            type: "stock",
            value: "In Stock",
            label: "In Stock"
        },
        {
            id: "chip-price-max",
            type: "price",
            value: "Under $1,200",
            label: "Under $1,200"
        }
    ];

    const catalogProducts = [
        {
            id: "prod-1",
            badges: [
                { type: "error", text: "FLAGSHIP DROP" },
                { type: "warning", text: "SAVE $200" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80",
                alt: "NVIDIA GeForce RTX 5080 16GB GDDR7 Graphics Card"
            },
            brand: "NVIDIA • ASUS ROG",
            stock: {
                statusClass: "in-stock",
                text: "In Stock"
            },
            title: "ASUS ROG Strix GeForce RTX 5080 16GB GDDR7",
            link: "product-details.html?id=prod-1",
            specs: ["16GB GDDR7", "10,752 CUDA", "PCIe 5.0", "2.65 GHz Boost"],
            rating: {
                stars: "★★★★★",
                text: "4.9 (128 reviews)"
            },
            price: {
                current: "$999.00",
                original: "$1,199.00"
            }
        },
        {
            id: "prod-2",
            badges: [
                { type: "success", text: "ZEN 5" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&auto=format&fit=crop&q=80",
                alt: "AMD Ryzen 9 9950X 16-Core Processor"
            },
            brand: "AMD",
            stock: {
                statusClass: "in-stock",
                text: "In Stock"
            },
            title: "AMD Ryzen™ 9 9950X 16-Core 32-Thread AM5 Processor",
            link: "product-details.html?id=prod-2",
            specs: ["16C / 32T", "5.7 GHz Boost", "80MB Cache", "Socket AM5"],
            rating: {
                stars: "★★★★★",
                text: "4.9 (94 reviews)"
            },
            price: {
                current: "$599.00",
                original: "$649.00"
            }
        },
        {
            id: "prod-3",
            badges: [
                { type: "accent", text: "GEN 5 NVMe" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&auto=format&fit=crop&q=80",
                alt: "Samsung 990 EVO Plus 4TB PCIe Gen5 NVMe"
            },
            brand: "Samsung V-NAND",
            stock: {
                statusClass: "in-stock",
                text: "In Stock"
            },
            title: "Samsung 990 EVO Plus 4TB PCIe Gen5 x4 NVMe M.2 SSD",
            link: "product-details.html?id=prod-3",
            specs: ["14,500 MB/s", "4TB Capacity", "PCIe 5.0", "2400 TBW"],
            rating: {
                stars: "★★★★★",
                text: "4.8 (210 reviews)"
            },
            price: {
                current: "$289.00",
                original: "$349.00"
            }
        },
        {
            id: "prod-4",
            badges: [
                { type: "warning", text: "240Hz QD-OLED" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
                alt: "Clarity Pro 32-inch 4K QD-OLED Studio Monitor"
            },
            brand: "ViewMaster Tech",
            stock: {
                statusClass: "in-stock",
                text: "In Stock"
            },
            title: "Clarity Pro 32\" 4K UHD 240Hz 0.03ms QD-OLED Studio Gaming Monitor",
            link: "product-details.html?id=prod-4",
            specs: ["3840 x 2160", "240Hz OLED", "0.03ms GtG", "90W USB-C"],
            rating: {
                stars: "★★★★★",
                text: "4.9 (86 reviews)"
            },
            price: {
                current: "$849.00",
                original: "$999.00"
            }
        },
        {
            id: "prod-33", // Note: Duplicate ID in HTML
            badges: [
                { type: "error", text: "-20% OFF" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
                alt: "Apex Pro CNC Aluminum Mechanical Keyboard"
            },
            brand: "Keychronix",
            stock: {
                statusClass: "in-stock",
                text: "In Stock"
            },
            title: "Apex Pro Solid CNC Aluminum Gasket Wireless Keyboard",
            link: "product-details.html?id=prod-1",
            specs: ["Gasket Mount", "Hot-Swap MX", "2.4GHz / BT 5.3", "RGB Backlit"],
            rating: {
                stars: "★★★★★",
                text: "4.9 (128 reviews)"
            },
            price: {
                current: "$183.20",
                original: "$229.00"
            }
        },
        {
            id: "prod-8",
            badges: [
                { type: "success", text: "59 GRAMS" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80",
                alt: "Aerox Ultralight Wireless Gaming Mouse"
            },
            brand: "AeroTech",
            stock: {
                statusClass: "in-stock",
                text: "In Stock"
            },
            title: "Aerox 59g Ultra-Lightweight 26K DPI Optical Switch Mouse",
            link: "product-details.html?id=prod-8",
            specs: ["59g Weight", "26K PixArt Sensor", "90M Click Optical", "80h Battery"],
            rating: {
                stars: "★★★★★",
                text: "4.7 (164 reviews)"
            },
            price: {
                current: "$79.00",
                original: "$99.00"
            }
        },
        {
            id: "prod-9",
            badges: [
                { type: "accent", text: "DDR5 7200" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=800&auto=format&fit=crop&q=80",
                alt: "Corsair Dominator Titanium 64GB DDR5 RAM Kit"
            },
            brand: "Corsair Memory",
            stock: {
                statusClass: "in-stock",
                text: "In Stock"
            },
            title: "Corsair Dominator Titanium 64GB (2x32GB) DDR5 7200MHz CL34",
            link: "product-details.html?id=prod-9",
            specs: ["64GB (2x32GB)", "7200 MT/s", "CL34 Latency", "XMP & EXPO"],
            rating: {
                stars: "★★★★★",
                text: "4.9 (78 reviews)"
            },
            price: {
                current: "$249.00",
                original: "$289.00"
            }
        },
        {
            id: "prod-10",
            badges: [
                { type: "warning", text: "PLATINUM II" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
                alt: "ASUS ROG Thor 1000W ATX 3.1 Power Supply"
            },
            brand: "ASUS ROG",
            stock: {
                statusClass: "in-stock",
                text: "In Stock"
            },
            title: "ASUS ROG Thor 1000W Platinum II ATX 3.1 Modular Power Supply",
            link: "product-details.html?id=prod-10",
            specs: ["1000 Watts", "80+ Platinum", "PCIe Gen5 12V-2x6", "OLED Power Meter"],
            rating: {
                stars: "★★★★★",
                text: "4.8 (64 reviews)"
            },
            price: {
                current: "$329.00",
                original: "$369.00"
            }
        },
        {
            id: "prod-11",
            badges: [
                { type: "success", text: "360MM AIO" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&auto=format&fit=crop&q=80",
                alt: "NZXT Kraken Elite 360 RGB AIO Liquid CPU Cooler"
            },
            brand: "NZXT",
            stock: {
                statusClass: "in-stock",
                text: "In Stock"
            },
            title: "NZXT Kraken Elite 360 RGB 360mm AIO Liquid Cooler with LCD Display",
            link: "product-details.html?id=prod-11",
            specs: ["360mm Radiator", "2.36\" LCD Screen", "AM5 / LGA1851", "PWM F120 Core"],
            rating: {
                stars: "★★★★★",
                text: "4.9 (112 reviews)"
            },
            price: {
                current: "$279.00",
                original: "$309.00"
            }
        },
        {
            id: "prod-32", // Note: Duplicate ID in HTML
            badges: [
                { type: "error", text: "-25% OFF" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
                alt: "Nova ANC Spatial Audio Headset"
            },
            brand: "Acoustix",
            stock: {
                statusClass: "in-stock",
                text: "In Stock"
            },
            title: "Nova ANC Spatial Audio 2.4GHz Lossless Gaming Headset",
            link: "product-details.html?id=prod-2",
            specs: ["40mm Beryllium", "Hybrid ANC", "2.4GHz + BT 5.3", "45h Battery"],
            rating: {
                stars: "★★★★★",
                text: "4.8 (94 reviews)"
            },
            price: {
                current: "$279.00",
                original: "$329.00"
            }
        },
        {
            id: "prod-36", // Note: Duplicate ID in HTML
            badges: [
                { type: "warning", text: "BEST SELLER" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80",
                alt: "ErgoFlow MagSpeed Wireless Mouse"
            },
            brand: "LogiTech",
            stock: {
                statusClass: "low-stock",
                text: "Only 4 left"
            },
            title: "ErgoFlow 8,000 DPI MagSpeed Darkfield Ergonomic Mouse",
            link: "product-details.html?id=prod-3",
            specs: ["8,000 DPI Glass", "MagSpeed Wheel", "Multi-Device Flow", "USB-C Quick"],
            rating: {
                stars: "★★★★★",
                text: "4.9 (210 reviews)"
            },
            price: {
                current: "$99.00",
                original: "$119.00"
            }
        },
        {
            id: "prod-7",
            badges: [
                { type: "accent", text: "CUSTOM CRAFT" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80",
                alt: "Custom Aviator USB-C Fast Charge Cable"
            },
            brand: "LUMEN Craft",
            stock: {
                statusClass: "in-stock",
                text: "In Stock"
            },
            title: "Custom Double-Sleeved GX16 Aviator USB-C Braided Fast Charge Cable",
            link: "product-details.html?id=prod-7",
            specs: ["GX16 Metal Quick", "PET Double Sleeve", "6-Inch Coiled", "Gold USB-C"],
            rating: {
                stars: "★★★★★",
                text: "4.9 (310 reviews)"
            },
            price: {
                current: "$34.00",
                original: "$42.00"
            }
        }
    ];

    const recommendedComponents = [
        {
            id: "prod-8",
            image: {
                src: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80",
                alt: "Aerox Gaming Mouse"
            },
            brand: "AeroTech",
            title: "Aerox 59g Ultralight 26K DPI Wireless Mouse",
            link: "product-details.html?id=prod-8",
            rating: {
                stars: "★★★★★",
                text: "4.7 (164)"
            },
            price: {
                current: "$79.00"
            }
        },
        {
            id: "prod-6",
            image: {
                src: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80",
                alt: "Merino Wool Desk Mat"
            },
            brand: "NordicCraft",
            title: "Merino Wool Acoustic XXL Desk Pad (900x400)",
            link: "product-details.html?id=prod-6",
            rating: {
                stars: "★★★★★",
                text: "4.8 (220)"
            },
            price: {
                current: "$45.00"
            }
        },
        {
            id: "prod-1",
            image: {
                src: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
                alt: "Apex Pro Keyboard"
            },
            brand: "Keychronix",
            title: "Apex Pro Aluminum Wireless Keyboard",
            link: "product-details.html?id=prod-1",
            rating: {
                stars: "★★★★★",
                text: "4.9 (128)"
            },
            price: {
                current: "$183.20"
            }
        },
        {
            id: "prod-4",
            image: {
                src: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
                alt: "Clarity 27 4K Studio Display"
            },
            brand: "ViewMaster",
            title: "Clarity 27\" 4K UHD 90W USB-C Display",
            link: "product-details.html?id=prod-4",
            rating: {
                stars: "★★★★★",
                text: "4.9 (86)"
            },
            price: {
                current: "$549.00"
            }
        }
    ];

    const storeGuarantees = [
        {
            id: "guarantee-1",
            icon: "🛡️",
            title: "100% Genuine Hardware",
            description: "Authorized retailer direct from manufacturers"
        },
        {
            id: "guarantee-2",
            icon: "📜",
            title: "Manufacturer Warranty",
            description: "Full brand warranty on every part"
        },
        {
            id: "guarantee-3",
            icon: "🚚",
            title: "Fast Insured Shipping",
            description: "Anti-static boxed with signature required"
        },
        {
            id: "guarantee-4",
            icon: "🔄",
            title: "30-Day Easy Returns",
            description: "No hassle refund & exchange policy"
        }
    ];


    return (

        <main>
            <BreadcrumbNavigation path={breadcrumbSections}></BreadcrumbNavigation>
            <ShopSearchBox></ShopSearchBox>
            <ShopQuickCategory></ShopQuickCategory>
            {/* ========================================================================= */}
            {/* 3. BREADCRUMB NAVIGATION
                ========================================================================= --> */}


            {/* ========================================================================= */}
            {/* 4. MAIN CATALOG SEARCH BOX (PRIMARY SEARCH)
                ========================================================================= --> */}

            {/* ========================================================================= */}
            {/* 5. QUICK CATEGORY JUMP TILES
                ========================================================================= --> */}

            {/* ========================================================================= */}
            {/* 6. MAIN CATALOG AREA (280px Filter Sidebar + Toolbar + Product Grid)
                ========================================================================= --> */}
            <section class="catalog-main-section">
                <div class="container">

                    <div class="catalog-layout">

                        {/* FILTER SIDEBAR (Desktop Sticky & Mobile Drawer Content) --> */}
                        <ShopSidebar></ShopSidebar>

                        {/* CATALOG CONTENT AREA --> */}
                        <div class="catalog-content-col">

                            {/* Active Filter Chips --> */}
                            <div class="catalog-active-filters-row">
                                <div class="catalog-active-chips" id="catalog-active-chips-box">
                                    <span class="catalog-chips-label">Active Filters:</span>
                                    {activeFilters.map(filter => (
                                        <button class="catalog-filter-chip" data-filter={filter.type} data-val={filter.value}>
                                            {filter.label}<span>&times;</span>
                                        </button>
                                    ))}
                                    <button class="catalog-clear-all-chip" id="clear-all-chips-btn">Clear All</button>
                                </div>
                            </div>

                            {/* Product Toolbar (Count, Layout Switcher, Sort) --> */}
                            <ShopCatalogToolbar></ShopCatalogToolbar>

                            {/* PRODUCT GRID (12 STATIC HARDWARE CARDS WITH SPECS & REAL DETAILS) --> */}
                            <div class="catalog-product-grid" id="catalog-products-container">
                                {catalogProducts.map(pd => (<ShopProduct key={pd.id} product={pd} ></ShopProduct>))}
                            </div>

                            {/* UI STATE: EMPTY STATE (Hidden by default, ready for filter states) --> */}
                            <div class="catalog-state-box catalog-empty-state" id="catalog-empty-state" style={{ display: 'none' }}>
                                <div class="catalog-state-icon">🔍</div>
                                <h3 class="catalog-state-title">No Matching Hardware Found</h3>
                                <p class="catalog-state-desc">We couldn't find any PC components matching your active filters. Try
                                    loosening your price limit or clearing specific brand filters.</p>
                                <button class="btn btn-primary" id="catalog-empty-clear-btn">Clear All Filters</button>
                            </div>

                            {/* UI STATE: LOADING SKELETON (Hidden by default, ready for transitions) --> */}
                            <div class="catalog-product-grid catalog-skeleton-grid" id="catalog-skeleton-grid" style={{ display: 'none' }}>
                                <div class="catalog-skeleton-card"></div>
                                <div class="catalog-skeleton-card"></div>
                                <div class="catalog-skeleton-card"></div>
                                <div class="catalog-skeleton-card"></div>
                            </div>

                            {/* PAGINATION BAR --> */}
                            <div class="catalog-pagination-wrapper">
                                <nav class="catalog-pagination" aria-label="Catalog Page Navigation">
                                    <button class="catalog-page-btn prev disabled" aria-disabled="true" aria-label="Previous page">
                                        &larr; Previous
                                    </button>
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
                        {recommendedComponents.map(pd => (<ShopRecommand key={pd.id} pd={pd} ></ShopRecommand>))}
                    </div>

                </div>
            </section>

            {/* ========================================================================= */}
            {/* 8. TRUST STRIP (AUTHENTIC HARDWARE GUARANTEE)
                ========================================================================= --> */}
            <section class="catalog-trust-strip-section" aria-label="Store Guarantees">
                <div class="container">
                    <div class="catalog-trust-strip">
                        {storeGuarantees.map(block => (
                            <div class="catalog-trust-item">
                                <span class="catalog-trust-icon">{block.icon}</span>
                                <div>
                                    <strong>{block.title}</strong>
                                    <small>{block.description}</small>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </main>

    );
};

export default Shop;