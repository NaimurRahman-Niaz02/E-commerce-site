import React from 'react';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
    return (
  <main className="confirmation-main-content">
    <div className="container">
      
      {/* 4-STEP CHECKOUT PROGRESS BAR (ALL COMPLETED) */}
      <div className="checkout-progress-bar">
        <div className="checkout-progress-step completed" id="prog-step-1">
          <div className="checkout-step-circle">✓</div>
          <span>Delivery</span>
        </div>
        <div className="checkout-progress-line completed"></div>

        <div className="checkout-progress-step completed" id="prog-step-2">
          <div className="checkout-step-circle">✓</div>
          <span>Review Order</span>
        </div>
        <div className="checkout-progress-line completed"></div>

        <div className="checkout-progress-step completed" id="prog-step-3">
          <div className="checkout-step-circle">✓</div>
          <span>Payment</span>
        </div>
        <div className="checkout-progress-line completed"></div>

        <div className="checkout-progress-step completed active" id="prog-step-4">
          <div className="checkout-step-circle">✓</div>
          <span>Confirmation</span>
        </div>
      </div>

      <div className="confirmation-card-box">
        
        {/* Header Celebration Badge */}
        <div className="confirmation-hero-center">
          <div className="confirmation-check-icon">✓</div>
          <span className="badge badge-success" style={{ fontSize: '0.8125rem', padding: '4px 14px' }}>ORDER RECORDED &bull; PAYMENT CONFIRMED</span>
          <h1 className="confirmation-title">Thank You, Alexander! Your Order is Confirmed.</h1>
          <p className="confirmation-subtitle">
            We've received your order and dispatched an itemized confirmation receipt to <strong>alex.rahman@example.com</strong>.
          </p>

          <div className="confirmation-order-tag-strip">
            <div className="confirmation-tag-item">
              <small>ORDER NUMBER</small>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <strong id="conf-order-id">ORD-20260829-1024</strong>
                <button type="button" className="btn btn-xs btn-outline" id="btn-copy-order-num" title="Copy Order Number">Copy</button>
              </div>
            </div>
            <div className="confirmation-tag-sep">|</div>
            <div className="confirmation-tag-item">
              <small>ESTIMATED DELIVERY</small>
              <strong>September 2 – 4, 2026</strong>
            </div>
            <div className="confirmation-tag-sep">|</div>
            <div className="confirmation-tag-item">
              <small>PAYMENT STATUS</small>
              <strong style={{ color: 'var(--color-success)' }}>PAID ($1,588.90)</strong>
            </div>
          </div>
        </div>

        {/* 4-Stage Fulfillment Timeline */}
        <div className="confirmation-timeline-card">
          <h3 className="confirmation-section-heading">Fulfillment Progress</h3>
          
          <div className="confirmation-timeline-steps">
            <div className="conf-step completed">
              <div className="conf-step-circle">✓</div>
              <strong>Order Placed</strong>
              <small>Aug 29, 12:15 PM</small>
            </div>
            <div className="conf-timeline-bar completed"></div>

            <div className="conf-step active">
              <div className="conf-step-circle">2</div>
              <strong>Warehouse Allocation</strong>
              <small>In Progress</small>
            </div>
            <div className="conf-timeline-bar"></div>

            <div className="conf-step">
              <div className="conf-step-circle">3</div>
              <strong>FedEx Express Air</strong>
              <small>Pending Carrier</small>
            </div>
            <div className="conf-timeline-bar"></div>

            <div className="conf-step">
              <div className="conf-step-circle">4</div>
              <strong>Delivered</strong>
              <small>Expected Sep 2</small>
            </div>
          </div>
        </div>

        {/* 2-Column Details Summary */}
        <div className="confirmation-details-grid">
          
          {/* Shipping & Delivery Snapshot */}
          <div className="confirmation-info-block">
            <h3 className="confirmation-subheading">Shipping & Delivery Destination</h3>
            <p><strong>Alexander Rahman</strong></p>
            <p>742 Evergreen Terrace, Apt 4B</p>
            <p>San Francisco, CA 94107, United States</p>
            <p className="conf-info-phone">Phone: +1 (555) 234-5678</p>

            <hr className="divider" style={{ marginBlock: 'var(--space-3)' }} />

            <h3 className="confirmation-subheading">Shipping Method</h3>
            <p>Standard Carbon-Neutral Delivery (3–5 Business Days)</p>
            <small className="conf-carrier-info">Carrier: FedEx Ground &bull; Insured Anti-Static Box</small>
          </div>

          {/* Payment & Price Summary */}
          <div className="confirmation-info-block">
            <h3 className="confirmation-subheading">Payment Information</h3>
            <p><strong>Credit Card ending in •••• 4242</strong></p>
            <p>Billing Address: Same as Shipping</p>
            <small style={{ color: 'var(--color-text-muted)' }}>Transaction Ref: TXN-89421098 &bull; Authenticated via 3D Secure</small>

            <hr className="divider" style={{ marginBlock: 'var(--space-3)' }} />

            <h3 className="confirmation-subheading">Order Price Summary</h3>
            <div className="conf-price-row"><span>Items Subtotal:</span><strong>$1,471.20</strong></div>
            <div className="conf-price-row"><span>Delivery:</span><strong>FREE</strong></div>
            <div className="conf-price-row"><span>Estimated Tax:</span><strong>$117.70</strong></div>
            <div className="conf-price-total"><span>Grand Total:</span><strong>$1,588.90</strong></div>
          </div>

        </div>

        {/* Ordered Items Snapshot */}
        <div className="confirmation-items-card">
          <h3 className="confirmation-section-heading">Ordered Components (3 Items)</h3>

          <div className="confirmation-items-list">
            
            <div className="conf-item-row">
              <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&auto=format&fit=crop&q=80" alt="RTX 5080" />
              <div className="conf-item-details">
                <strong>ASUS ROG Strix GeForce RTX 5080 16GB GDDR7</strong>
                <small>Graphics Cards &bull; 16GB GDDR7 &bull; DLSS 4.0</small>
                <div className="conf-item-warranty">🛡️ 3-Year Official Manufacturer Warranty</div>
              </div>
              <div className="conf-item-qty">Qty: <strong>1</strong></div>
              <strong className="conf-item-price">$999.00</strong>
            </div>

            <div className="conf-item-row">
              <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&auto=format&fit=crop&q=80" alt="Samsung 990 EVO Plus SSD" />
              <div className="conf-item-details">
                <strong>Samsung 990 EVO Plus 4TB PCIe Gen5 NVMe M.2 SSD</strong>
                <small>Storage &bull; 14,500 MB/s &bull; 4TB Capacity</small>
                <div className="conf-item-warranty">🛡️ 5-Year Official Manufacturer Warranty</div>
              </div>
              <div className="conf-item-qty">Qty: <strong>1</strong></div>
              <strong className="conf-item-price">$289.00</strong>
            </div>

            <div className="conf-item-row">
              <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&auto=format&fit=crop&q=80" alt="Apex Pro Keyboard" />
              <div className="conf-item-details">
                <strong>Keychronix Apex Pro Tri-Mode Mechanical Wireless Keyboard</strong>
                <small>Peripherals &bull; CNC Aluminum &bull; Gasket Mount</small>
                <div className="conf-item-warranty">🛡️ 2-Year Official Manufacturer Warranty</div>
              </div>
              <div className="conf-item-qty">Qty: <strong>1</strong></div>
              <strong className="conf-item-price">$183.20</strong>
            </div>

          </div>
        </div>

        {/* Action CTAs */}
        <div className="confirmation-actions-row">
          <a href="order-details.html?id=ORD-1024" className="btn btn-lg btn-primary">
            <span>📦 View Full Order Details & Invoice &rarr;</span>
          </a>
          <a href="orders.html" className="btn btn-lg btn-outline">
            <span>View All My Orders</span>
          </a>
          <a href="products.html" className="btn btn-lg btn-secondary">
            <span>Continue Shopping</span>
          </a>
        </div>

      </div>

    </div>
  </main>
    );
};

export default OrderConfirmation;