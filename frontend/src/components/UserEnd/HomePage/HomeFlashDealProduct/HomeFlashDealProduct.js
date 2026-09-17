import React from 'react';
import './HomeFlashDealProduct.css';
import { Link } from 'react-router-dom';

const HomeFlashDealProduct = ({ info }) => {
    return (
        <div className="product-card home-product-card">
            {info.badge && info.badge.text && (
                <div className="product-badge-group">
                    <span className={`badge badge-${info.badge.type}`}>{info.badge.text}</span>
                </div>
            )}

            <button className="wishlist-btn" data-action="wishlist" data-product-id="prod-1" aria-label="Add Apex Pro Keyboard to wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
            </button>

            <a href={info.link} className="product-image-container">
                <img src={info.image.src} alt={info.image.alt} className="product-image" loading="lazy" />
            </a>

            <div className="product-info">
                <div className="product-brand">{info.brand}</div>
                <h3 className="product-title">
                    <a href={info.link}>{info.title}</a>
                </h3>

                <div className="product-rating">
                    <span className="star-rating">{info.rating.stars}</span>
                    <span className="rating-text">{info.rating.text}</span>
                </div>

                <div className="home-stock-bar-wrapper">
                    <div className="home-stock-bar">
                        <div className="home-stock-fill" style={{ width: info.stock.fillPercentage }}></div>
                    </div>
                    <div className="home-stock-text">
                        <span>Sold: {info.stock.sold}</span>
                        <span className="home-stock-avail">Only {info.stock.availableText} !</span>
                    </div>
                </div>

                <div className="product-price-row">
                    <div>
                        <span className="price-current">{info.pricing.current}</span>
                        <span className="price-original">{info.pricing.original}</span>
                    </div>
                    <Link to="/product-details">
                        <button className="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">
                            Add to Cart
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HomeFlashDealProduct;