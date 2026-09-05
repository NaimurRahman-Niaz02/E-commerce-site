import React from 'react';
import { getProductDataById } from '../../../FakeData/manageDataset';
import { WishlistHeartIcon } from '../../../icons/icons';
import { Link } from 'react-router-dom';
import { generateSlug } from '../../Common/Functions';

const ProductCard = ({ productId, block }) => {
    const product = getProductDataById(productId);
    const slug = generateSlug(product.name);
    return (
        <div class="product-card home-product-card">
            <div class="product-badge-group">
                {product.badges.map(badge => (
                    <span class={`badge ${badge.style}`}>{badge.text}</span>
                ))}
            </div>
            <button class="wishlist-btn" data-action="wishlist" data-product-id="prod-1">
                <WishlistHeartIcon size={18} />
            </button>
            <Link to={`/product-details/${product.id}/${slug}`} class="product-image-container">
                <img src={product.mainImage} alt={product.name} class="product-image" loading="lazy" />
            </Link>
            <div class="product-info">
                <div class="product-brand">{product.brandPill}</div>
                <h3 class="product-title">
                    <Link to={`/product-details/${product.id}/${slug}`}>{product.title}</Link>
                </h3>
                <div class="product-rating">
                    <span class="star-rating">★★★★★</span>
                    <span class="rating-text">{`${product.reviews.score} (${product.reviews.count} reviews)`}</span>
                </div>
                {block === 'homeFlashDeal' &&
                    <div class="home-stock-bar-wrapper">
                        <div class="home-stock-bar">
                            <div class="home-stock-fill" style={{ width: '90%' }}></div>
                        </div>
                        <div class="home-stock-text"><span>Sold: {product.salesMetrics.unitsSoldThisMonth}</span><span class="home-stock-avail">Only {product.salesMetrics.flashDeal.remaining} units left !</span>
                        </div>
                    </div>
                }

                <div class="product-price-row">
                    <div>
                        <span class="price-current">{product.price.current}</span>
                        <span class="price-original">{product.price.original}</span>
                    </div>
                    <Link to='/cart'>
                        <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-1">
                            Add to Cart
                        </button>
                    </Link>

                </div>
            </div>
        </div>
    );
};

export default ProductCard;