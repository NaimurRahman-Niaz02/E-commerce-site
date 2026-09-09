import React from 'react';
import './WishList.css';

const WishList = () => {
    return (
        <div>
  <main>
    
    {/* Breadcrumb --> */}
    <div class="catalog-breadcrumb-wrapper">
      <div class="container">
        <nav class="catalog-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="../index.html">Home</a></li>
            <li class="catalog-sep">/</li>
            <li aria-current="page">My Wishlist</li>
          </ol>
        </nav>
      </div>
    </div>

    {/* Wishlist Main Content --> */}
    <section class="wishlist-main-section">
      <div class="container">
        
        <div class="wishlist-header-row">
          <div>
            <h1 class="wishlist-page-title">My Saved Hardware</h1>
            <p class="wishlist-subtitle" id="wishlist-count-desc">6 items saved for later &bull; Tracking real-time price drops</p>
          </div>

          <div class="wishlist-actions-group">
            <button class="btn btn-primary" id="move-all-cart-btn">Move Available to Cart</button>
            <button class="btn btn-secondary" id="clear-wishlist-btn">Clear All</button>
          </div>
        </div>

        {/* Wishlist Product Grid (6 Rich Hardware Cards with Price Drop Callouts) --> */}
        <div class="home-product-grid wishlist-product-grid" id="wishlist-items-container">
          
          {/* ITEM 1: RTX 5080 --> */}
          <article class="product-card home-product-card wishlist-card">
            <button class="wishlist-remove-btn" title="Remove from wishlist" aria-label="Remove item">&times;</button>
            <div class="product-badge-group">
              <span class="badge badge-success">PRICE DROPPED $200</span>
            </div>
            <a href="product-details.html?id=prod-1" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80" alt="ASUS ROG Strix RTX 5080" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">ASUS ROG</div>
              <h2 class="product-title"><a href="product-details.html?id=prod-1">ASUS ROG Strix GeForce RTX 5080 16GB GDDR7</a></h2>
              <div class="wishlist-price-drop-alert">⚡ Lowest price in 30 days</div>
              <div class="product-price-row">
                <div>
                  <span class="price-current">$999.00</span>
                  <span class="price-original">$1,199.00</span>
                </div>
                <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to Cart</button>
              </div>
            </div>
          </article>

          {/* ITEM 2: Ryzen 9 9950X --> */}
          <article class="product-card home-product-card wishlist-card">
            <button class="wishlist-remove-btn" title="Remove from wishlist" aria-label="Remove item">&times;</button>
            <div class="product-badge-group">
              <span class="badge badge-info">FREE NVMe BUNDLE</span>
            </div>
            <a href="product-details.html?id=prod-2" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&auto=format&fit=crop&q=80" alt="AMD Ryzen 9 9950X" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">AMD</div>
              <h2 class="product-title"><a href="product-details.html?id=prod-2">AMD Ryzen™ 9 9950X 16-Core AM5 Processor</a></h2>
              <div class="wishlist-price-drop-alert">✓ Includes Free 1TB NVMe with Mobo</div>
              <div class="product-price-row">
                <div>
                  <span class="price-current">$599.00</span>
                  <span class="price-original">$649.00</span>
                </div>
                <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-2">Add to Cart</button>
              </div>
            </div>
          </article>

          {/* ITEM 3: Clarity 27 4K Display --> */}
          <article class="product-card home-product-card wishlist-card">
            <button class="wishlist-remove-btn" title="Remove from wishlist" aria-label="Remove item">&times;</button>
            <div class="product-badge-group">
              <span class="badge badge-error">-18% OFF</span>
            </div>
            <a href="product-details.html?id=prod-4" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80" alt="Clarity 27 4K Studio Display" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">ViewMaster Tech</div>
              <h2 class="product-title"><a href="product-details.html?id=prod-4">Clarity 27" 4K UHD 90W USB-C Display</a></h2>
              <div class="wishlist-price-drop-alert">⚡ Free Walnut Stand Included</div>
              <div class="product-price-row">
                <div>
                  <span class="price-current">$549.00</span>
                  <span class="price-original">$649.00</span>
                </div>
                <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-4">Add to Cart</button>
              </div>
            </div>
          </article>

          {/* ITEM 4: Samsung 990 EVO Plus SSD --> */}
          <article class="product-card home-product-card wishlist-card">
            <button class="wishlist-remove-btn" title="Remove from wishlist" aria-label="Remove item">&times;</button>
            <div class="product-badge-group">
              <span class="badge badge-accent">GEN 5 NVMe</span>
            </div>
            <a href="product-details.html?id=prod-3" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&auto=format&fit=crop&q=80" alt="Samsung 990 EVO Plus Gen5 SSD" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">Samsung V-NAND</div>
              <h2 class="product-title"><a href="product-details.html?id=prod-3">Samsung 990 EVO Plus 4TB PCIe Gen5 SSD</a></h2>
              <div class="wishlist-price-drop-alert">⚡ Instant $60 Rebate active</div>
              <div class="product-price-row">
                <div>
                  <span class="price-current">$289.00</span>
                  <span class="price-original">$349.00</span>
                </div>
                <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-3">Add to Cart</button>
              </div>
            </div>
          </article>

          {/* ITEM 5: Apex Pro Keyboard --> */}
          <article class="product-card home-product-card wishlist-card">
            <button class="wishlist-remove-btn" title="Remove from wishlist" aria-label="Remove item">&times;</button>
            <div class="product-badge-group">
              <span class="badge badge-error">-20% OFF</span>
            </div>
            <a href="product-details.html?id=prod-1" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80" alt="Apex Pro Mechanical Keyboard" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">Keychronix</div>
              <h2 class="product-title"><a href="product-details.html?id=prod-1">Apex Pro Solid CNC Aluminum Wireless Keyboard</a></h2>
              <div class="wishlist-price-drop-alert">⚡ In Stock (Ready to dispatch)</div>
              <div class="product-price-row">
                <div>
                  <span class="price-current">$183.20</span>
                  <span class="price-original">$229.00</span>
                </div>
                <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to Cart</button>
              </div>
            </div>
          </article>

          {/* ITEM 6: Aerox 59g Mouse --> */}
          <article class="product-card home-product-card wishlist-card">
            <button class="wishlist-remove-btn" title="Remove from wishlist" aria-label="Remove item">&times;</button>
            <div class="product-badge-group">
              <span class="badge badge-success">59 GRAMS</span>
            </div>
            <a href="product-details.html?id=prod-8" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80" alt="Aerox 59g Gaming Mouse" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">AeroTech</div>
              <h2 class="product-title"><a href="product-details.html?id=prod-8">Aerox 59g Ultralight 26K DPI Optical Mouse</a></h2>
              <div class="wishlist-price-drop-alert">⚡ Only 4 units left</div>
              <div class="product-price-row">
                <div>
                  <span class="price-current">$79.00</span>
                  <span class="price-original">$99.00</span>
                </div>
                <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-8">Add to Cart</button>
              </div>
            </div>
          </article>

        </div>

        {/* EMPTY WISHLIST STATE (Hidden by default, revealed if 0 items) --> */}
        <div class="catalog-state-box wishlist-empty-state" id="wishlist-empty-box" style={{display: 'none'}}>
          <div class="catalog-state-icon">💙</div>
          <h3 class="catalog-state-title">Your Wishlist is Empty</h3>
          <p class="catalog-state-desc">You haven't saved any hardware yet. Click the heart icon on any product in the catalog or offers page to track price drops.</p>
          <a href="products.html" class="btn btn-primary">Explore Hardware Catalog</a>
        </div>

      </div>
    </section>

    {/* Trending Hardware Recommendations --> */}
    {/* <section class="home-section home-section-subtle" aria-label="Trending Hardware">
      <div class="container">
        <div class="home-section-header">
          <div>
            <span class="home-section-eyebrow">POPULAR HARDWARE</span>
            <h2 class="home-section-title">Trending This Week</h2>
          </div>
          <a href="products.html" class="home-view-all-link">Browse Full Store &rarr;</a>
        </div>
        <div class="home-product-grid">
          <div class="product-card home-product-card">
            <a href="product-details.html?id=prod-10" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80" alt="ASUS ROG Thor PSU" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">ASUS ROG</div>
              <h3 class="product-title"><a href="product-details.html?id=prod-10">ASUS ROG Thor 1000W Platinum II ATX 3.1 PSU</a></h3>
              <div class="product-price-row">
                <span class="price-current">$329.00</span>
                <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-10">Add to Cart</button>
              </div>
            </div>
          </div>
          <div class="product-card home-product-card">
            <a href="product-details.html?id=prod-7" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80" alt="Custom Aviator Cable" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">LUMEN Craft</div>
              <h3 class="product-title"><a href="product-details.html?id=prod-7">Custom Double-Sleeved GX16 Aviator Cable</a></h3>
              <div class="product-price-row">
                <span class="price-current">$34.00</span>
                <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-7">Add to Cart</button>
              </div>
            </div>
          </div>
          <div class="product-card home-product-card">
            <a href="product-details.html?id=prod-6" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80" alt="Merino Wool Desk Mat" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">NordicCraft</div>
              <h3 class="product-title"><a href="product-details.html?id=prod-6">Merino Wool Acoustic XXL Desk Pad</a></h3>
              <div class="product-price-row">
                <span class="price-current">$45.00</span>
                <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-6">Add to Cart</button>
              </div>
            </div>
          </div>
          <div class="product-card home-product-card">
            <a href="product-details.html?id=prod-11" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&auto=format&fit=crop&q=80" alt="NZXT Kraken Elite 360" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">NZXT</div>
              <h3 class="product-title"><a href="product-details.html?id=prod-11">NZXT Kraken Elite 360 RGB AIO Liquid Cooler</a></h3>
              <div class="product-price-row">
                <span class="price-current">$279.00</span>
                <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-11">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section> */}

  </main>




        </div>
    );
};

export default WishList;