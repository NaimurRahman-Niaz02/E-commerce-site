import React, { useContext } from 'react';
import './Navbar.css'
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../../App';
import { BrandLogoIcon, CartIcon, ChevronDownIcon, MobileMenuIcon, SearchIcon, UnSignedUserIcon, WishlistHeartIcon } from '../../../icons/icons';
import NavbarMegaMenu from '../NavbarMegaMenu/NavbarMegaMenu';

const Navbar = () => {
    const location = useLocation();
    const { authData } = useContext(AuthContext);
    return (
        <header className="header">
            <div className="container">
                <div className="navbar">

                    {/* Mobile: Menu Toggle */}
                    <button className="icon-btn icon-btn-ghost menu-toggle" id="mobile-menu-open-btn">
                        <MobileMenuIcon />
                    </button>

                    {/* Brand Logo */}
                    <Link to="/" className="brand-logo">
                        <div className="brand-icon"> <BrandLogoIcon /> </div>
                        <div className="brand-text">
                            <span className="brand-name">LUMEN</span>
                            <span className="brand-tag">HARDWARE</span>
                        </div>
                    </Link>

                    <nav className="nav-links">
                        <Link to='/home' className="nav-link active">Home</Link>
                        <div className="nav-item-dropdown">
                            <Link to="/shop" className="nav-link">
                                <span>Shop</span> <ChevronDownIcon className="chevron-icon" />
                            </Link>
                            <NavbarMegaMenu></NavbarMegaMenu>
                        </div>
                        <Link to="/special" className="nav-link">Specials</Link>
                        <Link to="/buildpc" className="nav-link">Build Your PC</Link>
                        <Link to="/blogs" className="nav-link">Guides & Blogs</Link>
                        <Link to="/events" className="nav-link">Events</Link>
                        <Link to="/about" className="nav-link">About</Link>
                    </nav>

                    <div className="header-right-group">
                        <div className="header-search">
                            <div className="search-input-group">
                                <span className="search-icon"> <SearchIcon /> </span>
                                <input type="search" className="input search-input" placeholder="Search Ryzen 9, NVMe..." id="global-search-input" />
                            </div>
                            <div className="search-suggestions-panel" id="search-suggestions-dropdown" role="listbox"></div>
                        </div>

                        <div className="header-actions">
                            <Link to="/wishlist" className="icon-btn icon-btn-ghost action-badge-wrapper" title="Saved Hardware">
                                <WishlistHeartIcon />
                                <span className="badge-count" data-wishlist-count style={{ display: 'none' }}>0</span>
                            </Link>
                            <Link to="/cart" className="icon-btn icon-btn-ghost action-badge-wrapper" title="Hardware Cart">
                                <CartIcon /> <span className="badge-count" data-cart-count style={{ display: 'none' }}>0</span>
                            </Link>
                            {authData?.isSignedIn ? (
                                <Link to="/account" className="icon-btn icon-btn-ghost avatar-wrapper" title="Account">
                                    <img
                                        src={authData.imgUrl || 'https://via.placeholder.com/150'} /* Fallback just in case */
                                        alt="User Profile"
                                        referrerPolicy="no-referrer"
                                        className="avatar-img"
                                    />
                                </Link>
                            ) : (
                                <Link to="/signin" state={{ from: location.pathname + location.search }} className="icon-btn icon-btn-ghost" title="Sign In">
                                    <UnSignedUserIcon />
                                </Link>
                            )}

                        </div>

                    </div>
                </div>
            </div>

            {/* Mobile Search Bar (Revealed on small screens) */}
            <div className="mobile-search-bar" id="mobile-search-wrapper" style={{ display: 'none' }}>
                <div className="search-input-group">
                    <span className="search-icon"> <SearchIcon size={18} /> </span>
                    <input type="search" className="input" placeholder="Search CPUs, SSDs..." />
                </div>
                <div className="search-suggestions-panel" role="listbox"></div>
            </div>
        </header>

    );
};

export default Navbar;