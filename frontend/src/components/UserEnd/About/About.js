import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
    return (
        <main className="about-main-content">
            {/* Breadcrumb */}
            <div className="catalog-breadcrumb-wrapper">
                <div className="container">
                    <nav className="catalog-breadcrumb" aria-label="Breadcrumb">
                        <ol>
                            <li><Link to="/">Home</Link></li>
                            <li className="catalog-sep">/</li>
                            <li aria-current="page">About & Trust Guarantees</li>
                        </ol>
                    </nav>
                </div>
            </div>

            {/* 1. About Introduction */}
            <section className="about-intro-section">
                <div className="container">
                    <div className="about-intro-box">
                        <div className="about-intro-text">
                            <div className="about-intro-badge">
                                <span className="home-badge-icon">🛡️</span>
                                <span>AUTHORIZED HARDWARE RETAILER &bull; EST. 2021</span>
                            </div>
                            <h1 className="about-intro-title">Hardware You Can Trust for the Systems You Rely On</h1>
                            <p className="about-intro-desc">
                                We help gamers, 3D creators, machine-learning engineers, and everyday builders find guaranteed authentic components backed by full manufacturer warranties and transparent technical advice.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Our Story */}
            <section className="home-section" aria-label="Our Story">
                <div className="container">
                    <div className="home-section-box">
                        <div className="about-story-grid">
                            <div className="about-story-img-col">
                                <div className="about-story-img-frame">
                                    <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80" alt="LUMEN Hardware Testing Lab" />
                                    <div className="about-story-stamp">
                                        <strong>Engineering First</strong>
                                        <span>Every SKU Validated in Lab</span>
                                    </div>
                                </div>
                            </div>

                            <div className="about-story-text-col">
                                <span className="home-section-eyebrow">OUR ORIGIN & GROWTH</span>
                                <h2 className="about-section-heading">Built by Hardware Enthusiasts, for Hardware Enthusiasts</h2>
                                <p className="about-story-paragraph">
                                    LUMEN was founded in 2021 by a team of systems engineers and competitive overclockers frustrated by the state of PC component retail: counterfeit marketplace listings, grey-market imports with zero warranty coverage, and aggressive price scalping during generational launches.
                                </p>
                                <p className="about-story-paragraph">
                                    We set out to build an authentic hardware destination. We partnered directly with authorized Tier-1 distributors—including NVIDIA, AMD, Intel, ASUS ROG, MSI, Corsair, and Samsung—to ensure every single box leaving our warehouse is 100% genuine, factory-sealed, and backed by full official warranty terms.
                                </p>
                                <div className="about-story-points">
                                    <div className="about-point-item">
                                        <div className="about-point-dot" />
                                        <div><strong>Direct Factory Procurement:</strong> Zero third-party marketplace resellers.</div>
                                    </div>
                                    <div className="about-point-item">
                                        <div className="about-point-dot" />
                                        <div><strong>In-House Thermal & Stress Testing:</strong> Validating VRM temperatures and BIOS stability.</div>
                                    </div>
                                    <div className="about-point-item">
                                        <div className="about-point-dot" />
                                        <div><strong>White-Glove Support:</strong> Real PC builders answering your compatibility questions.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Our Mission */}
            <section className="home-section" aria-label="Our Mission">
                <div className="container">
                    <div className="about-mission-card">
                        <span className="badge badge-accent">OUR MISSION</span>
                        <h2 className="about-mission-title">Make Buying Computer Hardware Simpler, Safer, and More Informed</h2>
                        <p className="about-mission-desc">
                            We believe building a PC should be exciting, not intimidating. By combining transparent pricing, rigorous technical compatibility validation, and authentic components, we empower customers to build with complete confidence.
                        </p>
                    </div>
                </div>
            </section>

            {/* 4. Why Customers Trust Us */}
            <section className="home-section" aria-label="Why Customers Trust Us">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">The LUMEN Trust Pillars</h2>
                                <span className="home-section-eyebrow">OUR STANDARDS & CUSTOMER PROMISES</span>
                            </div>
                        </div>

                        <div className="about-trust-grid">
                            <div className="about-trust-card">
                                <div className="about-trust-icon">🛡️</div>
                                <h3 className="about-trust-title">100% Genuine Hardware</h3>
                                <p className="about-trust-desc">Direct factory procurement with verified serial numbers and tamper-evident manufacturer seals on every component.</p>
                            </div>

                            <div className="about-trust-card">
                                <div className="about-trust-icon">📜</div>
                                <h3 className="about-trust-title">Official Factory Warranty</h3>
                                <p className="about-trust-desc">Full 3 to 10 year manufacturer warranty coverage with seamless claim facilitation through our dedicated support team.</p>
                            </div>

                            <div className="about-trust-card">
                                <div className="about-trust-icon">💎</div>
                                <h3 className="about-trust-title">Transparent Honest Pricing</h3>
                                <p className="about-trust-desc">No hidden checkout fees, no artificial price surges during high demand, and instant manufacturer rebate passes.</p>
                            </div>

                            <div className="about-trust-card">
                                <div className="about-trust-icon">🔒</div>
                                <h3 className="about-trust-title">Bank-Grade Payment Security</h3>
                                <p className="about-trust-desc">256-bit SSL encrypted checkout with multi-factor fraud detection and trusted payment methods (Stripe, PayPal, Apple Pay).</p>
                            </div>

                            <div className="about-trust-card">
                                <div className="about-trust-icon">⚡</div>
                                <h3 className="about-trust-title">Protective Tracked Delivery</h3>
                                <p className="about-trust-desc">Custom shock-absorbing double-box packaging with real-time GPS tracking and transit damage insurance on every order.</p>
                            </div>

                            <div className="about-trust-card">
                                <div className="about-trust-icon">👨‍💻</div>
                                <h3 className="about-trust-title">Enthusiast Support Team</h3>
                                <p className="about-trust-desc">Speak directly with experienced system builders who review part lists, verify BIOS revisions, and resolve technical issues.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Authenticity & Warranty Support */}
            <section className="home-section" aria-label="Authenticity & Warranty Policy">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">Authenticity & Warranty Support</h2>
                                <span className="home-section-eyebrow">GUARANTEED FACTORY PROTECTION PROTOCOL</span>
                            </div>
                        </div>

                        <div className="about-warranty-steps">
                            <div className="about-step-card">
                                <span className="about-step-num">STEP 1</span>
                                <h4>Authorized Ingestion</h4>
                                <p>Every shipment is scanned into our inventory management system with batch serialization matching official factory manifests.</p>
                            </div>

                            <div className="about-step-card">
                                <span className="about-step-num">STEP 2</span>
                                <h4>Factory Seal Verification</h4>
                                <p>Items undergo physical inspection for pristine box condition, undamaged anti-static bags, and intact hologram labels.</p>
                            </div>

                            <div className="about-step-card">
                                <span className="about-step-num">STEP 3</span>
                                <h4>Digital Invoice Registration</h4>
                                <p>Your order confirmation includes official serial numbers required for direct manufacturer RMA portals and warranty registrations.</p>
                            </div>

                            <div className="about-step-card">
                                <span className="about-step-num">STEP 4</span>
                                <h4>LUMEN Direct RMA Support</h4>
                                <p>If hardware arrives defective within 30 days, we handle immediate cross-shipping replacement so your build is never stalled.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Technical Competencies */}
            <section className="home-section" aria-label="Our Technical Expertise">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">Our Technical Competencies</h2>
                                <span className="home-section-eyebrow">HARDWARE ARCHITECTURES WE MASTER</span>
                            </div>
                        </div>

                        <div className="about-expertise-grid">
                            <div className="about-expertise-card">
                                <span className="about-expertise-emoji">🎮</span>
                                <h4>Competitive Gaming & High FPS</h4>
                                <p>Tuning 240Hz+ OLED frame pacing, low latency memory subtimings, and DLSS 4.0 frame reconstruction.</p>
                            </div>
                            <div className="about-expertise-card">
                                <span className="about-expertise-emoji">🎨</span>
                                <h4>3D Animation & 4K/8K Video</h4>
                                <p>Configuring multi-GPU CUDA rendering, 64GB+ DDR5 memory bandwidth, and sustained NVMe scratch disks.</p>
                            </div>
                            <div className="about-expertise-card">
                                <span className="about-expertise-emoji">🤖</span>
                                <h4>AI Models & Local LLMs</h4>
                                <p>Optimizing high-VRAM workstation graphics, Tensor Core fp16/fp8 compute, and high-wattage power supplies.</p>
                            </div>
                            <div className="about-expertise-card">
                                <span className="about-expertise-emoji">🖧</span>
                                <h4>10G Networking & NAS Storage</h4>
                                <p>Designing high-throughput PCIe network adapters, Wi-Fi 7 enterprise mesh, and multi-bay RAID enclosures.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. Official Brand Partners */}
            <section className="home-section" aria-label="Official Partner Brands">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">Official Authorized Brand Partners</h2>
                                <span className="home-section-eyebrow">TIER-1 DISTRIBUTOR ALLIANCES</span>
                            </div>
                        </div>

                        <div className="about-brands-strip">
                            <div className="about-brand-chip">NVIDIA</div>
                            <div className="about-brand-chip">AMD</div>
                            <div className="about-brand-chip">Intel</div>
                            <div className="about-brand-chip">ASUS ROG</div>
                            <div className="about-brand-chip">MSI</div>
                            <div className="about-brand-chip">Corsair</div>
                            <div className="about-brand-chip">Samsung</div>
                            <div className="about-brand-chip">G.Skill</div>
                            <div className="about-brand-chip">NZXT</div>
                            <div className="about-brand-chip">Keychron</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. Customer Satisfaction Metrics & Testimonials */}
            <section className="home-section" aria-label="Customer Satisfaction">
                <div className="container">
                    <div className="about-metrics-bar">
                        <div className="about-metric-item">
                            <strong className="about-metric-num">50,000+</strong>
                            <span className="about-metric-label">Systems & Parts Delivered</span>
                        </div>
                        <div className="about-metric-item">
                            <strong className="about-metric-num">99.4%</strong>
                            <span className="about-metric-label">Positive Customer Rating</span>
                        </div>
                        <div className="about-metric-item">
                            <strong className="about-metric-num">24 / 7</strong>
                            <span className="about-metric-label">Enthusiast Builder Support</span>
                        </div>
                        <div className="about-metric-item">
                            <strong className="about-metric-num">100%</strong>
                            <span className="about-metric-label">Authorized OEM Inventory</span>
                        </div>
                    </div>

                    <div className="home-section-box" style={{ marginTop: 'var(--space-6)' }}>
                        <div className="home-section-header">
                            <div>
                                <h3 className="home-section-title">What Builders Say About LUMEN</h3>
                                <span className="home-section-eyebrow">VERIFIED CUSTOMER REVIEWS</span>
                            </div>
                        </div>

                        <div className="about-testimonials-grid">
                            <div className="about-test-card">
                                <div className="about-test-stars">★★★★★</div>
                                <p className="about-test-quote">"Ordered an RTX 5080 and Ryzen 9 9950X for a custom workstation. Shipped the same afternoon in heavy-duty packaging with verified factory seals. Flawless experience."</p>
                                <div className="about-test-author">
                                    <strong>David K.</strong>
                                    <small>3D Technical Director &bull; Verified Buyer</small>
                                </div>
                            </div>

                            <div className="about-test-card">
                                <div className="about-test-stars">★★★★★</div>
                                <p className="about-test-quote">"The Custom PC Builder compatibility engine saved me from choosing an incompatible RAM kit for my AM5 board. Customer support verified my parts within 15 minutes."</p>
                                <div className="about-test-author">
                                    <strong>Marcus T.</strong>
                                    <small>Software Engineer &bull; Verified Buyer</small>
                                </div>
                            </div>

                            <div className="about-test-card">
                                <div className="about-test-stars">★★★★★</div>
                                <p className="about-test-quote">"Finding an honest hardware retailer with actual stock and official warranties felt impossible until I found LUMEN. The Apex Pro keyboard and Clarity 4K monitor are phenomenal."</p>
                                <div className="about-test-author">
                                    <strong>Elena R.</strong>
                                    <small>Competitive Gamer &bull; Verified Buyer</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 9. Meet the Team */}
            <section className="home-section" aria-label="Meet the Team">
                <div className="container">
                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">The Engineering & Support Team</h2>
                                <span className="home-section-eyebrow">THE SPECIALISTS BEHIND LUMEN</span>
                            </div>
                        </div>

                        <div className="about-team-grid">
                            <div className="about-team-card">
                                <div className="about-team-avatar">AR</div>
                                <h3 className="about-team-name">Alex Rivera</h3>
                                <span className="about-team-role">Founder & Chief Systems Architect</span>
                                <p className="about-team-bio">15+ years in high-performance hardware engineering and extreme liquid cooling development.</p>
                            </div>

                            <div className="about-team-card">
                                <div className="about-team-avatar">SC</div>
                                <h3 className="about-team-name">Sarah Chen</h3>
                                <span className="about-team-role">Lead Benchmark & QA Engineer</span>
                                <p className="about-team-bio">Manages our hardware testing laboratory, validating BIOS stability, thermals, and memory overclocks.</p>
                            </div>

                            <div className="about-team-card">
                                <div className="about-team-avatar">MV</div>
                                <h3 className="about-team-name">Marcus Vance</h3>
                                <span className="about-team-role">Custom Rig Configuration Lead</span>
                                <p className="about-team-bio">Oversees white-glove custom PC assemblies, cable management, and 24-hour thermal burn-in testing.</p>
                            </div>

                            <div className="about-team-card">
                                <div className="about-team-avatar">JL</div>
                                <h3 className="about-team-name">Jessica Lin</h3>
                                <span className="about-team-role">Customer Experience & Warranty Lead</span>
                                <p className="about-team-bio">Ensures zero-friction RMA resolution and direct liaison with manufacturer warranty departments.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 10. Final Trust Conversion CTA */}
            <section className="home-section" aria-label="Build With Confidence CTA">
                <div className="container">
                    <div className="about-final-cta-card">
                        <span className="badge badge-accent">BUY WITH CONFIDENCE</span>
                        <h2 className="about-final-cta-title">Ready to Upgrade or Build Your Next System?</h2>
                        <p className="about-final-cta-desc">
                            Explore our curated selection of genuine hardware or use our Custom PC Builder to configure a perfectly matched setup backed by full manufacturer warranties.
                        </p>
                        <div className="about-final-cta-actions">
                            <Link to="/shop" className="btn btn-lg btn-primary">
                                <span>Browse Catalog &rarr;</span>
                            </Link>
                            <Link to="/shop" className="btn btn-lg btn-secondary">
                                <span>Explore Hardware</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
