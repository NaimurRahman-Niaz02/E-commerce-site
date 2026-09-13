import React from 'react';
import './Special.css';

const Special = () => {
    return (
        <div>

  <main class="specials-main-content">

    {/* Breadcrumb --> */}
    <div class="catalog-breadcrumb-wrapper">
      <div class="container">
        <nav class="catalog-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="../index.html">Home</a></li>
            <li class="catalog-sep">/</li>
            <li aria-current="page">Specials & Curated Hardware</li>
          </ol>
        </nav>
      </div>
    </div>

    {/* 1. SPECIALS INTRODUCTION & COMPACT JUMP STRIP --> */}
    <section class="specials-intro-section">
      <div class="container">
        <div class="specials-intro-box">
          <div class="specials-intro-text-col">
            <div class="specials-intro-badge">
              <span class="home-badge-icon">🌟</span>
              <span>CURATED DISCOVERY &bull; HAND-SELECTED SELECTIONS</span>
            </div>
            <h1 class="specials-intro-title">The Hardware Worth Checking Out Right Now</h1>
            <p class="specials-intro-desc">
              Discover the latest component additions, top customer favorites, verified best values, and highest-rated gear in one unified destination.
            </p>
          </div>

          {/* Section Jump Navigation --> */}
          <div class="specials-jump-strip">
            <a href="#specials-today" class="specials-jump-pill">
              <span>🔥 Today's Best</span>
            </a>
            <a href="#specials-new" class="specials-jump-pill">
              <span>✨ New Gear</span>
            </a>
            <a href="#specials-best-selling" class="specials-jump-pill">
              <span>🏆 Best Selling</span>
            </a>
            <a href="#specials-top-rated" class="specials-jump-pill">
              <span>⭐ Top Rated</span>
            </a>
            <a href="#specials-recommended" class="specials-jump-pill">
              <span>👀 Worth Watching</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* 2. TODAY'S BEST (8 CURATED PRODUCTS) --> */}
    <section class="home-section" id="specials-today" aria-label="Today's Best Hardware">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Today's Best</h2>
              <span class="home-section-eyebrow">PRODUCTS PARTICULARLY WORTH ATTENTION TODAY</span>
            </div>
          </div>

          <div class="home-product-grid">

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-error">SAVE $200</span>
                <span class="badge badge-warning">HOT PICK</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-1" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80" alt="ASUS ROG RTX 5080" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">ASUS ROG &bull; NVIDIA</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-1">ASUS ROG Strix GeForce RTX 5080 16GB GDDR7</a></h3>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$999.00</span>
                    <span class="price-original">$1,199.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-error">SAVE $50</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-2" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-2" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&auto=format&fit=crop&q=80" alt="AMD Ryzen 9 9950X" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">AMD Zen 5</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-2">AMD Ryzen™ 9 9950X 16-Core 32-Thread AM5 CPU</a></h3>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$599.00</span>
                    <span class="price-original">$649.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-2">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-accent">GEN 5 NVMe</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-3" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-3" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&auto=format&fit=crop&q=80" alt="Samsung 990 EVO SSD" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">Samsung V-NAND</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-3">Samsung 990 EVO Plus 4TB PCIe Gen5 x4 M.2 SSD</a></h3>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$289.00</span>
                    <span class="price-original">$349.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-3">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-warning">240Hz OLED</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-4" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-4" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80" alt="Clarity 4K QD-OLED" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">ViewMaster Tech</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-4">Clarity Pro 32" 4K UHD 240Hz 0.03ms QD-OLED Monitor</a></h3>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$849.00</span>
                    <span class="price-original">$999.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-4">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">SWEET SPOT</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-1" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80" alt="RTX 5070" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">NVIDIA &bull; GeForce</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-1">NVIDIA GeForce RTX 5070 12GB GDDR7 Graphics Card</a></h3>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$549.00</span>
                    <span class="price-original">$649.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-accent">LCD SCREEN</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-11" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-11" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&auto=format&fit=crop&q=80" alt="NZXT Cooler" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">NZXT High-Performance</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-11">NZXT Kraken Elite 360 RGB LCD Liquid Cooler</a></h3>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$279.00</span>
                    <span class="price-original">$309.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-11">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-accent">DDR5 7200</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-9" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-9" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1562976540-1502c2145186?w=800&auto=format&fit=crop&q=80" alt="Corsair Titanium" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">Corsair Memory</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-9">Corsair Dominator Titanium 64GB DDR5 7200MHz</a></h3>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$249.00</span>
                    <span class="price-original">$289.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-9">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">GASKET MOUNT</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-1" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80" alt="Apex Pro Keyboard" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">Keychronix</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-1">Apex Pro Solid CNC Aluminum Gasket Wireless Keyboard</a></h3>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$183.20</span>
                    <span class="price-original">$229.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to Cart</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 3. NEW GEAR (8–12 FRESH HARDWARE ADDITIONS) --> */}
    <section class="home-section" id="specials-new" aria-label="New Hardware Gear">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">New Gear</h2>
              <span class="home-section-eyebrow">FRESH HARDWARE, NEWLY ADDED TO THE STORE</span>
            </div>
          </div>

          <div class="home-product-grid">

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">✨ NEW</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-1" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80" alt="RTX 5070 Ti" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">NVIDIA &bull; GeForce</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-1">NVIDIA GeForce RTX 5070 Ti 16GB GDDR7</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9 (42)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$749.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">✨ NEW</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-8" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-8" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80" alt="Aerox Mouse" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">AeroTech</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-8">Aerox 59g Ultralight 26K DPI Optical Mouse</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.7 (164)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$79.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-8">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">✨ NEW</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-10" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-10" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80" alt="ROG Thor PSU" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">ASUS ROG</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-10">ASUS ROG Thor 1000W Platinum II Modular PSU</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9 (58)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$329.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-10">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">✨ NEW</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-7" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-7" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80" alt="Aviator Cable" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">LUMEN Craft</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-7">Custom GX16 Aviator Braided Fast-Charge Cable</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9 (310)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$34.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-7">Add to Cart</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 4. BEST SELLING (8 CUSTOMER FAVORITES WITH # RANKING) --> */}
    <section class="home-section" id="specials-best-selling" aria-label="Best Selling Hardware">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Best Selling</h2>
              <span class="home-section-eyebrow">CUSTOMER FAVORITES & TOP DEMAND HARDWARE</span>
            </div>
          </div>

          <div class="home-product-grid">

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-accent">#1 BEST SELLER</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-2" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-2" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&auto=format&fit=crop&q=80" alt="Ryzen 7 7800X3D" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">AMD Zen 4</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-2">AMD Ryzen™ 7 7800X3D 8-Core 3D V-Cache Processor</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9 (512)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$349.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-2">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-accent">#2 BEST SELLER</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-3" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-3" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&auto=format&fit=crop&q=80" alt="Samsung 990 2TB" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">Samsung V-NAND</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-3">Samsung 990 EVO Plus 2TB PCIe Gen5 x4 NVMe SSD</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.8 (268)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$149.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-3">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-accent">#3 BEST SELLER</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-3" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-3" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80" alt="ErgoFlow Mouse" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">LogiTech</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-3">ErgoFlow 8,000 DPI MagSpeed Darkfield Mouse</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9 (210)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$99.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-3">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-accent">#4 BEST SELLER</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-2" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-2" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80" alt="Nova Headset" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">Acoustix Audio</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-2">Nova ANC Spatial Audio 2.4GHz Wireless Headset</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.8 (192)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$279.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-2">Add to Cart</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 5. TOP RATED (8 PRODUCTS WITH HIGH REVIEWS) --> */}
    <section class="home-section" id="specials-top-rated" aria-label="Top Rated Hardware">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Top Rated Hardware</h2>
              <span class="home-section-eyebrow">VERIFIED 5-STAR CUSTOMER EXPERIENCES</span>
            </div>
          </div>

          <div class="home-product-grid">

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">⭐ 4.9 RATING</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-1" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80" alt="Apex Pro Keyboard" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">Keychronix &bull; Aluminum</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-1">Apex Pro Solid CNC Aluminum Gasket Wireless Keyboard</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9 (324 Reviews)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$183.20</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">⭐ 4.9 RATING</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-4" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-4" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80" alt="Clarity 27 Display" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">ViewMaster Tech</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-4">Clarity 27" 4K UHD 90W USB-C Color Display</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9 (184 Reviews)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$549.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-4">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">⭐ 4.9 RATING</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-5" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-5" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80" alt="Walnut Shelf" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">TimberCraft Studio</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-5">Solid American Walnut Dual-Monitor Desk Shelf</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9 (142 Reviews)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$139.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-5">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-success">⭐ 4.9 RATING</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-7" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-7" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80" alt="Aviator Cable" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">LUMEN Craft</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-7">Custom GX16 Aviator Braided Fast-Charge USB Cable</a></h3>
                <div class="product-rating"><span class="star-rating">★★★★★</span><span class="rating-text">4.9 (310 Reviews)</span></div>
                <div class="product-price-row">
                  <span class="price-current">$34.00</span>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-7">Add to Cart</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 6. WORTH WATCHING (RECOMMENDED HARDWARE GAINING ATTENTION) --> */}
    <section class="home-section" id="specials-recommended" aria-label="Hardware Worth Watching">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Worth Watching</h2>
              <span class="home-section-eyebrow">PRODUCTS GAINING STRONG COMMUNITY ATTENTION</span>
            </div>
          </div>

          <div class="specials-watching-grid">

            <div class="specials-watching-card">
              <span class="specials-watching-tag">🔥 GAINING MOMENTUM</span>
              <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=300&auto=format&fit=crop&q=80" alt="AMD Ryzen 7"/>
              <div class="specials-watching-body">
                <strong>AMD Ryzen™ 7 7800X3D Processor</strong>
                <p>Top gaming benchmark scores at exceptionally low thermal footprint.</p>
                <div class="specials-watching-footer">
                  <span>$349.00</span>
                  <button class="btn btn-xs btn-primary" data-action="add-to-cart" data-product-id="prod-2">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="specials-watching-card">
              <span class="specials-watching-tag">🚀 HIGH INTEREST</span>
              <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&auto=format&fit=crop&q=80" alt="Clarity OLED"/>
              <div class="specials-watching-body">
                <strong>Clarity Pro 32" 4K 240Hz QD-OLED</strong>
                <p>Next-gen QD-OLED gen3 panel with anti-reflective optical coating.</p>
                <div class="specials-watching-footer">
                  <span>$849.00</span>
                  <button class="btn btn-xs btn-primary" data-action="add-to-cart" data-product-id="prod-4">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="specials-watching-card">
              <span class="specials-watching-tag">⚡ UPGRADE SWEET SPOT</span>
              <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&auto=format&fit=crop&q=80" alt="Samsung 990 4TB"/>
              <div class="specials-watching-body">
                <strong>Samsung 990 EVO Plus 4TB Gen5 NVMe</strong>
                <p>14,500 MB/s sustained bandwidth for DirectStorage modern titles.</p>
                <div class="specials-watching-footer">
                  <span>$289.00</span>
                  <button class="btn btn-xs btn-primary" data-action="add-to-cart" data-product-id="prod-3">Add to Cart</button>
                </div>
              </div>
            </div>

            <div class="specials-watching-card">
              <span class="specials-watching-tag">💎 DESK CRAFT PICK</span>
              <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&auto=format&fit=crop&q=80" alt="Apex Pro"/>
              <div class="specials-watching-body">
                <strong>Apex Pro Aluminum Wireless Keyboard</strong>
                <p>Solid CNC aluminum case with acoustic poron foam gasket damping.</p>
                <div class="specials-watching-footer">
                  <span>$183.20</span>
                  <button class="btn btn-xs btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to Cart</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

  </main>
        </div>
    );
};

export default Special;