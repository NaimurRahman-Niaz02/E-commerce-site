import React from 'react';
import './MobileDrawer.css'

const MobileDrawer = () => {
    return (
        <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop">
            <div class="mobile-drawer">
            <div class="drawer-header">
                <a href="index.html" class="brand-logo">
                <div class="brand-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                </div>
                <span>LUMEN HARDWARE</span>
                </a>
                <button class="icon-btn icon-btn-ghost drawer-close" aria-label="Close Menu">&times;</button>
            </div>

            <nav class="drawer-nav">
                <a href="index.html" class="active">Home</a>
                <a href="pages/products.html">Complete Hardware Catalog</a>
                <a href="pages/specials.html" style={{color: 'var(--color-error)', fontWeight:'700'}}>🔥 Flash Deals & Offers</a>
                <a href="pages/build-pc.html">🛠️ Custom PC Builder</a>
                <a href="pages/products.html?category=graphics-cards">Graphics Cards</a>
                <a href="pages/products.html?category=processors">Processors</a>
                <a href="pages/products.html?category=motherboards">Motherboards</a>
                <a href="pages/products.html?category=storage">SSDs</a>
                <a href="pages/products.html?category=displays">Monitors</a>
                <a href="pages/products.html?category=keyboards">Keyboards</a>
                <hr class="divider"/>
                <a href="pages/wishlist.html">My Wishlist</a>
                <a href="pages/cart.html">Shopping Cart</a>
                <a href="pages/account.html">Customer Account</a>
            </nav>
            </div>
        </div>
    );
};

export default MobileDrawer;