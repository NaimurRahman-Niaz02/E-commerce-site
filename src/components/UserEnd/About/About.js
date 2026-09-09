import React from 'react';
import './About.css';

const About = () => {
    return (
        <div>

  <main class="about-main-content">

    {/* Breadcrumb --> */}
    <div class="catalog-breadcrumb-wrapper">
      <div class="container">
        <nav class="catalog-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="../index.html">Home</a></li>
            <li class="catalog-sep">/</li>
            <li aria-current="page">About & Trust Guarantees</li>
          </ol>
        </nav>
      </div>
    </div>

    {/* 1. ABOUT INTRODUCTION --> */}
    <section class="about-intro-section">
      <div class="container">
        <div class="about-intro-box">
          <div class="about-intro-text">
            <div class="about-intro-badge">
              <span class="home-badge-icon">🛡️</span>
              <span>AUTHORIZED HARDWARE RETAILER &bull; EST. 2021</span>
            </div>
            <h1 class="about-intro-title">Hardware You Can Trust for the Systems You Rely On</h1>
            <p class="about-intro-desc">
              We help gamers, 3D creators, machine-learning engineers, and everyday builders find guaranteed authentic components backed by full manufacturer warranties and transparent technical advice.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* 2. OUR STORY (2-COLUMN SECTION) --> */}
    <section class="home-section" aria-label="Our Story">
      <div class="container">
        <div class="home-section-box">
          <div class="about-story-grid">
            
            <div class="about-story-img-col">
              <div class="about-story-img-frame">
                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80" alt="LUMEN Hardware Testing Lab"/>
                <div class="about-story-stamp">
                  <strong>Engineering First</strong>
                  <span>Every SKU Validated in Lab</span>
                </div>
              </div>
            </div>

            <div class="about-story-text-col">
              <span class="home-section-eyebrow">OUR ORIGIN & GROWTH</span>
              <h2 class="about-section-heading">Built by Hardware Enthusiasts, for Hardware Enthusiasts</h2>
              <p class="about-story-paragraph">
                LUMEN was founded in 2021 by a team of systems engineers and competitive overclockers frustrated by the state of PC component retail: counterfeit marketplace listings, grey-market imports with zero warranty coverage, and aggressive price scalping during generational launches.
              </p>
              <p class="about-story-paragraph">
                We set out to build an authentic hardware destination. We partnered directly with authorized Tier-1 distributors—including NVIDIA, AMD, Intel, ASUS ROG, MSI, Corsair, and Samsung—to ensure every single box leaving our warehouse is 100% genuine, factory-sealed, and backed by full official warranty terms.
              </p>
              <div class="about-story-points">
                <div class="about-point-item">
                  <div class="about-point-dot"></div>
                  <div><strong>Direct Factory Procurement:</strong> Zero third-party marketplace resellers.</div>
                </div>
                <div class="about-point-item">
                  <div class="about-point-dot"></div>
                  <div><strong>In-House Thermal & Stress Testing:</strong> Validating VRM temperatures and BIOS stability.</div>
                </div>
                <div class="about-point-item">
                  <div class="about-point-dot"></div>
                  <div><strong>White-Glove Support:</strong> Real PC builders answering your compatibility questions.</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 3. OUR MISSION --> */}
    <section class="home-section" aria-label="Our Mission">
      <div class="container">
        <div class="about-mission-card">
          <span class="badge badge-accent">OUR MISSION</span>
          <h2 class="about-mission-title">Make Buying Computer Hardware Simpler, Safer, and More Informed</h2>
          <p class="about-mission-desc">
            We believe building a PC should be exciting, not intimidating. By combining transparent pricing, rigorous technical compatibility validation, and authentic components, we empower customers to build with complete confidence.
          </p>
        </div>
      </div>
    </section>

    {/* 4. WHY CUSTOMERS TRUST US (6 TRUST PILLARS) --> */}
    <section class="home-section" aria-label="Why Customers Trust Us">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">The LUMEN Trust Pillars</h2>
              <span class="home-section-eyebrow">OUR STANDARDS & CUSTOMER PROMISES</span>
            </div>
          </div>

          <div class="about-trust-grid">

            <div class="about-trust-card">
              <div class="about-trust-icon">🛡️</div>
              <h3 class="about-trust-title">100% Genuine Hardware</h3>
              <p class="about-trust-desc">Direct factory procurement with verified serial numbers and tamper-evident manufacturer seals on every component.</p>
            </div>

            <div class="about-trust-card">
              <div class="about-trust-icon">📜</div>
              <h3 class="about-trust-title">Official Factory Warranty</h3>
              <p class="about-trust-desc">Full 3 to 10 year manufacturer warranty coverage with seamless claim facilitation through our dedicated support team.</p>
            </div>

            <div class="about-trust-card">
              <div class="about-trust-icon">💎</div>
              <h3 class="about-trust-title">Transparent Honest Pricing</h3>
              <p class="about-trust-desc">No hidden checkout fees, no artificial price surges during high demand, and instant manufacturer rebate passes.</p>
            </div>

            <div class="about-trust-card">
              <div class="about-trust-icon">🔒</div>
              <h3 class="about-trust-title">Bank-Grade Payment Security</h3>
              <p class="about-trust-desc">256-bit SSL encrypted checkout with multi-factor fraud detection and trusted payment methods (Stripe, PayPal, Apple Pay).</p>
            </div>

            <div class="about-trust-card">
              <div class="about-trust-icon">⚡</div>
              <h3 class="about-trust-title">Protective Tracked Delivery</h3>
              <p class="about-trust-desc">Custom shock-absorbing double-box packaging with real-time GPS tracking and transit damage insurance on every order.</p>
            </div>

            <div class="about-trust-card">
              <div class="about-trust-icon">👨‍💻</div>
              <h3 class="about-trust-title">Enthusiast Support Team</h3>
              <p class="about-trust-desc">Speak directly with experienced system builders who review part lists, verify BIOS revisions, and resolve technical issues.</p>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 5. AUTHENTICITY & WARRANTY HANDLING --> */}
    <section class="home-section" aria-label="Authenticity & Warranty Policy">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Authenticity & Warranty Support</h2>
              <span class="home-section-eyebrow">GUARANTEED FACTORY PROTECTION PROTOCOL</span>
            </div>
          </div>

          <div class="about-warranty-steps">
            
            <div class="about-step-card">
              <span class="about-step-num">STEP 1</span>
              <h4>Authorized Ingestion</h4>
              <p>Every shipment is scanned into our inventory management system with batch serialization matching official factory manifests.</p>
            </div>

            <div class="about-step-card">
              <span class="about-step-num">STEP 2</span>
              <h4>Factory Seal Verification</h4>
              <p>Items undergo physical inspection for pristine box condition, undamaged anti-static bags, and intact hologram labels.</p>
            </div>

            <div class="about-step-card">
              <span class="about-step-num">STEP 3</span>
              <h4>Digital Invoice Registration</h4>
              <p>Your order confirmation includes official serial numbers required for direct manufacturer RMA portals and warranty registrations.</p>
            </div>

            <div class="about-step-card">
              <span class="about-step-num">STEP 4</span>
              <h4>LUMEN Direct RMA Support</h4>
              <p>If hardware arrives defective within 30 days, we handle immediate cross-shipping replacement so your build is never stalled.</p>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 6. OUR EXPERTISE & DOMAINS --> */}
    <section class="home-section" aria-label="Our Technical Expertise">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Our Technical Competencies</h2>
              <span class="home-section-eyebrow">HARDWARE ARCHITECTURES WE MASTER</span>
            </div>
          </div>

          <div class="about-expertise-grid">
            <div class="about-expertise-card">
              <span class="about-expertise-emoji">🎮</span>
              <h4>Competitive Gaming & High FPS</h4>
              <p>Tuning 240Hz+ OLED frame pacing, low latency memory subtimings, and DLSS 4.0 frame reconstruction.</p>
            </div>
            <div class="about-expertise-card">
              <span class="about-expertise-emoji">🎨</span>
              <h4>3D Animation & 4K/8K Video</h4>
              <p>Configuring multi-GPU CUDA rendering, 64GB+ DDR5 memory bandwidth, and sustained NVMe scratch disks.</p>
            </div>
            <div class="about-expertise-card">
              <span class="about-expertise-emoji">🤖</span>
              <h4>AI Models & Local LLMs</h4>
              <p>Optimizing high-VRAM workstation graphics, Tensor Core fp16/fp8 compute, and high-wattage power supplies.</p>
            </div>
            <div class="about-expertise-card">
              <span class="about-expertise-emoji">🖧</span>
              <h4>10G Networking & NAS Storage</h4>
              <p>Designing high-throughput PCIe network adapters, Wi-Fi 7 enterprise mesh, and multi-bay RAID enclosures.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* 7. OFFICIAL BRAND PARTNERS --> */}
    <section class="home-section" aria-label="Official Partner Brands">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Official Authorized Brand Partners</h2>
              <span class="home-section-eyebrow">TIER-1 DISTRIBUTOR ALLIANCES</span>
            </div>
          </div>

          <div class="about-brands-strip">
            <div class="about-brand-chip">NVIDIA</div>
            <div class="about-brand-chip">AMD</div>
            <div class="about-brand-chip">Intel</div>
            <div class="about-brand-chip">ASUS ROG</div>
            <div class="about-brand-chip">MSI</div>
            <div class="about-brand-chip">Corsair</div>
            <div class="about-brand-chip">Samsung</div>
            <div class="about-brand-chip">G.Skill</div>
            <div class="about-brand-chip">NZXT</div>
            <div class="about-brand-chip">Keychron</div>
          </div>
        </div>
      </div>
    </section>

    {/* 8. CUSTOMER SATISFACTION METRICS & TESTIMONIALS --> */}
    <section class="home-section" aria-label="Customer Satisfaction">
      <div class="container">
        
        <div class="about-metrics-bar">
          <div class="about-metric-item">
            <strong class="about-metric-num">50,000+</strong>
            <span class="about-metric-label">Systems & Parts Delivered</span>
          </div>
          <div class="about-metric-item">
            <strong class="about-metric-num">99.4%</strong>
            <span class="about-metric-label">Positive Customer Rating</span>
          </div>
          <div class="about-metric-item">
            <strong class="about-metric-num">24 / 7</strong>
            <span class="about-metric-label">Enthusiast Builder Support</span>
          </div>
          <div class="about-metric-item">
            <strong class="about-metric-num">100%</strong>
            <span class="about-metric-label">Authorized OEM Inventory</span>
          </div>
        </div>

        <div class="home-section-box" style={{marginTop: 'var(--space-6)'}}>
          <div class="home-section-header">
            <div>
              <h3 class="home-section-title">What Builders Say About LUMEN</h3>
              <span class="home-section-eyebrow">VERIFIED CUSTOMER REVIEWS</span>
            </div>
          </div>

          <div class="about-testimonials-grid">
            
            <div class="about-test-card">
              <div class="about-test-stars">★★★★★</div>
              <p class="about-test-quote">"Ordered an RTX 5080 and Ryzen 9 9950X for a custom workstation. Shipped the same afternoon in heavy-duty packaging with verified factory seals. Flawless experience."</p>
              <div class="about-test-author">
                <strong>David K.</strong>
                <small>3D Technical Director &bull; Verified Buyer</small>
              </div>
            </div>

            <div class="about-test-card">
              <div class="about-test-stars">★★★★★</div>
              <p class="about-test-quote">"The Custom PC Builder compatibility engine saved me from choosing an incompatible RAM kit for my AM5 board. Customer support verified my parts within 15 minutes."</p>
              <div class="about-test-author">
                <strong>Marcus T.</strong>
                <small>Software Engineer &bull; Verified Buyer</small>
              </div>
            </div>

            <div class="about-test-card">
              <div class="about-test-stars">★★★★★</div>
              <p class="about-test-quote">"Finding an honest hardware retailer with actual stock and official warranties felt impossible until I found LUMEN. The Apex Pro keyboard and Clarity 4K monitor are phenomenal."</p>
              <div class="about-test-author">
                <strong>Elena R.</strong>
                <small>Competitive Gamer &bull; Verified Buyer</small>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>

    {/* 9. MEET THE TEAM --> */}
    <section class="home-section" aria-label="Meet the Team">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">The Engineering & Support Team</h2>
              <span class="home-section-eyebrow">THE SPECIALISTS BEHIND LUMEN</span>
            </div>
          </div>

          <div class="about-team-grid">
            
            <div class="about-team-card">
              <div class="about-team-avatar">AR</div>
              <h3 class="about-team-name">Alex Rivera</h3>
              <span class="about-team-role">Founder & Chief Systems Architect</span>
              <p class="about-team-bio">15+ years in high-performance hardware engineering and extreme liquid cooling development.</p>
            </div>

            <div class="about-team-card">
              <div class="about-team-avatar">SC</div>
              <h3 class="about-team-name">Sarah Chen</h3>
              <span class="about-team-role">Lead Benchmark & QA Engineer</span>
              <p class="about-team-bio">Manages our hardware testing laboratory, validating BIOS stability, thermals, and memory overclocks.</p>
            </div>

            <div class="about-team-card">
              <div class="about-team-avatar">MV</div>
              <h3 class="about-team-name">Marcus Vance</h3>
              <span class="about-team-role">Custom Rig Configuration Lead</span>
              <p class="about-team-bio">Oversees white-glove custom PC assemblies, cable management, and 24-hour thermal burn-in testing.</p>
            </div>

            <div class="about-team-card">
              <div class="about-team-avatar">JL</div>
              <h3 class="about-team-name">Jessica Lin</h3>
              <span class="about-team-role">Customer Experience & Warranty Lead</span>
              <p class="about-team-bio">Ensures zero-friction RMA resolution and direct liaison with manufacturer warranty departments.</p>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 10. FINAL TRUST CONVERSION CTA --> */}
    <section class="home-section" aria-label="Build With Confidence CTA">
      <div class="container">
        <div class="about-final-cta-card">
          <span class="badge badge-accent">BUY WITH CONFIDENCE</span>
          <h2 class="about-final-cta-title">Ready to Upgrade or Build Your Next System?</h2>
          <p class="about-final-cta-desc">
            Explore our curated selection of genuine hardware or use our Custom PC Builder to configure a perfectly matched setup backed by full manufacturer warranties.
          </p>
          <div class="about-final-cta-actions">
            <a href="products.html" class="btn btn-lg btn-primary">
              <span>Browse Catalog &rarr;</span>
            </a>
            <a href="build-pc.html" class="btn btn-lg btn-secondary">
              <span>Launch PC Builder</span>
            </a>
          </div>
        </div>
      </div>
    </section>

  </main>



        </div>
    );
};

export default About;