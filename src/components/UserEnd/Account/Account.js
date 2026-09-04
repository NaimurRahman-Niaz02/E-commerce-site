import React, { useContext } from 'react';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { auth } from '../../../Authentication/firebase.config';
import { AuthContext } from '../../../App';

const Account = () => {
    const { setAuthData } = useContext(AuthContext);
    const navigate = useNavigate();
    const handleSignOut = async (e) => {
        e.preventDefault();

        try {
            const result = await signOut(auth);
            setAuthData({
                isSignedIn: false,
                email: '',
                name: '',
                imgUrl: ''
            })
            const destination = "/";
            navigate(destination);

        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <div>

            <main>

                {/* Breadcrumb --> */}
                <div class="catalog-breadcrumb-wrapper">
                    <div class="container">
                        <nav class="catalog-breadcrumb" aria-label="Breadcrumb">
                            <ol>
                                <li><a href="../index.html">Home</a></li>
                                <li class="catalog-sep">/</li>
                                <li aria-current="page">Account Dashboard</li>
                            </ol>
                        </nav>
                    </div>
                </div>

                {/* Account Main Layout (260px Sidebar + 1fr Content) --> */}
                <section class="account-main-section">
                    <div class="container">

                        <div class="account-layout">

                            {/* UNIFIED ACCOUNT SIDEBAR (Zero Admin Links) --> */}
                            <aside class="account-sidebar" aria-label="Account Navigation">
                                <div class="account-user-card">
                                    <div class="account-avatar">AR</div>
                                    <div class="account-user-info">
                                        <strong class="account-user-name">Alex Rahman</strong>
                                        <span class="account-user-email">alex.rahman@example.com</span>
                                    </div>
                                </div>

                                <nav class="account-nav-list">
                                    <a href="account.html" class="account-nav-item active">
                                        <span class="account-nav-icon">📊</span>
                                        <span>Dashboard Overview</span>
                                    </a>
                                    <a href="orders.html" class="account-nav-item">
                                        <span class="account-nav-icon">📦</span>
                                        <span>My Orders (24)</span>
                                    </a>
                                    <a href="wishlist.html" class="account-nav-item">
                                        <span class="account-nav-icon">💙</span>
                                        <span>Saved Hardware (6)</span>
                                    </a>
                                    <a href="addresses.html" class="account-nav-item">
                                        <span class="account-nav-icon">📍</span>
                                        <span>Shipping Addresses (2)</span>
                                    </a>
                                    <a href="profile.html#profile" class="account-nav-item">
                                        <span class="account-nav-icon">👤</span>
                                        <span>Profile & Personal Info</span>
                                    </a>
                                    <a href="profile.html#reviews" class="account-nav-item">
                                        <span class="account-nav-icon">⭐</span>
                                        <span>My Reviews (5)</span>
                                    </a>
                                    <a href="profile.html#notifications" class="account-nav-item">
                                        <span class="account-nav-icon">🔔</span>
                                        <span>Notifications (3)</span>
                                    </a>
                                    <a href="profile.html#payments" class="account-nav-item">
                                        <span class="account-nav-icon">💳</span>
                                        <span>Payment Methods</span>
                                    </a>
                                    <a href="profile.html#security" class="account-nav-item">
                                        <span class="account-nav-icon">🔒</span>
                                        <span>Password & Security</span>
                                    </a>
                                    <a href="profile.html#support" class="account-nav-item">
                                        <span class="account-nav-icon">💬</span>
                                        <span>Help & Support</span>
                                    </a>
                                    <hr class="divider" style={{ marginBlock: 'var(--space-3)' }} />
                                    <button class="account-nav-item account-logout-btn" id="account-logout-trigger" onClick={handleSignOut}>
                                        <span class="account-nav-icon">🚪</span>
                                        <span>Log Out</span>
                                    </button>
                                </nav>
                            </aside>

                            {/* MAIN CONTENT AREA --> */}
                            <div class="account-content-col">

                                {/* Welcome Header --> */}
                                <div class="account-welcome-card">
                                    <div>
                                        <h1 class="account-welcome-title">Welcome back, Alex!</h1>
                                        <p class="account-welcome-desc">Manage your orders, tracking, saved components, and hardware warranty registrations.</p>
                                    </div>
                                    <div class="account-member-badge">
                                        <span>🛡️ LUMEN Pro Member</span>
                                    </div>
                                </div>

                                {/* Quick Stats Row (4 Compact Cards) --> */}
                                <div class="account-stats-grid">
                                    <div class="account-stat-card">
                                        <div class="account-stat-icon">📦</div>
                                        <div class="account-stat-number">24</div>
                                        <div class="account-stat-label">Total Orders</div>
                                    </div>
                                    <div class="account-stat-card">
                                        <div class="account-stat-icon">💙</div>
                                        <div class="account-stat-number">6</div>
                                        <div class="account-stat-label">Wishlist Items</div>
                                    </div>
                                    <div class="account-stat-card">
                                        <div class="account-stat-icon">📍</div>
                                        <div class="account-stat-number">2</div>
                                        <div class="account-stat-label">Saved Addresses</div>
                                    </div>
                                    <div class="account-stat-card">
                                        <div class="account-stat-icon">⭐</div>
                                        <div class="account-stat-number">5</div>
                                        <div class="account-stat-label">Product Reviews</div>
                                    </div>
                                </div>

                                {/* Recent Orders Section --> */}
                                <div class="account-card-section">
                                    <div class="account-section-header">
                                        <div>
                                            <h2 class="account-section-title">Recent Hardware Orders</h2>
                                            <span class="account-section-subtitle">Showing latest 3 orders from your history</span>
                                        </div>
                                        <a href="orders.html" class="home-view-all-link">View All 24 Orders &rarr;</a>
                                    </div>

                                    <div class="account-orders-table-wrapper">
                                        <table class="account-orders-table">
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
                                                <tr>
                                                    <td><strong>#LUM-1024</strong></td>
                                                    <td>Aug 28, 2026</td>
                                                    <td>3 Hardware Items</td>
                                                    <td><strong>$1,347.47</strong></td>
                                                    <td><span class="badge badge-warning">Processing</span></td>
                                                    <td><a href="order-details.html?id=1024" class="btn btn-xs btn-outline">View Order</a></td>
                                                </tr>
                                                <tr>
                                                    <td><strong>#LUM-1023</strong></td>
                                                    <td>Aug 20, 2026</td>
                                                    <td>1 Hardware Item</td>
                                                    <td><strong>$599.00</strong></td>
                                                    <td><span class="badge badge-info">Shipped</span></td>
                                                    <td><a href="order-details.html?id=1023" class="btn btn-xs btn-outline">Track Order</a></td>
                                                </tr>
                                                <tr>
                                                    <td><strong>#LUM-1022</strong></td>
                                                    <td>Jul 15, 2026</td>
                                                    <td>2 Hardware Items</td>
                                                    <td><strong>$324.00</strong></td>
                                                    <td><span class="badge badge-success">Delivered</span></td>
                                                    <td><a href="order-details.html?id=1022" class="btn btn-xs btn-outline">View Order</a></td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Profile & Default Shipping Snapshot --> */}
                                <div class="account-snapshot-grid">

                                    <div class="account-snapshot-card">
                                        <div class="account-snapshot-header">
                                            <h3 class="account-snapshot-title">Personal Profile</h3>
                                            <a href="profile.html#profile" class="btn btn-xs btn-outline">Edit</a>
                                        </div>
                                        <div class="account-snapshot-content">
                                            <p><strong>Name:</strong> Alex Rahman</p>
                                            <p><strong>Email:</strong> alex.rahman@example.com</p>
                                            <p><strong>Phone:</strong> +1 (555) 234-5678</p>
                                            <p><strong>Account Status:</strong> <span class="badge badge-success">Active & Verified</span></p>
                                        </div>
                                    </div>

                                    <div class="account-snapshot-card">
                                        <div class="account-snapshot-header">
                                            <h3 class="account-snapshot-title">Default Shipping Address</h3>
                                            <a href="addresses.html" class="btn btn-xs btn-outline">Manage</a>
                                        </div>
                                        <div class="account-snapshot-content">
                                            <p><strong>Home & Studio (Default)</strong></p>
                                            <p>742 Tech Ridge Blvd, Suite 400</p>
                                            <p>Austin, TX 78701, United States</p>
                                            <p><strong>Phone:</strong> +1 (555) 234-5678</p>
                                        </div>
                                    </div>

                                </div>

                                {/* Quick Account Actions --> */}
                                <div class="account-quick-actions-bar">
                                    <span class="account-actions-label">Quick Actions:</span>
                                    <a href="orders.html" class="btn btn-sm btn-secondary">Track Orders</a>
                                    <a href="addresses.html" class="btn btn-sm btn-secondary">Add New Address</a>
                                    <a href="profile.html#security" class="btn btn-sm btn-secondary">Change Password</a>
                                    <a href="profile.html#support" class="btn btn-sm btn-secondary">Contact Tech Support</a>
                                </div>

                            </div>

                        </div>

                    </div>
                </section>

                {/* Recommended For You Hardware Row --> */}
                <section class="home-section home-section-subtle" aria-label="Account Recommendations">
                    <div class="container">
                        <div class="home-section-header">
                            <div>
                                <span class="home-section-eyebrow">MATCHED FOR YOUR BUILDS</span>
                                <h2 class="home-section-title">Recommended For You</h2>
                            </div>
                            <a href="products.html" class="home-view-all-link">Browse Full Catalog &rarr;</a>
                        </div>

                        <div class="home-product-grid">
                            <div class="product-card home-product-card">
                                <a href="product-details.html?id=prod-10" class="product-image-container">
                                    <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80" alt="ASUS ROG Thor PSU" class="product-image" loading="lazy" />
                                </a>
                                <div class="product-info">
                                    <div class="product-brand">ASUS ROG</div>
                                    <h3 class="product-title"><a href="product-details.html?id=prod-10">ASUS ROG Thor 1000W Platinum II ATX 3.1 PSU</a></h3>
                                    <div class="product-price-row">
                                        <span class="price-current">$329.00</span>
                                        <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-10">Add to Cart</button>
                                    </div>
                                </div>
                            </div>

                            <div class="product-card home-product-card">
                                <a href="product-details.html?id=prod-7" class="product-image-container">
                                    <img src="https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80" alt="Custom Aviator Cable" class="product-image" loading="lazy" />
                                </a>
                                <div class="product-info">
                                    <div class="product-brand">LUMEN Craft</div>
                                    <h3 class="product-title"><a href="product-details.html?id=prod-7">Custom Double-Sleeved GX16 Aviator Cable</a></h3>
                                    <div class="product-price-row">
                                        <span class="price-current">$34.00</span>
                                        <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-7">Add to Cart</button>
                                    </div>
                                </div>
                            </div>

                            <div class="product-card home-product-card">
                                <a href="product-details.html?id=prod-6" class="product-image-container">
                                    <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80" alt="Merino Wool Desk Mat" class="product-image" loading="lazy" />
                                </a>
                                <div class="product-info">
                                    <div class="product-brand">NordicCraft</div>
                                    <h3 class="product-title"><a href="product-details.html?id=prod-6">Merino Wool Acoustic XXL Desk Pad</a></h3>
                                    <div class="product-price-row">
                                        <span class="price-current">$45.00</span>
                                        <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-6">Add to Cart</button>
                                    </div>
                                </div>
                            </div>

                            <div class="product-card home-product-card">
                                <a href="product-details.html?id=prod-11" class="product-image-container">
                                    <img src="https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&auto=format&fit=crop&q=80" alt="NZXT Kraken Elite 360" class="product-image" loading="lazy" />
                                </a>
                                <div class="product-info">
                                    <div class="product-brand">NZXT</div>
                                    <h3 class="product-title"><a href="product-details.html?id=prod-11">NZXT Kraken Elite 360 RGB Liquid Cooler</a></h3>
                                    <div class="product-price-row">
                                        <span class="price-current">$279.00</span>
                                        <button class="btn btn-sm btn-primary" data-action="add-to-cart" data-product-id="prod-11">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            {/* LOGOUT CONFIRMATION MODAL --> */}
            <div class="account-modal-backdrop" id="logout-modal-backdrop" style={{ display: 'none' }}>
                <div class="account-modal-box">
                    <div class="account-modal-header">
                        <h3 class="account-modal-title">Sign Out of LUMEN Account?</h3>
                        <button class="account-modal-close" id="logout-modal-close">&times;</button>
                    </div>
                    <p class="account-modal-body">Are you sure you want to log out? Your cart and saved wishlist will remain securely synced when you return.</p>
                    <div class="account-modal-footer">
                        <button class="btn btn-secondary" id="logout-cancel-btn">Cancel</button>
                        <a href="login.html" class="btn btn-primary">Log Out</a>
                    </div>
                </div>
            </div>



        </div>
    );
};

export default Account;