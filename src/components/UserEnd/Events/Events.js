import React from 'react';
import './Events.css';

const Events = () => {
    return (
        <div>

  <main class="events-main-content">

    {/* Breadcrumb --> */}
    <div class="catalog-breadcrumb-wrapper">
      <div class="container">
        <nav class="catalog-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="../index.html">Home</a></li>
            <li class="catalog-sep">/</li>
            <li aria-current="page">Promotional Events & Campaigns</li>
          </ol>
        </nav>
      </div>
    </div>

    {/* 1. EVENTS INTRODUCTION --> */}
    <section class="events-intro-section">
      <div class="container">
        <div class="events-intro-box">
          <div class="events-intro-text-col">
            <div class="events-intro-badge">
              <span class="home-badge-icon">🎪</span>
              <span>SHOPPING CAMPAIGNS &bull; STOREWIDE EXPERIENCES</span>
            </div>
            <h1 class="events-intro-title">Something Worth Shopping For</h1>
            <p class="events-intro-desc">
              Discover current promotional campaigns, seasonal hardware festivals, component upgrade weeks, and upcoming storewide celebrations.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* 2. CURRENT EVENT (MAIN FOCAL HERO/BANNER) --> */}
    <section class="events-current-section" aria-label="Current Promotional Event">
      <div class="container">
        <div class="events-current-banner">
          <div class="events-current-grid">
            
            <div class="events-current-info">
              <div class="events-current-status-row">
                <span class="events-live-pill"><span class="events-live-dot"></span> LIVE NOW &bull; AUG 28 – SEP 5</span>
                <span class="badge badge-warning">UP TO 25% OFF</span>
              </div>
              <h2 class="events-current-title">PC Upgrade Week 2026</h2>
              <p class="events-current-desc">
                Give your setup the next-gen boost it deserves. Exclusive promotional pricing and bundle rebates on graphics cards, processors, PCIe Gen5 storage, and mechanical keyboards.
              </p>

              {/* Category Scope Strip --> */}
              <div class="events-scope-strip">
                <span class="events-scope-tag">🎮 Graphics Cards</span>
                <span class="events-scope-tag">⚡ Processors</span>
                <span class="events-scope-tag">💾 Gen5 NVMe</span>
                <span class="events-scope-tag">📺 4K Displays</span>
                <span class="events-scope-tag">⌨️ Keyboards</span>
              </div>

              {/* Live Countdown --> */}
              <div class="events-countdown-box">
                <span class="events-timer-heading">EVENT CLOSES IN:</span>
                <div class="events-timer-row" id="events-countdown-display">
                  <div class="events-time-block"><span>06</span><small>DAYS</small></div>
                  <span class="events-time-sep">:</span>
                  <div class="events-time-block"><span>14</span><small>HRS</small></div>
                  <span class="events-time-sep">:</span>
                  <div class="events-time-block"><span>38</span><small>MIN</small></div>
                  <span class="events-time-sep">:</span>
                  <div class="events-time-block"><span>20</span><small>SEC</small></div>
                </div>
              </div>

              <div class="events-current-actions">
                <a href="#event-featured-products" class="btn btn-lg btn-primary">Shop Event Hardware &darr;</a>
                <a href="products.html?category=all" class="btn btn-lg btn-secondary">Explore All Eligible Items</a>
              </div>
            </div>

            <div class="events-current-visual">
              <div class="events-current-img-frame">
                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900&auto=format&fit=crop&q=80" alt="PC Upgrade Week"/>
                <div class="events-floating-stamp">
                  <strong>⚡ Official Event Partner</strong>
                  <span>ASUS ROG &bull; AMD &bull; Samsung</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 3. FEATURED PRODUCTS IN CURRENT EVENT --> */}
    <section class="home-section" id="event-featured-products" aria-label="Event Featured Hardware">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Featured in PC Upgrade Week</h2>
              <span class="home-section-eyebrow">TOP DISCOUNTS ACTIVE DURING THIS CAMPAIGN</span>
            </div>
            <a href="specials.html" class="home-view-all-link">Browse All Specials &rarr;</a>
          </div>

          <div class="home-product-grid">

            <div class="product-card home-product-card">
              <div class="product-badge-group">
                <span class="badge badge-error">SAVE $100</span>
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
                <div class="product-brand">NVIDIA GeForce</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-1">NVIDIA GeForce RTX 5070 12GB GDDR7</a></h3>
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
                <span class="badge badge-error">SAVE $50</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-2" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-2" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&auto=format&fit=crop&q=80" alt="Ryzen 9" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">AMD Zen 5</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-2">AMD Ryzen™ 9 9950X 16-Core 32-Thread CPU</a></h3>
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
                <span class="badge badge-error">SAVE $60</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-3" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-3" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&auto=format&fit=crop&q=80" alt="Samsung 990 4TB" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">Samsung Storage</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-3">Samsung 990 EVO Plus 4TB PCIe Gen5 SSD</a></h3>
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
                <span class="badge badge-error">SAVE $150</span>
              </div>
              <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-4" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <a href="product-details.html?id=prod-4" class="product-image-container">
                <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80" alt="Clarity OLED" class="product-image" loading="lazy"/>
              </a>
              <div class="product-info">
                <div class="product-brand">ViewMaster Tech</div>
                <h3 class="product-title"><a href="product-details.html?id=prod-4">Clarity Pro 32" 4K UHD 240Hz QD-OLED Monitor</a></h3>
                <div class="product-price-row">
                  <div>
                    <span class="price-current">$849.00</span>
                    <span class="price-original">$999.00</span>
                  </div>
                  <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-4">Add to Cart</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 4. UPCOMING EVENTS (3–6 EVENT CARDS) --> */}
    <section class="home-section" aria-label="Upcoming Shopping Events">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Upcoming Store Events</h2>
              <span class="home-section-eyebrow">MARK YOUR CALENDAR FOR FUTURE PROMOTIONS</span>
            </div>
          </div>

          <div class="events-upcoming-grid">

            <div class="events-upcoming-card">
              <div class="events-upcoming-img">
                <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80" alt="Gaming Weekend"/>
                <span class="events-upcoming-date">SEP 5 – SEP 7</span>
              </div>
              <div class="events-upcoming-body">
                <span class="events-upcoming-badge">COMPETITIVE ESPORTS</span>
                <h3 class="events-upcoming-title">Gaming Weekend Expo</h3>
                <p class="events-upcoming-desc">High-refresh OLED monitors, 8,000 Hz polling gaming mice, and spatial audio headsets at special weekend allocations.</p>
                <button class="btn btn-sm btn-outline event-notify-btn" data-event="Gaming Weekend">Set Reminder</button>
              </div>
            </div>

            <div class="events-upcoming-card">
              <div class="events-upcoming-img">
                <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=80" alt="SSD Week"/>
                <span class="events-upcoming-date">SEP 10 – SEP 16</span>
              </div>
              <div class="events-upcoming-body">
                <span class="events-upcoming-badge">NVMe STORAGE FESTIVAL</span>
                <h3 class="events-upcoming-title">SSD Upgrade Week</h3>
                <p class="events-upcoming-desc">Double storage capacity promotions and direct factory instant rebates across PCIe Gen5 and Gen4 M.2 SSDs.</p>
                <button class="btn btn-sm btn-outline event-notify-btn" data-event="SSD Upgrade Week">Set Reminder</button>
              </div>
            </div>

            <div class="events-upcoming-card">
              <div class="events-upcoming-img">
                <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&auto=format&fit=crop&q=80" alt="Creator Festival"/>
                <span class="events-upcoming-date">SEP 18 – SEP 25</span>
              </div>
              <div class="events-upcoming-body">
                <span class="events-upcoming-badge">STUDIO & PRODUCTIVITY</span>
                <h3 class="events-upcoming-title">Creator Setup Festival</h3>
                <p class="events-upcoming-desc">Color-accurate 4K studio displays, solid hardwood monitor stands, 64GB DDR5 memory kits, and ergonomic desk accessories.</p>
                <button class="btn btn-sm btn-outline event-notify-btn" data-event="Creator Setup Festival">Set Reminder</button>
              </div>
            </div>

            <div class="events-upcoming-card">
              <div class="events-upcoming-img">
                <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80" alt="Keyboard Expo"/>
                <span class="events-upcoming-date">OCT 2 – OCT 6</span>
              </div>
              <div class="events-upcoming-body">
                <span class="events-upcoming-badge">MECHANICAL KEYBOARDS</span>
                <h3 class="events-upcoming-title">Custom Keyboard Showcase</h3>
                <p class="events-upcoming-desc">Exclusive CNC aluminum barebone kits, factory-lubed linear switches, custom aviator cables, and acoustic desk mats.</p>
                <button class="btn btn-sm btn-outline event-notify-btn" data-event="Custom Keyboard Showcase">Set Reminder</button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 5. EVENT TIMELINE / CALENDAR (SIGNATURE SECTION) --> */}
    <section class="home-section" aria-label="Campaign Timeline">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">2026 Event Calendar</h2>
              <span class="home-section-eyebrow">CHRONOLOGICAL EVENT HORIZON</span>
            </div>
          </div>

          <div class="events-timeline-container">
            
            <div class="events-timeline-month">
              <div class="events-month-badge">AUGUST 2026</div>
              <div class="events-timeline-items">
                <div class="events-timeline-row active">
                  <div class="events-row-date">Aug 28 – Sep 5</div>
                  <div class="events-row-dot"></div>
                  <div class="events-row-details">
                    <strong>PC Upgrade Week (LIVE NOW)</strong>
                    <span>Up to 25% off GPUs, CPUs, Gen5 NVMe SSDs & keyboards</span>
                  </div>
                  <span class="badge badge-success">ACTIVE EVENT</span>
                </div>
              </div>
            </div>

            <div class="events-timeline-month">
              <div class="events-month-badge">SEPTEMBER 2026</div>
              <div class="events-timeline-items">
                
                <div class="events-timeline-row">
                  <div class="events-row-date">Sep 5 – Sep 7</div>
                  <div class="events-row-dot"></div>
                  <div class="events-row-details">
                    <strong>Gaming Weekend Expo</strong>
                    <span>High-refresh 240Hz OLEDs and ultralight gaming mice</span>
                  </div>
                  <span class="badge badge-secondary">UPCOMING</span>
                </div>

                <div class="events-timeline-row">
                  <div class="events-row-date">Sep 10 – Sep 16</div>
                  <div class="events-row-dot"></div>
                  <div class="events-row-details">
                    <strong>SSD Upgrade Week</strong>
                    <span>High-capacity 4TB/8TB Gen5 storage discounts</span>
                  </div>
                  <span class="badge badge-secondary">UPCOMING</span>
                </div>

                <div class="events-timeline-row">
                  <div class="events-row-date">Sep 18 – Sep 25</div>
                  <div class="events-row-dot"></div>
                  <div class="events-row-details">
                    <strong>Creator Setup Festival</strong>
                    <span>Color-calibrated 4K displays, DDR5 memory & desk ergonomics</span>
                  </div>
                  <span class="badge badge-secondary">UPCOMING</span>
                </div>

              </div>
            </div>

            <div class="events-timeline-month">
              <div class="events-month-badge">OCTOBER 2026</div>
              <div class="events-timeline-items">
                <div class="events-timeline-row">
                  <div class="events-row-date">Oct 2 – Oct 6</div>
                  <div class="events-row-dot"></div>
                  <div class="events-row-details">
                    <strong>Custom Keyboard Showcase</strong>
                    <span>CNC aluminum boards, artisan switches & coiled cables</span>
                  </div>
                  <span class="badge badge-secondary">PLANNED</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 6. FEATURED PAST EVENTS (HISTORY & ARCHIVE) --> */}
    <section class="home-section" aria-label="Past Events Archive">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Past Events Archive</h2>
              <span class="home-section-eyebrow">PREVIOUS COMMUNITY EXPERIENCES</span>
            </div>
          </div>

          <div class="events-past-grid">
            <div class="events-past-card">
              <div class="events-past-meta">JULY 2026 &bull; CONCLUDED</div>
              <h3 class="events-past-title">Summer Hardware Expo</h3>
              <p class="events-past-desc">1,400+ custom systems built during our mid-year builder rebate promotion.</p>
            </div>
            <div class="events-past-card">
              <div class="events-past-meta">JUNE 2026 &bull; CONCLUDED</div>
              <h3 class="events-past-title">RTX 50-Series Launch Festival</h3>
              <p class="events-past-desc">Official launch celebration with live overclocking demonstrations.</p>
            </div>
            <div class="events-past-card">
              <div class="events-past-meta">MAY 2026 &bull; CONCLUDED</div>
              <h3 class="events-past-title">Creator Workstation Month</h3>
              <p class="events-past-desc">Dedicated studio discounts for 3D animators, video editors, and architects.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* 7. EVENT FAQ & INFORMATION (ACCORDION) --> */}
    <section class="home-section" aria-label="Event Frequently Asked Questions">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Event Information & FAQ</h2>
              <span class="home-section-eyebrow">EVERYTHING YOU NEED TO KNOW ABOUT STORE CAMPAIGNS</span>
            </div>
          </div>

          <div class="events-faq-accordion" id="events-faq-accordion">
            
            <div class="events-faq-item">
              <button class="events-faq-question">
                <span>How do event discounts work at LUMEN?</span>
                <span class="events-faq-icon">+</span>
              </button>
              <div class="events-faq-answer">
                <p>Event discounts are applied automatically at checkout or reflected directly on the product card price tags. No coupon codes are required unless specifically noted in the event terms.</p>
              </div>
            </div>

            <div class="events-faq-item">
              <button class="events-faq-question">
                <span>Can event discounts be combined with customer rewards or promo codes?</span>
                <span class="events-faq-icon">+</span>
              </button>
              <div class="events-faq-answer">
                <p>Yes! Event discounts stack with standard customer loyalty points and manufacturer instant mail-in rebates for maximum savings.</p>
              </div>
            </div>

            <div class="events-faq-item">
              <button class="events-faq-question">
                <span>When does the current PC Upgrade Week event conclude?</span>
                <span class="events-faq-icon">+</span>
              </button>
              <div class="events-faq-answer">
                <p>PC Upgrade Week concludes on September 5, 2026 at 11:59 PM EST, or earlier if factory allocated promotional units sell out.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 8. EVENT ALERTS / NEWSLETTER --> */}
    <section class="home-section" aria-label="Event Alerts Subscription">
      <div class="container">
        <div class="events-alert-card">
          <div class="events-alert-content">
            <span class="events-alert-badge">🔔 NEVER MISS A PROMOTION</span>
            <h2 class="events-alert-title">Don't Miss the Next Hardware Event</h2>
            <p class="events-alert-desc">Get priority early-access invitations and limited allocation alerts before public storewide announcements.</p>
          </div>
          <form class="events-alert-form" id="events-subscribe-form" onsubmit="event.preventDefault();">
            <input type="email" class="events-alert-input" placeholder="Enter your email address..." required id="events-email-input"/>
            <button type="submit" class="btn btn-primary" id="events-submit-btn">Notify Me</button>
          </form>
        </div>
      </div>
    </section>

  </main>



        </div>
    );
};

export default Events;