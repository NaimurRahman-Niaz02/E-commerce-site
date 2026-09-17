import React from 'react';
import './Blogs.css';

const Blogs = () => {
    return (
        <main className="blog-main-content">
            {/* Breadcrumb */}
            <div className="catalog-breadcrumb-wrapper">
                <div className="container">
                    <nav className="catalog-breadcrumb" aria-label="Breadcrumb">
                        <ol>
                            <li><a href="../index.html">Home</a></li>
                            <li className="catalog-sep">/</li>
                            <li aria-current="page">Hardware Guides & Knowledge Center</li>
                        </ol>
                    </nav>
                </div>
            </div>

            {/* 1. Blog Introduction */}
            <section className="blog-intro-section">
                <div className="container">
                    <div className="blog-intro-box">
                        <div className="blog-intro-text-col">
                            <div className="blog-intro-badge">
                                <span className="home-badge-icon">📚</span>
                                <span>KNOWLEDGE CENTER &bull; HARDWARE BENCHMARKS & EDITORIALS</span>
                            </div>
                            <h1 className="blog-intro-title">Know Your Hardware Before You Build</h1>
                            <p className="blog-intro-desc">
                                Practical buying guides, objective component reviews, compatibility tutorials, and thermal engineering advice curated by our hardware benchmark lab.
                            </p>
                        </div>

                        {/* Blog Search Input */}
                        <div className="blog-search-wrap">
                            <div className="blog-search-box">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                                </svg>
                                <input type="search" id="blog-search-input" placeholder="Search guides, GPUs, SSDs, thermal tips..." aria-label="Search articles" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Featured Story (Primary Editorial Feature) */}
            <section className="blog-featured-section" aria-label="Featured Hardware Editorial">
                <div className="container">
                    <div className="blog-featured-card">
                        <div className="blog-featured-grid">
                            <div className="blog-featured-content">
                                <div className="blog-featured-meta-row">
                                    <span className="badge badge-accent">FLAGSHIP GUIDE</span>
                                    <span className="blog-meta-time">10 min read</span>
                                    <span className="blog-meta-date">&bull; Aug 28, 2026</span>
                                </div>
                                <h2 className="blog-featured-title">How to Build a Balanced Gaming PC in 2026: Avoiding CPU & GPU Bottlenecks</h2>
                                <p className="blog-featured-excerpt">
                                    A deep dive into system synergy. Learn how PCIe Gen5 lane allocation, DDR5 memory timings, and power delivery headroom impact frame pacing and 1% low framerates across 1440p and 4K titles.
                                </p>
                                <div className="blog-author-row">
                                    <div className="blog-author-avatar">LB</div>
                                    <div>
                                        <strong>LUMEN Benchmark Labs</strong>
                                        <span>Systems Architecture Team</span>
                                    </div>
                                </div>
                                <div className="blog-featured-action">
                                    <a href="#blog-buying-guides" className="btn btn-lg btn-primary">Read Full Guide &rarr;</a>
                                </div>
                            </div>

                            <div className="blog-featured-visual">
                                <div className="blog-featured-img-wrap">
                                    <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900&auto=format&fit=crop&q=80" alt="Balanced PC Build" />
                                    <div className="blog-featured-tag">
                                        <strong>⚡ Comprehensive 2026 Blueprint</strong>
                                        <span>Tested across 24 Game Engines</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Browse Topics (Filter Pills) */}
            <section className="blog-topics-section" aria-label="Article Topics">
                <div className="container">
                    <div className="blog-topics-bar" id="blog-topic-chips">
                        <button className="blog-topic-pill active" data-topic="all">All Topics (28)</button>
                        <button className="blog-topic-pill" data-topic="guides">Buying Guides</button>
                        <button className="blog-topic-pill" data-topic="reviews">Hardware Reviews</button>
                        <button className="blog-topic-pill" data-topic="building">PC Building</button>
                        <button className="blog-topic-pill" data-topic="gpus">Graphics Cards</button>
                        <button className="blog-topic-pill" data-topic="displays">Monitors & Displays</button>
                        <button className="blog-topic-pill" data-topic="cooling">Thermal Cooling</button>
                        <button className="blog-topic-pill" data-topic="peripherals">Keyboards & Mice</button>
                    </div>
                </div>
            </section>

            {/* 4. Latest Articles (6 Editorial Cards) */}
            <section className="home-section" id="blog-latest-articles" aria-label="Latest Hardware Articles">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">Latest Articles & Lab Insights</h2>
                                <span className="home-section-eyebrow">RECENTLY PUBLISHED HARDWARE RESEARCH</span>
                            </div>
                        </div>

                        <div className="blog-articles-grid" id="blog-articles-container">
                            <article className="blog-article-card" data-topic="guides gpus">
                                <div className="blog-article-img">
                                    <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80" alt="GPU Guide" />
                                    <span className="blog-article-category">Graphics Cards</span>
                                </div>
                                <div className="blog-article-body">
                                    <div className="blog-article-meta"><span>Aug 27, 2026</span> &bull; <span>8 min read</span></div>
                                    <h3 className="blog-article-title">RTX 5080 vs RTX 5070 Ti: 1440p High Refresh vs 4K Ultra Benchmarks</h3>
                                    <p className="blog-article-desc">Detailed VRAM buffer allocation analysis and power-efficiency curves under Cyberpunk 2077 and Unreal Engine 5.5.</p>
                                    <a href="#blog-buying-guides" className="blog-read-link">Read Analysis &rarr;</a>
                                </div>
                            </article>

                            <article className="blog-article-card" data-topic="guides">
                                <div className="blog-article-img">
                                    <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=80" alt="SSD Speed" />
                                    <span className="blog-article-category">Storage & SSDs</span>
                                </div>
                                <div className="blog-article-body">
                                    <div className="blog-article-meta"><span>Aug 25, 2026</span> &bull; <span>7 min read</span></div>
                                    <h3 className="blog-article-title">Best PCIe Gen5 SSDs for DirectStorage Gaming: Speed vs Thermal Throttling</h3>
                                    <p className="blog-article-desc">Why 14,000 MB/s drives require proper heatsink integration and how DirectStorage 1.2 eliminates asset hitching.</p>
                                    <a href="#blog-buying-guides" className="blog-read-link">Read Analysis &rarr;</a>
                                </div>
                            </article>

                            <article className="blog-article-card" data-topic="building">
                                <div className="blog-article-img">
                                    <img src="https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=80" alt="DDR5 RAM" />
                                    <span className="blog-article-category">Memory (RAM)</span>
                                </div>
                                <div className="blog-article-body">
                                    <div className="blog-article-meta"><span>Aug 22, 2026</span> &bull; <span>5 min read</span></div>
                                    <h3 className="blog-article-title">How Much DDR5 RAM Do You Really Need for 2026 Game Releases?</h3>
                                    <p className="blog-article-desc">Testing 16GB vs 32GB vs 64GB DDR5 kits across heavy multitasking, streaming, and AAA gaming titles.</p>
                                    <a href="#blog-buying-guides" className="blog-read-link">Read Analysis &rarr;</a>
                                </div>
                            </article>

                            <article className="blog-article-card" data-topic="displays">
                                <div className="blog-article-img">
                                    <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80" alt="OLED Displays" />
                                    <span className="blog-article-category">Monitors</span>
                                </div>
                                <div className="blog-article-body">
                                    <div className="blog-article-meta"><span>Aug 19, 2026</span> &bull; <span>6 min read</span></div>
                                    <h3 className="blog-article-title">Understanding QD-OLED vs Fast-IPS Monitors for Competitive Esports</h3>
                                    <p className="blog-article-desc">Pixel response times (0.03ms vs 1ms), motion blur clarity, and color reproduction compared side-by-side.</p>
                                    <a href="#blog-buying-guides" className="blog-read-link">Read Analysis &rarr;</a>
                                </div>
                            </article>

                            <article className="blog-article-card" data-topic="building">
                                <div className="blog-article-img">
                                    <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80" alt="Power Supply" />
                                    <span className="blog-article-category">Power Supplies</span>
                                </div>
                                <div className="blog-article-body">
                                    <div className="blog-article-meta"><span>Aug 16, 2026</span> &bull; <span>9 min read</span></div>
                                    <h3 className="blog-article-title">ATX 3.1 & 12V-2x6 Power Supply Safety: Transient Spikes Demystified</h3>
                                    <p className="blog-article-desc">How new PSU standards handle 200% excursion spikes and why modular 12V-2x6 cables prevent connector heat.</p>
                                    <a href="#blog-buying-guides" className="blog-read-link">Read Analysis &rarr;</a>
                                </div>
                            </article>

                            <article className="blog-article-card" data-topic="peripherals">
                                <div className="blog-article-img">
                                    <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80" alt="Keyboards" />
                                    <span className="blog-article-category">Peripherals</span>
                                </div>
                                <div className="blog-article-body">
                                    <div className="blog-article-meta"><span>Aug 12, 2026</span> &bull; <span>6 min read</span></div>
                                    <h3 className="blog-article-title">Gasket Mount vs Tray Mount: A Practical Mechanical Keyboard Guide</h3>
                                    <p className="blog-article-desc">Examining plate flex, acoustic foam damping layers, and factory-lubed linear switches for ergonomic typing.</p>
                                    <a href="#blog-buying-guides" className="blog-read-link">Read Analysis &rarr;</a>
                                </div>
                            </article>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Buying Guides */}
            <section className="home-section" id="blog-buying-guides" aria-label="Hardware Buying Guides">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">Essential Buying Guides</h2>
                                <span className="home-section-eyebrow">STEP-BY-STEP COMPONENT SELECTION PROTOCOLS</span>
                            </div>
                        </div>

                        <div className="blog-guides-grid">
                            <div className="blog-guide-item">
                                <div className="blog-guide-num">01</div>
                                <div className="blog-guide-details">
                                    <span className="blog-guide-cat">GPU SIZING PROTOCOL</span>
                                    <h3 className="blog-guide-title">How to Choose the Right Graphics Card for 1080p, 1440p or 4K</h3>
                                    <p className="blog-guide-desc">Breakdown of target framerates, ray-tracing requirements, and VRAM memory buffer sizing for modern game engines.</p>
                                </div>
                            </div>

                            <div className="blog-guide-item">
                                <div className="blog-guide-num">02</div>
                                <div className="blog-guide-details">
                                    <span className="blog-guide-cat">CPU PLATFORM SELECTION</span>
                                    <h3 className="blog-guide-title">Processor Sockets Explained: AMD AM5 vs Intel LGA1851</h3>
                                    <p className="blog-guide-desc">Evaluating platform longevity, memory overclocking stability (EXPO vs XMP), and PCIe 5.0 motherboard chipset tiers.</p>
                                </div>
                            </div>

                            <div className="blog-guide-item">
                                <div className="blog-guide-num">03</div>
                                <div className="blog-guide-details">
                                    <span className="blog-guide-cat">NVMe STORAGE CAPACITY</span>
                                    <h3 className="blog-guide-title">How Much Storage Capacity Do Modern PC Builds Actually Need?</h3>
                                    <p className="blog-guide-desc">Calculating OS partition sizing, 150GB game install allocations, and DirectStorage scratch space for optimal sustained write speeds.</p>
                                </div>
                            </div>

                            <div className="blog-guide-item">
                                <div className="blog-guide-num">04</div>
                                <div className="blog-guide-details">
                                    <span className="blog-guide-cat">THERMAL ENGINEERING</span>
                                    <h3 className="blog-guide-title">AIO Liquid Cooling vs Dual-Tower Air Coolers: Thermal Realities</h3>
                                    <p className="blog-guide-desc">Comparing pump reliability, case acoustic levels, and sustained wattage dissipation on 16-core flagship CPUs.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Hardware Reviews (Editor Verdicts) */}
            <section className="home-section" aria-label="Hardware Reviews & Verdicts">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">Hardware Reviews & Editor Verdicts</h2>
                                <span className="home-section-eyebrow">LAB BENCHMARKS & VERIFIED RATINGS</span>
                            </div>
                        </div>

                        <div className="blog-reviews-grid">
                            <div className="blog-review-card">
                                <div className="blog-review-badge">EDITOR'S CHOICE</div>
                                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&auto=format&fit=crop&q=80" alt="RTX 5080 Review" />
                                <div className="blog-review-body">
                                    <div className="blog-review-stars"><span className="star-rating">★★★★★</span> <strong>4.9 / 5.0</strong></div>
                                    <h3 className="blog-review-title">ASUS ROG Strix GeForce RTX 5080 16GB</h3>
                                    <p className="blog-review-verdict">"Uncompromising 4K ray-tracing throughput paired with exceptionally quiet vapor-chamber acoustics. The definitive high-end GPU of 2026."</p>
                                    <div className="blog-review-footer">
                                        <span className="blog-review-award">🏆 Best High-End GPU</span>
                                        <a href="product-details.html?id=prod-1" className="btn btn-xs btn-primary">View Product</a>
                                    </div>
                                </div>
                            </div>

                            <div className="blog-review-card">
                                <div className="blog-review-badge">PERIPHERAL OF THE YEAR</div>
                                <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop&q=80" alt="Keyboard Review" />
                                <div className="blog-review-body">
                                    <div className="blog-review-stars"><span className="star-rating">★★★★★</span> <strong>4.8 / 5.0</strong></div>
                                    <h3 className="blog-review-title">Keychronix Apex Pro CNC Aluminum Keyboard</h3>
                                    <p className="blog-review-verdict">"Solid aluminum density and acoustic poron dampening that outperforms boutique custom boards at half the price."</p>
                                    <div className="blog-review-footer">
                                        <span className="blog-review-award">🏆 Top Keyboard 2026</span>
                                        <a href="product-details.html?id=prod-1" className="btn btn-xs btn-primary">View Product</a>
                                    </div>
                                </div>
                            </div>

                            <div className="blog-review-card">
                                <div className="blog-review-badge">REFERENCE DISPLAY</div>
                                <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&auto=format&fit=crop&q=80" alt="OLED Review" />
                                <div className="blog-review-body">
                                    <div className="blog-review-stars"><span className="star-rating">★★★★★</span> <strong>5.0 / 5.0</strong></div>
                                    <h3 className="blog-review-title">Clarity Pro 32" 4K 240Hz QD-OLED Studio Display</h3>
                                    <p className="blog-review-verdict">"Near-zero input latency and perfect pixel response times matched with factory-calibrated Delta E &lt; 1 color accuracy."</p>
                                    <div className="blog-review-footer">
                                        <span className="blog-review-award">🏆 Best 4K Monitor</span>
                                        <a href="product-details.html?id=prod-4" className="btn btn-xs btn-primary">View Product</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. PC Building Section */}
            <section className="home-section" aria-label="PC Building Connect">
                <div className="container">
                    <div className="blog-builder-cta-card">
                        <div className="blog-builder-cta-content">
                            <span className="badge badge-accent">INTERACTIVE CONFIGURATOR</span>
                            <h2 className="blog-builder-cta-title">Ready to Put These Guides into Practice?</h2>
                            <p className="blog-builder-cta-desc">
                                Test your chosen components in our Custom PC Builder. Calculate total system wattage, verify AM5/LGA1851 socket compatibility, and ensure case clearance in real time.
                            </p>
                            <div className="blog-builder-actions">
                                <a href="build-pc.html" className="btn btn-lg btn-primary">
                                    <span>Start PC Builder &rarr;</span>
                                </a>
                                <a href="specials.html" className="btn btn-lg btn-secondary">Explore Current Specials</a>
                            </div>
                        </div>
                        <div className="blog-builder-cta-img">
                            <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80" alt="PC Builder Preview" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. Popular Articles & Newsletter */}
            <section className="home-section" aria-label="Popular Articles & Newsletter">
                <div className="container">
                    <div className="blog-bottom-grid">
                        {/* Popular Articles */}
                        <div className="home-section-box">
                            <div className="home-section-header">
                                <div>
                                    <h3 className="home-section-title">Popular Articles</h3>
                                    <span className="home-section-eyebrow">MOST READ THIS MONTH</span>
                                </div>
                            </div>

                            <div className="blog-popular-list">
                                <div className="blog-popular-row">
                                    <span className="blog-popular-rank">01</span>
                                    <div>
                                        <strong>How to Size Your Power Supply for Next-Gen GPUs</strong>
                                        <small>Power Supplies &bull; 14,200 reads</small>
                                    </div>
                                </div>
                                <div className="blog-popular-row">
                                    <span className="blog-popular-rank">02</span>
                                    <div>
                                        <strong>Thermal Paste vs PTM7950 Phase-Change Pads</strong>
                                        <small>Thermal Cooling &bull; 11,850 reads</small>
                                    </div>
                                </div>
                                <div className="blog-popular-row">
                                    <span className="blog-popular-rank">03</span>
                                    <div>
                                        <strong>Wi-Fi 7 vs 10G Ethernet for Home Network Labs</strong>
                                        <small>Networking &bull; 9,400 reads</small>
                                    </div>
                                </div>
                                <div className="blog-popular-row">
                                    <span className="blog-popular-rank">04</span>
                                    <div>
                                        <strong>Single-Rail vs Multi-Rail PSU Architectures</strong>
                                        <small>Power Supplies &bull; 8,920 reads</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Newsletter Box */}
                        <div className="blog-newsletter-card">
                            <span className="badge badge-accent">HARDWARE BRIEFING</span>
                            <h3 className="blog-newsletter-title">Stay Ahead of Hardware Releases</h3>
                            <p className="blog-newsletter-desc">Subscribe to our weekly editorial digest: curated benchmarks, price drop alerts, and component sizing guides delivered every Thursday.</p>
                            <form
                                className="blog-newsletter-form"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    if (window.UI?.showToast) {
                                        window.UI.showToast({
                                            title: 'Subscribed!',
                                            message: 'You will receive our weekly Hardware Briefing.',
                                            type: 'success'
                                        });
                                    }
                                }}
                            >
                                <input type="email" placeholder="Your email address..." required className="blog-newsletter-input" />
                                <button type="submit" className="btn btn-primary">Subscribe</button>
                            </form>
                            <small className="blog-newsletter-privacy">🔒 Zero spam. Unsubscribe anytime with one click.</small>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Blogs;
