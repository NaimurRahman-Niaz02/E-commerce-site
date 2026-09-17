import React from 'react';
import './NavbarMegaMenu.css';

const NavbarMegaMenu = () => {
    return (
        <div className="home-mega-menu" role="menu">
            <div className="home-mega-grid">
                <div className="home-mega-col">
                    <div className="home-mega-heading">PC Components</div>
                    <ul className="home-mega-list">
                        <li><a href="pages/products.html?category=processors">Processors</a></li>
                        <li><a href="pages/products.html?category=graphics-cards">Graphics Cards</a></li>
                        <li><a href="pages/products.html?category=motherboards">Motherboards</a></li>
                        <li><a href="pages/products.html?category=memory">RAM</a></li>
                        <li><a href="pages/products.html?category=power-supplies">Power Supplies</a></li>
                        <li><a href="pages/products.html?category=cases">PC Cases</a></li>
                        <li><a href="pages/products.html?category=cooling">Coolers</a></li>
                    </ul>
                </div>

                <div className="home-mega-col">
                    <div className="home-mega-heading">Storage & Displays</div>
                    <ul className="home-mega-list">
                        <li><a href="pages/products.html?category=storage">SSDs</a></li>
                        <li><a href="pages/products.html?category=storage">HDDs</a></li>
                        <li><a href="pages/products.html?category=displays">Monitors</a></li>
                        <li><a href="pages/products.html?category=displays">Color-Accurate Displays</a></li>
                        <li><a href="pages/products.html?category=displays">Monitor Mounts</a></li>
                    </ul>
                </div>

                <div className="home-mega-col">
                    <div className="home-mega-heading">Peripherals & Audio</div>
                    <ul className="home-mega-list">
                        <li><a href="pages/products.html?category=keyboards">Keyboards</a></li>
                        <li><a href="pages/products.html?category=mice">Mice</a></li>
                        <li><a href="pages/products.html?category=audio">Headsets</a></li>
                        <li><a href="pages/products.html?category=networking">Wi-Fi Routers & Switches</a></li>
                        <li><a href="pages/products.html?category=accessories">Cables & Mats</a></li>
                    </ul>
                </div>

                <div className="home-mega-promo">
                    <div className="home-mega-promo-card">
                        <span className="home-mega-promo-tag">FEATURED DROP</span>
                        <h4>GeForce RTX 5080 16GB</h4>
                        <p>Next-Gen Blackwell architecture with DLSS 4.0 in stock.</p>
                        <a href="pages/products.html?category=graphics-cards" className="btn btn-sm btn-primary">
                            View GPU Deals &rarr;
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NavbarMegaMenu;