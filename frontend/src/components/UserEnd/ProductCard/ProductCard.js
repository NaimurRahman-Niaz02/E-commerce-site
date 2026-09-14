import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

import { WishlistHeartIcon } from '../../../assets/icons/icons';
import { generateSlug } from '../../Common/Functions';
import { addProductToCartlist, addProductToWishlist, checkWishlistCartStatus, getProductDataById, removeProductFromWishlist } from '../../../api/apiManager';

const ProductCard = ({ productId, productData = null, block = '', handleProductCard = () => { } }) => {

    const user_id = 'usr_998811223';

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [wishlistStatus, setWishlistStatus] = useState(false);
    const [cartlistStatus, setCartlistStatus] = useState(false);

    const [wishlistLoading, setWishlistLoading] = useState(false);
    const [cartLoading, setCartLoading] = useState(false);

    useEffect(() => {

        const loadProduct = async () => {
            if (productData) {
                setProduct(productData);
                return;
            }

            setLoading(true);
            setError('');

            const result = await getProductDataById(productId);
            if (!result.success) {
                setError(result.error);
                setLoading(false);
                return;
            }

            setProduct(result.product);
            setLoading(false);
        };

        loadProduct();
    }, [productId, productData]);

    useEffect(() => {

        const loadWishCartStatus = async () => {

            if (!user_id) {
                return;
            }

            const statusResult = await checkWishlistCartStatus(
                user_id,
                productId
            );
            if (!statusResult.success) {
                setError(statusResult.error);
                return;
            }

            setWishlistStatus(statusResult.wishlistStatus);
            setCartlistStatus(statusResult.cartStatus);
        };

        loadWishCartStatus();
    }, [productId, user_id]);


    const handleWishlistClick = async () => {

        if (wishlistLoading) {
            return;
        }

        setWishlistLoading(true);
        setError('');

        let result;
        if (wishlistStatus) {
            result = await removeProductFromWishlist(
                user_id,
                productId
            );
        } else {
            result = await addProductToWishlist(
                user_id,
                productId
            );
        }

        if (result.success) {

            if (wishlistStatus) {
                setWishlistStatus(false);
                if (block === 'wishList') {
                    handleProductCard(productId);
                }
            } else {
                setWishlistStatus(true);
            }

        } else {
            setError(result.error);
        }

        setWishlistLoading(false);
    };


    const handleCartListClick = async () => {

        // Don't do anything if already in cart
        if (cartlistStatus || cartLoading) {
            return;
        }

        setCartLoading(true);
        setError('');

        const result = await addProductToCartlist(
            user_id,
            productId
        );

        if (result.success) {
            setCartlistStatus(true);
        } else {
            setError(result.error);
        }

        setCartLoading(false);
    };

    console.log(product)


    if (loading) {
        return (
            <div className="catalog-skeleton-card"></div>
        );
    }

    if (error) {
        return (
            <div className="product-card home-product-card">
                {error}
            </div>
        );
    }

    if (!product) {
        return null;
    }

    const slug = generateSlug(product.name);

    return (
        <div className="product-card home-product-card">

            {/* {product.badge && product.badge.text && ( */}
            <div className="product-badge-group">
                <span className={`badge badge-${product.badgeType}`}>
                    {product.badgeText}
                </span>
            </div>
            {/* )} */}

            <button
                className={`wishlist-btn ${wishlistStatus ? 'active' : ''}`}
                data-action="wishlist"
                onClick={handleWishlistClick}
                data-product-id={product.id}
                disabled={wishlistLoading}
            >
                <WishlistHeartIcon size={18} isFilled={wishlistStatus} />
            </button>

            <Link to={`/product-details/${product.id}/${slug}`} className="product-image-container" >
                <img src={product.mainImage} alt={product.name} className="product-image" loading="lazy" />
            </Link>

            <div className="product-info">
                <div className="product-brand"> {product.brandPill} </div>
                <h3 >
                    <Link to={`/product-details/${product.id}/${slug}`} className="product-title" >
                        {product.title}
                    </Link>
                </h3>

                <div class="catalog-specs-line">
                    {product.cardSpecs.map(spec => (<span>{spec}</span>))}
                </div>

                {product.badgeType === 'bestseller' ? (
                    <div className="home-stock-bar-wrapper">
                        <div className="home-stock-bar">
                            <div className="home-stock-fill" style={{ width: `${product.salesPercentage}%` }} />
                        </div>
                        <div className="home-stock-text">
                            <span> Sold: {product.soldThisMonth} </span>
                            <span className="home-stock-avail"> Only {product.remaining} units left! </span>
                        </div>
                    </div>
                ) : (
                    <div className="product-rating">
                        <span className="star-rating"> ★★★★★ </span>
                        <span className="rating-text">
                            {`${product.reviewScore || 0} (${product.reviewCount || 0} reviews)`}
                        </span>
                    </div>
                )}

                <div className="product-price-row">
                    <div>
                        <span className="price-current"> {product.currentPrice} </span>
                        <span className="price-original"> {product.oldPrice} </span>
                    </div>
                    <button
                        className="btn btn-sm btn-primary"
                        data-action="add-to-cart"
                        data-product-id={product.id}
                        title={cartlistStatus ? 'This item has already been added to cart' : 'Add to cart'}
                        onClick={handleCartListClick}
                        disabled={cartLoading || cartlistStatus}
                    >
                        {cartlistStatus ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ProductCard;