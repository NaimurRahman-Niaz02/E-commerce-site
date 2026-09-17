import React from 'react';
import './Events.css';

const Events = () => {
    return (
        <main className="events-main-content">
            {/* Breadcrumb */}
            <div className="catalog-breadcrumb-wrapper">
                <div className="container">
                    <nav className="catalog-breadcrumb" aria-label="Breadcrumb">
                        <ol>
                            <li><a href="../index.html">Home</a></li>
                            <li className="catalog-sep">/</li>
                            <li aria-current="page">Promotional Events & Campaigns</li>
                        </ol>
                    </nav>
                </div>
            </div>

            {/* 1. Events Introduction */}
            <section className="events-intro-section">
                <div className="container">
                    <div className="events-intro-box">
                        <div className="events-intro-text-col">
                            <div className="events-intro-badge">
                                <span className="home-badge-icon">🎪</span>
                                <span>SHOPPING CAMPAIGNS &bull; STOREWIDE EXPERIENCES</span>
                            </div>
                            <h1 className="events-intro-title">Something Worth Shopping For</h1>
                            <p className="events-intro-desc">
                                Discover current promotional campaigns, seasonal hardware festivals, component upgrade weeks, and upcoming storewide celebrations.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Current Event (Main Focal Hero/Banner) */}
            <section className="events-current-section" aria-label="Current Promotional Event">
                <div className="container">
                    <div className="events-current-banner">
                        <div className="events-current-grid">
                            <div className="events-current-info">
                                <div className="events-current-status-row">
                                    <span className="events-live-pill"><span className="events-live-dot" /> LIVE NOW &bull; AUG 28 – SEP 5</span>
                                    <span className="badge badge-warning">UP TO 25% OFF</span>
                                </div>
                                <h2 className="events-current-title">PC Upgrade Week 2026</h2>
                                <p className="events-current-desc">
                                    Give your setup the next-gen boost it deserves. Exclusive promotional pricing and bundle rebates on graphics cards, processors, PCIe Gen5 storage, and mechanical keyboards.
                                </p>

                                {/* Category Scope Strip */}
                                <div className="events-scope-strip">
                                    <span className="events-scope-tag">🎮 Graphics Cards</span>
                                    <span className="events-scope-tag">⚡ Processors</span>
                                    <span className="events-scope-tag">💾 Gen5 NVMe</span>
                                    <span className="events-scope-tag">📺 4K Displays</span>
                                    <span className="events-scope-tag">⌨️ Keyboards</span>
                                </div>

                                {/* Live Countdown */}
                                <div className="events-countdown-box">
                                    <span className="events-timer-heading">EVENT CLOSES IN:</span>
                                    <div className="events-timer-row" id="events-countdown-display">
                                        <div className="events-time-block"><span>06</span><small>DAYS</small></div>
                                        <span className="events-time-sep">:</span>
                                        <div className="events-time-block"><span>14</span><small>HRS</small></div>
                                        <span className="events-time-sep">:</span>
                                        <div className="events-time-block"><span>38</span><small>MIN</small></div>
                                        <span className="events-time-sep">:</span>
                                        <div className="events-time-block"><span>20</span><small>SEC</small></div>
                                    </div>
                                </div>

                                <div className="events-current-actions">
                                    <a href="#event-featured-products" className="btn btn-lg btn-primary">Shop Event Hardware &darr;</a>
                                    <a href="products.html?category=all" className="btn btn-lg btn-secondary">Explore All Eligible Items</a>
                                </div>
                            </div>

                            <div className="events-current-visual">
                                <div className="events-current-img-frame">
                                    <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900&auto=format&fit=crop&q=80" alt="PC Upgrade Week" />
                                    <div className="events-floating-stamp">
                                        <strong>⚡ Official Event Partner</strong>
                                        <span>ASUS ROG &bull; AMD &bull; Samsung</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Featured Products in Current Event */}
            <section className="home-section" id="event-featured-products" aria-label="Event Featured Hardware">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">Featured in PC Upgrade Week</h2>
                                <span className="home-section-eyebrow">TOP DISCOUNTS ACTIVE DURING THIS CAMPAIGN</span>
                            </div>
                            <a href="specials.html" className="home-view-all-link">Browse All Specials &rarr;</a>
                        </div>

                        <div className="home-product-grid">
                            <div className="product-card home-product-card">
                                <div className="product-badge-group">
                                    <span className="badge badge-error">SAVE $100</span>
                                </div>
                                <button className="wishlist-btn" data-action="wishlist" data-product-id="prod-1" aria-label="Wishlist">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                                    </svg>
                                </button>
                                <a href="product-details.html?id=prod-1" className="product-image-container">
                                    <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80" alt="RTX 5070" className="product-image" loading="lazy" />
                                </a>
                                <div className="product-info">
                                    <div className="product-brand">NVIDIA GeForce</div>
                                    <h3 className="product-title"><a href="product-details.html?id=prod-1">NVIDIA GeForce RTX 5070 12GB GDDR7</a></h3>
                                    <div className="product-price-row">
                                        <div>
                                            <span className="price-current">$549.00</span>
                                            <span className="price-original">$649.00</span>
                                        </div>
                                        <button className="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to Cart</button>
                                    </div>
                                </div>
                            </div>

                            <div className="product-card home-product-card">
                                <div className="product-badge-group">
                                    <span className="badge badge-error">SAVE $50</span>
                                </div>
                                <button className="wishlist-btn" data-action="wishlist" data-product-id="prod-2" aria-label="Wishlist">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                                    </svg>
                                </button>
                                <a href="product-details.html?id=prod-2" className="product-image-container">
                                    <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&auto=format&fit=crop&q=80" alt="Ryzen 9" className="product-image" loading="lazy" />
                                </a>
                                <div className="product-info">
                                    <div className="product-brand">AMD Zen 5</div>
                                    <h3 className="product-title"><a href="product-details.html?id=prod-2">AMD Ryzen™ 9 9950X 16-Core 32-Thread CPU</a></h3>
                                    <div className="product-price-row">
                                        <div>
                                            <span className="price-current">$599.00</span>
                                            <span className="price-original">$649.00</span>
                                        </div>
                                        <button className="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-2">Add to Cart</button>
                                    </div>
                                </div>
                            </div>

                            <div className="product-card home-product-card">
                                <div className="product-badge-group">
                                    <span className="badge badge-error">SAVE $60</span>
                                </div>
                                <button className="wishlist-btn" data-action="wishlist" data-product-id="prod-3" aria-label="Wishlist">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                                    </svg>
                                </button>
                                <a href="product-details.html?id=prod-3" className="product-image-container">
                                    <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&auto=format&fit=crop&q=80" alt="Samsung 990 4TB" className="product-image" loading="lazy" />
                                </a>
                                <div className="product-info">
                                    <div className="product-brand">Samsung Storage</div>
                                    <h3 className="product-title"><a href="product-details.html?id=prod-3">Samsung 990 EVO Plus 4TB PCIe Gen5 SSD</a></h3>
                                    <div className="product-price-row">
                                        <div>
                                            <span className="price-current">$289.00</span>
                                            <span className="price-original">$349.00</span>
                                        </div>
                                        <button className="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-3">Add to Cart</button>
                                    </div>
                                </div>
                            </div>

                            <div className="product-card home-product-card">
                                <div className="product-badge-group">
                                    <span className="badge badge-error">SAVE $150</span>
                                </div>
                                <button className="wishlist-btn" data-action="wishlist" data-product-id="prod-4" aria-label="Wishlist">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                                    </svg>
                                </button>
                                <a href="product-details.html?id=prod-4" className="product-image-container">
                                    <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80" alt="Clarity OLED" className="product-image" loading="lazy" />
                                </a>
                                <div className="product-info">
                                    <div className="product-brand">ViewMaster Tech</div>
                                    <h3 className="product-title"><a href="product-details.html?id=prod-4">Clarity Pro 32" 4K UHD 240Hz QD-OLED Monitor</a></h3>
                                    <div className="product-price-row">
                                        <div>
                                            <span className="price-current">$849.00</span>
                                            <span className="price-original">$999.00</span>
                                        </div>
                                        <button className="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-4">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Upcoming Events */}
            <section className="home-section" aria-label="Upcoming Shopping Events">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">Upcoming Store Events</h2>
                                <span className="home-section-eyebrow">MARK YOUR CALENDAR FOR FUTURE PROMOTIONS</span>
                            </div>
                        </div>

                        <div className="events-upcoming-grid">
                            <div className="events-upcoming-card">
                                <div className="events-upcoming-img">
                                    <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80" alt="Gaming Weekend" />
                                    <span className="events-upcoming-date">SEP 5 – SEP 7</span>
                                </div>
                                <div className="events-upcoming-body">
                                    <span className="events-upcoming-badge">COMPETITIVE ESPORTS</span>
                                    <h3 className="events-upcoming-title">Gaming Weekend Expo</h3>
                                    <p className="events-upcoming-desc">High-refresh OLED monitors, 8,000 Hz polling gaming mice, and spatial audio headsets at special weekend allocations.</p>
                                    <button className="btn btn-sm btn-outline event-notify-btn" data-event="Gaming Weekend">Set Reminder</button>
                                </div>
                            </div>

                            <div className="events-upcoming-card">
                                <div className="events-upcoming-img">
                                    <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=80" alt="SSD Week" />
                                    <span className="events-upcoming-date">SEP 10 – SEP 16</span>
                                </div>
                                <div className="events-upcoming-body">
                                    <span className="events-upcoming-badge">NVMe STORAGE FESTIVAL</span>
                                    <h3 className="events-upcoming-title">SSD Upgrade Week</h3>
                                    <p className="events-upcoming-desc">Double storage capacity promotions and direct factory instant rebates across PCIe Gen5 and Gen4 M.2 SSDs.</p>
                                    <button className="btn btn-sm btn-outline event-notify-btn" data-event="SSD Upgrade Week">Set Reminder</button>
                                </div>
                            </div>

                            <div className="events-upcoming-card">
                                <div className="events-upcoming-img">
                                    <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&auto=format&fit=crop&q=80" alt="Creator Festival" />
                                    <span className="events-upcoming-date">SEP 18 – SEP 25</span>
                                </div>
                                <div className="events-upcoming-body">
                                    <span className="events-upcoming-badge">STUDIO & PRODUCTIVITY</span>
                                    <h3 className="events-upcoming-title">Creator Setup Festival</h3>
                                    <p className="events-upcoming-desc">Color-accurate 4K studio displays, solid hardwood monitor stands, 64GB DDR5 memory kits, and ergonomic desk accessories.</p>
                                    <button className="btn btn-sm btn-outline event-notify-btn" data-event="Creator Setup Festival">Set Reminder</button>
                                </div>
                            </div>

                            <div className="events-upcoming-card">
                                <div className="events-upcoming-img">
                                    <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80" alt="Keyboard Expo" />
                                    <span className="events-upcoming-date">OCT 2 – OCT 6</span>
                                </div>
                                <div className="events-upcoming-body">
                                    <span className="events-upcoming-badge">MECHANICAL KEYBOARDS</span>
                                    <h3 className="events-upcoming-title">Custom Keyboard Showcase</h3>
                                    <p className="events-upcoming-desc">Exclusive CNC aluminum barebone kits, factory-lubed linear switches, custom aviator cables, and acoustic desk mats.</p>
                                    <button className="btn btn-sm btn-outline event-notify-btn" data-event="Custom Keyboard Showcase">Set Reminder</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Event Timeline / Calendar */}
            <section className="home-section" aria-label="Campaign Timeline">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">2026 Event Calendar</h2>
                                <span className="home-section-eyebrow">CHRONOLOGICAL EVENT HORIZON</span>
                            </div>
                        </div>

                        <div className="events-timeline-container">
                            <div className="events-timeline-month">
                                <div className="events-month-badge">AUGUST 2026</div>
                                <div className="events-timeline-items">
                                    <div className="events-timeline-row active">
                                        <div className="events-row-date">Aug 28 – Sep 5</div>
                                        <div className="events-row-dot" />
                                        <div className="events-row-details">
                                            <strong>PC Upgrade Week (LIVE NOW)</strong>
                                            <span>Up to 25% off GPUs, CPUs, Gen5 NVMe SSDs & keyboards</span>
                                        </div>
                                        <span className="badge badge-success">ACTIVE EVENT</span>
                                    </div>
                                </div>
                            </div>

                            <div className="events-timeline-month">
                                <div className="events-month-badge">SEPTEMBER 2026</div>
                                <div className="events-timeline-items">
                                    <div className="events-timeline-row">
                                        <div className="events-row-date">Sep 5 – Sep 7</div>
                                        <div className="events-row-dot" />
                                        <div className="events-row-details">
                                            <strong>Gaming Weekend Expo</strong>
                                            <span>High-refresh 240Hz OLEDs and ultralight gaming mice</span>
                                        </div>
                                        <span className="badge badge-secondary">UPCOMING</span>
                                    </div>

                                    <div className="events-timeline-row">
                                        <div className="events-row-date">Sep 10 – Sep 16</div>
                                        <div className="events-row-dot" />
                                        <div className="events-row-details">
                                            <strong>SSD Upgrade Week</strong>
                                            <span>High-capacity 4TB/8TB Gen5 storage discounts</span>
                                        </div>
                                        <span className="badge badge-secondary">UPCOMING</span>
                                    </div>

                                    <div className="events-timeline-row">
                                        <div className="events-row-date">Sep 18 – Sep 25</div>
                                        <div className="events-row-dot" />
                                        <div className="events-row-details">
                                            <strong>Creator Setup Festival</strong>
                                            <span>Color-calibrated 4K displays, DDR5 memory & desk ergonomics</span>
                                        </div>
                                        <span className="badge badge-secondary">UPCOMING</span>
                                    </div>
                                </div>
                            </div>

                            <div className="events-timeline-month">
                                <div className="events-month-badge">OCTOBER 2026</div>
                                <div className="events-timeline-items">
                                    <div className="events-timeline-row">
                                        <div className="events-row-date">Oct 2 – Oct 6</div>
                                        <div className="events-row-dot" />
                                        <div className="events-row-details">
                                            <strong>Custom Keyboard Showcase</strong>
                                            <span>CNC aluminum boards, artisan switches & coiled cables</span>
                                        </div>
                                        <span className="badge badge-secondary">PLANNED</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Featured Past Events */}
            <section className="home-section" aria-label="Past Events Archive">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">Past Events Archive</h2>
                                <span className="home-section-eyebrow">PREVIOUS COMMUNITY EXPERIENCES</span>
                            </div>
                        </div>

                        <div className="events-past-grid">
                            <div className="events-past-card">
                                <div className="events-past-meta">JULY 2026 &bull; CONCLUDED</div>
                                <h3 className="events-past-title">Summer Hardware Expo</h3>
                                <p className="events-past-desc">1,400+ custom systems built during our mid-year builder rebate promotion.</p>
                            </div>
                            <div className="events-past-card">
                                <div className="events-past-meta">JUNE 2026 &bull; CONCLUDED</div>
                                <h3 className="events-past-title">RTX 50-Series Launch Festival</h3>
                                <p className="events-past-desc">Official launch celebration with live overclocking demonstrations.</p>
                            </div>
                            <div className="events-past-card">
                                <div className="events-past-meta">MAY 2026 &bull; CONCLUDED</div>
                                <h3 className="events-past-title">Creator Workstation Month</h3>
                                <p className="events-past-desc">Dedicated studio discounts for 3D animators, video editors, and architects.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. Event FAQ & Information */}
            <section className="home-section" aria-label="Event Frequently Asked Questions">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">Event Information & FAQ</h2>
                                <span className="home-section-eyebrow">EVERYTHING YOU NEED TO KNOW ABOUT STORE CAMPAIGNS</span>
                            </div>
                        </div>

                        <div className="events-faq-accordion" id="events-faq-accordion">
                            <div className="events-faq-item">
                                <button className="events-faq-question">
                                    <span>How do event discounts work at LUMEN?</span>
                                    <span className="events-faq-icon">+</span>
                                </button>
                                <div className="events-faq-answer">
                                    <p>Event discounts are applied automatically at checkout or reflected directly on the product card price tags. No coupon codes are required unless specifically noted in the event terms.</p>
                                </div>
                            </div>

                            <div className="events-faq-item">
                                <button className="events-faq-question">
                                    <span>Can event discounts be combined with customer rewards or promo codes?</span>
                                    <span className="events-faq-icon">+</span>
                                </button>
                                <div className="events-faq-answer">
                                    <p>Yes! Event discounts stack with standard customer loyalty points and manufacturer instant mail-in rebates for maximum savings.</p>
                                </div>
                            </div>

                            <div className="events-faq-item">
                                <button className="events-faq-question">
                                    <span>When does the current PC Upgrade Week event conclude?</span>
                                    <span className="events-faq-icon">+</span>
                                </button>
                                <div className="events-faq-answer">
                                    <p>PC Upgrade Week concludes on September 5, 2026 at 11:59 PM EST, or earlier if factory allocated promotional units sell out.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. Event Alerts Subscription */}
            <section className="home-section" aria-label="Event Alerts Subscription">
                <div className="container">
                    <div className="events-alert-card">
                        <div className="events-alert-content">
                            <span className="events-alert-badge">🔔 NEVER MISS A PROMOTION</span>
                            <h2 className="events-alert-title">Don't Miss the Next Hardware Event</h2>
                            <p className="events-alert-desc">Get priority early-access invitations and limited allocation alerts before public storewide announcements.</p>
                        </div>
                        <form className="events-alert-form" id="events-subscribe-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" className="events-alert-input" placeholder="Enter your email address..." required id="events-email-input" />
                            <button type="submit" className="btn btn-primary" id="events-submit-btn">Notify Me</button>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Events;
