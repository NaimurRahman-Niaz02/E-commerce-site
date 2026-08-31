import React from 'react';
import HomeRecommandProduct from '../HomeRecommandProduct/HomeRecommandProduct';

const HomeRecommand = () => {
    const recommendedProducts = [
        {
            id: "prod-8",
            badges: [{ type: "info", text: "RECOMMENDED" }],
            image: {
                src: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80",
                alt: "Aerox Gaming Mouse"
            },
            brand: "AeroTech",
            title: "Aerox 59g Ultralight 26K DPI Wireless Mouse",
            link: "pages/product-details.html?id=prod-8",
            rating: {
                stars: "★★★★★",
                text: "4.7 (164)"
            },
            pricing: {
                current: "$79.00"
            }
        },
        {
            id: "prod-7",
            badges: [{ type: "info", text: "RECOMMENDED" }],
            image: {
                src: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80",
                alt: "Aviator Cable"
            },
            brand: "LUMEN Craft",
            title: "Custom Double-Sleeved Aviator USB-C Cable",
            link: "pages/product-details.html?id=prod-7",
            rating: {
                stars: "★★★★★",
                text: "4.9 (310)"
            },
            pricing: {
                current: "$34.00"
            }
        },
        {
            id: "prod-6",
            badges: [{ type: "info", text: "RECOMMENDED" }],
            image: {
                src: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80",
                alt: "Merino Wool Desk Mat"
            },
            brand: "NordicCraft",
            title: "Merino Wool Acoustic XXL Desk Pad",
            link: "pages/product-details.html?id=prod-6",
            rating: {
                stars: "★★★★★",
                text: "4.8 (220)"
            },
            pricing: {
                current: "$45.00"
            }
        },
        {
            id: "prod-1",
            badges: [{ type: "info", text: "RECOMMENDED" }],
            image: {
                src: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
                alt: "Apex Pro Keyboard"
            },
            brand: "Keychronix",
            title: "Apex Pro Aluminum Wireless Keyboard",
            link: "pages/product-details.html?id=prod-1",
            rating: {
                stars: "★★★★★",
                text: "4.9 (128)"
            },
            pricing: {
                current: "$183.20"
            }
        }
    ];

    return (
        <section className="home-section" aria-label="Recommended Hardware">
            <div className="container">
                <div className="home-section-box">

                    <div className="home-section-header">
                        <div>
                            <h2 className="home-section-title">Recommended For You</h2>
                            <span className="home-section-eyebrow">BASED ON SYSTEM BUILDS</span>
                        </div>
                        <a href="pages/products.html" className="home-view-all-link">Browse Full Store &rarr;</a>
                    </div>

                    <div className="home-product-grid">
                        {recommendedProducts.map(pd => (<HomeRecommandProduct key={pd.id} product={pd}></HomeRecommandProduct>))}
                    </div>
                    
                </div>
            </div>
        </section>

    );
};

export default HomeRecommand;