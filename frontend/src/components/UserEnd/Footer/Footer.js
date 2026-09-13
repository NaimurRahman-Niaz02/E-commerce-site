import React from 'react';
import './Footer.css'

const Footer = () => {
    return (

<footer class="site-footer home-footer" role="contentinfo">
    <div class="container">

      <div class="home-footer-top">

        {/* Brand Summary Column --> */}
        <div class="home-footer-brand-col">
          <a href="index.html" class="brand-logo home-brand-logo">
            <div class="brand-icon home-brand-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <div class="home-brand-text">
              <span class="home-brand-name">LUMEN</span>
              <span class="home-brand-tag">HARDWARE</span>
            </div>
          </a>
          <p class="home-footer-about">
            Authorized retailer of high-performance PC hardware, custom mechanical keyboards, high-refresh studio
            displays, and precision desktop ergonomics.
          </p>
          <div class="home-footer-contact">
            <div>📞 1-800-555-LUMEN (Mon-Fri 8AM - 8PM EST)</div>
            <div>✉️ support@lumenhardware.com</div>
          </div>
        </div>

        {/* Links Columns --> */}
        <div class="home-footer-col">
          <h4 class="home-footer-heading">PC Components</h4>
          <ul class="home-footer-links">
            <li><a href="pages/products.html?category=processors">Processors</a></li>
            <li><a href="pages/products.html?category=graphics-cards">Graphics Cards</a></li>
            <li><a href="pages/products.html?category=motherboards">Motherboards</a></li>
            <li><a href="pages/products.html?category=memory">RAM</a></li>
            <li><a href="pages/products.html?category=storage">SSDs</a></li>
            <li><a href="pages/products.html?category=power-supplies">Power Supplies</a></li>
            <li><a href="pages/products.html?category=cooling">Coolers</a></li>
          </ul>
        </div>

        <div class="home-footer-col">
          <h4 class="home-footer-heading">Peripherals & Gear</h4>
          <ul class="home-footer-links">
            <li><a href="pages/products.html?category=keyboards">Keyboards</a></li>
            <li><a href="pages/products.html?category=mice">Mice</a></li>
            <li><a href="pages/products.html?category=displays">Monitors</a></li>
            <li><a href="pages/products.html?category=audio">Headsets</a></li>
            <li><a href="pages/products.html?category=accessories">Mats & Accessories</a></li>
            <li><a href="pages/products.html?category=accessories">Custom Cables</a></li>
          </ul>
        </div>

        <div class="home-footer-col">
          <h4 class="home-footer-heading">Customer Support</h4>
          <ul class="home-footer-links">
            <li><a href="pages/account.html">Customer Account</a></li>
            <li><a href="pages/orders.html">Track Order Status</a></li>
            <li><a href="pages/addresses.html">Shipping & Delivery Policy</a></li>
            <li><a href="pages/about.html">Warranty Registration</a></li>
            <li><a href="#trust-section">Easy 30-Day Returns</a></li>
            <li><a href="pages/build-pc.html">PC Compatibility Tool</a></li>
          </ul>
        </div>

        <div class="home-footer-col">
          <h4 class="home-footer-heading">Company & Legal</h4>
          <ul class="home-footer-links">
            <li><a href="pages/about.html">About LUMEN Hardware</a></li>
            <li><a href="pages/blog.html">Hardware Benchmark Lab</a></li>
            <li><a href="#">Official Brand Partners</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Cookie Preferences</a></li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom Bar --> */}
      <div class="home-footer-bottom">
        <div class="home-footer-copy">
          &copy; 2026 LUMEN Hardware Technologies Inc. All rights reserved. Registered trademark.
        </div>
        <div class="home-footer-payments">
          <span class="home-payment-badge">VISA</span>
          <span class="home-payment-badge">Mastercard</span>
          <span class="home-payment-badge">AMEX</span>
          <span class="home-payment-badge">Apple Pay</span>
          <span class="home-payment-badge">Google Pay</span>
          <span class="home-payment-badge">PayPal</span>
        </div>
      </div>

    </div>
  </footer>



    );
};

export default Footer;