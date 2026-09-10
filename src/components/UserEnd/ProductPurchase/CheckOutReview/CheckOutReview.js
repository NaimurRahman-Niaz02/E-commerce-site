import React, { useEffect, useMemo, useState } from 'react';
import './CheckOutReview.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { getProductDataById } from '../../../../FakeData/manageDataset';

const CheckOutReview = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [checkoutItems, setCheckoutItems] = useState([]);
    const [products, setProducts] = useState({});
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [shippingMethod, setShippingMethod] = useState('standard');
    const [shippingCost, setShippingCost] = useState(0);

    const [agreedToTerms, setAgreedToTerms] = useState(true);
    const [coupon, setCoupon] = useState('');
    const [discount, setDiscount] = useState(0);
    const [error, setError] = useState('');

    const [loading, setLoading] = useState(true);

    /*
     * Checkout state received from Delivery page
     *
     * {
     *   source,
     *   checkoutItems,
     *   selectedAddressId,
     *   selectedAddress,
     *   shippingMethod,
     *   shippingCost
     * }
     */

    useEffect(() => {
        const loadReviewData = async () => {
            setLoading(true);
            setError('');

            try {
                const state = location.state;

                if (!state) {
                    setError('Checkout information is missing.');
                    setLoading(false);
                    return;
                }

                const items = state.checkoutItems || [];

                if (!items.length) {
                    setError('No products found for this checkout.');
                    setLoading(false);
                    return;
                }

                /*
                 * Load product information for every checkout item.
                 */
                const productResults = await Promise.all(
                    items.map(async (item) => {
                        const result = await getProductDataById(item.id);

                        return {
                            id: item.id,
                            product: result.success ? result.product : null
                        };
                    })
                );

                const productMap = {};

                productResults.forEach(({ id, product }) => {
                    productMap[id] = product;
                });

                setCheckoutItems(items);
                setProducts(productMap);

                setSelectedAddress(state.selectedAddress || null);

                setShippingMethod(
                    state.shippingMethod || 'standard'
                );

                setShippingCost(
                    Number(state.shippingCost) || 0
                );

            } catch (err) {
                console.error('Failed to load checkout review:', err);
                setError('Unable to load checkout review.');
            } finally {
                setLoading(false);
            }
        };

        loadReviewData();
    }, [location.state]);

    /*
     * Get the price of one checkout item.
     *
     * Product base price
     * +
     * variant price modifiers
     */
    const getItemUnitPrice = (item) => {
        const product = products[item.id];

        if (!product) {
            return 0;
        }

        const basePrice =
            Number(product.price?.current) || 0;

        const variantPrice = (item.variant || []).reduce(
            (total, variant) =>
                total + (Number(variant.priceModifier) || 0),
            0
        );

        return basePrice + variantPrice;
    };

    /*
     * Calculate subtotal.
     */
    const subtotal = useMemo(() => {
        return checkoutItems.reduce((total, item) => {
            const unitPrice = getItemUnitPrice(item);

            return total + unitPrice * Number(item.quantity || 0);
        }, 0);
    }, [checkoutItems, products]);

    /*
     * Estimated tax.
     *
     * Currently using the same 8% tax from your original design.
     */
    const tax = useMemo(() => {
        return (subtotal - discount) * 0.08;
    }, [subtotal, discount]);

    /*
     * Grand total.
     */
    const grandTotal = useMemo(() => {
        return (
            subtotal -
            discount +
            shippingCost +
            tax
        );
    }, [subtotal, discount, shippingCost, tax]);

    /*
     * Apply coupon.
     *
     * This is kept simple for now because there is no
     * coupon API in the current architecture.
     */
    const handleApplyCoupon = () => {
        const code = coupon.trim().toUpperCase();

        if (!code) {
            setDiscount(0);
            return;
        }

        /*
         * Temporary example coupon.
         * Replace this with your coupon API later.
         */
        if (code === 'LUMEN10') {
            setDiscount(subtotal * 0.10);
            setError('');
        } else {
            setDiscount(0);
            setError('Invalid coupon code.');
        }
    };

    /*
     * Continue to Payment.
     */
    const handleContinueToPayment = () => {
        setError('');

        if (!selectedAddress) {
            setError('Please select a shipping address.');
            return;
        }

        if (!agreedToTerms) {
            setError('Please agree to the Terms of Sale before continuing.');
            return;
        }

        navigate('/product-payment', {
            state: {
                source: location.state?.source || 'cart',

                checkoutItems,

                selectedAddressId:
                    location.state?.selectedAddressId || selectedAddress.id,

                selectedAddress,

                shippingMethod,

                shippingCost,

                subtotal,

                discount,

                tax,

                grandTotal,

                coupon: coupon.trim().toUpperCase()
            }
        });
    };

    /*
     * Format money.
     */
    const formatPrice = (price) => {
        return `$${Number(price || 0).toFixed(2)}`;
    };

    /*
     * Loading state
     */
    if (loading) {
        return (
            <main className="checkout-main-content">
                <div className="container">
                    <p>Loading order review...</p>
                </div>
            </main>
        );
    }

    /*
     * Error state
     */
    if (error && !checkoutItems.length) {
        return (
            <main className="checkout-main-content">
                <div className="container">
                    <div className="checkout-card-section">
                        <h2 className="checkout-section-heading">
                            Unable to Review Order
                        </h2>

                        <p>{error}</p>

                        <Link
                            to="/product-delivary"
                            className="btn btn-outline"
                        >
                            &larr; Back to Delivery
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const shippingLabel = {
        standard: 'Standard Carbon-Neutral Delivery',
        express: 'Express Priority Air',
        sameday: 'Same-Day Priority Courier'
    };

    return (
        <main className="checkout-main-content">
            <div className="container">

                {/* 4-STEP CHECKOUT PROGRESS BAR */}
                <div className="checkout-progress-bar">

                    <div
                        className="checkout-progress-step completed"
                        id="prog-step-1"
                    >
                        <div className="checkout-step-circle">
                            ✓
                        </div>

                        <span>Delivery</span>
                    </div>

                    <div className="checkout-progress-line completed"></div>

                    <div
                        className="checkout-progress-step active"
                        id="prog-step-2"
                    >
                        <div className="checkout-step-circle">
                            02
                        </div>

                        <span>Review Order</span>
                    </div>

                    <div className="checkout-progress-line"></div>

                    <div
                        className="checkout-progress-step"
                        id="prog-step-3"
                    >
                        <div className="checkout-step-circle">
                            03
                        </div>

                        <span>Payment</span>
                    </div>

                    <div className="checkout-progress-line"></div>

                    <div
                        className="checkout-progress-step"
                        id="prog-step-4"
                    >
                        <div className="checkout-step-circle">
                            04
                        </div>

                        <span>Confirmation</span>
                    </div>

                </div>


                {/* 2-COLUMN REVIEW LAYOUT */}
                <div className="checkout-layout-grid">

                    {/* LEFT COLUMN */}
                    <div className="checkout-steps-col">

                        <section className="checkout-card-section">

                            <div className="checkout-section-title-row">

                                <div className="checkout-step-indicator">
                                    2
                                </div>

                                <div>
                                    <h1 className="checkout-section-heading">
                                        Review Your Hardware Order
                                    </h1>

                                    <span className="checkout-section-hint">
                                        Verify your hardware products, delivery destination, and payment preference
                                    </span>
                                </div>

                            </div>


                            {/* PRODUCTS */}
                            <h3
                                className="checkout-subheading"
                                style={{
                                    marginTop: 'var(--space-4)'
                                }}
                            >
                                Purchased Hardware Components
                            </h3>

                            <div
                                className="checkout-review-items"
                                id="checkout-review-items-container"
                            >

                                {checkoutItems.map((item) => {

                                    const product = products[item.id];

                                    if (!product) {
                                        return (
                                            <div
                                                key={item.id}
                                                className="checkout-review-item-row"
                                            >
                                                <div className="checkout-review-item-body">
                                                    <strong>
                                                        Product unavailable
                                                    </strong>
                                                </div>
                                            </div>
                                        );
                                    }

                                    const unitPrice =
                                        getItemUnitPrice(item);

                                    const itemTotal =
                                        unitPrice *
                                        Number(item.quantity || 0);

                                    return (
                                        <div
                                            className="checkout-review-item-row"
                                            key={item.id}
                                        >

                                            <img
                                                src={product.mainImage}
                                                alt={product.title}
                                            />

                                            <div className="checkout-review-item-body">

                                                <strong>
                                                    {product.title}
                                                </strong>

                                                {item.variant?.length > 0 && (
                                                    <small>
                                                        {item.variant.map(
                                                            (variant, index) => (
                                                                <React.Fragment
                                                                    key={index}
                                                                >
                                                                    {variant.name}
                                                                    {variant.value
                                                                        ? `: ${variant.value}`
                                                                        : ''}
                                                                    {index <
                                                                    item.variant.length - 1
                                                                        ? ' • '
                                                                        : ''}
                                                                </React.Fragment>
                                                            )
                                                        )}
                                                    </small>
                                                )}

                                                <div className="checkout-review-qty-price">

                                                    <span>
                                                        Quantity:{' '}
                                                        <strong>
                                                            {item.quantity}
                                                        </strong>
                                                    </span>

                                                    <span>
                                                        Unit Price:{' '}
                                                        <strong>
                                                            {formatPrice(unitPrice)}
                                                        </strong>
                                                    </span>

                                                </div>

                                            </div>

                                            <strong className="checkout-review-item-total">
                                                {formatPrice(itemTotal)}
                                            </strong>

                                        </div>
                                    );
                                })}

                            </div>


                            {/* SNAPSHOT CARDS */}
                            <div
                                className="checkout-review-snapshots"
                                style={{
                                    marginTop: 'var(--space-6)'
                                }}
                            >

                                {/* SHIPPING ADDRESS */}
                                <div className="checkout-review-card">

                                    <div className="checkout-review-card-header">

                                        <strong>
                                            📍 Shipping Destination
                                        </strong>

                                        <Link
                                            to="/product-delivary"
                                            state={{
                                                source:
                                                    location.state?.source ||
                                                    'cart',
                                                checkoutItems
                                            }}
                                            className="checkout-edit-step-btn"
                                        >
                                            Edit
                                        </Link>

                                    </div>

                                    {selectedAddress ? (
                                        <>
                                            <p>
                                                {selectedAddress.recipientName}
                                                {' • '}
                                                {selectedAddress.street}
                                                {selectedAddress.city &&
                                                    `, ${selectedAddress.city}`}
                                                {selectedAddress.state &&
                                                    `, ${selectedAddress.state}`}
                                                {selectedAddress.zipCode &&
                                                    ` ${selectedAddress.zipCode}`}
                                                {selectedAddress.country &&
                                                    `, ${selectedAddress.country}`}
                                            </p>

                                            <small
                                                style={{
                                                    color:
                                                        'var(--color-text-muted)'
                                                }}
                                            >
                                                {selectedAddress.phone}
                                            </small>
                                        </>
                                    ) : (
                                        <p>
                                            No shipping address selected.
                                        </p>
                                    )}

                                </div>


                                {/* DELIVERY SPEED */}
                                <div className="checkout-review-card">

                                    <div className="checkout-review-card-header">

                                        <strong>
                                            🚚 Delivery Speed
                                        </strong>

                                        <Link
                                            to="/product-delivary"
                                            state={{
                                                source:
                                                    location.state?.source ||
                                                    'cart',
                                                checkoutItems,
                                                selectedAddress
                                            }}
                                            className="checkout-edit-step-btn"
                                        >
                                            Change
                                        </Link>

                                    </div>

                                    <p>
                                        {shippingLabel[shippingMethod] ||
                                            'Standard Carbon-Neutral Delivery'}
                                    </p>

                                    <small
                                        style={{
                                            color:
                                                'var(--color-success)',
                                            fontWeight: 700
                                        }}
                                    >
                                        {shippingCost === 0
                                            ? 'FREE'
                                            : formatPrice(shippingCost)}
                                    </small>

                                </div>


                                {/* PAYMENT */}
                                <div className="checkout-review-card">

                                    <div className="checkout-review-card-header">

                                        <strong>
                                            💳 Payment Preference
                                        </strong>

                                        <span className="checkout-edit-step-btn">
                                            Step 3
                                        </span>

                                    </div>

                                    <p>
                                        Credit / Debit Card
                                    </p>

                                    <small
                                        style={{
                                            color:
                                                'var(--color-text-muted)'
                                        }}
                                    >
                                        Payment details entered in Step 3
                                    </small>

                                </div>

                            </div>


                            {/* AGREEMENT */}
                            <div
                                className="checkout-checkbox-row"
                                style={{
                                    marginTop: 'var(--space-6)',
                                    padding: 'var(--space-4)',
                                    background:
                                        'var(--color-surface-subtle)',
                                    borderRadius:
                                        'var(--radius-lg)',
                                    border:
                                        '1px solid var(--color-border)'
                                }}
                            >

                                <label className="checkbox-group">

                                    <input
                                        type="checkbox"
                                        id="terms-agree-checkbox"
                                        checked={agreedToTerms}
                                        onChange={(e) =>
                                            setAgreedToTerms(
                                                e.target.checked
                                            )
                                        }
                                    />

                                    <span
                                        style={{
                                            fontSize: '0.8125rem'
                                        }}
                                    >
                                        I agree to the LUMEN Hardware{' '}

                                        <Link
                                            to="/about"
                                            style={{
                                                color:
                                                    'var(--color-accent)',
                                                fontWeight: 700
                                            }}
                                        >
                                            Terms of Sale
                                        </Link>

                                        , 30-Day Return Policy, and factory warranty conditions.
                                    </span>

                                </label>

                            </div>


                            {/* ERROR */}
                            {error && (
                                <p
                                    style={{
                                        color:
                                            'var(--color-danger)',
                                        marginTop:
                                            'var(--space-3)'
                                    }}
                                >
                                    {error}
                                </p>
                            )}


                            {/* ACTIONS */}
                            <div
                                className="checkout-step-footer flex-between"
                                style={{
                                    marginTop:
                                        'var(--space-6)'
                                }}
                            >

                                <Link
                                    to="/product-delivary"
                                    state={{
                                        source:
                                            location.state?.source ||
                                            'cart',
                                        checkoutItems,
                                        selectedAddressId:
                                            location.state
                                                ?.selectedAddressId,
                                        selectedAddress,
                                        shippingMethod,
                                        shippingCost
                                    }}
                                    className="btn btn-outline"
                                >
                                    &larr; Back to Delivery
                                </Link>


                                <button
                                    type="button"
                                    className="btn btn-lg btn-primary"
                                    id="btn-continue-payment"
                                    onClick={
                                        handleContinueToPayment
                                    }
                                >
                                    <span>
                                        Continue to Payment &rarr;
                                    </span>
                                </button>

                            </div>

                        </section>

                    </div>


                    {/* RIGHT COLUMN */}
                    <aside
                        className="checkout-summary-col"
                        aria-label="Order Pricing Summary"
                    >

                        <div className="checkout-summary-card">

                            <h3 className="checkout-summary-title">
                                Price Summary
                            </h3>

                            <span
                                className="checkout-summary-sub"
                                id="checkout-flow-label"
                            >
                                {location.state?.source === 'buyNow'
                                    ? 'Buy Now Flow (1 Item)'
                                    : `Cart Flow (${checkoutItems.length} ${
                                          checkoutItems.length === 1
                                              ? 'Item'
                                              : 'Items'
                                      })`}
                            </span>


                            {/* PROMO */}
                            <div className="checkout-promo-box">

                                <input
                                    type="text"
                                    id="chk-coupon-input"
                                    placeholder="Coupon Code (e.g. LUMEN10)"
                                    className="checkout-coupon-input"
                                    value={coupon}
                                    onChange={(e) =>
                                        setCoupon(e.target.value)
                                    }
                                />

                                <button
                                    type="button"
                                    id="chk-apply-coupon-btn"
                                    className="btn btn-sm btn-secondary"
                                    onClick={
                                        handleApplyCoupon
                                    }
                                >
                                    Apply
                                </button>

                            </div>


                            <hr
                                className="divider"
                                style={{
                                    marginBlock:
                                        'var(--space-4)'
                                }}
                            />


                            {/* PRICING */}
                            <div className="checkout-pricing-table">

                                <div className="checkout-price-row">

                                    <span>
                                        Items Subtotal:
                                    </span>

                                    <strong id="chk-subtotal-val">
                                        {formatPrice(subtotal)}
                                    </strong>

                                </div>


                                {discount > 0 && (
                                    <div
                                        className="checkout-price-row"
                                        id="chk-discount-row"
                                        style={{
                                            color:
                                                'var(--color-success)'
                                        }}
                                    >

                                        <span>
                                            Promotion Discount:
                                        </span>

                                        <strong id="chk-discount-val">
                                            -{formatPrice(discount)}
                                        </strong>

                                    </div>
                                )}


                                <div className="checkout-price-row">

                                    <span>
                                        Delivery / Shipping:
                                    </span>

                                    <strong id="chk-shipping-val">

                                        {shippingCost === 0
                                            ? 'FREE'
                                            : formatPrice(
                                                  shippingCost
                                              )}

                                    </strong>

                                </div>


                                <div className="checkout-price-row">

                                    <span>
                                        Estimated Tax (8%):
                                    </span>

                                    <strong id="chk-tax-val">
                                        {formatPrice(tax)}
                                    </strong>

                                </div>


                                <hr
                                    className="divider"
                                    style={{
                                        marginBlock:
                                            'var(--space-3)'
                                    }}
                                />


                                <div className="checkout-price-total-row">

                                    <span>
                                        Grand Total:
                                    </span>

                                    <strong
                                        className="checkout-grand-total"
                                        id="chk-grand-total-val"
                                    >
                                        {formatPrice(
                                            grandTotal
                                        )}
                                    </strong>

                                </div>

                            </div>


                            {/* GUARANTEES */}
                            <div
                                className="checkout-summary-guarantees"
                                style={{
                                    marginTop:
                                        'var(--space-5)'
                                }}
                            >

                                <div className="chk-guarantee-item">
                                    ✓ 100% Genuine Hardware with Factory Seal
                                </div>

                                <div className="chk-guarantee-item">
                                    ✓ Full 3-Year Official Manufacturer Warranty
                                </div>

                                <div className="chk-guarantee-item">
                                    ✓ 30-Day Money-Back No-Hassle Returns
                                </div>

                            </div>

                        </div>

                    </aside>

                </div>

            </div>
        </main>
    );
};

export default CheckOutReview;