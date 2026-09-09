import React from 'react';
import './CheckOutReview.css';
import { Link } from 'react-router-dom';

const CheckOutReview = () => {
    return (
  <main className="checkout-main-content">
    <div className="container">

      {/* 4-STEP CHECKOUT PROGRESS BAR (STEP 02 ACTIVE) */}
      <div className="checkout-progress-bar">
        <div className="checkout-progress-step completed" id="prog-step-1">
          <div className="checkout-step-circle">✓</div>
          <span>Delivery</span>
        </div>
        <div className="checkout-progress-line completed"></div>

        <div className="checkout-progress-step active" id="prog-step-2">
          <div className="checkout-step-circle">02</div>
          <span>Review Order</span>
        </div>
        <div className="checkout-progress-line"></div>

        <div className="checkout-progress-step" id="prog-step-3">
          <div className="checkout-step-circle">03</div>
          <span>Payment</span>
        </div>
        <div className="checkout-progress-line"></div>

        <div className="checkout-progress-step" id="prog-step-4">
          <div className="checkout-step-circle">04</div>
          <span>Confirmation</span>
        </div>
      </div>

      {/* 2-Column Review Layout */}
      <div className="checkout-layout-grid">

        {/* LEFT COLUMN: ORDER REVIEW */}
        <div className="checkout-steps-col">

          <section className="checkout-card-section">
            <div className="checkout-section-title-row">
              <div className="checkout-step-indicator">2</div>
              <div>
                <h1 className="checkout-section-heading">Review Your Hardware Order</h1>
                <span className="checkout-section-hint">Verify your hardware products, delivery destination, and payment preference</span>
              </div>
            </div>

            {/* 1. Purchased Hardware Products */}
            <h3 className="checkout-subheading" style={{ marginTop: 'var(--space-4)' }}>Purchased Hardware Components</h3>
            <div className="checkout-review-items" id="checkout-review-items-container">
              {/* Populated via script or static fallback */}
              <div className="checkout-review-item-row">
                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&auto=format&fit=crop&q=80" alt="RTX 5080" />
                <div className="checkout-review-item-body">
                  <strong>ASUS ROG Strix GeForce RTX 5080 16GB GDDR7</strong>
                  <small>16GB GDDR7 &bull; DLSS 4.0 &bull; 3-Year Warranty</small>
                  <div className="checkout-review-qty-price">
                    <span>Quantity: <strong>1</strong></span>
                    <span>Unit Price: <strong>$999.00</strong></span>
                  </div>
                </div>
                <strong className="checkout-review-item-total">$999.00</strong>
              </div>

              <div className="checkout-review-item-row">
                <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&auto=format&fit=crop&q=80" alt="Samsung 990 EVO Plus SSD" />
                <div className="checkout-review-item-body">
                  <strong>Samsung 990 EVO Plus 4TB PCIe Gen5 NVMe M.2 SSD</strong>
                  <small>14,500 MB/s &bull; 4TB Capacity &bull; 5-Year Warranty</small>
                  <div className="checkout-review-qty-price">
                    <span>Quantity: <strong>1</strong></span>
                    <span>Unit Price: <strong>$289.00</strong></span>
                  </div>
                </div>
                <strong className="checkout-review-item-total">$289.00</strong>
              </div>

              <div className="checkout-review-item-row">
                <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&auto=format&fit=crop&q=80" alt="Apex Pro Keyboard" />
                <div className="checkout-review-item-body">
                  <strong>Keychronix Apex Pro Tri-Mode Mechanical Wireless Keyboard</strong>
                  <small>CNC Aluminum &bull; Gasket Mount &bull; 2-Year Warranty</small>
                  <div className="checkout-review-qty-price">
                    <span>Quantity: <strong>1</strong></span>
                    <span>Unit Price: <strong>$183.20</strong></span>
                  </div>
                </div>
                <strong className="checkout-review-item-total">$183.20</strong>
              </div>
            </div>

            {/* 2. Snapshots Summary Cards */}
            <div className="checkout-review-snapshots" style={{ marginTop: 'var(--space-6)' }}>
              
              <div className="checkout-review-card">
                <div className="checkout-review-card-header">
                  <strong>📍 Shipping Destination</strong>
                  <a href="checkout-delivery.html" className="checkout-edit-step-btn">Edit</a>
                </div>
                <p id="rev-dest-text">Alexander Rahman &bull; 742 Evergreen Terrace, Apt 4B, San Francisco, CA 94107</p>
                <small style={{ color: 'var(--color-text-muted)' }}>+1 (555) 234-5678</small>
              </div>

              <div className="checkout-review-card">
                <div className="checkout-review-card-header">
                  <strong>🚚 Delivery Speed</strong>
                  <a href="checkout-delivery.html" className="checkout-edit-step-btn">Change</a>
                </div>
                <p id="rev-speed-text">Standard Carbon-Neutral Delivery</p>
                <small style={{ color: 'var(--color-success)', fontWeight: 700 }}>Estimated: Sep 2 – Sep 4, 2026</small>
              </div>

              <div className="checkout-review-card">
                <div className="checkout-review-card-header">
                  <strong>💳 Payment Preference</strong>
                  <a href="checkout-payment.html" className="checkout-edit-step-btn">Change</a>
                </div>
                <p id="rev-pay-text">Credit / Debit Card</p>
                <small style={{ color: 'var(--color-text-muted)' }}>Details entered in Step 3</small>
              </div>

            </div>

            {/* 3. Agreement Checkbox */}
            <div className="checkout-checkbox-row" style={{ marginTop: 'var(--space-6)', padding: 'var(--space-4)', background: 'var(--color-surface-subtle)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
              <label className="checkbox-group">
                <input type="checkbox" id="terms-agree-checkbox" defaultChecked />
                <span style={{ fontSize: '0.8125rem' }}>I agree to the LUMEN Hardware <a href="about.html" style={{ color: 'var(--color-accent)', fontWeight: 700 }}>Terms of Sale</a>, 30-Day Return Policy, and factory warranty conditions.</span>
              </label>
            </div>

            {/* Step Actions */}
            <div className="checkout-step-footer flex-between" style={{ marginTop: 'var(--space-6)' }}>
              <a href="checkout-delivery.html" className="btn btn-outline">&larr; Back to Delivery</a>
              <Link to='/product-payment' className="btn btn-lg btn-primary" id="btn-continue-payment">
                <span>Continue to Payment &rarr;</span>
              </Link>
            </div>

          </section>

        </div>

        {/* RIGHT COLUMN: STICKY ORDER PRICING SUMMARY */}
        <aside className="checkout-summary-col" aria-label="Order Pricing Summary">
          <div className="checkout-summary-card">
            
            <h3 className="checkout-summary-title">Price Summary</h3>
            <span className="checkout-summary-sub" id="checkout-flow-label">Cart Flow (3 Items)</span>

            {/* Promo Code Box */}
            <div className="checkout-promo-box">
              <input type="text" id="chk-coupon-input" placeholder="Coupon Code (e.g. LUMEN10)" className="checkout-coupon-input" />
              <button type="button" id="chk-apply-coupon-btn" className="btn btn-sm btn-secondary">Apply</button>
            </div>

            <hr className="divider" style={{ marginBlock: 'var(--space-4)' }} />

            {/* Pricing Breakdown */}
            <div className="checkout-pricing-table">
              <div className="checkout-price-row">
                <span>Items Subtotal:</span>
                <strong id="chk-subtotal-val">$1,471.20</strong>
              </div>
              <div className="checkout-price-row" id="chk-discount-row" style={{ display: 'none', color: 'var(--color-success)' }}>
                <span>Promotion Discount:</span>
                <strong id="chk-discount-val">-$0.00</strong>
              </div>
              <div className="checkout-price-row">
                <span>Delivery / Shipping:</span>
                <strong id="chk-shipping-val">FREE</strong>
              </div>
              <div className="checkout-price-row">
                <span>Estimated Tax (8%):</span>
                <strong id="chk-tax-val">$117.70</strong>
              </div>
              
              <hr className="divider" style={{ marginBlock: 'var(--space-3)' }} />

              <div className="checkout-price-total-row">
                <span>Grand Total:</span>
                <strong className="checkout-grand-total" id="chk-grand-total-val">$1,588.90</strong>
              </div>
            </div>

            <div className="checkout-summary-guarantees" style={{ marginTop: 'var(--space-5)' }}>
              <div className="chk-guarantee-item">✓ 100% Genuine Hardware with Factory Seal</div>
              <div className="chk-guarantee-item">✓ Full 3-Year Official Manufacturer Warranty</div>
              <div className="chk-guarantee-item">✓ 30-Day Money-Back No-Hassle Returns</div>
            </div>

          </div>
        </aside>

      </div>

    </div>
  </main>
    );
};

export default CheckOutReview;