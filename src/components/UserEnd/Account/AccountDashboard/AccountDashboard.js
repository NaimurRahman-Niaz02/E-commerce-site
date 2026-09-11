import React from 'react';
import { Link } from 'react-router-dom'; // Added for internal navigation
import './AccountDashboard.css';

const AccountDashboard = ({ user }) => {
    const defaultAddress = user?.addresses?.[0];

    const getStatusBadgeClass = (status) => {
        switch(status?.toLowerCase()) {
            case 'processing': return 'badge-warning';
            case 'shipped': return 'badge-info';
            case 'delivered': return 'badge-success';
            default: return 'badge-secondary';
        }
    };

    return (
        <div>

            {/* Welcome Header --> */}
            <div className="account-welcome-card">
                <div>
                    <h1 className="account-welcome-title">Welcome back, {user?.profile?.firstName}!</h1>
                    <p className="account-welcome-desc">Manage your orders, tracking, saved components, and hardware warranty registrations.</p>
                </div>
                <div className="account-member-badge">
                    <span>🛡️ LUMEN Pro Member</span>
                </div>
            </div>

            {/* Quick Stats Row (4 Compact Cards) --> */}
            <div className="account-stats-grid">
                <div className="account-stat-card">
                    <div className="account-stat-icon">📦</div>
                    <div className="account-stat-number">{user?.recentOrdersSummary?.length || 0}</div>
                    <div className="account-stat-label">Total Orders</div>
                </div>
                <div className="account-stat-card">
                    <div className="account-stat-icon">💙</div>
                    <div className="account-stat-number">{user?.wishlist?.length || 0}</div>
                    <div className="account-stat-label">Wishlist Items</div>
                </div>
                <div className="account-stat-card">
                    <div className="account-stat-icon">📍</div>
                    <div className="account-stat-number">{user?.addresses?.length || 0}</div>
                    <div className="account-stat-label">Saved Addresses</div>
                </div>
                <div className="account-stat-card">
                    <div className="account-stat-icon">⭐</div>
                    <div className="account-stat-number">{user?.reviewsSummary?.length || 0}</div>
                    <div className="account-stat-label">Product Reviews</div>
                </div>
            </div>

            {/* Recent Orders Section --> */}
            <div className="account-card-section">
                <div className="account-section-header">
                    <div>
                        <h2 className="account-section-title">Recent Hardware Orders</h2>
                        <span className="account-section-subtitle">Showing latest {user?.recentOrdersSummary?.length || 0} orders from your history</span>
                    </div>
                    <Link to="/account/my-orders" className="home-view-all-link">View All Orders &rarr;</Link>
                </div>

                <div className="account-orders-table-wrapper">
                    <table className="account-orders-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Date Placed</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {user?.recentOrdersSummary?.map((order) => {
                                // Calculate total items in this order
                                const totalItems = order.itemPreviews?.reduce((acc, item) => acc + item.quantity, 0) || 0;
                                
                                return (
                                    <tr key={order.id}>
                                        <td><strong>#{order.orderNumber}</strong></td>
                                        <td>
                                            {new Date(order.placedAt).toLocaleDateString('en-US', { 
                                                month: 'short', day: 'numeric', year: 'numeric' 
                                            })}
                                        </td>
                                        <td>{totalItems} Hardware Item{totalItems !== 1 && 's'}</td>
                                        <td><strong>${order.totalAmount.toFixed(2)}</strong></td>
                                        <td>
                                            <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                                                {/* Capitalize first letter */}
                                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                            </span>
                                        </td>
                                        <td>
                                            <Link to={`/account/order-details/${order.id}`} className="btn btn-xs btn-outline">
                                                {order.status === 'shipped' ? 'Track Order' : 'View Order'}
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}

                            {/* Fallback if no orders exist */}
                            {(!user?.recentOrdersSummary || user.recentOrdersSummary.length === 0) && (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '1rem' }}>
                                        No recent orders found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Profile & Default Shipping Snapshot --> */}
            <div className="account-snapshot-grid">

                <div className="account-snapshot-card">
                    <div className="account-snapshot-header">
                        <h3 className="account-snapshot-title">Personal Profile</h3>
                        <Link to="/account/personal-info" className="btn btn-xs btn-outline">Edit</Link>
                    </div>
                    <div className="account-snapshot-content">
                        <p><strong>Name:</strong> {user?.profile?.firstName} {user?.profile?.lastName}</p>
                        <p><strong>Email:</strong> {user?.profile?.email}</p>
                        <p><strong>Phone:</strong> {user?.profile?.phone || 'Not provided'}</p>
                        <p>
                            <strong>Account Status:</strong> 
                            <span className={`badge ${user?.accountStatus === 'active' ? 'badge-success' : 'badge-warning'}`} style={{ marginLeft: '8px' }}>
                                {user?.accountStatus === 'active' ? 'Active & Verified' : 'Pending Verification'}
                            </span>
                        </p>
                    </div>
                </div>

                <div className="account-snapshot-card">
                    <div className="account-snapshot-header">
                        <h3 className="account-snapshot-title">Default Shipping Address</h3>
                        <Link to="/account/shipping-address" className="btn btn-xs btn-outline">Manage</Link>
                    </div>
                    <div className="account-snapshot-content">
                        {defaultAddress ? (
                            <>
                                <p><strong>{defaultAddress.label} {defaultAddress.isDefault && '(Default)'}</strong></p>
                                <p>{defaultAddress.street}</p>
                                <p>{defaultAddress.city}, {defaultAddress.state} {defaultAddress.zipCode}, {defaultAddress.country}</p>
                                <p><strong>Phone:</strong> {defaultAddress.phone}</p>
                            </>
                        ) : (
                            <p>No default shipping address saved.</p>
                        )}
                    </div>
                </div>

            </div>

            {/* Quick Account Actions --> */}
            <div className="account-quick-actions-bar">
                <span className="account-actions-label">Quick Actions:</span>
                <Link to="/account/my-orders" className="btn btn-sm btn-secondary">Track Orders</Link>
                <Link to="/account/shipping-address" className="btn btn-sm btn-secondary">Add New Address</Link>
                <Link to="/account/password-security" className="btn btn-sm btn-secondary">Change Password</Link>
                <Link to="/account/help-and-support" className="btn btn-sm btn-secondary">Contact Tech Support</Link>
            </div>

        </div>
    );
};

export default AccountDashboard;