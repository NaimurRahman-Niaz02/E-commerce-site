import React from 'react';
import './Navbar.css'

const Navbar = ({ setCurrentPage }) => {

    const handleNavClick = (e, pageName) => {
        e.preventDefault(); // Stops the browser from refreshing the page
        setCurrentPage(pageName); // Changes the state in App.js
    };



    return (
        <header class="site-header home-header">
            <div class="container">
                <div class="navbar home-navbar">
                    {/* Mobile Menu Toggle (Only visible on mobile screens <= 768px via CSS) */}
                    {/* <button class="icon-btn icon-btn-ghost menu-toggle" aria-label="Open Navigation Menu" id="mobile-menu-open-btn">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <line x1="4" x2="20" y1="12" y2="12" />
                            <line x1="4" x2="20" y1="6" y2="6" />
                            <line x1="4" x2="20" y1="18" y2="18" />
                        </svg>
                    </button> */}

                    {/* Brand Logo */}
                    <a href="/" onClick={(e) => handleNavClick(e, 'home')} class="brand-logo home-brand-logo" aria-label="LUMEN Hardware Homepage">
                        <div class="brand-icon home-brand-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                                stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                            </svg>
                        </div>
                        <div class="home-brand-text">
                            <span class="home-brand-name">LUMEN</span>
                            <span class="home-brand-tag">HARDWARE</span>
                        </div>
                    </a>

                    {/* Desktop Navigation Links */}
                    <nav class="nav-links home-nav-links" aria-label="Primary Navigation">
                        <a href="/" onClick={(e) => handleNavClick(e, 'home')} class="nav-link active">Home</a>

                        {/* Catalog with Mega-Menu Trigger */}
                        <div class="home-nav-item-dropdown">
                            <a href="/shop" onClick={(e) => handleNavClick(e, 'shop')} class="nav-link home-catalog-trigger">
                                <span>Catalog</span>
                                <svg class="home-chevron-icon" width="14" height="14" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" stroke-width="2">
                                    <path d="m6 9 6 6 6-6" />
                                </svg>
                            </a>

                            {/* MEGA MENU DROPDOWN */}
                            <div class="home-mega-menu" role="menu">
                                <div class="home-mega-grid">
                                    <div class="home-mega-col">
                                        <div class="home-mega-heading">PC Components</div>
                                        <ul class="home-mega-list">
                                            <li><a href="pages/products.html?category=processors">Processors</a></li>
                                            <li><a href="pages/products.html?category=graphics-cards">Graphics Cards</a></li>
                                            <li><a href="pages/products.html?category=motherboards">Motherboards</a></li>
                                            <li><a href="pages/products.html?category=memory">RAM</a></li>
                                            <li><a href="pages/products.html?category=power-supplies">Power Supplies</a></li>
                                            <li><a href="pages/products.html?category=cases">PC Cases</a></li>
                                            <li><a href="pages/products.html?category=cooling">Coolers</a></li>
                                        </ul>
                                    </div>
                                    <div class="home-mega-col">
                                        <div class="home-mega-heading">Storage & Displays</div>
                                        <ul class="home-mega-list">
                                            <li><a href="pages/products.html?category=storage">SSDs</a></li>
                                            <li><a href="pages/products.html?category=storage">HDDs</a></li>
                                            <li><a href="pages/products.html?category=displays">Monitors</a></li>
                                            <li><a href="pages/products.html?category=displays">Color-Accurate Displays</a></li>
                                            <li><a href="pages/products.html?category=displays">Monitor Mounts</a></li>
                                        </ul>
                                    </div>
                                    <div class="home-mega-col">
                                        <div class="home-mega-heading">Peripherals & Audio</div>
                                        <ul class="home-mega-list">
                                            <li><a href="pages/products.html?category=keyboards">Keyboards</a></li>
                                            <li><a href="pages/products.html?category=mice">Mice</a></li>
                                            <li><a href="pages/products.html?category=audio">Headsets</a></li>
                                            <li><a href="pages/products.html?category=networking">Wi-Fi Routers & Switches</a></li>
                                            <li><a href="pages/products.html?category=accessories">Cables & Mats</a></li>
                                        </ul>
                                    </div>
                                    <div class="home-mega-promo">
                                        <div class="home-mega-promo-card">
                                            <span class="home-mega-promo-tag">FEATURED DROP</span>
                                            <h4>GeForce RTX 5080 16GB</h4>
                                            <p>Next-Gen Blackwell architecture with DLSS 4.0 in stock.</p>
                                            <a href="pages/products.html?category=graphics-cards" class="btn btn-sm btn-primary">View GPU Deals
                                                &rarr;</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <a href="/special" onClick={(e) => handleNavClick(e, 'special')} class="nav-link">Specials</a>
                        <a href="/buildpc" onClick={(e) => handleNavClick(e, 'buildpc')} class="nav-link home-nav-builder">
                            <span>Build Your PC</span>
                        </a>
                        <a href="/blogs" onClick={(e) => handleNavClick(e, 'blogs')} class="nav-link">Guides & Blog</a>
                        <a href="/events" onClick={(e) => handleNavClick(e, 'events')} class="nav-link">Events</a>
                        <a href="/about" onClick={(e) => handleNavClick(e, 'about')} class="nav-link">About & Trust</a>
                    </nav>

                    {/* Header Right Utilities (Live Search + Wishlist + Cart + Account) */}
                    <div class="flex items-center gap-3">

                        {/* Compact Live Search */}
                        <div class="header-search home-header-search">
                            <div class="search-input-group">
                                <span class="search-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                        stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="11" cy="11" r="8" />
                                        <path d="m21 21-4.3-4.3" />
                                    </svg>
                                </span>
                                <input type="search" class="input home-search-input" placeholder="Search RTX 5080, Ryzen 9, NVMe..."
                                    aria-label="Search hardware store" id="global-search-input"/>
                            </div>
                            <div class="search-suggestions-panel" id="search-suggestions-dropdown" role="listbox"></div>
                        </div>

                        {/* Action Icons */}
                        <div class="header-actions">
                            <a href="/wishlist" onClick={(e) => handleNavClick(e, 'wishlist')} class="icon-btn icon-btn-ghost action-badge-wrapper"
                                aria-label="View Wishlist" title="Saved Hardware">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" stroke-linejoin="round">
                                    <path
                                        d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                                </svg>
                                <span class="badge-count" data-wishlist-count style={{display:'none'}}>0</span>
                            </a>

                            <a href="/cart" onClick={(e) => handleNavClick(e, 'cart')} class="icon-btn icon-btn-ghost action-badge-wrapper"
                                aria-label="View Shopping Cart" title="Hardware Cart">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="8" cy="21" r="1" />
                                    <circle cx="19" cy="21" r="1" />
                                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                                </svg>
                                <span class="badge-count" data-cart-count style={{display:'none'}}>0</span>
                            </a>

                            <a href="/account" onClick={(e) => handleNavClick(e, 'account')} class="icon-btn icon-btn-ghost" aria-label="Customer Account Portal"
                                title="Account">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </a>
                        </div>

                    </div>

                </div>
            </div>

            {/* Mobile Search Bar (Revealed on small screens) */}
            <div class="mobile-search-bar" id="mobile-search-wrapper" style={{display: 'none'}}>
                <div class="search-input-group">
                    <span class="search-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                        </svg>
                    </span>
                    <input type="search" class="input" placeholder="Search CPUs, GPUs, RAM, SSDs..."
                        aria-label="Mobile hardware search"/>
                </div>
                <div class="search-suggestions-panel" role="listbox"></div>
            </div>
        </header>







    );
};

export default Navbar;