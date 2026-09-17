import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogoIcon, CartIcon, ChevronDownIcon, MobileMenuIcon, UnSignedUserIcon, WishlistHeartIcon } from '../../../assets/icons/icons';
// import NavbarMegaMenu from '../NavbarMegaMenu/NavbarMegaMenu';
import useAuth from '../Authentication/Core/useAuth';
import './Navbar.css';

const getUserInitials = (user) => {
    const name = user?.displayName?.trim() || user?.email?.split('@')[0]?.trim() || '';
    const words = name.split(/\s+/).filter(Boolean);
    if (words.length >= 2) {
        return (words[0][0] + words[1][0]).toUpperCase();
    }
    if (words.length === 1 && words[0].length > 0) {
        return words[0][0].toUpperCase();
    }
    return 'U';
};

const Navbar = () => {
    const location = useLocation();
    const { user } = useAuth();

    return (
        <header className="header">
            <div className="container">
                <div className="navbar">
                    <div className="navbar-brand-group">
                        {/* Mobile: Menu Toggle */}
                        <button className="icon-btn icon-btn-ghost menu-toggle" id="mobile-menu-open-btn">
                            <MobileMenuIcon />
                        </button>

                        {/* Brand Logo */}
                        <Link to="/" className="brand-logo">
                            <div className="brand-icon">
                                <BrandLogoIcon />
                            </div>
                            <div className="brand-text">
                                <span className="brand-name">LUMEN</span>
                                <span className="brand-tag">HARDWARE</span>
                            </div>
                        </Link>
                    </div>

                    <nav className="nav-links">
                        <Link to="/home" className="nav-link active">Home</Link>
                        <div className="nav-item-dropdown">
                            <Link to="/shop" className="nav-link">
                                <span>Shop</span> <ChevronDownIcon className="chevron-icon" />
                            </Link>
                            {/* <NavbarMegaMenu /> */}
                        </div>
                        {/* <Link to="/special" className="nav-link">Specials</Link>
                        <Link to="/buildpc" className="nav-link">Build Your PC</Link>
                        <Link to="/blogs" className="nav-link">Blogs</Link>
                        <Link to="/events" className="nav-link">Events</Link>
                        <Link to="/about" className="nav-link">About</Link> */}
                    </nav>

                    <div className="header-right-group">
                        {/* <div className="header-search">
                            <div className="search-input-group">
                                <span className="search-icon"><SearchIcon /></span>
                                <input type="search" className="input search-input" placeholder="Search Ryzen 9, NVMe..." id="global-search-input" />
                            </div>
                            <div className="search-suggestions-panel" id="search-suggestions-dropdown" role="listbox" />
                        </div> */}

                        <div className="header-actions">
                            <Link to="/wishlist" className="icon-btn icon-btn-ghost action-badge-wrapper" title="Saved Hardware">
                                <WishlistHeartIcon isFilled={Boolean(user)} />
                                <span className="badge-count" data-wishlist-count style={{ display: 'none' }}>0</span>
                            </Link>

                            <Link to="/cart" className="icon-btn icon-btn-ghost action-badge-wrapper" title="Hardware Cart">
                                <CartIcon isFilled={Boolean(user)} />
                                <span className="badge-count" data-cart-count style={{ display: 'none' }}>0</span>
                            </Link>

                            {user ? (
                                <Link to="/account" className="icon-btn icon-btn-ghost avatar-wrapper" title={user.displayName || "Account"}>
                                    {user.photoURL && user.photoURL.trim() !== '' ? (
                                        <img
                                            src={user.photoURL}
                                            alt={user.displayName || "User Profile"}
                                            referrerPolicy="no-referrer"
                                            className="avatar-img"
                                        />
                                    ) : (
                                        <div className="avatar-initials" aria-label={user.displayName || "User Profile"}>
                                            {getUserInitials(user)}
                                        </div>
                                    )}
                                </Link>
                            ) : (
                                <Link to="/authentication" state={{ from: location }} className="icon-btn icon-btn-ghost" title="Sign In">
                                    <UnSignedUserIcon />
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;