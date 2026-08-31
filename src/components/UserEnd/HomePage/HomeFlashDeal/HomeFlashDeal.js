import React from 'react';
import './HomeFlashDeal.css'
import HomeFlashDealProduct from '../HomeFlashDealProduct/HomeFlashDealProduct';

const HomeFlashDeal = () => {
    const flashDeals = [
        {
            id: "prod-1",
            badges: [
                { type: "error", text: "⚡ -20% OFF" },
                { type: "warning", text: "HOT DEAL" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
                alt: "Apex Pro Wireless Mechanical Keyboard"
            },
            brand: "Keychronix Hardware",
            title: "Apex Pro Tri-Mode Mechanical Wireless Keyboard",
            link: "pages/product-details.html?id=prod-1",
            rating: {
                stars: "★★★★★",
                text: "4.9 (128 reviews)"
            },
            stock: {
                sold: 42,
                availableText: "Only 8 left!",
                fillPercentage: "78%"
            },
            pricing: {
                current: "$183.20",
                original: "$229.00"
            }
        },
        {
            id: "prod-2",
            badges: [
                { type: "error", text: "⚡ -25% OFF" },
                { type: "info", text: "INSTANT REBATE" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
                alt: "Nova ANC Wireless Gaming Headset"
            },
            brand: "Acoustix Audio",
            title: "Nova ANC Spatial Audio Headset with Lossless 2.4GHz",
            link: "pages/product-details.html?id=prod-2",
            rating: {
                stars: "★★★★★",
                text: "4.8 (94 reviews)"
            },
            stock: {
                sold: 28,
                availableText: "15 units left",
                fillPercentage: "65%"
            },
            pricing: {
                current: "$279.00",
                original: "$329.00"
            }
        },
        {
            id: "prod-3",
            badges: [
                { type: "error", text: "⚡ -20% OFF" },
                { type: "success", text: "IN STOCK" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80",
                alt: "ErgoFlow Precision Wireless Mouse"
            },
            brand: "LogiTech Studio",
            title: "ErgoFlow 8,000 DPI MagSpeed Wireless Mouse",
            link: "pages/product-details.html?id=prod-3",
            rating: {
                stars: "★★★★★",
                text: "4.9 (210 reviews)"
            },
            stock: {
                sold: 56,
                availableText: "Only 5 left!",
                fillPercentage: "85%"
            },
            pricing: {
                current: "$99.00",
                original: "$119.00"
            }
        },
        {
            id: "prod-4",
            badges: [
                { type: "error", text: "⚡ -18% OFF" },
                { type: "accent", text: "CREATOR PACK" }
            ],
            image: {
                src: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
                alt: "Clarity 27-inch 4K Studio Display"
            },
            brand: "ViewMaster Tech",
            title: "Clarity 27\" 4K UHD 90W USB-C Calibrated Display",
            link: "pages/product-details.html?id=prod-4",
            rating: {
                stars: "★★★★★",
                text: "4.9 (86 reviews)"
            },
            stock: {
                sold: 12,
                availableText: "12 left",
                fillPercentage: "50%"
            },
            pricing: {
                current: "$549.00",
                original: "$649.00"
            }
        }
    ];


    return (
        <section className="home-deals-section" id="featured-deals" aria-label="Today's Flash Deals">
            <div className="container">
                <div className="home-deals-banner">

                    <div className="home-deals-header-row">
                        <div>
                            <h2 className="home-deals-title">Today's Best Hardware Deals</h2>
                            <div className="home-deal-badge" style={{ marginTop: '6px' }}>
                                <span className="home-badge-fire">🔥</span>
                                <span>LIMITED TIME FLASH DEALS</span>
                            </div>
                        </div>

                        {/* Static Countdown Display --> */}
                        <div className="home-deal-timer-box" id="flash-deal-countdown">
                            <span className="home-timer-label">OFFER EXPIRES IN:</span>
                            <div className="home-timer-digits">
                                <div className="home-timer-unit"><span id="cd-hours">06</span><small>HRS</small></div>
                                <span className="home-timer-colon">:</span>
                                <div className="home-timer-unit"><span id="cd-mins">42</span><small>MIN</small></div>
                                <span className="home-timer-colon">:</span>
                                <div className="home-timer-unit"><span id="cd-secs">19</span><small>SEC</small></div>
                            </div>
                        </div>
                    </div>

                    {/* Flash Deals Product Grid --> */}
                    <div className="home-product-grid home-deals-grid">
                        {flashDeals.map(data => (<HomeFlashDealProduct key={data.id} info={data}></HomeFlashDealProduct>))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HomeFlashDeal;