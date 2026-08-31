import React from 'react';
import HomeTopRatedProduct from '../HomeTopRatedProduct/HomeTopRatedProduct';

const HomeTopRated = () => {
    const topRatedProducts = [
        {
            id: "prod-1",
            badge: { type: "badge-accent", text: "🏆 #1 BEST SELLER" },
            image: {
                src: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
                alt: "Apex Pro Keyboard"
            },
            brand: "Keychronix",
            title: "Apex Pro Tri-Mode Mechanical Wireless Keyboard",
            link: "pages/product-details.html?id=prod-1",
            salesIndicator: "🔥 <strong>1,480+ units</strong> sold this month",
            rating: null,
            pricing: {
                current: "$183.20"
            }
        },
        {
            id: "prod-4",
            badge: { type: "badge-warning", text: "★ 4.9 TOP RATED" },
            image: {
                src: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
                alt: "Clarity 27 4K Studio Display"
            },
            brand: "ViewMaster Tech",
            title: "Clarity 27\" 4K UHD 90W USB-C Calibrated Display",
            link: "pages/product-details.html?id=prod-4",
            salesIndicator: null,
            rating: {
                stars: "★★★★★",
                text: "4.9 (86 reviews)"
            },
            pricing: {
                current: "$549.00"
            }
        },
        {
            id: "prod-7",
            badge: { type: "badge-accent", text: "🏆 #2 BEST SELLER" },
            image: {
                src: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80",
                alt: "Custom Aviator USB-C Cable"
            },
            brand: "LUMEN Craft",
            title: "Custom GX16 Aviator Braided Fast-Charge USB-C Cable",
            link: "pages/product-details.html?id=prod-7",
            salesIndicator: "⚡ <strong>940+ units</strong> sold this month",
            rating: null,
            pricing: {
                current: "$34.00"
            }
        },
        {
            id: "prod-5",
            badge: { type: "badge-warning", text: "★ 4.9 TOP RATED" },
            image: {
                src: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80",
                alt: "Walnut Dual Monitor Stand"
            },
            brand: "TimberCraft",
            title: "Solid American Walnut Dual-Monitor Desk Riser",
            link: "pages/product-details.html?id=prod-5",
            salesIndicator: null,
            rating: {
                stars: "★★★★★",
                text: "4.9 (142 reviews)"
            },
            pricing: {
                current: "$139.00"
            }
        }
    ];


    return (
        <section className="home-section" aria-label="Best Sellers and Top Rated Hardware">
            <div className="container">
                <div className="home-section-box">

                    <div className="home-section-header">
                        <div>
                            <h2 className="home-section-title">Best Sellers & Top Rated</h2>
                            <span className="home-section-eyebrow">HIGHEST RATED & TOP SALES VOLUME</span>
                        </div>
                        <a href="pages/products.html?sort=bestselling" className="home-view-all-link">View All Top Hardware &rarr;</a>
                    </div>

                    <div className="home-product-grid">
                        {topRatedProducts.map(pd => (<HomeTopRatedProduct key={pd.id} product={pd} ></HomeTopRatedProduct>))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HomeTopRated;