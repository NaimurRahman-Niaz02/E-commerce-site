import React from 'react';
import HomeNewProduct from '../HomeNewProduct/HomeNewProduct';

const HomeNew = () => {
    const newArrivals = [
        {
            id: "prod-8",
            badge: { type: "success", text: "✨ NEW RELEASE" },
            image: {
                src: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80",
                alt: "Aerox 59g Ultralight Wireless Mouse"
            },
            brand: "AeroTech Engineering",
            title: "Aerox 59g 26K DPI Optical Switch Wireless Gaming Mouse",
            link: "pages/product-details.html?id=prod-8",
            rating: {
                stars: "★★★★★",
                text: "4.7 (164 reviews)"
            },
            pricing: {
                current: "$79.00",
                original: "$99.00"
            }
        },
        {
            id: "prod-7",
            badge: { type: "success", text: "✨ NEW RELEASE" },
            image: {
                src: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80",
                alt: "Custom Aviator USB-C Coiled Cable"
            },
            brand: "LUMEN Craft",
            title: "Custom Double-Sleeved GX16 Aviator Fast-Charge Cable",
            link: "pages/product-details.html?id=prod-7",
            rating: {
                stars: "★★★★★",
                text: "4.9 (310 reviews)"
            },
            pricing: {
                current: "$34.00",
                original: "$42.00"
            }
        },
        {
            id: "prod-6",
            badge: { type: "success", text: "✨ NEW RELEASE" },
            image: {
                src: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80",
                alt: "Nordic Felt XXL Desk Mat"
            },
            brand: "NordicCraft Studio",
            title: "Natural Merino Wool Acoustic XXL Gaming Desk Pad",
            link: "pages/product-details.html?id=prod-6",
            rating: {
                stars: "★★★★★",
                text: "4.8 (220 reviews)"
            },
            pricing: {
                current: "$45.00",
                original: "$55.00"
            }
        },
        {
            id: "prod-5",
            badge: { type: "success", text: "✨ NEW RELEASE" },
            image: {
                src: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80",
                alt: "Solid Walnut Ergonomic Monitor Stand Riser"
            },
            brand: "TimberCraft Studio",
            title: "Solid American Walnut Dual-Monitor Desk Shelf",
            link: "pages/product-details.html?id=prod-5",
            rating: {
                stars: "★★★★★",
                text: "4.9 (142 reviews)"
            },
            pricing: {
                current: "$139.00",
                original: "$169.00"
            }
        }
    ];



    return (
        <div>
            <section className="home-section" id="new-arrivals" aria-label="New Hardware Arrivals">
                <div className="container">

                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">New Arrivals</h2>
                                <span className="home-section-eyebrow">JUST ADDED TO WAREHOUSE</span>
                            </div>
                            <a href="pages/products.html?filter=new" className="home-view-all-link">View All New Gear &rarr;</a>
                        </div>

                        <div className="home-product-grid">
                            {newArrivals.map(pd => (<HomeNewProduct key={pd.id} product={pd} ></HomeNewProduct>))}
                        </div>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default HomeNew;