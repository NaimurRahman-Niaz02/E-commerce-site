import React from 'react';
import './home.css'

const Home = () => {
    return (
        <div>

  <main>


    <section class="home-hero-section" id="hero-slider-section" aria-label="Current Hardware Specials">
      <div class="container">

        <div class="home-hero-viewport" id="home-hero-viewport">

          {/* Floating Chevrons --> */}
          <button class="home-hero-arrow prev" id="home-hero-prev-btn" aria-label="Previous Hardware Deal">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button class="home-hero-arrow next" id="home-hero-next-btn" aria-label="Next Hardware Deal">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          {/* Carousel Track Container --> */}
          <div class="home-hero-track" id="home-hero-track">

            {/* SLIDE 1: NVIDIA RTX 5080 GPU --> */}
            <div class="home-hero-slide" data-slide-index="0">
              <div class="home-hero-grid">
                <div class="home-hero-content">
                  <div class="home-hero-eyebrow">
                    <span class="home-eyebrow-pill">FLAGSHIP GPU DROP</span>
                    <span class="home-eyebrow-sub">BLACKWELL ARCHITECTURE</span>
                  </div>
                  <h1 class="home-hero-title">NVIDIA GeForce RTX 5080 16GB GDDR7</h1>
                  <p class="home-hero-desc">
                    Next-generation ray tracing compute, 4th Gen Tensor Cores with neural DLSS 4.0 frame reconstruction,
                    and 1,000 GB/s ultra-high memory bandwidth.
                  </p>

                  <div class="home-hero-specs-strip">
                    <div class="home-spec-tag"><strong>10,752</strong> CUDA Cores</div>
                    <div class="home-spec-tag"><strong>16 GB</strong> GDDR7</div>
                    <div class="home-spec-tag"><strong>2.65 GHz</strong> Boost</div>
                    <div class="home-spec-tag"><strong>PCIe 5.0</strong> Ready</div>
                  </div>

                  <div class="home-hero-pricing">
                    <div class="home-price-col">
                      <span class="home-price-label">Launch Special:</span>
                      <span class="home-price-main">$999.00</span>
                      <span class="home-price-old">$1,199.00</span>
                    </div>
                    <span class="home-badge-savings">Save $200 with Code RTX5080</span>
                  </div>

                  <div class="home-hero-actions">
                    <a href="pages/product-details.html?id=prod-1" class="btn btn-lg btn-primary"
                      data-action="add-to-cart" data-product-id="prod-1">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2">
                        <circle cx="8" cy="21" r="1" />
                        <circle cx="19" cy="21" r="1" />
                        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                      </svg>
                      <span>Add to Cart &bull; $999</span>
                    </a>
                    <a href="pages/products.html?category=graphics-cards" class="btn btn-lg btn-outline">Explore All
                      GPUs &rarr;</a>
                  </div>
                </div>

                <div class="home-hero-visual">
                  <div class="home-hero-image-frame">
                    <img
                      src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900&auto=format&fit=crop&q=80"
                      alt="NVIDIA GeForce RTX 5080 Flagship Graphics Card"/>
                    <div class="home-hero-floating-badge">
                      <div class="home-badge-icon">⚡</div>
                      <div>
                        <div class="home-badge-title">4K 240Hz Ready</div>
                        <div class="home-badge-sub">Ultra Ray Tracing Enabled</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SLIDE 2: AMD Ryzen 9 9950X CPU --> */}
            <div class="home-hero-slide" data-slide-index="1">
              <div class="home-hero-grid">
                <div class="home-hero-content">
                  <div class="home-hero-eyebrow">
                    <span class="home-eyebrow-pill" style={{background: '#fef2f2', color: '#dc2626', borderColor: '#fecaca'}}>ZEN
                      5 ARCHITECTURE</span>
                    <span class="home-eyebrow-sub">SOCKET AM5 16-CORE</span>
                  </div>
                  <h1 class="home-hero-title">AMD Ryzen™ 9 9950X 16-Core Processor</h1>
                  <p class="home-hero-desc">
                    Engineered for workstation rendering and uncompromising competitive gaming. 32 threads, 80MB
                    combined cache, and 5.7 GHz max boost clock.
                  </p>

                  <div class="home-hero-specs-strip">
                    <div class="home-spec-tag"><strong>16 Cores</strong> / 32 Threads</div>
                    <div class="home-spec-tag"><strong>5.7 GHz</strong> Max Boost</div>
                    <div class="home-spec-tag"><strong>80 MB</strong> L3+L2 Cache</div>
                    <div class="home-spec-tag"><strong>170W</strong> TDP</div>
                  </div>

                  <div class="home-hero-pricing">
                    <div class="home-price-col">
                      <span class="home-price-label">Builder Bundle Price:</span>
                      <span class="home-price-main">$599.00</span>
                      <span class="home-price-old">$649.00</span>
                    </div>
                    <span class="home-badge-savings" style={{background:'#ecfdf5', color: '#059669'}}>Free 1TB NVMe with
                      Motherboard</span>
                  </div>

                  <div class="home-hero-actions">
                    <a href="pages/products.html?category=processors" class="btn btn-lg btn-primary">
                      <span>Claim Processor Deal</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                    <a href="pages/products.html?category=processors" class="btn btn-lg btn-outline">Compare Zen 5
                      CPUs</a>
                  </div>
                </div>

                <div class="home-hero-visual">
                  <div class="home-hero-image-frame">
                    <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=900&auto=format&fit=crop&q=80"
                      alt="AMD Ryzen 9 9950X 16 Core Flagship Processor"/>
                    <div class="home-hero-floating-badge">
                      <div class="home-badge-icon">🚀</div>
                      <div>
                        <div class="home-badge-title">#1 Creator Benchmark</div>
                        <div class="home-badge-sub">Precision Boost Overdrive</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SLIDE 3: Samsung 990 PRO Gen5 NVMe SSD --> */}
            <div class="home-hero-slide" data-slide-index="2">
              <div class="home-hero-grid">
                <div class="home-hero-content">
                  <div class="home-hero-eyebrow">
                    <span class="home-eyebrow-pill"
                      style={{background:'#eff6ff', color: '#2563eb', borderColor: '#bfdbfe'}}>STORAGE PROMOTION</span>
                    <span class="home-eyebrow-sub">UP TO 14,500 MB/S</span>
                  </div>
                  <h1 class="home-hero-title">Samsung 990 EVO Plus 4TB PCIe Gen5 NVMe</h1>
                  <p class="home-hero-desc">
                    Blistering read speeds, intelligent thermal heatsink controller, and 2,400 TBW endurance.
                    DirectStorage ready for instantaneous game loading.
                  </p>

                  <div class="home-hero-specs-strip">
                    <div class="home-spec-tag"><strong>14,500 MB/s</strong> Read</div>
                    <div class="home-spec-tag"><strong>4 TB</strong> Capacity</div>
                    <div class="home-spec-tag"><strong>Gen 5 x4</strong> Interface</div>
                    <div class="home-spec-tag"><strong>5-Year</strong> Warranty</div>
                  </div>

                  <div class="home-hero-pricing">
                    <div class="home-price-col">
                      <span class="home-price-label">Flash Price:</span>
                      <span class="home-price-main">$289.00</span>
                      <span class="home-price-old">$349.00</span>
                    </div>
                    <span class="home-badge-savings">Instant $60 Rebate</span>
                  </div>

                  <div class="home-hero-actions">
                    <a href="pages/products.html?category=storage" class="btn btn-lg btn-primary">
                      <span>Shop NVMe Storage</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                    <a href="pages/products.html?category=storage" class="btn btn-lg btn-outline">Explore 1TB to 8TB</a>
                  </div>
                </div>

                <div class="home-hero-visual">
                  <div class="home-hero-image-frame">
                    <img
                      src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=900&auto=format&fit=crop&q=80"
                      alt="Samsung 990 NVMe Solid State Drive"/>
                    <div class="home-hero-floating-badge">
                      <div class="home-badge-icon">⚡</div>
                      <div>
                        <div class="home-badge-title">DirectStorage 1.2</div>
                        <div class="home-badge-sub">Zero Load Times in AAA Games</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SLIDE 4: Custom Battlestation Displays --> */}
            <div class="home-hero-slide" data-slide-index="3">
              <div class="home-hero-grid">
                <div class="home-hero-content">
                  <div class="home-hero-eyebrow">
                    <span class="home-eyebrow-pill"
                      style={{background:'#f5f3ff', color: '#7c3aed', borderColor: '#ddd6fe'}}>CREATOR & GAMING</span>
                    <span class="home-eyebrow-sub">4K QD-OLED 240HZ</span>
                  </div>
                  <h1 class="home-hero-title">Clarity Pro 32" 4K QD-OLED Studio Gaming Monitor</h1>
                  <p class="home-hero-desc">
                    0.03ms GtG response time, 99.5% DCI-P3 color gamut, 90W USB-C single cable dock hub, and infinite
                    contrast certified VESA DisplayHDR True Black 400.
                  </p>

                  <div class="home-hero-specs-strip">
                    <div class="home-spec-tag"><strong>3840 x 2160</strong> 4K UHD</div>
                    <div class="home-spec-tag"><strong>240 Hz</strong> QD-OLED</div>
                    <div class="home-spec-tag"><strong>0.03 ms</strong> Response</div>
                    <div class="home-spec-tag"><strong>90W USB-C</strong> Hub</div>
                  </div>

                  <div class="home-hero-pricing">
                    <div class="home-price-col">
                      <span class="home-price-label">Promotional Drop:</span>
                      <span class="home-price-main">$849.00</span>
                      <span class="home-price-old">$999.00</span>
                    </div>
                    <span class="home-badge-savings">Includes Solid Metal Desk Arm</span>
                  </div>

                  <div class="home-hero-actions">
                    <a href="pages/product-details.html?id=prod-4" class="btn btn-lg btn-primary">
                      <span>Order QD-OLED Monitor</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                    <a href="pages/products.html?category=displays" class="btn btn-lg btn-outline">Explore All
                      Monitors</a>
                  </div>
                </div>

                <div class="home-hero-visual">
                  <div class="home-hero-image-frame">
                    <img
                      src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=900&auto=format&fit=crop&q=80"
                      alt="Clarity Pro 4K QD-OLED Gaming Monitor"/>
                    <div class="home-hero-floating-badge">
                      <div class="home-badge-icon">🎯</div>
                      <div>
                        <div class="home-badge-title">VESA True Black 400</div>
                        <div class="home-badge-sub">0.03ms Instant GtG</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Slide Pagination Dots --> */}
          <div class="home-hero-pagination" id="home-hero-dots">
            <button class="home-hero-dot active" data-index="0" aria-label="Go to slide 1 (RTX 5080)"></button>
            <button class="home-hero-dot" data-index="1" aria-label="Go to slide 2 (Ryzen 9 9950X)"></button>
            <button class="home-hero-dot" data-index="2" aria-label="Go to slide 3 (Samsung 990 Gen5 SSD)"></button>
            <button class="home-hero-dot" data-index="3" aria-label="Go to slide 4 (4K QD-OLED Monitor)"></button>
          </div>

        </div>

      </div>
    </section>

    {/* ========================================================================= */}
         {/* 4. QUICK CATEGORIES (BOXED CONTAINER)
         ========================================================================= --> */}
    <section class="home-section" aria-label="Hardware Categories">
      <div class="container">

        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Hardware & PC Categories</h2>
              <span class="home-section-eyebrow">EXPLORE BY COMPONENT</span>
            </div>
            <a href="pages/products.html" class="home-view-all-link">Browse Full Catalog &rarr;</a>
          </div>

          <div class="home-category-grid">

            <a href="pages/products.html?category=graphics-cards" class="home-cat-tile">
              <div class="home-cat-icon">🎮</div>
              <div class="home-cat-info">
                <span class="home-cat-name">Graphics Cards</span>
                <span class="home-cat-count">NVIDIA & AMD GPUs</span>
              </div>
            </a>

            <a href="pages/products.html?category=processors" class="home-cat-tile">
              <div class="home-cat-icon">⚡</div>
              <div class="home-cat-info">
                <span class="home-cat-name">Processors</span>
                <span class="home-cat-count">Intel Core & AMD Ryzen</span>
              </div>
            </a>

            <a href="pages/products.html?category=motherboards" class="home-cat-tile">
              <div class="home-cat-icon">🔌</div>
              <div class="home-cat-info">
                <span class="home-cat-name">Motherboards</span>
                <span class="home-cat-count">Z890, X870 & B650</span>
              </div>
            </a>

            <a href="pages/products.html?category=memory" class="home-cat-tile">
              <div class="home-cat-icon">🧠</div>
              <div class="home-cat-info">
                <span class="home-cat-name">Memory (RAM)</span>
                <span class="home-cat-count">DDR5 Up to 8000MT/s</span>
              </div>
            </a>

            <a href="pages/products.html?category=storage" class="home-cat-tile">
              <div class="home-cat-icon">💾</div>
              <div class="home-cat-info">
                <span class="home-cat-name">NVMe Storage</span>
                <span class="home-cat-count">PCIe Gen5 & Gen4</span>
              </div>
            </a>

            <a href="pages/products.html?category=cooling" class="home-cat-tile">
              <div class="home-cat-icon">❄️</div>
              <div class="home-cat-info">
                <span class="home-cat-name">Cooling & Fans</span>
                <span class="home-cat-count">360mm AIOs & Paste</span>
              </div>
            </a>

            <a href="pages/products.html?category=cases" class="home-cat-tile">
              <div class="home-cat-icon">🖥️</div>
              <div class="home-cat-info">
                <span class="home-cat-name">PC Cases</span>
                <span class="home-cat-count">Panoramic Glass & ITX</span>
              </div>
            </a>

            <a href="pages/products.html?category=power-supplies" class="home-cat-tile">
              <div class="home-cat-icon">🔋</div>
              <div class="home-cat-info">
                <span class="home-cat-name">Power Supplies</span>
                <span class="home-cat-count">ATX 3.1 & Platinum</span>
              </div>
            </a>

            <a href="pages/products.html?category=displays" class="home-cat-tile">
              <div class="home-cat-icon">📺</div>
              <div class="home-cat-info">
                <span class="home-cat-name">Gaming Monitors</span>
                <span class="home-cat-count">OLED 240Hz & 4K IPS</span>
              </div>
            </a>

            <a href="pages/products.html?category=keyboards" class="home-cat-tile">
              <div class="home-cat-icon">⌨️</div>
              <div class="home-cat-info">
                <span class="home-cat-name">Keyboards & Mice</span>
                <span class="home-cat-count">Custom Mechanical Gear</span>
              </div>
            </a>

          </div>
        </div>

      </div>
    </section>

    {/* ========================================================================= */}
         {/* 5. FLASH DEALS (BOXED CONTAINER)
         ========================================================================= --> */}
    <section class="home-deals-section" id="featured-deals" aria-label="Today's Flash Deals">
      <div class="container">

        <div class="home-deals-banner">
          <div class="home-deals-header-row">
            <div>
              <h2 class="home-deals-title">Today's Best Hardware Deals</h2>
              <div class="home-deal-badge" style={{marginTop: '6px'}}>
                <span class="home-badge-fire">🔥</span>
                <span>LIMITED TIME FLASH DEALS</span>
              </div>
            </div>

            {/* Static Countdown Display --> */}
            <div class="home-deal-timer-box" id="flash-deal-countdown">
              <span class="home-timer-label">OFFER EXPIRES IN:</span>
              <div class="home-timer-digits">
                <div class="home-timer-unit"><span id="cd-hours">06</span><small>HRS</small></div>
                <span class="home-timer-colon">:</span>
                <div class="home-timer-unit"><span id="cd-mins">42</span><small>MIN</small></div>
                <span class="home-timer-colon">:</span>
                <div class="home-timer-unit"><span id="cd-secs">19</span><small>SEC</small></div>
              </div>
            </div>
          </div>

          {/* Flash Deals Product Grid --> */}
          <div class="home-product-grid home-deals-grid">

            {/* Deal 1 --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-error">⚡ -20% OFF</span>
                <span class="badge badge-warning">HOT DEAL</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1"
                aria-label="Add Apex Pro Keyboard to wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-1" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80"
                  alt="Apex Pro Wireless Mechanical Keyboard" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">Keychronix Hardware</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-1">Apex Pro Tri-Mode Mechanical
                    Wireless Keyboard</a></h3>
                <div class="product-rating">
                  <span class="star-rating">★★★★★</span>
                  <span class="rating-text">4.9 (128 reviews)</span>
                </div>

                <div class="home-stock-bar-wrapper">
                  <div class="home-stock-bar">
                    <div class="home-stock-fill" style={{width: '78%'}}></div>
                  </div>
                  <div class="home-stock-text"><span>Sold: 42</span><span class="home-stock-avail">Only 8 left!</span>
                  </div>
                </div>

                <div class="product-price-row">
                  <div>
                    <span class="price-current">$183.20</span>
                    <span class="price-original">$229.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            {/* Deal 2 --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-error">⚡ -25% OFF</span>
                <span class="badge badge-info">INSTANT REBATE</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-2"
                aria-label="Add Nova ANC Headset to wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-2" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80"
                  alt="Nova ANC Wireless Gaming Headset" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">Acoustix Audio</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-2">Nova ANC Spatial Audio Headset
                    with Lossless 2.4GHz</a></h3>
                <div class="product-rating">
                  <span class="star-rating">★★★★★</span>
                  <span class="rating-text">4.8 (94 reviews)</span>
                </div>

                <div class="home-stock-bar-wrapper">
                  <div class="home-stock-bar">
                    <div class="home-stock-fill" style={{width: '65%'}}></div>
                  </div>
                  <div class="home-stock-text"><span>Sold: 28</span><span class="home-stock-avail">15 units left</span>
                  </div>
                </div>

                <div class="product-price-row">
                  <div>
                    <span class="price-current">$279.00</span>
                    <span class="price-original">$329.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-2">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            {/* Deal 3 --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-error">⚡ -20% OFF</span>
                <span class="badge badge-success">IN STOCK</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-3"
                aria-label="Add ErgoFlow Mouse to wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-3" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80"
                  alt="ErgoFlow Precision Wireless Mouse" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">LogiTech Studio</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-3">ErgoFlow 8,000 DPI MagSpeed
                    Wireless Mouse</a></h3>
                <div class="product-rating">
                  <span class="star-rating">★★★★★</span>
                  <span class="rating-text">4.9 (210 reviews)</span>
                </div>

                <div class="home-stock-bar-wrapper">
                  <div class="home-stock-bar">
                    <div class="home-stock-fill" style={{width: '85%'}}></div>
                  </div>
                  <div class="home-stock-text"><span>Sold: 56</span><span class="home-stock-avail">Only 5 left!</span>
                  </div>
                </div>

                <div class="product-price-row">
                  <div>
                    <span class="price-current">$99.00</span>
                    <span class="price-original">$119.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-3">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            {/* Deal 4 --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-error">⚡ -18% OFF</span>
                <span class="badge badge-accent">CREATOR PACK</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-4"
                aria-label="Add Clarity 4K Display to wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-4" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80"
                  alt="Clarity 27-inch 4K Studio Display" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">ViewMaster Tech</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-4">Clarity 27" 4K UHD 90W USB-C
                    Calibrated Display</a></h3>
                <div class="product-rating">
                  <span class="star-rating">★★★★★</span>
                  <span class="rating-text">4.9 (86 reviews)</span>
                </div>

                <div class="home-stock-bar-wrapper">
                  <div class="home-stock-bar">
                    <div class="home-stock-fill" style={{width: '50%'}}></div>
                  </div>
                  <div class="home-stock-text"><span>Sold: 12</span><span class="home-stock-avail">12 left</span></div>
                </div>

                <div class="product-price-row">
                  <div>
                    <span class="price-current">$549.00</span>
                    <span class="price-original">$649.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-4">Add to
                    Cart</button>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>

    {/* ========================================================================= */}
         {/* 6. NEW ARRIVALS (BOXED CONTAINER)
         ========================================================================= --> */}
    <section class="home-section" id="new-arrivals" aria-label="New Hardware Arrivals">
      <div class="container">

        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">New Arrivals</h2>
              <span class="home-section-eyebrow">JUST ADDED TO WAREHOUSE</span>
            </div>
            <a href="pages/products.html?filter=new" class="home-view-all-link">View All New Gear &rarr;</a>
          </div>

          <div class="home-product-grid">

            {/* Card 1 --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">✨ NEW RELEASE</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-8"
                aria-label="Wishlist Aerox Gaming Mouse">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-8" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80"
                  alt="Aerox 59g Ultralight Wireless Mouse" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">AeroTech Engineering</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-8">Aerox 59g 26K DPI Optical
                    Switch Wireless Gaming Mouse</a></h3>
                <div class="product-rating">
                  <span class="star-rating">★★★★★</span>
                  <span class="rating-text">4.7 (164 reviews)</span>
                </div>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$79.00</span>
                    <span class="price-original">$99.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-8">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            {/* Card 2 --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">✨ NEW RELEASE</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-7"
                aria-label="Wishlist Aviator Cable">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-7" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80"
                  alt="Custom Aviator USB-C Coiled Cable" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">LUMEN Craft</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-7">Custom Double-Sleeved GX16
                    Aviator Fast-Charge Cable</a></h3>
                <div class="product-rating">
                  <span class="star-rating">★★★★★</span>
                  <span class="rating-text">4.9 (310 reviews)</span>
                </div>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$34.00</span>
                    <span class="price-original">$42.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-7">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            {/* Card 3 --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">✨ NEW RELEASE</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-6"
                aria-label="Wishlist Desk Mat">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-6" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80"
                  alt="Nordic Felt XXL Desk Mat" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">NordicCraft Studio</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-6">Natural Merino Wool Acoustic
                    XXL Gaming Desk Pad</a></h3>
                <div class="product-rating">
                  <span class="star-rating">★★★★★</span>
                  <span class="rating-text">4.8 (220 reviews)</span>
                </div>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$45.00</span>
                    <span class="price-original">$55.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-6">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            {/* Card 4 --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">✨ NEW RELEASE</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-5"
                aria-label="Wishlist Studio Monitor Shelf">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-5" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80"
                  alt="Solid Walnut Ergonomic Monitor Stand Riser" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">TimberCraft Studio</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-5">Solid American Walnut
                    Dual-Monitor Desk Shelf</a></h3>
                <div class="product-rating">
                  <span class="star-rating">★★★★★</span>
                  <span class="rating-text">4.9 (142 reviews)</span>
                </div>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$139.00</span>
                    <span class="price-original">$169.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-5">Add to
                    Cart</button>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>

    {/* ========================================================================= */}
         {/* 7. MERGED SECTION: BEST SELLERS & TOP RATED (BOXED CONTAINER)
         ========================================================================= --> */}
    <section class="home-section" aria-label="Best Sellers and Top Rated Hardware">
      <div class="container">

        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Best Sellers & Top Rated</h2>
              <span class="home-section-eyebrow">HIGHEST RATED & TOP SALES VOLUME</span>
            </div>
            <a href="pages/products.html?sort=bestselling" class="home-view-all-link">View All Top Hardware &rarr;</a>
          </div>

          <div class="home-product-grid">

            {/* Item 1: Best Seller #1 --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-accent">🏆 #1 BEST SELLER</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-1" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80"
                  alt="Apex Pro Keyboard" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">Keychronix</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-1">Apex Pro Tri-Mode Mechanical
                    Wireless Keyboard</a></h3>
                <div class="home-sales-indicator">🔥 <strong>1,480+ units</strong> sold this month</div>
                <div class="product-price-row">
                  <span class="price-current">$183.20</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            {/* Item 2: Top Rated 4.9★ --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-warning">★ 4.9 TOP RATED</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-4" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-4" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80"
                  alt="Clarity 27 4K Studio Display" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">ViewMaster Tech</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-4">Clarity 27" 4K UHD 90W USB-C
                    Calibrated Display</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9 (86
                    reviews)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$549.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-4">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            {/* Item 3: Best Seller #2 --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-accent">🏆 #2 BEST SELLER</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-7" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-7" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80"
                  alt="Custom Aviator USB-C Cable" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">LUMEN Craft</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-7">Custom GX16 Aviator Braided
                    Fast-Charge USB-C Cable</a></h3>
                <div class="home-sales-indicator">⚡ <strong>940+ units</strong> sold this month</div>
                <div class="product-price-row">
                  <span class="price-current">$34.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-7">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            {/* Item 4: Top Rated 4.9★ --> */}
            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-warning">★ 4.9 TOP RATED</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-5" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-5" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80"
                  alt="Walnut Dual Monitor Stand" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">TimberCraft</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-5">Solid American Walnut
                    Dual-Monitor Desk Riser</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9 (142
                    reviews)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$139.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-5">Add to
                    Cart</button>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>

    {/* ========================================================================= */}
         {/* 8. "BUILD YOUR PC" SIGNATURE CUSTOMIZER (BOXED CONTAINER)
         ========================================================================= --> */}
    <section class="home-builder-section" id="pc-builder-section" aria-label="Custom PC Builder">
      <div class="container">

        <div class="home-builder-card">
          <div class="home-builder-grid">

            <div class="home-builder-info">
              <div class="home-builder-tag">
                <span class="home-badge-icon">🛠️</span>
                <span>CUSTOM RIG CONFIGURATOR</span>
              </div>
              <h2 class="home-builder-heading">Build Your Dream PC Component by Component</h2>
              <p class="home-builder-desc">
                Select perfectly matched components with guaranteed hardware compatibility. Real-time wattage
                calculations, physical clearance verification, and BIOS update validation.
              </p>

              {/* Stepper Preview --> */}
              <div class="home-builder-steps">
                <div class="home-step-item active">
                  <span class="home-step-num">1</span>
                  <span class="home-step-name">Processor</span>
                </div>
                <div class="home-step-arrow">&rarr;</div>
                <div class="home-step-item">
                  <span class="home-step-num">2</span>
                  <span class="home-step-name">Graphics</span>
                </div>
                <div class="home-step-arrow">&rarr;</div>
                <div class="home-step-item">
                  <span class="home-step-num">3</span>
                  <span class="home-step-name">Motherboard</span>
                </div>
                <div class="home-step-arrow">&rarr;</div>
                <div class="home-step-item">
                  <span class="home-step-num">4</span>
                  <span class="home-step-name">RAM & SSD</span>
                </div>
                <div class="home-step-arrow">&rarr;</div>
                <div class="home-step-item">
                  <span class="home-step-num">5</span>
                  <span class="home-step-name">Case & PSU</span>
                </div>
              </div>

              <div class="home-builder-actions">
                <a href="pages/products.html?category=processors" class="btn btn-lg btn-primary">
                  <span>Start PC Builder</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                <a href="pages/products.html" class="btn btn-lg btn-secondary">Explore Pre-Configured Rigs</a>
              </div>
            </div>

            <div class="home-builder-visual">
              <div class="home-builder-image-wrapper">
                <img src="https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=900&auto=format&fit=crop&q=80"
                  alt="Custom High-End Liquid Cooled Gaming PC Build"/>
                <div class="home-builder-overlay-badge">
                  <div class="home-builder-check">✓</div>
                  <div>
                    <strong>100% Compatibility Checked</strong>
                    <div style={{fontSize: '0.8rem', color: 'var(--color-text-muted)'}}>Zero Bottlenecks &bull; 3-Year
                      System Warranty</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>

    {/* ========================================================================= */}
         {/* 9. PROMOTIONAL EVENT BLOCKS (BOXED CONTAINER)
         ========================================================================= --> */}
    <section class="home-events-section" aria-label="Promotional Events">
      <div class="container">

        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Current Hardware Events</h2>
              <span class="home-section-eyebrow">SPECIAL PROMOTIONS</span>
            </div>
            <a href="pages/events.html" class="home-view-all-link">View All Events &rarr;</a>
          </div>

          <div class="home-events-grid">

            <div class="home-event-banner" style={{background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)'}}>
              <div class="home-event-content">
                <span class="home-event-tag" style={{background: '#ef4444'}}>SUMMER STUDIO EVENT</span>
                <h3 class="home-event-title">Next-Gen Audio & ANC Drop</h3>
                <p class="home-event-desc">Save up to 25% on Nova ANC Studio headphones & reference desktop monitors
                  with
                  code <strong>ACOUSTIC25</strong>.</p>
                <a href="pages/products.html?category=audio" class="btn btn-primary">Shop Audio Deals</a>
              </div>
              <div class="home-event-img">
                <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
                  alt="Audio Drop"/>
              </div>
            </div>

            <div class="home-event-banner" style={{background: 'linear-gradient(135deg, #09090b 0%, #064e3b 100%)'}}>
              <div class="home-event-content">
                <span class="home-event-tag" style={{background: '#10b981'}}>CREATOR BUNDLE</span>
                <h3 class="home-event-title">4K Monitor + Solid Walnut Stand</h3>
                <p class="home-event-desc">Get a complimentary $139 TimberCraft Walnut Desk Shelf with every 4K Clarity
                  27" Display order.</p>
                <a href="pages/products.html?category=displays" class="btn btn-primary">Claim Bundle Pack</a>
              </div>
              <div class="home-event-img">
                <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80"
                  alt="Monitor Bundle"/>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>

    {/* ========================================================================= */}
         {/* 10. RECOMMENDED FOR YOU (BOXED CONTAINER)
         ========================================================================= --> */}
    <section class="home-section" aria-label="Recommended Hardware">
      <div class="container">

        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Recommended For You</h2>
              <span class="home-section-eyebrow">BASED ON SYSTEM BUILDS</span>
            </div>
            <a href="pages/products.html" class="home-view-all-link">Browse Full Store &rarr;</a>
          </div>

          <div class="home-product-grid">

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-info">RECOMMENDED</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-8" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-8" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80"
                  alt="Aerox Gaming Mouse" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">AeroTech</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-8">Aerox 59g Ultralight 26K DPI
                    Wireless Mouse</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.7
                    (164)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$79.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-8">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-info">RECOMMENDED</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-7" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-7" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80"
                  alt="Aviator Cable" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">LUMEN Craft</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-7">Custom Double-Sleeved Aviator
                    USB-C Cable</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9
                    (310)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$34.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-7">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-info">RECOMMENDED</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-6" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-6" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80"
                  alt="Merino Wool Desk Mat" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">NordicCraft</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-6">Merino Wool Acoustic XXL Desk
                    Pad</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.8
                    (220)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$45.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-6">Add to
                    Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-info">RECOMMENDED</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="pages/product-details.html?id=prod-1" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80"
                  alt="Apex Pro Keyboard" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">Keychronix</div>
                <h3 class="product-title"><a href="pages/product-details.html?id=prod-1">Apex Pro Aluminum Wireless
                    Keyboard</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9
                    (128)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$183.20</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to
                    Cart</button>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>

    {/* ========================================================================= */}
         {/* 11. MERGED SECTION: OFFICIAL PARTNERS & STORE GUARANTEES (BOXED CONTAINER)
         ========================================================================= --> */}
    <section class="home-section" id="trust-section" aria-label="Official Partners and Store Guarantees">
      <div class="container">

        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Authorized Partners & Store Guarantees</h2>
              <span class="home-section-eyebrow">100% GENUINE HARDWARE & DIRECT MANUFACTURER WARRANTY</span>
            </div>
            <a href="pages/about.html" class="home-view-all-link">Learn More About Guarantees &rarr;</a>
          </div>

          {/* Trust Pillars Sub-Block --> */}
          <div class="home-trust-grid" style={{marginBottom: 'var(--space-8)'}}>

            <div class="home-trust-card">
              <div class="home-trust-icon">🛡️</div>
              <h3 class="home-trust-title">100% Genuine Hardware</h3>
              <p class="home-trust-text">Direct from authorized manufacturers (NVIDIA, AMD, Intel, ASUS, Corsair) with
                serial verification.</p>
            </div>

            <div class="home-trust-card">
              <div class="home-trust-icon">📜</div>
              <h3 class="home-trust-title">Official Manufacturer Warranty</h3>
              <p class="home-trust-text">Full 3-year to 10-year official brand warranty coverage plus complimentary
                30-day no-hassle returns.</p>
            </div>

            <div class="home-trust-card">
              <div class="home-trust-icon">🚚</div>
              <h3 class="home-trust-title">Insured Express Shipping</h3>
              <p class="home-trust-text">Anti-static protective packaging with real-time GPS tracking and
                signature-required delivery on GPUs.</p>
            </div>

            <div class="home-trust-card">
              <div class="home-trust-icon">👨‍💻</div>
              <h3 class="home-trust-title">Expert Tech Support</h3>
              <p class="home-trust-text">Live chat with certified PC hardware technicians for compatibility advice and
                build troubleshooting.</p>
            </div>

          </div>

          {/* Hardware Brand Partner Tiles Sub-Block --> */}
          <div class="home-brand-tiles">
            <div class="home-brand-tile"><strong>NVIDIA</strong><small>GeForce RTX</small></div>
            <div class="home-brand-tile"><strong>AMD</strong><small>Ryzen & Radeon</small></div>
            <div class="home-brand-tile"><strong>Intel</strong><small>Core Ultra</small></div>
            <div class="home-brand-tile"><strong>ASUS ROG</strong><small>Motherboards & GPUs</small></div>
            <div class="home-brand-tile"><strong>MSI</strong><small>Gaming Hardware</small></div>
            <div class="home-brand-tile"><strong>Corsair</strong><small>RAM, PSUs & AIOs</small></div>
            <div class="home-brand-tile"><strong>Samsung</strong><small>V-NAND NVMe</small></div>
            <div class="home-brand-tile"><strong>Logitech G</strong><small>LIGHTSPEED Gear</small></div>
            <div class="home-brand-tile"><strong>NZXT</strong><small>Cases & Cooling</small></div>
            <div class="home-brand-tile"><strong>Western Digital</strong><small>Black NVMe</small></div>
          </div>
        </div>

      </div>
    </section>

    {/* ========================================================================= */}
         {/* 12. MERGED SECTION: BLOGS & HARDWARE KNOWLEDGE (BOXED CONTAINER)
         ========================================================================= --> */}
    <section class="home-section" id="hardware-guides" aria-label="Hardware Benchmarks and Blogs">
      <div class="container">

        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Hardware Benchmarks & Tech Journal</h2>
              <span class="home-section-eyebrow">LAB BENCHMARKS, BUYER GUIDES & EDITORIALS</span>
            </div>
            <a href="pages/blog.html" class="home-view-all-link">Browse All Articles & Guides &rarr;</a>
          </div>

          {/* 3 Hardware Benchmark Guides --> */}
          <div class="home-guides-grid" style={{marginBottom: 'var(--space-8)'}}>

            <div class="home-guide-card">
              <div class="home-guide-img">
                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80"
                  alt="GPU Tier List 2026"/>
                <span class="home-guide-badge">GPU BENCHMARKS</span>
              </div>
              <div class="home-guide-body">
                <h3 class="home-guide-title">2026 GPU Hierarchy: 1080p, 1440p & 4K Performance Tier List</h3>
                <p class="home-guide-excerpt">FPS per dollar benchmarks across RTX 5080, RTX 4070 Ti Super, and RX 7900
                  XTX in modern ray tracing titles.</p>
                <div class="home-guide-footer">
                  <span>8 min read</span>
                  <a href="#" class="home-guide-link">Read Guide &rarr;</a>
                </div>
              </div>
            </div>

            <div class="home-guide-card">
              <div class="home-guide-img">
                <img src="https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=80"
                  alt="DDR5 RAM Timing Guide"/>
                <span class="home-guide-badge">MEMORY TUNING</span>
              </div>
              <div class="home-guide-body">
                <h3 class="home-guide-title">DDR5 6000MHz vs 7200MHz: Real Gaming & Render Impact</h3>
                <p class="home-guide-excerpt">How CAS latency, dual-channel sub-timings, and EXPO/XMP profiles influence
                  1% lows in CPU-bound games.</p>
                <div class="home-guide-footer">
                  <span>6 min read</span>
                  <a href="#" class="home-guide-link">Read Guide &rarr;</a>
                </div>
              </div>
            </div>

            <div class="home-guide-card">
              <div class="home-guide-img">
                <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80"
                  alt="Power Supply Sizing Guide"/>
                <span class="home-guide-badge">PSU SIZING</span>
              </div>
              <div class="home-guide-body">
                <h3 class="home-guide-title">Power Supply Sizing: ATX 3.1 & 12V-2x6 Cable Standards</h3>
                <p class="home-guide-excerpt">Calculating transient power spikes, 80-Plus Gold vs Platinum efficiency
                  curves, and cable management.</p>
                <div class="home-guide-footer">
                  <span>5 min read</span>
                  <a href="#" class="home-guide-link">Read Guide &rarr;</a>
                </div>
              </div>
            </div>

          </div>

          {/* 3 Tech Journal Editorials --> */}
          <div class="home-blog-grid">

            <article class="home-blog-card">
              <div class="home-blog-img">
                <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80"
                  alt="Mechanical Keyboard Modding" loading="lazy"/>
              </div>
              <div class="home-blog-content">
                <div class="home-blog-meta">Engineering &bull; 5 min read</div>
                <h3 class="home-blog-title">The Science of Gasket Mount Acoustics: Eliminating Hollow Case Resonance
                </h3>
                <p class="home-blog-text">Why poron foam dampeners, FR4 switch plates, and CNC aluminum unibodies
                  transform clatter into deep tactile thock.</p>
                <a href="#" class="home-blog-read-link">Read In-Depth Review &rarr;</a>
              </div>
            </article>

            <article class="home-blog-card">
              <div class="home-blog-img">
                <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80"
                  alt="Desk Ergonomics" loading="lazy"/>
              </div>
              <div class="home-blog-content">
                <div class="home-blog-meta">Ergonomics &bull; 7 min read</div>
                <h3 class="home-blog-title">Ergonomic Desk Hygiene: Designing Multi-Monitor Workspaces for 10-Hour Focus
                </h3>
                <p class="home-blog-text">Neutral wrist angles, eye-level monitor alignment with walnut risers, and
                  mitigating tendon strain.</p>
                <a href="#" class="home-blog-read-link">Read In-Depth Review &rarr;</a>
              </div>
            </article>

            <article class="home-blog-card">
              <div class="home-blog-img">
                <img src="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80"
                  alt="USB-C Single Cable Setup" loading="lazy"/>
              </div>
              <div class="home-blog-content">
                <div class="home-blog-meta">Studio Workflow &bull; 4 min read</div>
                <h3 class="home-blog-title">Single-Cable Studio: How 90W USB-C PD Replaces Bulky Docking Stations</h3>
                <p class="home-blog-text">Consolidating 4K 60Hz video streaming, peripheral hubs, Gigabit LAN, and fast
                  laptop charging into one stealth cord.</p>
                <a href="#" class="home-blog-read-link">Read In-Depth Review &rarr;</a>
              </div>
            </article>

          </div>
        </div>

      </div>
    </section>

    {/* ========================================================================= */}
         {/* 13. CUSTOMER REVIEWS & BUILDER COMMUNITY TRUST (BOXED CONTAINER)
         ========================================================================= --> */}
    <section class="home-reviews-section" aria-label="Customer Reviews">
      <div class="container">

        <div class="home-section-box">
          <div class="home-section-header home-header-center">
            <h2 class="home-section-title">Trusted by Thousands of Enthusiasts</h2>
            <span class="home-section-eyebrow">VERIFIED PC BUILDER TESTIMONIALS</span>
          </div>

          <div class="home-reviews-grid">

            <div class="home-review-card">
              <div class="home-review-rating">★★★★★</div>
              <p class="home-review-quote">
                "Ordered an entire component package for my RTX 5080 build. Delivered in 48 hours in double-boxed
                anti-static packaging. Every serial number matched manufacturer records perfectly."
              </p>
              <div class="home-review-author">
                <div class="home-author-avatar">AC</div>
                <div>
                  <div class="home-author-name">Alexander Chen <span class="home-verified-check">✓ Verified
                      Purchase</span></div>
                  <div class="home-author-role">Software Architect &bull; San Francisco, CA</div>
                </div>
              </div>
            </div>

            <div class="home-review-card">
              <div class="home-review-rating">★★★★★</div>
              <p class="home-review-quote">
                "The Clarity 27-inch 4K Studio Display matched my print proof color profile right out of the box with
                zero
                tweaking needed. Single-cable 90W charging keeps my desk completely wire-free."
              </p>
              <div class="home-review-author">
                <div class="home-author-avatar">ER</div>
                <div>
                  <div class="home-author-name">Elena Rostova <span class="home-verified-check">✓ Verified
                      Purchase</span></div>
                  <div class="home-author-role">Lead Product Designer &bull; Austin, TX</div>
                </div>
              </div>
            </div>

            <div class="home-review-card">
              <div class="home-review-rating">★★★★★</div>
              <p class="home-review-quote">
                "The Apex Pro wireless keyboard is solid CNC aluminum with zero hollow reverberation. It has replaced my
                previous custom mechanical board for daily coding and late-night editing."
              </p>
              <div class="home-review-author">
                <div class="home-author-avatar">MV</div>
                <div>
                  <div class="home-author-name">Marcus Vance <span class="home-verified-check">✓ Verified
                      Purchase</span></div>
                  <div class="home-author-role">Hardware Reviewer &bull; Seattle, WA</div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>

    {/* ========================================================================= */}
         {/* 14. NEWSLETTER / DROP ALERTS (BOXED CONTAINER)
         ========================================================================= --> */}
    <section class="home-newsletter-section" aria-label="Hardware Drop Alerts">
      <div class="container">

        <div class="home-newsletter-card">
          <div class="home-newsletter-content">
            <span class="home-newsletter-badge">RESTOCK & DROP ALERTS</span>
            <h2 class="home-newsletter-title">Never Miss a High-Demand Hardware Drop</h2>
            <p class="home-newsletter-desc">
              Subscribe for instantaneous notifications on new GPU restocks, exclusive builder discount codes, and
              hardware benchmark breakdowns.
            </p>

            <form class="home-newsletter-form"
              onsubmit="event.preventDefault(); UI.showToast({title:'Subscribed!', message:'You are now registered for hardware drop alerts.', type:'success'});">
              <div class="home-newsletter-input-group">
                <input type="email" class="input home-newsletter-input"
                  placeholder="Enter your email for hardware drop alerts..." required
                  aria-label="Email address for drop alerts"/>
                <button type="submit" class="btn btn-primary home-newsletter-btn">Subscribe &bull; Get 10% Off</button>
              </div>
              <div class="home-newsletter-terms">No spam ever. Unsubscribe at any time with one click.</div>
            </form>
          </div>
        </div>

      </div>
    </section>

  </main>




        </div>
    );
};

export default Home;