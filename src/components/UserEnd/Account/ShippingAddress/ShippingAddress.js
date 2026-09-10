import React, { useEffect, useState } from 'react';
import './ShippingAddress.css';

import {
    addShippingAddress,
    updateShippingAddress,
    setDefaultShippingAddress,
    deleteShippingAddress
} from '../../../../FakeData/manageDataset';

const ShippingAddress = ({ user }) => {
    const [addresses, setAddresses] = useState([]);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedLabel, setSelectedLabel] = useState('Home');

    useEffect(() => {
        setAddresses(user?.addresses || []);
    }, [user]);

    const handleAddAddress = async (e) => {
        e.preventDefault();

        const form = e.currentTarget;

        const newAddress = {
            label: selectedLabel,
            recipientName: form.recipientName.value,
            phone: form.phone.value,
            street: form.street.value,
            suite: form.suite.value,
            city: form.city.value,
            state: form.state.value,
            zipCode: form.zipCode.value,
            country: form.country.value,
            instructions: form.instructions.value,
            isDefault: form.isDefault.checked
        };

        const result = await addShippingAddress(
            user.id,
            newAddress
        );

        if (result.success) {
            setAddresses(result.user.addresses || []);
            setIsAddModalOpen(false);
            setSelectedLabel('Home');
            form.reset();
        } else {
            console.error(result.error);
        }
    };

    const handleSetDefault = async (addressId) => {
        const result = await setDefaultShippingAddress(
            user.id,
            addressId
        );

        if (result.success) {
            setAddresses(result.user.addresses || []);
        } else {
            console.error(result.error);
        }
    };

    const handleDeleteAddress = async (addressId) => {
        const result = await deleteShippingAddress(
            user.id,
            addressId
        );

        if (result.success) {
            setAddresses(result.user.addresses || []);
        } else {
            console.error(result.error);
        }
    };

    return (
        <div className="account-content-col">

            <div className="account-card-section">

                <div className="account-section-header">
                    <div>
                        <h1
                            className="account-section-title"
                            style={{ fontSize: '1.35rem' }}
                        >
                            Saved Shipping Addresses
                        </h1>

                        <span className="account-section-subtitle">
                            Manage where your hardware packages are delivered
                        </span>
                    </div>

                    <button
                        className="btn btn-primary"
                        id="add-address-trigger-btn"
                        onClick={() => setIsAddModalOpen(true)}
                    >
                        + Add New Address
                    </button>
                </div>


                {addresses.length > 0 ? (

                    <div
                        className="addresses-grid-list"
                        id="addresses-cards-list"
                    >
                        {addresses.map((address) => (

                            <div
                                key={address.id}
                                className={`address-card ${
                                    address.isDefault
                                        ? 'default-address'
                                        : ''
                                }`}
                                id={address.id}
                            >

                                <div className="address-card-header">

                                    <div
                                        className={
                                            address.isDefault
                                                ? "flex items-center gap-2"
                                                : ""
                                        }
                                    >
                                        <strong className="address-label">
                                            {address.label}
                                        </strong>

                                        {address.isDefault && (
                                            <span className="badge badge-success">
                                                DEFAULT
                                            </span>
                                        )}
                                    </div>

                                </div>


                                <div className="address-card-body">

                                    <p className="address-recipient">
                                        <strong>
                                            {address.recipientName}
                                        </strong>
                                    </p>

                                    <p>{address.street}</p>

                                    {address.suite && (
                                        <p>{address.suite}</p>
                                    )}

                                    <p>
                                        {address.city},{' '}
                                        {address.state}{' '}
                                        {address.zipCode}
                                    </p>

                                    <p>{address.country}</p>

                                    <p className="address-phone">
                                        Phone: {address.phone}
                                    </p>

                                </div>


                                <div className="address-card-footer">

                                    <button
                                        className="btn btn-xs btn-outline edit-address-btn"
                                    >
                                        Edit
                                    </button>

                                    {!address.isDefault && (
                                        <>
                                            <button
                                                className="btn btn-xs btn-ghost text-muted set-default-btn"
                                                onClick={() =>
                                                    handleSetDefault(address.id)
                                                }
                                            >
                                                Set Default
                                            </button>

                                            <button
                                                className="btn btn-xs btn-ghost text-error delete-address-btn"
                                                onClick={() =>
                                                    handleDeleteAddress(address.id)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </>
                                    )}

                                </div>

                            </div>
                        ))}
                    </div>

                ) : (

                    <div
                        className="empty-address-box"
                        id="empty-address-box"
                    >
                        <div className="empty-address-icon-circle">
                            <span className="empty-address-pin">
                                📍
                            </span>
                        </div>

                        <h3 className="empty-address-title">
                            No Shipping Address Added
                        </h3>

                        <p className="empty-address-desc">
                            You haven't saved any delivery addresses yet.
                            Add your address to enable fast, one-click
                            checkout on your hardware orders.
                        </p>

                        <button
                            type="button"
                            className="btn btn-primary empty-address-btn"
                            onClick={() => setIsAddModalOpen(true)}
                        >
                            + Add New Address
                        </button>
                    </div>
                )}


            </div>


            {isAddModalOpen && (

                <div
                    className="address-modal-backdrop"
                    id="add-address-modal-backdrop"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) {
                            setIsAddModalOpen(false);
                        }
                    }}
                >

                    <div
                        className="address-modal-box"
                        role="dialog"
                        aria-modal="true"
                    >

                        <div className="address-modal-header">

                            <div className="address-modal-header-info">
                                <h2 className="address-modal-title">
                                    Add New Shipping Address
                                </h2>

                                <span className="address-modal-subtitle">
                                    Enter delivery location details for
                                    hardware shipments
                                </span>
                            </div>

                            <button
                                type="button"
                                className="address-modal-close-btn"
                                onClick={() =>
                                    setIsAddModalOpen(false)
                                }
                                aria-label="Close dialog"
                            >
                                &times;
                            </button>

                        </div>


                        <form
                            className="address-modal-form"
                            onSubmit={handleAddAddress}
                        >

                            <div className="address-modal-body">

                                <div>
                                    <label className="form-label">
                                        Address Label / Type{' '}
                                        <span className="required">
                                            *
                                        </span>
                                    </label>

                                    <div className="address-label-pills">

                                        {[
                                            'Home',
                                            'Office',
                                            'Lab / Studio',
                                            'Warehouse'
                                        ].map((label) => (

                                            <button
                                                key={label}
                                                type="button"
                                                className={`address-type-pill ${
                                                    selectedLabel === label
                                                        ? 'active'
                                                        : ''
                                                }`}
                                                onClick={() =>
                                                    setSelectedLabel(label)
                                                }
                                            >
                                                {label === 'Home' && '🏠 '}
                                                {label === 'Office' && '🏢 '}
                                                {label === 'Lab / Studio' && '🔬 '}
                                                {label === 'Warehouse' && '📦 '}
                                                {label}
                                            </button>

                                        ))}

                                    </div>

                                    <input
                                        type="text"
                                        className="input"
                                        value={selectedLabel}
                                        onChange={(e) =>
                                            setSelectedLabel(e.target.value)
                                        }
                                        required
                                    />
                                </div>


                                <div className="address-form-row-2">

                                    <div>
                                        <label className="form-label">
                                            Recipient Full Name{' '}
                                            <span className="required">
                                                *
                                            </span>
                                        </label>

                                        <input
                                            name="recipientName"
                                            type="text"
                                            className="input"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="form-label">
                                            Contact Phone Number{' '}
                                            <span className="required">
                                                *
                                            </span>
                                        </label>

                                        <input
                                            name="phone"
                                            type="tel"
                                            className="input"
                                            required
                                        />
                                    </div>

                                </div>


                                <div>
                                    <label className="form-label">
                                        Street Address{' '}
                                        <span className="required">
                                            *
                                        </span>
                                    </label>

                                    <input
                                        name="street"
                                        type="text"
                                        className="input"
                                        required
                                    />
                                </div>


                                <div>
                                    <label className="form-label">
                                        Apartment, Suite, Unit (Optional)
                                    </label>

                                    <input
                                        name="suite"
                                        type="text"
                                        className="input"
                                    />
                                </div>


                                <div className="address-form-row-3">

                                    <div>
                                        <label className="form-label">
                                            City{' '}
                                            <span className="required">
                                                *
                                            </span>
                                        </label>

                                        <input
                                            name="city"
                                            type="text"
                                            className="input"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="form-label">
                                            State / Province{' '}
                                            <span className="required">
                                                *
                                            </span>
                                        </label>

                                        <input
                                            name="state"
                                            type="text"
                                            className="input"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="form-label">
                                            Postal / ZIP Code{' '}
                                            <span className="required">
                                                *
                                            </span>
                                        </label>

                                        <input
                                            name="zipCode"
                                            type="text"
                                            className="input"
                                            required
                                        />
                                    </div>

                                </div>


                                <div>
                                    <label className="form-label">
                                        Country / Region{' '}
                                        <span className="required">
                                            *
                                        </span>
                                    </label>

                                    <select
                                        name="country"
                                        className="select"
                                        defaultValue="Bangladesh"
                                    >
                                        <option value="United States">
                                            United States
                                        </option>

                                        <option value="Canada">
                                            Canada
                                        </option>

                                        <option value="United Kingdom">
                                            United Kingdom
                                        </option>

                                        <option value="Germany">
                                            Germany
                                        </option>

                                        <option value="Japan">
                                            Japan
                                        </option>

                                        <option value="Australia">
                                            Australia
                                        </option>

                                        <option value="Bangladesh">
                                            Bangladesh
                                        </option>
                                    </select>
                                </div>


                                <div>
                                    <label className="form-label">
                                        Delivery Instructions (Optional)
                                    </label>

                                    <textarea
                                        name="instructions"
                                        rows="2"
                                    ></textarea>
                                </div>


                                <label
                                    className="address-checkbox-wrapper"
                                >
                                    <input
                                        type="checkbox"
                                        name="isDefault"
                                    />

                                    <div className="address-checkbox-label">
                                        <strong>
                                            Set as default shipping address
                                        </strong>

                                        <span>
                                            This address will be pre-selected
                                            for instant checkout on future
                                            orders
                                        </span>
                                    </div>
                                </label>

                            </div>


                            <div className="address-modal-footer">

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() =>
                                        setIsAddModalOpen(false)
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                >
                                    Save Address
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}

        </div>
    );
};

export default ShippingAddress;