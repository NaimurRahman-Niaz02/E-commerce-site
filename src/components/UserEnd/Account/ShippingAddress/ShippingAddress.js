import React from 'react';

const ShippingAddress = ({ user }) => {
    return (
        <div className="account-content-col">

            <div className="account-card-section">
                <div className="account-section-header">
                    <div>
                        <h1 className="account-section-title" style={{ fontSize: '1.35rem' }}>Saved Shipping Addresses</h1>
                        <span className="account-section-subtitle">Manage where your hardware packages are delivered</span>
                    </div>
                    <button className="btn btn-primary" id="add-address-trigger-btn">+ Add New Address</button>
                </div>

                {/* Address Cards Grid */}
                <div className="addresses-grid-list" id="addresses-cards-list">

                    {user?.addresses?.map((address) => (
                        <div 
                            key={address.id} 
                            className={`address-card ${address.isDefault ? 'default-address' : ''}`} 
                            id={address.id}
                        >
                            <div className="address-card-header">
                                <div className={address.isDefault ? "flex items-center gap-2" : ""}>
                                    <strong className="address-label">{address.label}</strong>
                                    {address.isDefault && <span className="badge badge-success">DEFAULT</span>}
                                </div>
                            </div>
                            <div className="address-card-body">
                                <p className="address-recipient"><strong>{address.recipientName}</strong></p>
                                <p>{address.street}</p>
                                <p>{address.city}, {address.state} {address.zipCode}</p>
                                <p>{address.country}</p>
                                <p className="address-phone">Phone: {address.phone}</p>
                            </div>
                            <div className="address-card-footer">
                                <button 
                                    className="btn btn-xs btn-outline edit-address-btn" 
                                    data-label={address.label} 
                                    data-name={address.recipientName} 
                                    data-street={address.street} 
                                    data-city={address.city} 
                                    data-state={address.state} 
                                    data-zip={address.zipCode} 
                                    data-phone={address.phone}
                                >
                                    Edit
                                </button>
                                {!address.isDefault && (
                                    <>
                                        <button className="btn btn-xs btn-ghost text-muted set-default-btn">Set Default</button>
                                        <button className="btn btn-xs btn-ghost text-error delete-address-btn" data-id={address.id}>Delete</button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}

                </div>
            </div>

        </div>
    );
};

export default ShippingAddress;