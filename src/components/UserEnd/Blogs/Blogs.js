import React from 'react';
import './Blogs.css';

const Blogs = () => {
    return (
        <div>

  <main class="blog-main-content">

    {/* Breadcrumb --> */}
    <div class="catalog-breadcrumb-wrapper">
      <div class="container">
        <nav class="catalog-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="../index.html">Home</a></li>
            <li class="catalog-sep">/</li>
            <li aria-current="page">Hardware Guides & Knowledge Center</li>
          </ol>
        </nav>
      </div>
    </div>

    {/* 1. BLOG INTRODUCTION --> */}
    <section class="blog-intro-section">
      <div class="container">
        <div class="blog-intro-box">
          <div class="blog-intro-text-col">
            <div class="blog-intro-badge">
              <span class="home-badge-icon">📚</span>
              <span>KNOWLEDGE CENTER &bull; HARDWARE BENCHMARKS & EDITORIALS</span>
            </div>
            <h1 class="blog-intro-title">Know Your Hardware Before You Build</h1>
            <p class="blog-intro-desc">
              Practical buying guides, objective component reviews, compatibility tutorials, and thermal engineering advice curated by our hardware benchmark lab.
            </p>
          </div>

          {/* Blog Search Input --> */}
          <div class="blog-search-wrap">
            <div class="blog-search-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
              <input type="search" id="blog-search-input" placeholder="Search guides, GPUs, SSDs, thermal tips..." aria-label="Search articles"/>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* 2. FEATURED STORY (PRIMARY EDITORIAL FEATURE) --> */}
    <section class="blog-featured-section" aria-label="Featured Hardware Editorial">
      <div class="container">
        <div class="blog-featured-card">
          <div class="blog-featured-grid">

            <div class="blog-featured-content">
              <div class="blog-featured-meta-row">
                <span class="badge badge-accent">FLAGSHIP GUIDE</span>
                <span class="blog-meta-time">10 min read</span>
                <span class="blog-meta-date">&bull; Aug 28, 2026</span>
              </div>
              <h2 class="blog-featured-title">How to Build a Balanced Gaming PC in 2026: Avoiding CPU & GPU Bottlenecks</h2>
              <p class="blog-featured-excerpt">
                A deep dive into system synergy. Learn how PCIe Gen5 lane allocation, DDR5 memory timings, and power delivery headroom impact frame pacing and 1% low framerates across 1440p and 4K titles.
              </p>
              <div class="blog-author-row">
                <div class="blog-author-avatar">LB</div>
                <div>
                  <strong>LUMEN Benchmark Labs</strong>
                  <span>Systems Architecture Team</span>
                </div>
              </div>
              <div class="blog-featured-action">
                <a href="#blog-buying-guides" class="btn btn-lg btn-primary">Read Full Guide &rarr;</a>
              </div>
            </div>

            <div class="blog-featured-visual">
              <div class="blog-featured-img-wrap">
                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900&auto=format&fit=crop&q=80" alt="Balanced PC Build"/>
                <div class="blog-featured-tag">
                  <strong>⚡ Comprehensive 2026 Blueprint</strong>
                  <span>Tested across 24 Game Engines</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 3. BROWSE TOPICS (FILTER PILLS) --> */}
    <section class="blog-topics-section" aria-label="Article Topics">
      <div class="container">
        <div class="blog-topics-bar" id="blog-topic-chips">
          <button class="blog-topic-pill active" data-topic="all">All Topics (28)</button>
          <button class="blog-topic-pill" data-topic="guides">Buying Guides</button>
          <button class="blog-topic-pill" data-topic="reviews">Hardware Reviews</button>
          <button class="blog-topic-pill" data-topic="building">PC Building</button>
          <button class="blog-topic-pill" data-topic="gpus">Graphics Cards</button>
          <button class="blog-topic-pill" data-topic="displays">Monitors & Displays</button>
          <button class="blog-topic-pill" data-topic="cooling">Thermal Cooling</button>
          <button class="blog-topic-pill" data-topic="peripherals">Keyboards & Mice</button>
        </div>
      </div>
    </section>

    {/* 4. LATEST ARTICLES (6 EDITORIAL CARDS) --> */}
    <section class="home-section" id="blog-latest-articles" aria-label="Latest Hardware Articles">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Latest Articles & Lab Insights</h2>
              <span class="home-section-eyebrow">RECENTLY PUBLISHED HARDWARE RESEARCH</span>
            </div>
          </div>

          <div class="blog-articles-grid" id="blog-articles-container">

            <article class="blog-article-card" data-topic="guides gpus">
              <div class="blog-article-img">
                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80" alt="GPU Guide"/>
                <span class="blog-article-category">Graphics Cards</span>
              </div>
              <div class="blog-article-body">
                <div class="blog-article-meta"><span>Aug 27, 2026</span> &bull; <span>8 min read</span></div>
                <h3 class="blog-article-title">RTX 5080 vs RTX 5070 Ti: 1440p High Refresh vs 4K Ultra Benchmarks</h3>
                <p class="blog-article-desc">Detailed VRAM buffer allocation analysis and power-efficiency curves under Cyberpunk 2077 and Unreal Engine 5.5.</p>
                <a href="#blog-buying-guides" class="blog-read-link">Read Analysis &rarr;</a>
              </div>
            </article>

            <article class="blog-article-card" data-topic="guides">
              <div class="blog-article-img">
                <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=80" alt="SSD Speed"/>
                <span class="blog-article-category">Storage & SSDs</span>
              </div>
              <div class="blog-article-body">
                <div class="blog-article-meta"><span>Aug 25, 2026</span> &bull; <span>7 min read</span></div>
                <h3 class="blog-article-title">Best PCIe Gen5 SSDs for DirectStorage Gaming: Speed vs Thermal Throttling</h3>
                <p class="blog-article-desc">Why 14,000 MB/s drives require proper heatsink integration and how DirectStorage 1.2 eliminates asset hitching.</p>
                <a href="#blog-buying-guides" class="blog-read-link">Read Analysis &rarr;</a>
              </div>
            </article>

            <article class="blog-article-card" data-topic="building">
              <div class="blog-article-img">
                <img src="https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=80" alt="DDR5 RAM"/>
                <span class="blog-article-category">Memory (RAM)</span>
              </div>
              <div class="blog-article-body">
                <div class="blog-article-meta"><span>Aug 22, 2026</span> &bull; <span>5 min read</span></div>
                <h3 class="blog-article-title">How Much DDR5 RAM Do You Really Need for 2026 Game Releases?</h3>
                <p class="blog-article-desc">Testing 16GB vs 32GB vs 64GB DDR5 kits across heavy multitasking, streaming, and AAA gaming titles.</p>
                <a href="#blog-buying-guides" class="blog-read-link">Read Analysis &rarr;</a>
              </div>
            </article>

            <article class="blog-article-card" data-topic="displays">
              <div class="blog-article-img">
                <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80" alt="OLED Displays"/>
                <span class="blog-article-category">Monitors</span>
              </div>
              <div class="blog-article-body">
                <div class="blog-article-meta"><span>Aug 19, 2026</span> &bull; <span>6 min read</span></div>
                <h3 class="blog-article-title">Understanding QD-OLED vs Fast-IPS Monitors for Competitive Esports</h3>
                <p class="blog-article-desc">Pixel response times (0.03ms vs 1ms), motion blur clarity, and color reproduction compared side-by-side.</p>
                <a href="#blog-buying-guides" class="blog-read-link">Read Analysis &rarr;</a>
              </div>
            </article>

            <article class="blog-article-card" data-topic="building">
              <div class="blog-article-img">
                <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80" alt="Power Supply"/>
                <span class="blog-article-category">Power Supplies</span>
              </div>
              <div class="blog-article-body">
                <div class="blog-article-meta"><span>Aug 16, 2026</span> &bull; <span>9 min read</span></div>
                <h3 class="blog-article-title">ATX 3.1 & 12V-2x6 Power Supply Safety: Transient Spikes Demystified</h3>
                <p class="blog-article-desc">How new PSU standards handle 200% excursion spikes and why modular 12V-2x6 cables prevent connector heat.</p>
                <a href="#blog-buying-guides" class="blog-read-link">Read Analysis &rarr;</a>
              </div>
            </article>

            <article class="blog-article-card" data-topic="peripherals">
              <div class="blog-article-img">
                <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80" alt="Keyboards"/>
                <span class="blog-article-category">Peripherals</span>
              </div>
              <div class="blog-article-body">
                <div class="blog-article-meta"><span>Aug 12, 2026</span> &bull; <span>6 min read</span></div>
                <h3 class="blog-article-title">Gasket Mount vs Tray Mount: A Practical Mechanical Keyboard Guide</h3>
                <p class="blog-article-desc">Examining plate flex, acoustic foam damping layers, and factory-lubed linear switches for ergonomic typing.</p>
                <a href="#blog-buying-guides" class="blog-read-link">Read Analysis &rarr;</a>
              </div>
            </article>

          </div>
        </div>
      </div>
    </section>

    {/* 5. BUYING GUIDES (DEDICATED SECTION) --> */}
    <section class="home-section" id="blog-buying-guides" aria-label="Hardware Buying Guides">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Essential Buying Guides</h2>
              <span class="home-section-eyebrow">STEP-BY-STEP COMPONENT SELECTION PROTOCOLS</span>
            </div>
          </div>

          <div class="blog-guides-grid">

            <div class="blog-guide-item">
              <div class="blog-guide-num">01</div>
              <div class="blog-guide-details">
                <span class="blog-guide-cat">GPU SIZING PROTOCOL</span>
                <h3 class="blog-guide-title">How to Choose the Right Graphics Card for 1080p, 1440p or 4K</h3>
                <p class="blog-guide-desc">Breakdown of target framerates, ray-tracing requirements, and VRAM memory buffer sizing for modern game engines.</p>
              </div>
            </div>

            <div class="blog-guide-item">
              <div class="blog-guide-num">02</div>
              <div class="blog-guide-details">
                <span class="blog-guide-cat">CPU PLATFORM SELECTION</span>
                <h3 class="blog-guide-title">Processor Sockets Explained: AMD AM5 vs Intel LGA1851</h3>
                <p class="blog-guide-desc">Evaluating platform longevity, memory overclocking stability (EXPO vs XMP), and PCIe 5.0 motherboard chipset tiers.</p>
              </div>
            </div>

            <div class="blog-guide-item">
              <div class="blog-guide-num">03</div>
              <div class="blog-guide-details">
                <span class="blog-guide-cat">NVMe STORAGE CAPACITY</span>
                <h3 class="blog-guide-title">How Much Storage Capacity Do Modern PC Builds Actually Need?</h3>
                <p class="blog-guide-desc">Calculating OS partition sizing, 150GB game install allocations, and DirectStorage scratch space for optimal sustained write speeds.</p>
              </div>
            </div>

            <div class="blog-guide-item">
              <div class="blog-guide-num">04</div>
              <div class="blog-guide-details">
                <span class="blog-guide-cat">THERMAL ENGINEERING</span>
                <h3 class="blog-guide-title">AIO Liquid Cooling vs Dual-Tower Air Coolers: Thermal Realities</h3>
                <p class="blog-guide-desc">Comparing pump reliability, case acoustic levels, and sustained wattage dissipation on 16-core flagship CPUs.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 6. HARDWARE REVIEWS (EDITOR VERDICTS) --> */}
    <section class="home-section" aria-label="Hardware Reviews & Verdicts">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Hardware Reviews & Editor Verdicts</h2>
              <span class="home-section-eyebrow">LAB BENCHMARKS & VERIFIED RATINGS</span>
            </div>
          </div>

          <div class="blog-reviews-grid">

            <div class="blog-review-card">
              <div class="blog-review-badge">EDITOR'S CHOICE</div>
              <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&auto=format&fit=crop&q=80" alt="RTX 5080 Review"/>
              <div class="blog-review-body">
                <div class="blog-review-stars"><span class="star-rating">★★★★★</span> <strong>4.9 / 5.0</strong></div>
                <h3 class="blog-review-title">ASUS ROG Strix GeForce RTX 5080 16GB</h3>
                <p class="blog-review-verdict">"Uncompromising 4K ray-tracing throughput paired with exceptionally quiet vapor-chamber acoustics. The definitive high-end GPU of 2026."</p>
                <div class="blog-review-footer">
                  <span class="blog-review-award">🏆 Best High-End GPU</span>
                  <a href="product-details.html?id=prod-1" class="btn btn-xs btn-primary">View Product</a>
                </div>
              </div>
            </div>

            <div class="blog-review-card">
              <div class="blog-review-badge">PERIPHERAL OF THE YEAR</div>
              <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop&q=80" alt="Keyboard Review"/>
              <div class="blog-review-body">
                <div class="blog-review-stars"><span class="star-rating">★★★★★</span> <strong>4.8 / 5.0</strong></div>
                <h3 class="blog-review-title">Keychronix Apex Pro CNC Aluminum Keyboard</h3>
                <p class="blog-review-verdict">"Solid aluminum density and acoustic poron dampening that outperforms boutique custom boards at half the price."</p>
                <div class="blog-review-footer">
                  <span class="blog-review-award">🏆 Top Keyboard 2026</span>
                  <a href="product-details.html?id=prod-1" class="btn btn-xs btn-primary">View Product</a>
                </div>
              </div>
            </div>

            <div class="blog-review-card">
              <div class="blog-review-badge">REFERENCE DISPLAY</div>
              <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&auto=format&fit=crop&q=80" alt="OLED Review"/>
              <div class="blog-review-body">
                <div class="blog-review-stars"><span class="star-rating">★★★★★</span> <strong>5.0 / 5.0</strong></div>
                <h3 class="blog-review-title">Clarity Pro 32" 4K 240Hz QD-OLED Studio Display</h3>
                <p class="blog-review-verdict">"Near-zero input latency and perfect pixel response times matched with factory-calibrated Delta E &lt; 1 color accuracy."</p>
                <div class="blog-review-footer">
                  <span class="blog-review-award">🏆 Best 4K Monitor</span>
                  <a href="product-details.html?id=prod-4" class="btn btn-xs btn-primary">View Product</a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 7. PC BUILDING SECTION (CONNECT TO BUILD-PC.HTML) --> */}
    <section class="home-section" aria-label="PC Building Connect">
      <div class="container">
        <div class="blog-builder-cta-card">
          <div class="blog-builder-cta-content">
            <span class="badge badge-accent">INTERACTIVE CONFIGURATOR</span>
            <h2 class="blog-builder-cta-title">Ready to Put These Guides into Practice?</h2>
            <p class="blog-builder-cta-desc">
              Test your chosen components in our Custom PC Builder. Calculate total system wattage, verify AM5/LGA1851 socket compatibility, and ensure case clearance in real time.
            </p>
            <div class="blog-builder-actions">
              <a href="build-pc.html" class="btn btn-lg btn-primary">
                <span>Start PC Builder &rarr;</span>
              </a>
              <a href="specials.html" class="btn btn-lg btn-secondary">Explore Current Specials</a>
            </div>
          </div>
          <div class="blog-builder-cta-img">
            <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80" alt="PC Builder Preview"/>
          </div>
        </div>
      </div>
    </section>

    {/* 8. POPULAR ARTICLES & NEWSLETTER --> */}
    <section class="home-section" aria-label="Popular Articles & Newsletter">
      <div class="container">
        <div class="blog-bottom-grid">

          {/* Popular Articles (Compact List) --> */}
          <div class="home-section-box">
            <div class="home-section-header">
              <div>
                <h3 class="home-section-title">Popular Articles</h3>
                <span class="home-section-eyebrow">MOST READ THIS MONTH</span>
              </div>
            </div>

            <div class="blog-popular-list">
              <div class="blog-popular-row">
                <span class="blog-popular-rank">01</span>
                <div>
                  <strong>How to Size Your Power Supply for Next-Gen GPUs</strong>
                  <small>Power Supplies &bull; 14,200 reads</small>
                </div>
              </div>
              <div class="blog-popular-row">
                <span class="blog-popular-rank">02</span>
                <div>
                  <strong>Thermal Paste vs PTM7950 Phase-Change Pads</strong>
                  <small>Thermal Cooling &bull; 11,850 reads</small>
                </div>
              </div>
              <div class="blog-popular-row">
                <span class="blog-popular-rank">03</span>
                <div>
                  <strong>Wi-Fi 7 vs 10G Ethernet for Home Network Labs</strong>
                  <small>Networking &bull; 9,400 reads</small>
                </div>
              </div>
              <div class="blog-popular-row">
                <span class="blog-popular-rank">04</span>
                <div>
                  <strong>Single-Rail vs Multi-Rail PSU Architectures</strong>
                  <small>Power Supplies &bull; 8,920 reads</small>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter Box --> */}
          <div class="blog-newsletter-card">
            <span class="badge badge-accent">HARDWARE BRIEFING</span>
            <h3 class="blog-newsletter-title">Stay Ahead of Hardware Releases</h3>
            <p class="blog-newsletter-desc">Subscribe to our weekly editorial digest: curated benchmarks, price drop alerts, and component sizing guides delivered every Thursday.</p>
            <form class="blog-newsletter-form" onsubmit="event.preventDefault(); window.UI && window.UI.showToast({title:'Subscribed!', message:'You will receive our weekly Hardware Briefing.', type:'success'});">
              <input type="email" placeholder="Your email address..." required class="blog-newsletter-input"/>
              <button type="submit" class="btn btn-primary">Subscribe</button>
            </form>
            <small class="blog-newsletter-privacy">🔒 Zero spam. Unsubscribe anytime with one click.</small>
          </div>

        </div>
      </div>
    </section>

  </main>

        </div>
    );
};

export default Blogs;