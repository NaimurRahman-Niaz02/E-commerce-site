import React from 'react';

const HomeTopRatedProduct = ({ product }) => {
    return (
        <div className="product-card home-product-card">
            <div className="product-badge-group">
                <span className={`badge ${product.badge.type}`}>{product.badge.text}</span>
            </div>

            <button className="wishlist-btn" data-action="wishlist" data-product-id={product.id} aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
            </button>

            <a href={product.link} className="product-image-container">
                <img src={product.image.src} alt={product.image.alt} className="product-image" loading="lazy" />
            </a>

            <div className="product-info">
                <div className="product-brand">{product.brand}</div>
                <h3 className="product-title">
                    <a href="pages/product-details.html?id=prod-1">{product.title}</a>
                </h3>

                {product.badge.type === 'badge-accent' ? (
                    <div className="home-sales-indicator" dangerouslySetInnerHTML={{ __html: product.salesIndicator }} />
                ) : (
                    <div className="product-rating">
                        <span className="star-rating">{product.rating.stars}</span>
                        <span className="rating-text">{product.rating.text}</span>
                    </div>
                )}

                <div className="product-price-row">
                    <span className="price-current">{product.pricing.current}</span>
                    <button className="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HomeTopRatedProduct;