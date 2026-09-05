import React from 'react';

const PaymentMethod = ({ user }) => {
    return (
        <div >
            <div className="account-card-section">
                <div className="account-section-header">
                    <h2 className="account-section-title" style={{ fontSize: '1.35rem' }}>Saved Payment Methods</h2>
                    <button className="btn btn-sm btn-primary" >+ Add Payment Method</button>
                </div>

                <div className="payments-cards-grid">
                    {user?.paymentMethods?.map((method) => (
                        <div key={method.id} className={`payment-card-box ${method.isDefault ? 'default' : ''}`}>
                            <div className="payment-card-top">
                                <span className="home-payment-badge" style={{ background: method.brandColor, color: '#ffffff' }}>{method.provider}</span>
                                {method.isDefault && <span className="badge badge-success">Default Method</span>}
                            </div>
                            <div className="payment-card-number">•••• •••• •••• {method.lastFour}</div>
                            <div className="payment-card-bottom">
                                <div><small>Expires</small><strong>{method.expMonth} / {method.expYear}</strong></div>
                                {method.isDefault ? (
                                    <div><small>Cardholder</small><strong>{method.cardholderName}</strong></div>
                                ) : (
                                    <button className="btn btn-xs btn-outline">Set as Default</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PaymentMethod;