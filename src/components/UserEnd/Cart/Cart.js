import React from 'react';
import './Cart.css';

const Cart = () => {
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
            <li aria-current="page">Shopping Cart</li>
          </ol>
        </nav>
      </div>
    </div>

    {/* Main Cart Section --> */}
    <section class="cart-main-section">
      <div class="container">
        
        {/* Free Shipping Progress Meter --> */}
        <div class="cart-shipping-meter-card">
          <div class="cart-meter-icon">🚚</div>
          <div class="cart-meter-content">
            <div class="cart-meter-text">
              <strong>Congratulations! You have unlocked FREE Express Tracked Shipping</strong> (Orders over $50)
            </div>
            <div class="cart-meter-bar-track">
              <div class="cart-meter-bar-fill" style={{width: '100%'}}></div>
            </div>
          </div>
        </div>

        <div class="cart-layout" id="cart-main-layout">
          
          {/* LEFT COLUMN: CART ITEMS LIST --> */}
          <div class="cart-items-col">
            
            <div class="cart-items-header">
              <h1 class="cart-items-title">Shopping Cart (3 items)</h1>
              <span class="cart-header-dispatch">All items allocated in warehouse</span>
            </div>

            <div class="cart-items-list" id="cart-items-list">
              
              {/* ITEM 1: RTX 5080 --> */}
              <div class="cart-item-row" data-id="prod-1" data-price="999.00">
                <div class="cart-item-img">
                  <a href="product-details.html?id=prod-1">
                    <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&auto=format&fit=crop&q=80" alt="ASUS ROG Strix RTX 5080"/>
                  </a>
                </div>

                <div class="cart-item-details">
                  <div class="cart-item-brand">ASUS ROG &bull; NVIDIA</div>
                  <h2 class="cart-item-title"><a href="product-details.html?id=prod-1">ASUS ROG Strix GeForce RTX 5080 16GB GDDR7</a></h2>
                  <div class="cart-item-specs">
                    <span>16GB GDDR7</span>
                    <span>PCIe 5.0</span>
                    <span>OC Stealth Black</span>
                  </div>
                  <div class="cart-stock-alert in-stock">✓ In Stock &bull; 3-Year Warranty</div>

                  <div class="cart-item-actions-mobile">
                    <button class="cart-action-link remove-btn" title="Remove item">Remove</button>
                    <span class="cart-action-sep">&bull;</span>
                    <button class="cart-action-link save-wishlist-btn" title="Save to wishlist">Move to Wishlist</button>
                  </div>
                </div>

                <div class="cart-item-quantity">
                  <div class="details-quantity-control">
                    <button class="details-qty-btn cart-qty-minus">&minus;</button>
                    <input type="number" class="cart-qty-input" value="1" min="1" max="5" aria-label="Item quantity"/>
                    <button class="details-qty-btn cart-qty-plus">&plus;</button>
                  </div>
                </div>

                <div class="cart-item-price-col">
                  <div class="cart-item-price">$999.00</div>
                  <div class="cart-item-unit-price">$999.00 each</div>
                  <button class="cart-action-link remove-btn desktop-only" style={{marginTop: '8px'}}>Remove</button>
                </div>
              </div>

              {/* ITEM 2: Samsung 990 EVO Plus SSD --> */}
              <div class="cart-item-row" data-id="prod-3" data-price="289.00">
                <div class="cart-item-img">
                  <a href="product-details.html?id=prod-3">
                    <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&auto=format&fit=crop&q=80" alt="Samsung 990 EVO Plus Gen5 SSD"/>
                  </a>
                </div>

                <div class="cart-item-details">
                  <div class="cart-item-brand">Samsung V-NAND</div>
                  <h2 class="cart-item-title"><a href="product-details.html?id=prod-3">Samsung 990 EVO Plus 4TB PCIe Gen5 NVMe M.2 SSD</a></h2>
                  <div class="cart-item-specs">
                    <span>14,500 MB/s</span>
                    <span>4TB Capacity</span>
                    <span>M.2 2280</span>
                  </div>
                  <div class="cart-stock-alert in-stock">✓ In Stock &bull; 5-Year Warranty</div>

                  <div class="cart-item-actions-mobile">
                    <button class="cart-action-link remove-btn">Remove</button>
                    <span class="cart-action-sep">&bull;</span>
                    <button class="cart-action-link save-wishlist-btn">Move to Wishlist</button>
                  </div>
                </div>

                <div class="cart-item-quantity">
                  <div class="details-quantity-control">
                    <button class="details-qty-btn cart-qty-minus">&minus;</button>
                    <input type="number" class="cart-qty-input" value="1" min="1" max="5" aria-label="Item quantity"/>
                    <button class="details-qty-btn cart-qty-plus">&plus;</button>
                  </div>
                </div>

                <div class="cart-item-price-col">
                  <div class="cart-item-price">$289.00</div>
                  <div class="cart-item-unit-price">$289.00 each</div>
                  <button class="cart-action-link remove-btn desktop-only" style={{marginTop: '8px'}}>Remove</button>
                </div>
              </div>

              {/* ITEM 3: Apex Pro Keyboard --> */}
              <div class="cart-item-row" data-id="prod-1" data-price="183.20">
                <div class="cart-item-img">
                  <a href="product-details.html?id=prod-1">
                    <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&auto=format&fit=crop&q=80" alt="Apex Pro Mechanical Keyboard"/>
                  </a>
                </div>

                <div class="cart-item-details">
                  <div class="cart-item-brand">Keychronix</div>
                  <h2 class="cart-item-title"><a href="product-details.html?id=prod-1">Apex Pro Tri-Mode Mechanical Wireless Keyboard</a></h2>
                  <div class="cart-item-specs">
                    <span>Gasket Mount</span>
                    <span>CNC Aluminum</span>
                    <span>RGB Backlit</span>
                  </div>
                  <div class="cart-stock-alert low-stock">⚠ Only 4 left in warehouse</div>

                  <div class="cart-item-actions-mobile">
                    <button class="cart-action-link remove-btn">Remove</button>
                    <span class="cart-action-sep">&bull;</span>
                    <button class="cart-action-link save-wishlist-btn">Move to Wishlist</button>
                  </div>
                </div>

                <div class="cart-item-quantity">
                  <div class="details-quantity-control">
                    <button class="details-qty-btn cart-qty-minus">&minus;</button>
                    <input type="number" class="cart-qty-input" value="1" min="1" max="5" aria-label="Item quantity"/>
                    <button class="details-qty-btn cart-qty-plus">&plus;</button>
                  </div>
                </div>

                <div class="cart-item-price-col">
                  <div class="cart-item-price">$183.20</div>
                  <div class="cart-item-unit-price">$183.20 each</div>
                  <button class="cart-action-link remove-btn desktop-only" style={{marginTop: '8px'}}>Remove</button>
                </div>
              </div>

            </div>

            {/* Bottom Navigation Actions --> */}
            <div class="cart-nav-actions">
              <a href="products.html" class="cart-continue-link">&larr; Continue Shopping Hardware</a>
              <button class="cart-clear-btn" id="cart-clear-all-btn">Clear Cart</button>
            </div>

          </div>

          {/* RIGHT COLUMN: ORDER SUMMARY & CHECKOUT --> */}
          <div class="cart-summary-col">
            
            <div class="cart-summary-card">
              <h2 class="cart-summary-title">Order Summary</h2>

              {/* Coupon Promo Code Box --> */}
              <div class="cart-coupon-box">
                <div class="cart-coupon-input-group">
                  <input type="text" class="input input-sm" id="cart-coupon-input" placeholder="Enter coupon code (e.g. RTX5080)" aria-label="Promo code"/>
                  <button class="btn btn-sm btn-primary" id="cart-coupon-apply-btn">Apply</button>
                </div>
                <div class="cart-coupon-success-msg" id="cart-coupon-msg" style={{display: 'none'}}>
                  ✓ Coupon <strong>RTX5080</strong> applied (-$200.00)
                </div>
              </div>

              {/* Price Breakdown --> */}
              <div class="cart-summary-breakdown">
                <div class="cart-breakdown-row">
                  <span>Hardware Subtotal:</span>
                  <strong id="cart-subtotal-val">$1,471.20</strong>
                </div>
                <div class="cart-breakdown-row">
                  <span>Promotional Discount:</span>
                  <span class="cart-discount-val" id="cart-discount-val">-$200.00</span>
                </div>
                <div class="cart-breakdown-row">
                  <span>Estimated Shipping:</span>
                  <span class="cart-free-shipping">FREE (Express Tracked)</span>
                </div>
                <div class="cart-breakdown-row">
                  <span>Estimated Sales Tax (6%):</span>
                  <span id="cart-tax-val">$76.27</span>
                </div>

                <hr class="divider" style={{marginBlock: 'var(--space-4)'}}/>

                <div class="cart-total-row">
                  <span>Estimated Total:</span>
                  <strong class="cart-total-amount" id="cart-total-val">$1,347.47</strong>
                </div>
              </div>

              {/* Primary Checkout CTA --> */}
              <a href="checkout-delivery.html" class="btn btn-lg btn-primary btn-block cart-checkout-btn">
                <span>Proceed to Secure Checkout &rarr;</span>
              </a>

              {/* Trust Badges Under Summary --> */}
              <div class="cart-trust-badges">
                <div class="cart-trust-item">🔒 256-Bit SSL Encrypted Checkout</div>
                <div class="cart-trust-item">🛡️ 30-Day Money-Back Guarantee</div>
                <div class="cart-trust-item">📜 Official Manufacturer Warranty</div>
              </div>

            </div>

          </div>

        </div>

        {/* EMPTY CART STATE (Hidden by default, revealed if 0 items) --> */}
        <div class="catalog-state-box cart-empty-state" id="cart-empty-box" style={{display: 'none'}}>
          <div class="catalog-state-icon">🛒</div>
          <h3 class="catalog-state-title">Your Shopping Cart is Empty</h3>
          <p class="catalog-state-desc">Looks like you haven't added any PC components or peripherals to your cart yet.</p>
          <div class="flex gap-3 justify-center" style={{marginTop: 'var(--space-4)'}}>
            <a href="products.html" class="btn btn-primary">Browse Hardware Catalog</a>
            <a href="specials.html" class="btn btn-secondary">Explore Flash Deals</a>
          </div>
        </div>

      </div>
    </section>

    {/* Complete Your Battlestation Hardware Cross-Sells --> */}
    <section class="home-section home-section-subtle" aria-label="Cart Recommendations">
      <div class="container">
        <div class="home-section-header">
          <div>
            <span class="home-section-eyebrow">COMPLETE YOUR SETUP</span>
            <h2 class="home-section-title">Recommended Accessories For Your Order</h2>
          </div>
        </div>

        <div class="home-product-grid">
          <div class="product-card home-product-card">
            <a href="product-details.html?id=prod-7" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80" alt="Custom Aviator Cable" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">LUMEN Craft</div>
              <h3 class="product-title"><a href="product-details.html?id=prod-7">Custom GX16 Aviator USB-C Fast Charge Cable</a></h3>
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
            <a href="product-details.html?id=prod-5" class="product-image-container">
              <img src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80" alt="Walnut Monitor Stand" class="product-image" loading="lazy"/>
            </a>
            <div class="product-info">
              <div class="product-brand">TimberCraft</div>
              <h3 class="product-title"><a href="product-details.html?id=prod-5">Solid American Walnut Dual-Monitor Desk Shelf</a></h3>
              <div class="product-price-row">
                <span class="price-current">$139.00</span>
                <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-5">Add to Cart</button>
              </div>
            </div>
          </div>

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
        </div>

      </div>
    </section>

  </main>




        </div>
    );
};

export default Cart;