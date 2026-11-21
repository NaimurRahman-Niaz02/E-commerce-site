import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="site-footer home-footer" role="contentinfo">
            <div className="container">
                <div className="home-footer-top">
                    {/* Brand Summary Column */}
                    <div className="home-footer-brand-col">
                        <Link to="/" className="brand-logo home-brand-logo">
                            <div className="brand-icon home-brand-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                </svg>
                            </div>
                            <div className="home-brand-text">
                                <span className="home-brand-name">LUMEN</span>
                                <span className="home-brand-tag">HARDWARE</span>
                            </div>
                        </Link>
                        <p className="home-footer-about">
                            Authorized retailer of high-performance PC hardware, custom mechanical keyboards, high-refresh studio
                            displays, and precision desktop ergonomics.
                        </p>
                        <div className="home-footer-contact">
                            <div>📞 1-800-555-LUMEN (Mon-Fri 8AM - 8PM EST)</div>
                            <div>✉️ support@lumenhardware.com</div>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="home-footer-col">
                        <h4 className="home-footer-heading">PC Components</h4>
                        <ul className="home-footer-links">
                            <li><a href="pages/products.html?category=processors">Processors</a></li>
                            <li><a href="pages/products.html?category=graphics-cards">Graphics Cards</a></li>
                            <li><a href="pages/products.html?category=motherboards">Motherboards</a></li>
                            <li><a href="pages/products.html?category=memory">RAM</a></li>
                            <li><a href="pages/products.html?category=storage">SSDs</a></li>
                            <li><a href="pages/products.html?category=power-supplies">Power Supplies</a></li>
                            <li><a href="pages/products.html?category=cooling">Coolers</a></li>
                        </ul>
                    </div>

                    <div className="home-footer-col">
                        <h4 className="home-footer-heading">Peripherals & Gear</h4>
                        <ul className="home-footer-links">
                            <li><a href="pages/products.html?category=keyboards">Keyboards</a></li>
                            <li><a href="pages/products.html?category=mice">Mice</a></li>
                            <li><a href="pages/products.html?category=displays">Monitors</a></li>
                            <li><a href="pages/products.html?category=audio">Headsets</a></li>
                            <li><a href="pages/products.html?category=accessories">Mats & Accessories</a></li>
                            <li><a href="pages/products.html?category=accessories">Custom Cables</a></li>
                        </ul>
                    </div>

                    <div className="home-footer-col">
                        <h4 className="home-footer-heading">Customer Support</h4>
                        <ul className="home-footer-links">
                            <li><a href="pages/account.html">Customer Account</a></li>
                            <li><a href="#orders">Track Order Status</a></li>
                            <li><a href="#shipping">Shipping & Delivery Policy</a></li>
                            <li><Link to="/about">Warranty Registration</Link></li>
                            <li><a href="#trust-section">Easy 30-Day Returns</a></li>
                            <li><Link to="/buildpc">PC Compatibility Tool & Builder</Link></li>
                        </ul>
                    </div>

                    <div className="home-footer-col">
                        <h4 className="home-footer-heading">Company & Legal</h4>
                        <ul className="home-footer-links">
                            <li><Link to="/about">About LUMEN Hardware</Link></li>
                            <li><Link to="/about">Hardware Benchmark Lab</Link></li>
                            <li><a href="#partners">Official Brand Partners</a></li>
                            <li><a href="#privacy">Privacy Policy</a></li>
                            <li><a href="#terms">Terms of Service</a></li>
                            <li><a href="#cookies">Cookie Preferences</a></li>
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom Bar */}
                <div className="home-footer-bottom">
                    <div className="home-footer-copy">
                        &copy; 2026 LUMEN Hardware Technologies Inc. All rights reserved. Registered trademark.
                    </div>
                    <div className="home-footer-payments">
                        <span className="home-payment-badge">VISA</span>
                        <span className="home-payment-badge">Mastercard</span>
                        <span className="home-payment-badge">AMEX</span>
                        <span className="home-payment-badge">Apple Pay</span>
                        <span className="home-payment-badge">Google Pay</span>
                        <span className="home-payment-badge">PayPal</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
