import React from 'react';
import './CheckOutPayment.css';
import { Link } from 'react-router-dom';

const CheckOutPayment = () => {
    return (
        <div>
            <main className="checkout-main-content">
                <div className="container">

                    {/* 4-STEP CHECKOUT PROGRESS BAR (STEP 03 ACTIVE) */}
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

                        <div className="checkout-progress-step active" id="prog-step-3">
                            <div className="checkout-step-circle">03</div>
                            <span>Payment</span>
                        </div>
                        <div className="checkout-progress-line"></div>

                        <div className="checkout-progress-step" id="prog-step-4">
                            <div className="checkout-step-circle">04</div>
                            <span>Confirmation</span>
                        </div>
                    </div>

                    {/* 2-Column Payment Layout */}
                    <div className="checkout-layout-grid">

                        {/* LEFT COLUMN: PAYMENT METHOD & DETAILS */}
                        <div className="checkout-steps-col">

                            <section className="checkout-card-section">
                                <div className="checkout-section-title-row">
                                    <div className="checkout-step-indicator">3</div>
                                    <div>
                                        <h1 className="checkout-section-heading">Payment Method & Authorization</h1>
                                        <span className="checkout-section-hint">Select how you would like to pay for your order</span>
                                    </div>
                                </div>

                                {/* Payment Type Selector Tabs */}
                                <div className="checkout-payment-tabs">
                                    <label className="checkout-pay-tab active" data-pay-type="card">
                                        <input type="radio" name="payment-method" value="card" defaultChecked />
                                        <span>💳 Credit / Debit Card</span>
                                    </label>
                                    <label className="checkout-pay-tab" data-pay-type="cod">
                                        <input type="radio" name="payment-method" value="cod" />
                                        <span>💵 Cash on Delivery</span>
                                    </label>
                                    <label className="checkout-pay-tab" data-pay-type="wallet">
                                        <input type="radio" name="payment-method" value="wallet" />
                                        <span>📱 Digital Mobile Wallet</span>
                                    </label>
                                </div>

                                {/* 1. Card Payment Fields */}
                                <div className="checkout-pay-panel" id="panel-card-payment">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="chk-card-holder">Cardholder Name *</label>
                                        <input type="text" id="chk-card-holder" className="input" placeholder="Alexander Rahman" defaultValue="Alexander Rahman" />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="chk-card-num">Card Number *</label>
                                        <div className="checkout-input-with-icon">
                                            <span className="checkout-input-icon">💳</span>
                                            <input type="text" id="chk-card-num" className="input" placeholder="4242 &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; 4242" defaultValue="4242 •••• •••• 4242" maxLength="19" />
                                        </div>
                                    </div>

                                    <div className="checkout-form-row">
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="chk-card-exp">Expiration Date (MM/YY) *</label>
                                            <input type="text" id="chk-card-exp" className="input" placeholder="12/28" defaultValue="12/28" maxLength="5" />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="chk-card-cvv">Security Code (CVV) *</label>
                                            <input type="password" id="chk-card-cvv" className="input" placeholder="382" defaultValue="382" maxLength="4" />
                                        </div>
                                    </div>

                                    <div className="checkout-security-box">
                                        🔒 <strong>Safe Demo Validation:</strong> We use safe tokenization simulation. No actual bank charges occur.
                                    </div>
                                </div>

                                {/* 2. Cash on Delivery Panel */}
                                <div className="checkout-pay-panel" id="panel-cod-payment" style={{ display: 'none' }}>
                                    <div className="checkout-cod-notice">
                                        <div className="checkout-cod-icon">💵</div>
                                        <div>
                                            <strong style={{ fontSize: '0.9375rem', color: 'var(--color-text-primary)' }}>Pay Upon Arrival</strong>
                                            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                                                You will pay in cash or via handheld card reader directly to the delivery courier.
                                            </p>
                                            <div style={{ marginTop: '6px', fontSize: '0.75rem', color: 'var(--color-success)', fontWeight: 700 }}>
                                                ✓ Additional COD Fee: $0.00 (FREE)
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* 3. Digital Mobile Wallet Panel */}
                                <div className="checkout-pay-panel" id="panel-wallet-payment" style={{ display: 'none' }}>
                                    <div className="checkout-wallet-options">
                                        <button type="button" className="btn btn-block btn-outline" style={{ padding: '12px', marginBottom: '8px' }}>
                                             Authorize with Apple Pay
                                        </button>
                                        <button type="button" className="btn btn-block btn-outline" style={{ padding: '12px', marginBottom: '8px' }}>
                                            <span style={{ color: '#0086ff', fontWeight: 800 }}>G</span> Pay with Google Pay
                                        </button>
                                        <button type="button" className="btn btn-block btn-outline" style={{ padding: '12px' }}>
                                            <span style={{ color: '#d12053', fontWeight: 800 }}>bKash</span> / Nagad Instant Mobile Pay
                                        </button>
                                    </div>
                                </div>

                                {/* Step Actions */}
                                <div className="checkout-step-footer flex-between" style={{ marginTop: 'var(--space-6)' }}>
                                    <a href="checkout-review.html" className="btn btn-outline">&larr; Back to Order Review</a>
                                    <Link to='/order-confirmation'>
                                        <button type="button" className="btn btn-lg btn-primary" id="btn-submit-payment">
                                            <span id="payment-btn-label">Pay $1,588.90 & Complete Order &rarr;</span>
                                        </button>
                                    </Link>

                                </div>

                            </section>

                        </div>

                        {/* RIGHT COLUMN: FINAL ORDER PRICING SUMMARY */}
                        <aside className="checkout-summary-col" aria-label="Order Summary">
                            <div className="checkout-summary-card">

                                <h3 className="checkout-summary-title">Final Total</h3>
                                <span className="checkout-summary-sub" id="checkout-flow-label">Cart Flow (3 Items)</span>

                                {/* Compact Product Line Items List */}
                                <div className="checkout-cart-items-preview" id="checkout-cart-items-preview">
                                    {/* Populated dynamically */}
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

            {/* PAYMENT PROCESSING SIMULATION MODAL */}
            <div className="checkout-modal-backdrop" id="payment-processing-modal" style={{ display: 'none' }}>
                <div className="checkout-processing-box">
                    <div className="checkout-spinner"></div>
                    <h3 className="checkout-processing-title">Authorizing Payment...</h3>
                    <p className="checkout-processing-desc">Connecting with secure payment gateway. Please do not refresh or close this browser window.</p>
                    <div className="checkout-progress-strip">
                        <div className="checkout-progress-fill"></div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default CheckOutPayment;