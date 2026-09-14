import React, { useEffect, useState } from 'react';
import './ProductDetails.css'
import { Link, useParams } from 'react-router-dom';
import { CartIcon, SettingsIcon, WishlistHeartIcon } from '../../../assets/icons/icons';
import { addProductToCartlist, addProductToWishlist, checkWishlistCartStatus, getProductDataById, removeProductFromWishlist } from '../../../api/apiManager';

const ProductDetails = () => {
    const user_id = 'usr_998811223';

    const { productId } = useParams()

    const [product, setProduct] = useState(null);
    const [selectedImage, setSelectedImage] = useState('');
    const [variant, setVariant] = useState([]);
    const [quantity, setQuantity] = useState(1)

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('all');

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

            let savedVariant = [];
            let savedCartData = null;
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

                savedCartData = statusResult.cartData;
                savedVariant = savedCartData?.variant || [];
            }

            const defaultVariant = result.product.variants.map(variantData => {
                const defaultOption = variantData.options.find(
                    option => option.isDefault
                );

                return {
                    type: variantData.type,
                    name: defaultOption?.name || '',
                    priceModifier: defaultOption?.priceModifier || 0
                };
            });

            setProduct(result.product);
            setSelectedImage(result.product.mainImage);
            if (savedVariant.length > 0) {
                setVariant(savedVariant);
            } else {
                setVariant(defaultVariant);
            }

            setLoading(false);
        };




        loadProduct();

        console.log(product)
    }, [productId]);

    const handleVariantSelect = (variantData, option) => {
        setVariant(prevVariant => {
            return prevVariant.map(item =>
                item.type === variantData.type
                    ? {
                        type: variantData.type,
                        name: option.name,
                        priceModifier: option.priceModifier || 0
                    }
                    : item
            );
        });
    };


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
            productId,
            quantity,
            variant
        );

        if (result.success) {
            setCartlistStatus(true);
        } else {
            setError(result.error);
        }

        setCartLoading(false);
    };



    return (
        <main>
            <section className="details-main-section">
                <div className="container">
                    <div className="details-grid">
                        {/* --------------- LEFT COLUMN --------------- */}
                        <div className="details-gallery-col">
                            <div className="details-main-image-frame" id="details-main-image-frame">
                                <img
                                    src={selectedImage || product?.mainImage}
                                    alt={product?.name}
                                    id="details-main-img"
                                />

                                {product?.badge && product?.badge?.text && (
                                    <span className={`details-badge-overlay badge-${product.badge.type}`}>
                                        {product.badge.text}
                                    </span>
                                )}
                            </div>

                            <div className="details-thumbs-row" id="details-thumbs-row">
                                {product?.thumbnails.map((thumbnail, index) => (
                                    <button
                                        key={index}
                                        className={`details-thumb-btn ${selectedImage === thumbnail ? 'active' : ''
                                            }`}
                                        onClick={() => setSelectedImage(thumbnail)}
                                        aria-label={`View product image ${index + 1}`}
                                    >
                                        <img
                                            src={thumbnail}
                                            alt={`${product?.name} view ${index + 1}`}
                                        />
                                    </button>
                                ))}
                            </div>

                            {/* UPGRADED HARDWARE SPECIFICATION CHOOSER CARD */}
                            <div className="details-chooser-card">
                                <div className="details-chooser-header">
                                    <div className="details-chooser-title">
                                        <SettingsIcon />
                                        <span>Hardware Specification Chooser</span>
                                    </div>

                                    {/* <span className="details-chooser-badge">
                                        Select Specs
                                    </span> */}
                                </div>

                                {product?.variants.map((variantData, vIndex) => {

                                    const selectedVariant = variant.find(
                                        item => item.type === variantData.type
                                    );

                                    return (
                                        <div
                                            className="details-chooser-group"
                                            key={vIndex}
                                        >
                                            <div className="details-chooser-label-row">
                                                <span><strong>{variantData.label}:</strong></span>

                                                {/* <strong
                                                    id={`selected-${variantData.type.toLowerCase()}-label`}
                                                >
                                                    {selectedVariant?.name}
                                                </strong> */}
                                            </div>

                                            <div className="details-chooser-options">
                                                {variantData.options.map((opt, oIndex) => {

                                                    const isActive =
                                                        selectedVariant?.name === opt.name;

                                                    return (
                                                        <button
                                                            key={oIndex}
                                                            type="button"
                                                            className={`details-choice-btn ${isActive ? 'active' : ''
                                                                }`}
                                                            disabled={opt.stock === 'Out of Stock'}
                                                            title={
                                                                opt.stock === 'Out of Stock'
                                                                    ? 'Currently out of stock'
                                                                    : ''
                                                            }
                                                            onClick={() =>
                                                                handleVariantSelect(
                                                                    variantData,
                                                                    opt
                                                                )
                                                            }
                                                        >
                                                            <span>{opt.name}</span>

                                                            {/* <span className="choice-price-tag">
                                                                {opt.priceModifier > 0
                                                                    ? `+$${opt.priceModifier}`
                                                                    : opt.stock}
                                                            </span> */}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>



                        </div>

                        {/* --------------- RIGHT COLUMN --------------- */}
                        <div className="details-info-col">
                            <div className="details-meta-top">
                                <span className="details-brand-pill">{product?.brandPill}</span>
                                <span className="details-sku-label">{`SKU: ${product?.sku}`}</span>
                            </div>

                            <h1 className="details-product-title">{product?.title}</h1>

                            {/* PRODUCT BADGES ROW */}
                            {product?.badge && product?.badge?.text && (
                                <div className="details-hero-badges-row">
                                    <span className={`badge badge-${product.badge.type}`}>{product.badge.text}</span>
                                </div>
                            )}

                            {/* UPGRADED QUICK HARDWARE OVERVIEW (TELEMETRY SPEC MATRIX) */}
                            <div className="details-quick-overview-card">
                                <div className="details-quick-overview-header">
                                    <div className="details-telemetry-badge">
                                        <span className="telemetry-live-dot"></span>
                                        <span className="telemetry-title">Primary Hardware Specifications</span>
                                    </div>
                                    {/* <span className="badge badge-accent">{product?.category}</span> */}
                                </div>

                                {/* Modular Stat Matrix Grid (3 Columns on Desktop) */}
                                <div className="details-stat-matrix-grid">
                                    {product?.quickOverview.map((spec, index) => (
                                        <div className="details-stat-tile" key={index}>
                                            {/* <div className="stat-tile-icon">{spec.icon}</div> */}
                                            <div className="stat-tile-content">
                                                <span className="stat-tile-val">{spec.value}</span>
                                                <span className="stat-tile-lbl">{spec.label}</span>
                                                {/* <span className="stat-tile-sub">{spec.sub}</span> */}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Technology Pills Strip */}
                                {/* <div className="details-feature-pills-strip">
                                    {product?.featurePills.map((pill, index) => (
                                        <span key={index} className="quick-feature-pill">{pill}</span>
                                    ))}
                                </div> */}
                            </div>

                            {/* PRICING PART WITH STOCK INFORMATION IN RIGHT BLOCK */}
                            <div className="details-price-stock-box">
                                <div className="details-price-pane">
                                    <div className="details-price-main-row">
                                        <span className="details-price-current">${product?.price.current.toFixed(2)}</span>
                                        <span className="details-price-old">${product?.price.old.toFixed(2)}</span>
                                        <span className="badge badge-error">{product?.price.discount}</span>
                                    </div>
                                    {/* <div className="details-savings-text">
                                        <span className="details-tag-icon">⚡</span>
                                        <span>{product?.promo.savingsText} with code: <strong>{product?.promo.code}</strong></span>
                                    </div> */}
                                </div>
                                {/* <div className="details-price-stock-divider"></div> */}
                                {/* <div className="details-stock-pane">
                                    <div className="details-stock-badge in-stock">
                                        <span className="details-dot"></span>
                                        <span>{product?.stock.status}</span>
                                    </div>
                                    <div className="details-dispatch-note">
                                        {product?.stock.dispatchNote}
                                    </div>
                                    <div className="details-shipping-tag">
                                        <span>{product?.stock.shippingTag}</span>
                                    </div>
                                </div> */}
                            </div>

                            {/* Compatibility Notice Box */}
                            {/* <div className="details-compat-notice-box">
                                <div className="details-compat-icon">⚠️</div>
                                <div className="details-compat-text">
                                    <strong>{product?.compatibilityNotice.title}</strong>
                                    <div>{product?.compatibilityNotice.text}</div>
                                </div>
                            </div> */}

                            {/* Purchase Actions: Quantity + Add to Cart + Wishlist */}
                            <div className="details-purchase-row">
                                <div className="details-quantity-control">
                                    <button className="details-qty-btn" id="qty-minus-btn" onClick={() => setQuantity(preQnt => preQnt !== 1 ? preQnt - 1 : 1)} disabled={quantity === 1}>-</button>
                                    <input type="number" id="details-qty-input" value={quantity} />
                                    <button className="details-qty-btn" id="qty-plus-btn" onClick={() => setQuantity(preQnt => preQnt + 1)}>+</button>
                                </div>

                                <button
                                    className="btn btn-lg btn-primary details-add-cart-btn"
                                    data-action="add-to-cart"
                                    data-product-id={product?.id}
                                    title={
                                        cartlistStatus
                                            ? 'This item has already been added to cart'
                                            : 'Add to cart'
                                    }
                                    onClick={handleCartListClick}
                                    disabled={cartLoading || cartlistStatus}
                                >
                                    <CartIcon /><span>{cartlistStatus ? 'Added to Cart' : 'Add to Cart'}</span>
                                </button>

                                <button
                                    className={`btn btn-lg btn-secondary details-wishlist-btn ${wishlistStatus ? 'active' : ''}`}
                                    id="details-wishlist-toggle-btn"
                                    data-action="wishlist"
                                    onClick={handleWishlistClick}
                                    data-product-id={product?.id}
                                    disabled={wishlistLoading}
                                >
                                    <WishlistHeartIcon size={18} />
                                </button>
                            </div>

                            {/* Instant Buy Now Action */}
                            <Link
                                to="/product-delivary"
                                state={{ source: 'direct', checkoutItems: [{ id: product?.id, quantity, variant }] }}
                                className="btn btn-lg btn-outline details-buy-now-btn" >
                                <span>Buy Now with Express 1-Click Checkout &rarr;</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================================
                5. LOWER SECTION: TABS FILTER + DETAILED CONTENT + NARROW SIMILAR SIDEBAR
                ========================================================================= */}
            <section className="details-bottom-section">
                <div className="container">
                    <div className="details-bottom-layout-grid">
                        {/* LEFT / MAIN CONTENT AREA */}
                        <div className="details-main-content-col">
                            {/* Tab Navigation Filter Buttons */}
                            {/* <div className="details-nav-tabs-bar" role="tablist" aria-label="Product Details Navigation">
                                <button className="details-nav-tab-btn active" data-target="all" role="tab" aria-selected="true">
                                    <span>📋 All Details</span>
                                </button>
                                <button className="details-nav-tab-btn" data-target="specs" role="tab" aria-selected="false">
                                    <span>⚙️ Specifications</span>
                                </button>
                                <button className="details-nav-tab-btn" data-target="description" role="tab" aria-selected="false">
                                    <span>📖 Description & Overview</span>
                                </button>
                                <button className="details-nav-tab-btn" data-target="reviews" role="tab" aria-selected="false">
                                    <span>⭐ Customer Reviews ({product?.reviews.count})</span>
                                </button>
                                <button className="details-nav-tab-btn" data-target="faq" role="tab" aria-selected="false">
                                    <span>💬 FAQ</span>
                                </button>
                            </div> */}

                            {/* Tab Navigation Filter Buttons */}
                            <div
                                className="details-nav-tabs-bar"
                                role="tablist"
                                aria-label="Product Details Navigation"
                            >
                                <button
                                    className={`details-nav-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('all')}
                                    role="tab"
                                    aria-selected={activeTab === 'all'}
                                >
                                    <span>📋 All Details</span>
                                </button>

                                <button
                                    className={`details-nav-tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('specs')}
                                    role="tab"
                                    aria-selected={activeTab === 'specs'}
                                >
                                    <span>⚙️ Specifications</span>
                                </button>

                                <button
                                    className={`details-nav-tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('description')}
                                    role="tab"
                                    aria-selected={activeTab === 'description'}
                                >
                                    <span>📖 Description & Overview</span>
                                </button>

                                <button
                                    className={`details-nav-tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('reviews')}
                                    role="tab"
                                    aria-selected={activeTab === 'reviews'}
                                >
                                    <span>⭐ Customer Reviews ({product?.reviews.count})</span>
                                </button>

                                <button
                                    className={`details-nav-tab-btn ${activeTab === 'faq' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('faq')}
                                    role="tab"
                                    aria-selected={activeTab === 'faq'}
                                >
                                    <span>💬 FAQ</span>
                                </button>
                            </div>




                            <div className="details-tabs-content-wrapper">

                                {/* SPECIFICATIONS */}
                                {(activeTab === 'all' || activeTab === 'specs') && (
                                    <div
                                        className="details-tab-pane"
                                        id="tab-pane-specs"
                                        data-tab="specs"
                                    >
                                        <div
                                            className="home-section-header"
                                            style={{ marginBottom: 'var(--space-4)' }}
                                        >
                                            <div>
                                                <span className="home-section-eyebrow">
                                                    COMPREHENSIVE HARDWARE DATA
                                                </span>

                                                <h2
                                                    className="home-section-title"
                                                    style={{ fontSize: '1.4rem' }}
                                                >
                                                    Technical Specifications
                                                </h2>
                                            </div>
                                        </div>

                                        <div className="details-specs-table-wrapper">
                                            <table className="details-specs-table">
                                                <tbody>
                                                    {product?.specs.map((spec, index) => (
                                                        <React.Fragment key={index}>
                                                            <tr className="details-spec-category">
                                                                <th colSpan="2">
                                                                    {spec.category}
                                                                </th>
                                                            </tr>

                                                            {spec.rows.map((row, rIndex) => (
                                                                <tr key={rIndex}>
                                                                    <td className="details-spec-name">
                                                                        {row.name}
                                                                    </td>

                                                                    <td className="details-spec-val">
                                                                        {row.value}
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </React.Fragment>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}

                                {/* DESCRIPTION */}
                                {(activeTab === 'all' || activeTab === 'description') && (
                                    <div
                                        className="details-tab-pane"
                                        id="tab-pane-description"
                                        data-tab="description"
                                    >
                                        <div
                                            className="home-section-header"
                                            style={{ marginBottom: 'var(--space-4)' }}
                                        >
                                            <div>
                                                <span className="home-section-eyebrow">
                                                    ENGINEERING & OVERVIEW
                                                </span>

                                                <h2
                                                    className="home-section-title"
                                                    style={{ fontSize: '1.4rem' }}
                                                >
                                                    Product Overview & Box Contents
                                                </h2>
                                            </div>
                                        </div>

                                        <div className="details-overview-box">
                                            <div className="details-overview-grid">

                                                <div className="details-overview-text">
                                                    <h3 className="details-section-heading">
                                                        {product?.description.heading}
                                                    </h3>

                                                    {product?.description.paragraphs.map(
                                                        (paragraph, index) => (
                                                            <p key={index}>{paragraph}</p>
                                                        )
                                                    )}

                                                    <h4
                                                        style={{
                                                            marginTop: 'var(--space-5)',
                                                            fontSize: '1.05rem',
                                                            fontWeight: '700'
                                                        }}
                                                    >
                                                        What's in the Box
                                                    </h4>

                                                    <ul className="details-box-list">
                                                        {product?.description.boxContents.map(
                                                            (content, index) => (
                                                                <li key={index}>{content}</li>
                                                            )
                                                        )}
                                                    </ul>
                                                </div>

                                                <div className="details-overview-visual">
                                                    <div className="details-box-card">
                                                        <h4
                                                            style={{
                                                                fontSize: '0.95rem',
                                                                fontWeight: '700',
                                                                color: 'var(--color-text-primary)',
                                                                marginBottom: 'var(--space-3)'
                                                            }}
                                                        >
                                                            Verified Clearance & Compatibility
                                                        </h4>

                                                        <div className="details-compat-check-list">
                                                            {product?.compatibilityChecks.map(
                                                                (compatibility, index) => (
                                                                    <div
                                                                        key={index}
                                                                        className={`compat-check-item ${compatibility.icon}`}
                                                                    >
                                                                        <strong>
                                                                            {compatibility.text}
                                                                        </strong>
                                                                    </div>
                                                                )
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* REVIEWS */}
                                {(activeTab === 'all' || activeTab === 'reviews') && (
                                    <div
                                        className="details-tab-pane"
                                        id="tab-pane-reviews"
                                        data-tab="reviews"
                                    >
                                        <div
                                            className="home-section-header"
                                            style={{ marginBottom: 'var(--space-4)' }}
                                        >
                                            <div>
                                                <span className="home-section-eyebrow">
                                                    VERIFIED BUILDER FEEDBACK
                                                </span>

                                                <h2
                                                    className="home-section-title"
                                                    style={{ fontSize: '1.4rem' }}
                                                >
                                                    Customer Reviews & Benchmarks
                                                </h2>
                                            </div>

                                            <button className="btn btn-outline">
                                                Write a Review
                                            </button>
                                        </div>

                                        <div className="details-reviews-summary-grid">

                                            <div className="details-reviews-score-box">
                                                <div className="details-score-number">
                                                    {product?.reviews.score}
                                                </div>

                                                <div
                                                    className="star-rating"
                                                    style={{
                                                        fontSize: '1.35rem',
                                                        marginBottom: '4px'
                                                    }}
                                                >
                                                    ★★★★★
                                                </div>

                                                <div className="details-score-count">
                                                    Based on {product?.reviews.count} verified purchases
                                                </div>

                                                <div className="details-recommend-rate">
                                                    {product?.reviews.recommendRate}% of customers
                                                    recommend this product
                                                </div>
                                            </div>

                                            <div className="details-rating-bars">
                                                {product?.reviews.bars.map((bar, index) => (
                                                    <div
                                                        key={index}
                                                        className="details-bar-row"
                                                    >
                                                        <span>{bar.stars} Stars</span>

                                                        <div className="details-bar-track">
                                                            <div
                                                                className="details-bar-fill"
                                                                style={{
                                                                    width: `${bar.percentage}%`
                                                                }}
                                                            />
                                                        </div>

                                                        <span>{bar.percentage}%</span>
                                                    </div>
                                                ))}
                                            </div>

                                        </div>

                                        <div className="details-reviews-list">
                                            {product?.reviews.list.map((review, index) => (
                                                <div
                                                    key={index}
                                                    className="details-review-card"
                                                >
                                                    <div className="details-review-header">
                                                        <div>
                                                            <div className="star-rating">
                                                                ★★★★★
                                                            </div>

                                                            <h4 className="details-review-title">
                                                                {review.title}
                                                            </h4>
                                                        </div>

                                                        <span className="details-review-date">
                                                            {review.date}
                                                        </span>
                                                    </div>

                                                    <p className="details-review-body">
                                                        {review.body}
                                                    </p>

                                                    <div className="details-reviewer-meta">
                                                        <strong>{review.reviewer}</strong>

                                                        <span className="home-verified-check">
                                                            ✓ Verified Purchase
                                                        </span>

                                                        <span className="details-helpful-count">
                                                            Helpful ({review.helpful})
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* FAQ */}
                                {(activeTab === 'all' || activeTab === 'faq') && (
                                    <div
                                        className="details-tab-pane"
                                        id="tab-pane-faq"
                                        data-tab="faq"
                                    >
                                        <div
                                            className="home-section-header"
                                            style={{ marginBottom: 'var(--space-4)' }}
                                        >
                                            <div>
                                                <span className="home-section-eyebrow">
                                                    COMMUNITY HARDWARE QUESTIONS
                                                </span>

                                                <h2
                                                    className="home-section-title"
                                                    style={{ fontSize: '1.4rem' }}
                                                >
                                                    Frequently Asked Questions
                                                </h2>
                                            </div>

                                            <button className="btn btn-outline">
                                                Ask a Question
                                            </button>
                                        </div>

                                        <div className="details-qa-list">
                                            {product?.faq.map((faq, index) => (
                                                <div
                                                    key={index}
                                                    className="details-qa-item"
                                                >
                                                    <div className="details-qa-q">
                                                        <strong>Q:</strong> {faq.q}
                                                    </div>

                                                    <div className="details-qa-a">
                                                        <strong>A:</strong> {faq.a}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                            </div>




                            {/* Tab Content Wrapper */}

                        </div>

                        {/* RIGHT COLUMN: NARROW VERTICAL BLOCK OF SIMILAR PRODUCTS */}
                        {/* <aside className="details-similar-sidebar-col" aria-label="Similar Hardware">
                            <div className="details-similar-sidebar-card">
                                <div className="details-similar-header">
                                    <div>
                                        <span className="details-similar-eyebrow">MATCHING GEAR</span>
                                        <h3 className="details-similar-title">Similar Products</h3>
                                    </div>
                                    <a href="products.html?category=graphics-cards" className="details-similar-view-all">All GPUs &rarr;</a>
                                </div>
                                <div className="details-similar-list">
                                    
                                    {product?.similarProducts.map((product, index) => (
                                        <div key={index} className="similar-product-card">
                                            <img src={product?.image} alt={product?.title} className="similar-product-thumb" />
                                            <div className="similar-product-details">
                                                <span className="similar-product-brand">{product?.brand}</span>
                                                <h4 className="similar-product-title" title={product?.title}>{product?.title}</h4>
                                                <span className="similar-product-spec">{product?.spec}</span>
                                                <div className="similar-product-bottom">
                                                    <span className="similar-product-price">${product?.price.toFixed(2)}</span>
                                                    <button className="similar-add-btn" data-product-id={product?.id} data-product-title={product?.title}>Add</button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </aside> */}
                    </div>
                </div>
            </section>

            {/* =========================================================================
                6. FREQUENTLY BOUGHT TOGETHER (CROSS-SELLING BUNDLE)
                ========================================================================= */}
            {/* <section className="details-bundle-section">
                <div className="container">
                    <div className="details-bundle-card">
                        <div className="home-section-header" style={{ marginBottom: 'var(--space-4)' }}>
                            <div>
                                <span className="home-section-eyebrow">RECOMMENDED BUILD BUNDLE</span>
                                <h3 className="home-section-title" style={{ fontSize: '1.35rem' }}>Frequently Bought Together</h3>
                            </div>
                        </div>
                        <div className="details-bundle-grid">
                            
                            <div className="details-bundle-items">
                                {product?.bundle.items.map((item, index) => (
                                    <div key={index} className="details-bundle-item">
                                        <img src={item.image} alt={item.name} />
                                        <div>
                                            <strong>{item.name}</strong>
                                            <div style={{ color: 'var(--color-accent)', fontWeight: '700' }}>${item.price.toFixed(2)}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="details-bundle-cta">
                                <div className="details-bundle-total-label">Combined Bundle Price:</div>
                                <div className="details-bundle-total-price">{`$${product?.bundle.totalPrice.toFixed(2)}`}</div>
                                <div className="details-bundle-savings">{product?.bundle.savings}</div>
                                <button className="btn btn-primary btn-block" style={{ marginTop: 'var(--space-3)' }} >
                                    {`Add All ${product?.bundle.items.length} to Cart`}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}

            {/* =========================================================================
                7. BUYING GUIDE LINK BANNER
                ========================================================================= */}
            {/* <section className="details-guide-banner-section">
                <div className="container">
                    <div className="details-guide-banner">
                        <div>
                            <span className="home-section-eyebrow" style={{ color: '#a5b4fc' }}>{product?.guideBanner.eyebrow}</span>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#ffffff', margin: '4px 0' }}>{product?.guideBanner.title}</h3>
                            <p style={{ fontSize: '0.85rem', color: '#cbd5e1', margin: '0' }}>{product?.guideBanner.text}</p>
                        </div>
                        <a href={product?.guideBanner.link} className="btn btn-secondary">Read GPU Guide &rarr;</a>
                    </div>
                </div>
            </section> */}
        </main>
    );
};

export default ProductDetails;