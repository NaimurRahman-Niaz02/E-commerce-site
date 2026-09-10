import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

import {
    addProductToCartlist,
    addProductToWishlist,
    checkWishlistCartStatus,
    getProductDataById,
    removeProductFromWishlist
} from '../../../FakeData/manageDataset';

import { WishlistHeartIcon } from '../../../icons/icons';
import { generateSlug } from '../../Common/Functions';

const ProductCard = ({ productId, block = '', handleProductCard = () => { } }) => {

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

            setLoading(true);
            setError('');

            const result = await getProductDataById(productId);

            if (!result.success) {
                setError(result.error);
                setLoading(false);
                return;
            }

            if (user_id) {

                const statusResult = await checkWishlistCartStatus(
                    user_id,
                    productId
                );

                if (!statusResult.success) {
                    setError(statusResult.error);
                    setLoading(false);
                    return;
                }

                setWishlistStatus(statusResult.wishlistStatus);
                setCartlistStatus(statusResult.cartStatus);
            }

            setProduct(result.product);
            setLoading(false);
        };

        loadProduct();

    }, [productId]);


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
            setWishlistStatus(prevStatus => !prevStatus);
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


    if (loading) {
        return (
            <div className="product-card home-product-card">
                Data loading...
            </div>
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

            {/* <div className="product-badge-group">
                {product.badges.map(badge => (
                    <span
                        className={`badge ${badge.style}`}
                        key={badge.text}
                    >
                        {badge.text}
                    </span>
                ))}
            </div> */}

            <button
                className={`wishlist-btn ${wishlistStatus ? 'active' : ''}`}
                data-action="wishlist"
                onClick={handleWishlistClick}
                data-product-id={product.id}
                disabled={wishlistLoading}
            >
                <WishlistHeartIcon size={18} />
            </button>

            <Link
                to={`/product-details/${product.id}/${slug}`}
                className="product-image-container"
            >
                <img
                    src={product.mainImage}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                />
            </Link>

            <div className="product-info">

                <div className="product-brand">
                    {product.brandPill}
                </div>

                <h3 className="product-title">
                    <Link
                        to={`/product-details/${product.id}/${slug}`}
                    >
                        {product.title}
                    </Link>
                </h3>

                <div className="product-rating">
                    <span className="star-rating">
                        ★★★★★
                    </span>

                    <span className="rating-text">
                        {`${product.reviews?.score || 0} (${product.reviews?.count || 0} reviews)`}
                    </span>
                </div>

                {block === 'homeFlashDeal' && (
                    <div className="home-stock-bar-wrapper">

                        <div className="home-stock-bar">
                            <div
                                className="home-stock-fill"
                                style={{ width: '90%' }}
                            />
                        </div>

                        <div className="home-stock-text">
                            <span>
                                Sold: {product.salesMetrics?.unitsSoldThisMonth}
                            </span>

                            <span className="home-stock-avail">
                                Only {product.salesMetrics?.flashDeal?.remaining} units left!
                            </span>
                        </div>

                    </div>
                )}

                <div className="product-price-row">

                    <div>
                        <span className="price-current">
                            {product.price?.current}
                        </span>

                        <span className="price-original">
                            {product.price?.original}
                        </span>
                    </div>

                    <button
                        className="btn btn-sm btn-primary"
                        data-action="add-to-cart"
                        data-product-id={product.id}
                        title={
                            cartlistStatus
                                ? 'This item has already been added to cart'
                                : 'Add to cart'
                        }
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