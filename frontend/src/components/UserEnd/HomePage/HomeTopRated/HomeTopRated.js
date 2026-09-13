import React from 'react';
import './HomeTopRated.css';
import ProductCard from '../../ProductCard/ProductCard';

const HomeTopRated = () => {
    // 12 products split into two groups of 6 around the Build PC banner
    const productsGroup1 = ["lap-001", "lap-002", "lap-003", "lap-004", "lap-001", "lap-002"];
    const productsGroup2 = ["lap-003", "lap-004", "lap-001", "lap-002", "lap-003", "lap-004"];

    // Left Column: Group 1 (Best Sales)
    const bestSalesData = [
        {
            id: "bs-1",
            title: "RTX 5080 16GB GDDR7",
            image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=200&auto=format&fit=crop&q=80",
            oldPrice: "$1,199.00",
            price: "$999.00",
            link: "pages/products.html?category=graphics-cards"
        },
        {
            id: "bs-2",
            title: "AMD Ryzen™ 9 9950X",
            image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=200&auto=format&fit=crop&q=80",
            oldPrice: "$649.00",
            price: "$599.00",
            link: "pages/products.html?category=processors"
        },
        {
            id: "bs-3",
            title: "Samsung 990 EVO 4TB NVMe",
            image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=200&auto=format&fit=crop&q=80",
            oldPrice: "$349.00",
            price: "$289.00",
            link: "pages/products.html?category=storage"
        },
        {
            id: "bs-4",
            title: "Dominator Titanium 64GB DDR5",
            image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&auto=format&fit=crop&q=80",
            oldPrice: "$269.00",
            price: "$229.00",
            link: "pages/products.html?category=memory"
        }
    ];

    // Left Column: Group 2 (Top Rated)
    const topRatedData = [
        {
            id: "tr-1",
            title: "ROG Maximus Z890 Hero",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&auto=format&fit=crop&q=80",
            oldPrice: "$749.00",
            price: "$699.00",
            link: "pages/products.html?category=motherboards"
        },
        {
            id: "tr-2",
            title: "Lian Li O11 Dynamic EVO",
            image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=200&auto=format&fit=crop&q=80",
            oldPrice: "$189.00",
            price: "$169.00",
            link: "pages/products.html?category=cases"
        },
        {
            id: "tr-3",
            title: "Seasonic Prime TX-1000",
            image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=200&auto=format&fit=crop&q=80",
            oldPrice: "$319.00",
            price: "$279.00",
            link: "pages/products.html?category=power-supplies"
        },
        {
            id: "tr-4",
            title: "Liquid Freezer III 360 AIO",
            image: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=200&auto=format&fit=crop&q=80",
            oldPrice: "$139.00",
            price: "$119.00",
            link: "pages/products.html?category=cooling"
        }
    ];

    return (
        <section className="home-section home-top-rated-section" aria-label="Current Sales, Best Sales and Top Rated Hardware">
            <div className="container">
                <div className="home-two-col-layout">

                    {/* Left Column: Best Sales + Top Rated mini cards */}
                    <div className="home-left-col">
                        {/* Group 1: BEST SALES */}
                        <div className="home-left-group">
                            <h3 className="home-col-title">BEST SALES</h3>
                            <div className="home-mini-list">
                                {bestSalesData.map(item => (
                                    <a href={item.link} key={item.id} className="home-mini-card">
                                        <div className="home-mini-thumb">
                                            <img src={item.image} alt={item.title} loading="lazy" />
                                        </div>
                                        <div className="home-mini-info">
                                            <span className="home-mini-title">{item.title}</span>
                                            <div className="home-mini-stars">★★★★★</div>
                                            <div className="home-mini-prices">
                                                <span className="home-mini-old-price">{item.oldPrice}</span>
                                                <span className="home-mini-price">{item.price}</span>
                                            </div>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Group 2: TOP RATED */}
                        <div className="home-left-group">
                            <h3 className="home-col-title">TOP RATED</h3>
                            <div className="home-mini-list">
                                {topRatedData.map(item => (
                                    <a href={item.link} key={item.id} className="home-mini-card">
                                        <div className="home-mini-thumb">
                                            <img src={item.image} alt={item.title} loading="lazy" />
                                        </div>
                                        <div className="home-mini-info">
                                            <span className="home-mini-title">{item.title}</span>
                                            <div className="home-mini-stars">★★★★★</div>
                                            <div className="home-mini-prices">
                                                <span className="home-mini-old-price">{item.oldPrice}</span>
                                                <span className="home-mini-price">{item.price}</span>
                                            </div>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: CURRENT SALES Products -> Build PC -> Products */}
                    <div className="home-right-col">
                        <div className="home-right-header">
                            <h3 className="home-right-title">CURRENT SALES</h3>
                        </div>

                        {/* Products: Part 1 */}
                        <div className="home-right-grid">
                            {productsGroup1.map((productID, index) => (
                                <ProductCard key={`p1-${index}-${productID}`} productId={productID} block="homeTopRated" />
                            ))}
                        </div>

                        {/* Middle: Build PC Banner */}
                        <div className="home-inline-buildpc-card">
                            <div className="home-inline-buildpc-content">
                                <div className="home-inline-buildpc-badge">
                                    <span>🛠️</span>
                                    <span>CUSTOM RIG CONFIGURATOR</span>
                                </div>
                                <h3 className="home-inline-buildpc-title">Build Your Dream PC Component by Component</h3>
                                <p className="home-inline-buildpc-desc">
                                    Select perfectly matched components with guaranteed hardware compatibility, real-time wattage calculations &amp; physical clearance validation.
                                </p>
                                <div className="home-inline-buildpc-steps">
                                    <div className="home-inline-step active">
                                        <span className="home-inline-step-num">1</span>
                                        <span>CPU</span>
                                    </div>
                                    <span className="home-inline-step-arrow">&rarr;</span>
                                    <div className="home-inline-step">
                                        <span className="home-inline-step-num">2</span>
                                        <span>GPU</span>
                                    </div>
                                    <span className="home-inline-step-arrow">&rarr;</span>
                                    <div className="home-inline-step">
                                        <span className="home-inline-step-num">3</span>
                                        <span>Motherboard</span>
                                    </div>
                                    <span className="home-inline-step-arrow">&rarr;</span>
                                    <div className="home-inline-step">
                                        <span className="home-inline-step-num">4</span>
                                        <span>RAM &amp; SSD</span>
                                    </div>
                                    <span className="home-inline-step-arrow">&rarr;</span>
                                    <div className="home-inline-step">
                                        <span className="home-inline-step-num">5</span>
                                        <span>Case &amp; PSU</span>
                                    </div>
                                </div>
                                <div className="home-inline-buildpc-actions">
                                    <a href="pages/products.html?category=processors" className="btn btn-primary home-inline-buildpc-btn">
                                        Start Custom PC Builder &rarr;
                                    </a>
                                    <span className="home-inline-buildpc-note">✓ 100% Guaranteed Compatibility &bull; 3-Year Warranty</span>
                                </div>
                            </div>
                            <div className="home-inline-buildpc-visual">
                                <img
                                    src="https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=700&auto=format&fit=crop&q=80"
                                    alt="Custom Liquid Cooled Gaming PC"
                                    loading="lazy"
                                />
                                <div className="home-inline-buildpc-overlay">
                                    <div className="home-inline-check">✓</div>
                                    <div>
                                        <strong style={{ fontSize: '0.8rem', display: 'block' }}>100% Compatibility Checked</strong>
                                        <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Zero Bottlenecks &bull; 3-Year Warranty</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Products: Part 2 */}
                        <div className="home-right-grid">
                            {productsGroup2.map((productID, index) => (
                                <ProductCard key={`p2-${index}-${productID}`} productId={productID} block="homeTopRated" />
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HomeTopRated;