import React from 'react';
import './CheckOutDelivery.css';
import { Link } from 'react-router-dom';

const CheckOutDelivery = () => {
    return (
        <div>

            <main className="checkout-main-content">
                <div className="container">

                    {/* 4-STEP CHECKOUT PROGRESS BAR (STEP 01 ACTIVE) */}
                    <div className="checkout-progress-bar">
                        <div className="checkout-progress-step active" id="prog-step-1">
                            <div className="checkout-step-circle">01</div>
                            <span>Delivery</span>
                        </div>
                        <div className="checkout-progress-line"></div>

                        <div className="checkout-progress-step" id="prog-step-2">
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

                    {/* 2-Column Delivery Layout */}
                    <div className="checkout-layout-grid">

                        {/* LEFT COLUMN: SHIPPING ADDRESS & DELIVERY METHOD */}
                        <div className="checkout-steps-col">

                            {/* 1. SHIPPING ADDRESS SECTION */}
                            <section className="checkout-card-section" id="section-shipping-address">
                                <div className="checkout-section-title-row">
                                    <div className="checkout-step-indicator">1</div>
                                    <div>
                                        <h1 className="checkout-section-heading">Shipping Address</h1>
                                        <span className="checkout-section-hint">Where should we deliver your computer hardware?</span>
                                    </div>
                                </div>

                                {/* Saved Addresses Radio Cards */}
                                <div className="checkout-saved-addresses-grid" id="checkout-saved-addresses">

                                    <label className="checkout-addr-card selected" data-id="addr-1">
                                        <div className="checkout-addr-top">
                                            <input type="radio" name="shipping-address-choice" value="addr-1" defaultChecked />
                                            <span className="badge badge-accent">PRIMARY HOME</span>
                                        </div>
                                        <strong className="checkout-addr-name">Alexander Rahman</strong>
                                        <span className="checkout-addr-phone">+1 (555) 234-5678</span>
                                        <p className="checkout-addr-text">742 Evergreen Terrace, Apt 4B<br />San Francisco, CA 94107, United States</p>
                                        <div className="checkout-addr-actions" style={{ marginTop: '6px', display: 'flex', gap: '8px' }}>
                                            <button type="button" className="btn btn-xs btn-outline btn-edit-addr">Edit</button>
                                            <button type="button" className="btn btn-xs btn-ghost btn-delete-addr">Delete</button>
                                        </div>
                                    </label>

                                    <label className="checkout-addr-card" data-id="addr-2">
                                        <div className="checkout-addr-top">
                                            <input type="radio" name="shipping-address-choice" value="addr-2" />
                                            <span className="badge badge-primary">TECH STUDIO</span>
                                        </div>
                                        <strong className="checkout-addr-name">Alexander Rahman (LUMEN Labs)</strong>
                                        <span className="checkout-addr-phone">+1 (555) 876-5432</span>
                                        <p className="checkout-addr-text">500 Howard Street, Suite 1200<br />San Francisco, CA 94105, United States</p>
                                        <div className="checkout-addr-actions" style={{ marginTop: '6px', display: 'flex', gap: '8px' }}>
                                            <button type="button" className="btn btn-xs btn-outline btn-edit-addr">Edit</button>
                                            <button type="button" className="btn btn-xs btn-ghost btn-delete-addr">Delete</button>
                                        </div>
                                    </label>

                                </div>

                                <button type="button" className="btn btn-sm btn-outline" id="btn-toggle-new-addr" style={{ marginTop: 'var(--space-4)' }}>
                                    <span>+ Add a New Address</span>
                                </button>

                                {/* New Address Form (Collapsible) */}
                                <div className="checkout-new-addr-form" id="checkout-new-addr-panel" style={{ display: 'none' }}>
                                    <h3 className="checkout-subheading">New Shipping Destination</h3>

                                    <div className="checkout-form-row">
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="new-ship-name">Recipient Full Name *</label>
                                            <input type="text" id="new-ship-name" className="input" placeholder="e.g. Alexander Rahman" />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="new-ship-phone">Mobile Phone Number *</label>
                                            <input type="tel" id="new-ship-phone" className="input" placeholder="+1 (555) 000-0000" />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="new-ship-street">Street Address & House Number *</label>
                                        <input type="text" id="new-ship-street" className="input" placeholder="e.g. 742 Evergreen Terrace" />
                                    </div>

                                    <div className="checkout-form-row three-col">
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="new-ship-apt">Apartment / Suite</label>
                                            <input type="text" id="new-ship-apt" className="input" placeholder="Suite 4B" />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="new-ship-city">City *</label>
                                            <input type="text" id="new-ship-city" className="input" placeholder="San Francisco" />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="new-ship-zip">Postal Code *</label>
                                            <input type="text" id="new-ship-zip" className="input" placeholder="94107" />
                                        </div>
                                    </div>

                                    <div className="checkout-checkbox-row">
                                        <label className="checkbox-group">
                                            <input type="checkbox" id="save-address-check" defaultChecked />
                                            <span>Save this address to my profile address book</span>
                                        </label>
                                    </div>
                                </div>
                            </section>

                            {/* 2. SHIPPING METHOD SECTION */}
                            <section className="checkout-card-section" id="section-delivery-method">
                                <div className="checkout-section-title-row">
                                    <div className="checkout-step-indicator">2</div>
                                    <div>
                                        <h2 className="checkout-section-heading">Delivery Method & Packaging</h2>
                                        <span className="checkout-section-hint">Insured shipping with anti-static protective boxing</span>
                                    </div>
                                </div>

                                <div className="checkout-delivery-options">

                                    <label className="checkout-delivery-card selected" data-shipping="0.00">
                                        <div className="checkout-delivery-left">
                                            <input type="radio" name="shipping-speed" value="standard" defaultChecked />
                                            <div>
                                                <strong>Standard Carbon-Neutral Delivery</strong>
                                                <p>Delivered in 3–5 business days via FedEx Ground with full transit insurance.</p>
                                                <small className="delivery-est-date">Estimated Delivery: Sep 2 – Sep 4, 2026</small>
                                            </div>
                                        </div>
                                        <div className="checkout-delivery-price free">FREE</div>
                                    </label>

                                    <label className="checkout-delivery-card" data-shipping="14.99">
                                        <div className="checkout-delivery-left">
                                            <input type="radio" name="shipping-speed" value="express" />
                                            <div>
                                                <strong>Express Priority Air (Recommended for GPUs)</strong>
                                                <p>Delivered in 1–2 business days with signature requirement and tamper-evident seal.</p>
                                                <small className="delivery-est-date">Estimated Delivery: Aug 30 – Aug 31, 2026</small>
                                            </div>
                                        </div>
                                        <div className="checkout-delivery-price">$14.99</div>
                                    </label>

                                    <label className="checkout-delivery-card" data-shipping="24.99">
                                        <div className="checkout-delivery-left">
                                            <input type="radio" name="shipping-speed" value="sameday" />
                                            <div>
                                                <strong>Same-Day Priority Courier (Bay Area Only)</strong>
                                                <p>Guaranteed direct delivery within 6 hours from our local distribution hub.</p>
                                                <small className="delivery-est-date">Estimated Delivery: Today by 7:00 PM</small>
                                            </div>
                                        </div>
                                        <div className="checkout-delivery-price">$24.99</div>
                                    </label>

                                </div>

                                {/* Continue Button */}
                                <div className="checkout-step-footer flex-between" style={{ marginTop: 'var(--space-6)' }}>
                                    <a href="cart.html" className="btn btn-outline">&larr; Return to Cart</a>
                                    <Link to='/product-review'>
                                        <button type="button" className="btn btn-lg btn-primary" id="btn-submit-delivery">
                                            <span>Continue to Review Order &rarr;</span>
                                        </button>
                                    </Link>
                                </div>
                            </section>

                        </div>

                        {/* RIGHT COLUMN: DELIVERY SUMMARY */}
                        <aside className="checkout-summary-col" aria-label="Delivery Summary">
                            <div className="checkout-summary-card">

                                <h3 className="checkout-summary-title">Delivery Summary</h3>
                                <span className="checkout-summary-sub" id="checkout-flow-label">Cart Flow (3 Items)</span>

                                {/* Compact Product Line Items List */}
                                <div className="checkout-cart-items-preview" id="checkout-cart-items-preview">
                                    {/* Dynamically populated */}
                                </div>

                                <hr className="divider" style={{ marginBlock: 'var(--space-4)' }} />

                                <div className="checkout-delivery-snapshot-box">
                                    <span className="checkout-subheading">DELIVERING TO:</span>
                                    <strong id="deliv-dest-preview">Alexander Rahman</strong>
                                    <p id="deliv-addr-preview" style={{ fontSize: '0.775rem', color: 'var(--color-text-secondary)' }}>742 Evergreen Terrace, Apt 4B, San Francisco, CA 94107</p>
                                    <div style={{ marginTop: '6px' }}>
                                        <span className="checkout-subheading">SHIPPING SPEED:</span>
                                        <p id="deliv-speed-preview" style={{ fontSize: '0.775rem', color: 'var(--color-text-primary)', fontWeight: 700 }}>Standard Carbon-Neutral Delivery (FREE)</p>
                                    </div>
                                </div>

                                <div className="checkout-summary-guarantees" style={{ marginTop: 'var(--space-4)' }}>
                                    <div className="chk-guarantee-item">✓ 100% Genuine Hardware with Factory Seal</div>
                                    <div className="chk-guarantee-item">✓ Full 3-Year Official Manufacturer Warranty</div>
                                    <div className="chk-guarantee-item">✓ 30-Day Money-Back No-Hassle Returns</div>
                                </div>

                            </div>
                        </aside>

                    </div>

                </div>
            </main>

            {/* Delete Address Confirmation Modal */}
            <div className="checkout-modal-backdrop" id="modal-delete-addr" style={{ display: 'none' }}>
                <div className="order-modal-box" style={{ maxWidth: '400px' }}>
                    <div className="order-modal-header">
                        <h3 className="order-modal-title">Delete Address?</h3>
                        <button type="button" className="order-modal-close" data-close-del>&times;</button>
                    </div>
                    <div className="order-modal-body">
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Are you sure you want to remove this saved shipping destination from your account?</p>
                    </div>
                    <div className="order-modal-footer flex-between">
                        <button type="button" className="btn btn-outline" data-close-del>Cancel</button>
                        <button type="button" className="btn btn-error" id="btn-confirm-del-addr">Delete Address</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckOutDelivery;