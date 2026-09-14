import React from 'react';
import './ShopProduct.css';

const ShopProduct = ({product}) => {
    return (
        <article className="product-card catalog-card">
            {product.badge && product.badge.text && (
                <div className="product-badge-group">
                    <span className={`badge badge-${product.badge.type}`}>{product.badge.text}</span>
                </div>
            )}
            <button class="wishlist-btn" data-action="wishlist" data-product-id={product.id}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path
                        d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
            </button>
            <a href={product.id} class="product-image-container">
                <img src={product.image.src} alt={product.image.alt} class="product-image" loading="lazy" />
            </a>
            <div class="product-info">
                <div class="catalog-card-header-line">
                    <span class="product-brand">{product.brand}</span>
                    <span class={`catalog-stock-status ${product.stock.statusClass}`}>{product.stock.text}</span>
                </div>
                <h2 class="product-title"><a href={product.link}>{product.title}</a></h2>

                {/* Hardware Spec Chips --> */}
                <div class="catalog-specs-line">
                    {product.specs.map(spec => (<span>{spec}</span>))}
                </div>

                <div class="product-rating">
                    <span class="star-rating">{product.rating.stars}</span>
                    <span class="rating-text">{product.rating.text}</span>
                </div>

                <div class="catalog-compare-bar">
                    <label class="catalog-compare-label">
                        <input type="checkbox" name="compare" value="prod-1" />
                        <span>Compare</span>
                    </label>
                </div>

                <div class="product-price-row">
                    <div>
                        <span class="price-current">{product.price.current}</span>
                        <span class="price-original">{product.price.original}</span>
                    </div>
                    <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">Add to
                        Cart</button>
                </div>
            </div>
        </article>

    );
};

export default ShopProduct;