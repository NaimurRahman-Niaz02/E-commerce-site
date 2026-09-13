import React from 'react';
import './MyOrders.css';

const MyOrders = ({ user }) => {
    // Safely grab the orders array
    const orders = user?.recentOrdersSummary || [];

    // Calculate dynamic counts for the tabs based on the data
    const counts = {
        all: orders.length,
        processing: orders.filter(o => o.status === 'processing').length,
        shipped: orders.filter(o => o.status === 'shipped').length,
        delivered: orders.filter(o => o.status === 'delivered').length,
        cancelled: orders.filter(o => o.status === 'cancelled').length,
    };

    // Helper for badge colors
    const getStatusBadgeClass = (status) => {
        switch(status?.toLowerCase()) {
            case 'processing': return 'badge-warning';
            case 'shipped': return 'badge-info';
            case 'delivered': return 'badge-success';
            case 'cancelled': return 'badge-error';
            default: return 'badge-secondary';
        }
    };

    // Helper for descriptive status text
    const getStatusText = (status) => {
        if (!status) return '';
        const capitalized = status.charAt(0).toUpperCase() + status.slice(1);
        if (status === 'processing') return `${capitalized} in Warehouse`;
        if (status === 'shipped') return `${capitalized} • Out for Delivery`;
        return capitalized;
    };

    return (
        <div>
            <div className="account-card-section">
                <div className="account-section-header" style={{ marginBottom: 'var(--space-4)' }}>
                    <div>
                        <h1 className="account-section-title" style={{ fontSize: '1.5rem' }}>Order History</h1>
                        <span className="account-section-subtitle">{counts.all} total orders placed with LUMEN Hardware</span>
                    </div>
                </div>

                {/* Orders Controls: Search + Status Tabs */}
                <div className="orders-filter-toolbar">
                    <div className="orders-search-box">
                        <input type="search" className="input input-sm" placeholder="Search by Order ID or Product Name..." aria-label="Search orders" id="orders-search-input" />
                    </div>

                    <div className="orders-status-tabs" id="orders-status-tabs">
                        <button className="orders-tab-btn active" data-status="all">All ({counts.all})</button>
                        <button className="orders-tab-btn" data-status="processing">Processing ({counts.processing})</button>
                        <button className="orders-tab-btn" data-status="shipped">Shipped ({counts.shipped})</button>
                        <button className="orders-tab-btn" data-status="delivered">Delivered ({counts.delivered})</button>
                        <button className="orders-tab-btn" data-status="cancelled">Cancelled ({counts.cancelled})</button>
                    </div>
                </div>

                {/* Orders List */}
                <div className="orders-cards-list" id="orders-cards-list">
                    {orders.map(order => (
                        <div key={order.id} className="order-summary-card" data-status={order.status}>
                            <div className="order-card-header">
                                <div>
                                    <span className="order-id-label">Order #{order.orderNumber}</span>
                                    <span className="order-date-label">
                                        Placed {new Date(order.placedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </span>
                                </div>
                                <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                                    {getStatusText(order.status)}
                                </span>
                            </div>
                            
                            <div className="order-card-body">
                                <div className="order-card-items-preview">
                                    {order.itemPreviews?.map((item, index) => (
                                        <div key={index} className="order-item-snippet">
                                            <img src={item.image} alt={item.name} />
                                            <div>
                                                <strong>{item.name}</strong>
                                                <span>Qty: {item.quantity} &bull; ${item.price.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="order-card-footer">
                                <div>
                                    <span className="order-total-label">Total Amount:</span>
                                    <strong className="order-total-price">${order.totalAmount.toFixed(2)}</strong>
                                </div>
                                <div className="order-card-actions">
                                    {order.status === 'shipped' && (
                                        <a href={`order-details.html?id=${order.id}`} className="btn btn-sm btn-primary">Track Package</a>
                                    )}
                                    <a href={`order-details.html?id=${order.id}`} className="btn btn-sm btn-outline">Details</a>
                                    {order.status === 'delivered' && (
                                        <button className="btn btn-sm btn-primary">Buy Again</button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Fallback if no orders exist */}
                    {orders.length === 0 && (
                        <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-secondary)' }}>
                            You haven't placed any orders yet.
                        </p>
                    )}
                </div>

            </div>
        </div>
    );
};

export default MyOrders;