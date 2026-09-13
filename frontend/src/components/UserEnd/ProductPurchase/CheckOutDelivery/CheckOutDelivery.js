
import React, { useEffect, useState } from 'react';
import './CheckOutDelivery.css';
import { Link, useLocation } from 'react-router-dom';

import { getProductDataByI, getProductDataById, getUserData} from '../../../../api/apiManager';


const CheckOutDelivery = () => {

    const user_id = 'usr_998811223';

    const location = useLocation();

    /*
        checkoutItems comes from either:

        Cart:
        [
            {
                id,
                quantity,
                variant
            },
            ...
        ]

        OR Product Details:
        [
            {
                id,
                quantity,
                variant
            }
        ]
    */
    const requestedItems = location.state?.checkoutItems || [];

    const checkoutSource = location.state?.source || 'cart';


    const [checkoutItems, setCheckoutItems] = useState([]);

    const [addresses, setAddresses] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState('');

    const [shippingMethod, setShippingMethod] = useState('standard');

    const [isNewAddressOpen, setIsNewAddressOpen] = useState(false);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');


    /*
        Load products + user addresses
    */
    useEffect(() => {

        const loadCheckoutData = async () => {

            setLoading(true);
            setError('');

            if (requestedItems.length === 0) {
                setError('No items selected for checkout.');
                setLoading(false);
                return;
            }

            try {

                /*
                    Fetch all product data.

                    We only received:
                    id + quantity + variant

                    Product information comes from the server.
                */
                const productResults = await Promise.all(
                    requestedItems.map(async (item) => {

                        const productResult = await getProductDataById(
                            item.id
                        );

                        if (!productResult.success) {
                            return null;
                        }

                        return {
                            ...item,
                            product: productResult.product
                        };
                    })
                );


                const validItems = productResults.filter(
                    item => item !== null
                );


                if (validItems.length === 0) {
                    setError('Unable to load checkout products.');
                    setLoading(false);
                    return;
                }


                /*
                    Fetch user's saved addresses.
                */
                const userResult = await getUserData(user_id);

                if (!userResult.success) {
                    setError(userResult.error);
                    setLoading(false);
                    return;
                }


                const userAddresses = userResult.user?.addresses || [];

                setCheckoutItems(validItems);
                setAddresses(userAddresses);


                /*
                    Automatically select the default address.
                */
                const defaultAddress = userAddresses.find(
                    address => address.isDefault
                );

                if (defaultAddress) {
                    setSelectedAddressId(defaultAddress.id);
                } else if (userAddresses.length > 0) {
                    setSelectedAddressId(userAddresses[0].id);
                }


            } catch (error) {

                console.error(error);
                setError('Unable to load checkout information.');

            } finally {

                setLoading(false);

            }
        };


        loadCheckoutData();

    }, [location.state]);


    /*
        Find selected address.
    */
    const selectedAddress = addresses.find(
        address => address.id === selectedAddressId
    );


    /*
        Shipping methods.
    */
    const shippingMethods = {
        standard: {
            name: 'Standard Carbon-Neutral Delivery',
            description:
                'Delivered in 3–5 business days via FedEx Ground with full transit insurance.',
            estimated:
                'Estimated Delivery: Sep 2 – Sep 4, 2026',
            price: 0
        },

        express: {
            name: 'Express Priority Air (Recommended for GPUs)',
            description:
                'Delivered in 1–2 business days with signature requirement and tamper-evident seal.',
            estimated:
                'Estimated Delivery: Aug 30 – Aug 31, 2026',
            price: 14.99
        },

        sameday: {
            name: 'Same-Day Priority Courier (Bay Area Only)',
            description:
                'Guaranteed direct delivery within 6 hours from our local distribution hub.',
            estimated:
                'Estimated Delivery: Today by 7:00 PM',
            price: 24.99
        }
    };


    /*
        Calculate price for one checkout item.

        Base product price
        +
        selected variant modifiers
    */
    const getItemPrice = (item) => {

        const basePrice =
            Number(item.product?.price?.current) || 0;

        const variantPrice = (item.variant || []).reduce(
            (total, variant) =>
                total + (Number(variant.priceModifier) || 0),
            0
        );

        return basePrice + variantPrice;
    };


    /*
        Calculate checkout subtotal.
    */
    const subtotal = checkoutItems.reduce(
        (total, item) => {

            const itemPrice = getItemPrice(item);

            return total + (itemPrice * item.quantity);

        },
        0
    );


    const selectedShipping = shippingMethods[shippingMethod];

    const shippingPrice = selectedShipping.price;

    const total = subtotal + shippingPrice;


    /*
        Continue to Review Order.

        Everything needed by the next checkout page is passed
        through router state.
    */
    const reviewState = {
        checkoutItems,
        selectedAddressId,
        selectedAddress,
        shippingMethod,
        shippingPrice,
        subtotal,
        total,
        source: checkoutSource
    };


    if (loading) {
        return (
            <div className="catalog-state-box">
                Loading checkout...
            </div>
        );
    }


    if (error) {
        return (
            <div className="catalog-state-box">
                {error}
            </div>
        );
    }


    if (checkoutItems.length === 0) {
        return (
            <div className="catalog-state-box">
                No items selected for checkout.
            </div>
        );
    }


    return (
        <div>

            <main className="checkout-main-content">

                <div className="container">

                    {/* =========================================================
                        CHECKOUT PROGRESS
                    ========================================================== */}

                    <div className="checkout-progress-bar">

                        <div
                            className="checkout-progress-step active"
                            id="prog-step-1"
                        >
                            <div className="checkout-step-circle">
                                01
                            </div>
                            <span>Delivery</span>
                        </div>

                        <div className="checkout-progress-line"></div>

                        <div
                            className="checkout-progress-step"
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


                    {/* =========================================================
                        CHECKOUT LAYOUT
                    ========================================================== */}

                    <div className="checkout-layout-grid">


                        {/* =====================================================
                            LEFT COLUMN
                        ====================================================== */}

                        <div className="checkout-steps-col">


                            {/* =================================================
                                SHIPPING ADDRESS
                            ================================================== */}

                            <section
                                className="checkout-card-section"
                                id="section-shipping-address"
                            >

                                <div className="checkout-section-title-row">

                                    <div className="checkout-step-indicator">
                                        1
                                    </div>

                                    <div>

                                        <h1 className="checkout-section-heading">
                                            Shipping Address
                                        </h1>

                                        <span className="checkout-section-hint">
                                            Where should we deliver your computer hardware?
                                        </span>

                                    </div>

                                </div>


                                {/* SAVED ADDRESSES */}

                                {addresses.length > 0 ? (

                                    <div
                                        className="checkout-saved-addresses-grid"
                                        id="checkout-saved-addresses"
                                    >

                                        {addresses.map(address => {

                                            const isSelected =
                                                selectedAddressId === address.id;

                                            return (

                                                <label
                                                    key={address.id}
                                                    className={`checkout-addr-card ${isSelected ? 'selected' : ''}`}
                                                    data-id={address.id}
                                                >

                                                    <div className="checkout-addr-top">

                                                        <input
                                                            type="radio"
                                                            name="shipping-address-choice"
                                                            value={address.id}
                                                            checked={isSelected}
                                                            onChange={() =>
                                                                setSelectedAddressId(address.id)
                                                            }
                                                        />

                                                        <span
                                                            className={`badge ${
                                                                address.isDefault
                                                                    ? 'badge-accent'
                                                                    : 'badge-primary'
                                                            }`}
                                                        >
                                                            {address.label}
                                                        </span>

                                                    </div>


                                                    <strong className="checkout-addr-name">
                                                        {address.recipientName}
                                                    </strong>


                                                    <span className="checkout-addr-phone">
                                                        {address.phone}
                                                    </span>


                                                    <p className="checkout-addr-text">

                                                        {address.street}

                                                        <br />

                                                        {address.city}, {address.state}{' '}

                                                        {address.zipCode}

                                                        <br />

                                                        {address.country}

                                                    </p>


                                                    <div
                                                        className="checkout-addr-actions"
                                                        style={{
                                                            marginTop: '6px',
                                                            display: 'flex',
                                                            gap: '8px'
                                                        }}
                                                    >

                                                        <button
                                                            type="button"
                                                            className="btn btn-xs btn-outline"
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                setSelectedAddressId(address.id);
                                                            }}
                                                        >
                                                            Select
                                                        </button>

                                                    </div>

                                                </label>

                                            );

                                        })}

                                    </div>

                                ) : (

                                    <div className="catalog-state-box">
                                        No saved shipping addresses found.
                                    </div>

                                )}


                                {/* ADD NEW ADDRESS */}

                                <button
                                    type="button"
                                    className="btn btn-sm btn-outline"
                                    id="btn-toggle-new-addr"
                                    style={{
                                        marginTop: 'var(--space-4)'
                                    }}
                                    onClick={() =>
                                        setIsNewAddressOpen(
                                            prev => !prev
                                        )
                                    }
                                >
                                    <span>
                                        {isNewAddressOpen
                                            ? '− Close Address Form'
                                            : '+ Add a New Address'
                                        }
                                    </span>
                                </button>


                                {/* NEW ADDRESS FORM */}

                                {isNewAddressOpen && (

                                    <div
                                        className="checkout-new-addr-form"
                                        id="checkout-new-addr-panel"
                                    >

                                        <h3 className="checkout-subheading">
                                            New Shipping Destination
                                        </h3>

                                        <div className="checkout-form-row">

                                            <div className="form-group">

                                                <label
                                                    className="form-label"
                                                    htmlFor="new-ship-name"
                                                >
                                                    Recipient Full Name *
                                                </label>

                                                <input
                                                    type="text"
                                                    id="new-ship-name"
                                                    className="input"
                                                    placeholder="e.g. Alexander Rahman"
                                                />

                                            </div>


                                            <div className="form-group">

                                                <label
                                                    className="form-label"
                                                    htmlFor="new-ship-phone"
                                                >
                                                    Mobile Phone Number *
                                                </label>

                                                <input
                                                    type="tel"
                                                    id="new-ship-phone"
                                                    className="input"
                                                    placeholder="+880 1XXX XXXXXX"
                                                />

                                            </div>

                                        </div>


                                        <div className="form-group">

                                            <label
                                                className="form-label"
                                                htmlFor="new-ship-street"
                                            >
                                                Street Address & House Number *
                                            </label>

                                            <input
                                                type="text"
                                                id="new-ship-street"
                                                className="input"
                                                placeholder="House 12, Road 5"
                                            />

                                        </div>


                                        <div className="checkout-form-row three-col">

                                            <div className="form-group">

                                                <label
                                                    className="form-label"
                                                    htmlFor="new-ship-apt"
                                                >
                                                    Apartment / Suite
                                                </label>

                                                <input
                                                    type="text"
                                                    id="new-ship-apt"
                                                    className="input"
                                                    placeholder="Suite 4B"
                                                />

                                            </div>


                                            <div className="form-group">

                                                <label
                                                    className="form-label"
                                                    htmlFor="new-ship-city"
                                                >
                                                    City *
                                                </label>

                                                <input
                                                    type="text"
                                                    id="new-ship-city"
                                                    className="input"
                                                    placeholder="Dhaka"
                                                />

                                            </div>


                                            <div className="form-group">

                                                <label
                                                    className="form-label"
                                                    htmlFor="new-ship-zip"
                                                >
                                                    Postal Code *
                                                </label>

                                                <input
                                                    type="text"
                                                    id="new-ship-zip"
                                                    className="input"
                                                    placeholder="1209"
                                                />

                                            </div>

                                        </div>


                                        <div className="checkout-checkbox-row">

                                            <label className="checkbox-group">

                                                <input
                                                    type="checkbox"
                                                    id="save-address-check"
                                                    defaultChecked
                                                />

                                                <span>
                                                    Save this address to my profile address book
                                                </span>

                                            </label>

                                        </div>


                                        <p
                                            style={{
                                                marginTop: 'var(--space-3)',
                                                fontSize: '0.8rem',
                                                color: 'var(--color-text-secondary)'
                                            }}
                                        >
                                            Address saving will use your account
                                            address API. For now, select one of
                                            your existing saved addresses to continue.
                                        </p>

                                    </div>

                                )}

                            </section>


                            {/* =================================================
                                DELIVERY METHOD
                            ================================================== */}

                            <section
                                className="checkout-card-section"
                                id="section-delivery-method"
                            >

                                <div className="checkout-section-title-row">

                                    <div className="checkout-step-indicator">
                                        2
                                    </div>

                                    <div>

                                        <h2 className="checkout-section-heading">
                                            Delivery Method & Packaging
                                        </h2>

                                        <span className="checkout-section-hint">
                                            Insured shipping with anti-static protective boxing
                                        </span>

                                    </div>

                                </div>


                                <div className="checkout-delivery-options">


                                    {/* STANDARD */}

                                    <label
                                        className={`checkout-delivery-card ${
                                            shippingMethod === 'standard'
                                                ? 'selected'
                                                : ''
                                        }`}
                                        data-shipping="0.00"
                                    >

                                        <div className="checkout-delivery-left">

                                            <input
                                                type="radio"
                                                name="shipping-speed"
                                                value="standard"
                                                checked={
                                                    shippingMethod === 'standard'
                                                }
                                                onChange={() =>
                                                    setShippingMethod('standard')
                                                }
                                            />

                                            <div>

                                                <strong>
                                                    Standard Carbon-Neutral Delivery
                                                </strong>

                                                <p>
                                                    Delivered in 3–5 business days
                                                    via FedEx Ground with full
                                                    transit insurance.
                                                </p>

                                                <small className="delivery-est-date">
                                                    Estimated Delivery: Sep 2 – Sep 4, 2026
                                                </small>

                                            </div>

                                        </div>

                                        <div className="checkout-delivery-price free">
                                            FREE
                                        </div>

                                    </label>


                                    {/* EXPRESS */}

                                    <label
                                        className={`checkout-delivery-card ${
                                            shippingMethod === 'express'
                                                ? 'selected'
                                                : ''
                                        }`}
                                        data-shipping="14.99"
                                    >

                                        <div className="checkout-delivery-left">

                                            <input
                                                type="radio"
                                                name="shipping-speed"
                                                value="express"
                                                checked={
                                                    shippingMethod === 'express'
                                                }
                                                onChange={() =>
                                                    setShippingMethod('express')
                                                }
                                            />

                                            <div>

                                                <strong>
                                                    Express Priority Air
                                                    (Recommended for GPUs)
                                                </strong>

                                                <p>
                                                    Delivered in 1–2 business days
                                                    with signature requirement
                                                    and tamper-evident seal.
                                                </p>

                                                <small className="delivery-est-date">
                                                    Estimated Delivery: Aug 30 – Aug 31, 2026
                                                </small>

                                            </div>

                                        </div>

                                        <div className="checkout-delivery-price">
                                            $14.99
                                        </div>

                                    </label>


                                    {/* SAME DAY */}

                                    <label
                                        className={`checkout-delivery-card ${
                                            shippingMethod === 'sameday'
                                                ? 'selected'
                                                : ''
                                        }`}
                                        data-shipping="24.99"
                                    >

                                        <div className="checkout-delivery-left">

                                            <input
                                                type="radio"
                                                name="shipping-speed"
                                                value="sameday"
                                                checked={
                                                    shippingMethod === 'sameday'
                                                }
                                                onChange={() =>
                                                    setShippingMethod('sameday')
                                                }
                                            />

                                            <div>

                                                <strong>
                                                    Same-Day Priority Courier
                                                    (Bay Area Only)
                                                </strong>

                                                <p>
                                                    Guaranteed direct delivery
                                                    within 6 hours from our
                                                    local distribution hub.
                                                </p>

                                                <small className="delivery-est-date">
                                                    Estimated Delivery: Today by 7:00 PM
                                                </small>

                                            </div>

                                        </div>

                                        <div className="checkout-delivery-price">
                                            $24.99
                                        </div>

                                    </label>

                                </div>


                                {/* =================================================
                                    CONTINUE
                                ================================================== */}

                                <div
                                    className="checkout-step-footer flex-between"
                                    style={{
                                        marginTop: 'var(--space-6)'
                                    }}
                                >

                                    {checkoutSource === 'cart' ? (

                                        <Link
                                            to="/cart"
                                            className="btn btn-outline"
                                        >
                                            &larr; Return to Cart
                                        </Link>

                                    ) : (

                                        <button
                                            type="button"
                                            className="btn btn-outline"
                                            onClick={() => window.history.back()}
                                        >
                                            &larr; Return
                                        </button>

                                    )}


                                    <Link
                                        to="/product-review"
                                        state={reviewState}
                                        className="btn btn-lg btn-primary"
                                        onClick={(e) => {

                                            if (!selectedAddress) {
                                                e.preventDefault();
                                                setError(
                                                    'Please select a shipping address.'
                                                );
                                            }

                                        }}
                                    >
                                        <span>
                                            Continue to Review Order &rarr;
                                        </span>
                                    </Link>

                                </div>

                            </section>

                        </div>


                        {/* =====================================================
                            RIGHT COLUMN
                        ====================================================== */}

                        <aside
                            className="checkout-summary-col"
                            aria-label="Delivery Summary"
                        >

                            <div className="checkout-summary-card">

                                <h3 className="checkout-summary-title">
                                    Delivery Summary
                                </h3>


                                <span
                                    className="checkout-summary-sub"
                                    id="checkout-flow-label"
                                >
                                    {checkoutSource === 'direct'
                                        ? 'Express Buy Flow'
                                        : `Cart Flow (${checkoutItems.length} ${
                                            checkoutItems.length === 1
                                                ? 'Item'
                                                : 'Items'
                                        })`
                                    }
                                </span>


                                {/* =================================================
                                    PRODUCT PREVIEW
                                ================================================== */}

                                <div
                                    className="checkout-cart-items-preview"
                                    id="checkout-cart-items-preview"
                                >

                                    {checkoutItems.map(item => {

                                        const product = item.product;

                                        const itemPrice =
                                            getItemPrice(item);

                                        const itemTotal =
                                            itemPrice * item.quantity;

                                        const variantText =
                                            (item.variant || [])
                                                .map(
                                                    variant => variant.name
                                                )
                                                .join(' • ');


                                        return (

                                            <div
                                                key={item.id}
                                                style={{
                                                    display: 'flex',
                                                    gap: '10px',
                                                    marginBottom: '12px'
                                                }}
                                            >

                                                <img
                                                    src={product.mainImage}
                                                    alt={product.title}
                                                    style={{
                                                        width: '55px',
                                                        height: '55px',
                                                        objectFit: 'cover',
                                                        borderRadius: '6px'
                                                    }}
                                                />


                                                <div
                                                    style={{
                                                        flex: 1,
                                                        minWidth: 0
                                                    }}
                                                >

                                                    <strong
                                                        style={{
                                                            display: 'block',
                                                            fontSize: '0.8rem'
                                                        }}
                                                    >
                                                        {product.title}
                                                    </strong>


                                                    {variantText && (

                                                        <span
                                                            style={{
                                                                display: 'block',
                                                                fontSize: '0.7rem',
                                                                color: 'var(--color-text-secondary)',
                                                                marginTop: '3px'
                                                            }}
                                                        >
                                                            {variantText}
                                                        </span>

                                                    )}


                                                    <span
                                                        style={{
                                                            display: 'block',
                                                            fontSize: '0.75rem',
                                                            marginTop: '3px'
                                                        }}
                                                    >
                                                        Qty: {item.quantity}
                                                    </span>

                                                </div>


                                                <strong
                                                    style={{
                                                        fontSize: '0.8rem',
                                                        whiteSpace: 'nowrap'
                                                    }}
                                                >
                                                    ${itemTotal.toFixed(2)}
                                                </strong>

                                            </div>

                                        );

                                    })}

                                </div>


                                <hr
                                    className="divider"
                                    style={{
                                        marginBlock: 'var(--space-4)'
                                    }}
                                />


                                {/* =================================================
                                    DELIVERY SNAPSHOT
                                ================================================== */}

                                <div className="checkout-delivery-snapshot-box">

                                    <span className="checkout-subheading">
                                        DELIVERING TO:
                                    </span>


                                    <strong id="deliv-dest-preview">
                                        {selectedAddress?.recipientName ||
                                            'Select an address'}
                                    </strong>


                                    {selectedAddress && (

                                        <p
                                            id="deliv-addr-preview"
                                            style={{
                                                fontSize: '0.775rem',
                                                color: 'var(--color-text-secondary)'
                                            }}
                                        >
                                            {selectedAddress.street},{' '}
                                            {selectedAddress.city},{' '}
                                            {selectedAddress.state}{' '}
                                            {selectedAddress.zipCode},{' '}
                                            {selectedAddress.country}
                                        </p>

                                    )}


                                    <div
                                        style={{
                                            marginTop: '6px'
                                        }}
                                    >

                                        <span className="checkout-subheading">
                                            SHIPPING SPEED:
                                        </span>

                                        <p
                                            id="deliv-speed-preview"
                                            style={{
                                                fontSize: '0.775rem',
                                                color: 'var(--color-text-primary)',
                                                fontWeight: 700
                                            }}
                                        >
                                            {selectedShipping.name}

                                            {' '}

                                            {shippingPrice === 0
                                                ? '(FREE)'
                                                : `($${shippingPrice.toFixed(2)})`
                                            }

                                        </p>

                                    </div>

                                </div>


                                {/* =================================================
                                    PRICE SUMMARY
                                ================================================== */}

                                <div
                                    style={{
                                        marginTop: 'var(--space-4)'
                                    }}
                                >

                                    <div className="cart-breakdown-row">

                                        <span>
                                            Hardware Subtotal:
                                        </span>

                                        <strong>
                                            ${subtotal.toFixed(2)}
                                        </strong>

                                    </div>


                                    <div className="cart-breakdown-row">

                                        <span>
                                            Promotional Discount:
                                        </span>

                                        <span>
                                            $0.00
                                        </span>

                                    </div>


                                    <div className="cart-breakdown-row">

                                        <span>
                                            Shipping:
                                        </span>

                                        <span>
                                            {shippingPrice === 0
                                                ? 'FREE'
                                                : `$${shippingPrice.toFixed(2)}`
                                            }
                                        </span>

                                    </div>


                                    <hr
                                        className="divider"
                                        style={{
                                            marginBlock: 'var(--space-3)'
                                        }}
                                    />


                                    <div className="cart-total-row">

                                        <span>
                                            Estimated Total:
                                        </span>

                                        <strong className="cart-total-amount">
                                            ${total.toFixed(2)}
                                        </strong>

                                    </div>

                                </div>


                                {/* =================================================
                                    GUARANTEES
                                ================================================== */}

                                <div
                                    className="checkout-summary-guarantees"
                                    style={{
                                        marginTop: 'var(--space-4)'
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

        </div>
    );
};

export default CheckOutDelivery;
