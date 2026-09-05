import React, { useContext } from 'react';
import { signOut } from 'firebase/auth';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { auth } from '../../../Authentication/firebase.config';
import { AuthContext } from '../../../App';

// Import all your account components here
import AccountDashboard from './AccountDashboard/AccountDashboard';
import MyOrders from './MyOrders/MyOrders';
import ShippingAddress from './ShippingAddress/ShippingAddress';
import PersonalInfo from './PersonalInfo/PersonalInfo';
import MyReview from './MyReview/MyReview';
import Notifications from './Notifications/Notifications';
import PaymentMethod from './PaymentMethod/PaymentMethod';
import PasswordSecurity from './PasswordSecurity/PasswordSecurity';
import HelpSupport from './HelpSupport/HelpSupport';
import { getProductsByRange, getUserDataById } from '../../../FakeData/manageDataset';
import ProductCard from '../ProductCard/ProductCard';

const Account = () => {
    const { setAuthData } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const handleSignOut = async (e) => {
        e.preventDefault();

        try {
            await signOut(auth);
            setAuthData({
                isSignedIn: false,
                email: '',
                name: '',
                imgUrl: ''
            });
            const destination = "/";
            navigate(destination);

        } catch (error) {
            console.log(error.message);
        }
    };

    const user = getUserDataById('usr_892374982');
    const productsData = getProductsByRange(6, 10);

    // Safeguard in case user data is still loading
    if (!user) return <div>Loading...</div>;

    return (
        <div>
            <main>
                {/* Breadcrumb */}
                <div className="catalog-breadcrumb-wrapper">
                    <div className="container">
                        <nav className="catalog-breadcrumb" aria-label="Breadcrumb">
                            <ol>
                                <li><a href="../index.html">Home</a></li>
                                <li className="catalog-sep">/</li>
                                <li aria-current="page">Account Dashboard</li>
                            </ol>
                        </nav>
                    </div>
                </div>

                {/* Account Main Layout (260px Sidebar + 1fr Content) */}
                <section className="account-main-section">
                    <div className="container">
                        <div className="account-layout">

                            {/* UNIFIED ACCOUNT SIDEBAR */}
                            <aside className="account-sidebar" >
                                <div className="account-user-card">
                                    <div className="account-avatar">{user.profile?.avatarInitials}</div>
                                    <div className="account-user-info">
                                        <strong className="account-user-name">{user.profile?.firstName} {user.profile?.lastName}</strong>
                                        <span className="account-user-email">{user.profile?.email}</span>
                                    </div>
                                </div>

                                <nav className="account-nav-list">
                                    <Link to='/account/dashboard' className="account-nav-item active">
                                        <span className="account-nav-icon">📊</span>
                                        <span>Dashboard Overview</span>
                                    </Link>
                                    <Link to='/account/my-orders' className="account-nav-item">
                                        <span className="account-nav-icon">📦</span>
                                        <span>My Orders ({user.recentOrdersSummary?.length || 0})</span>
                                    </Link>
                                    <Link to='/wishlist' className="account-nav-item">
                                        <span className="account-nav-icon">💙</span>
                                        <span>Saved Hardware ({user.wishlist?.length || 0})</span>
                                    </Link>
                                    <Link to='/account/shipping-address' className="account-nav-item">
                                        <span className="account-nav-icon">📍</span>
                                        <span>Shipping Addresses ({user.addresses?.length || 0})</span>
                                    </Link>
                                    <Link to='/account/personal-info' className="account-nav-item">
                                        <span className="account-nav-icon">👤</span>
                                        <span>Profile & Personal Info</span>
                                    </Link>
                                    <Link to='/account/my-reviews' className="account-nav-item">
                                        <span className="account-nav-icon">⭐</span>
                                        <span>My Reviews ({user.reviewsSummary?.length || 0})</span>
                                    </Link>
                                    <Link to='/account/notifications' className="account-nav-item">
                                        <span className="account-nav-icon">🔔</span>
                                        <span>Notifications ({user.notifications?.length || 0})</span>
                                    </Link>
                                    <Link to='/account/payment-methods' className="account-nav-item">
                                        <span className="account-nav-icon">💳</span>
                                        <span>Payment Methods</span>
                                    </Link>
                                    <Link to='/account/password-security' className="account-nav-item">
                                        <span className="account-nav-icon">🔒</span>
                                        <span>Password & Security</span>
                                    </Link>
                                    <Link to='/account/help-and-support' className="account-nav-item">
                                        <span className="account-nav-icon">💬</span>
                                        <span>Help & Support</span>
                                    </Link>
                                    
                                    <hr className="divider" style={{ marginBlock: 'var(--space-3)' }} />
                                    
                                    <button className="account-nav-item account-logout-btn" id="account-logout-trigger" onClick={handleSignOut}>
                                        <span className="account-nav-icon">🚪</span>
                                        <span>Log Out</span>
                                    </button>
                                </nav>
                            </aside>

                            {/* MAIN CONTENT AREA */}
                            <div className="account-content-col">
                                <Routes>
                                    <Route index element={<Navigate to="dashboard" replace />} />
                                    <Route path="dashboard" element={<AccountDashboard user={user}/>} />
                                    <Route path="my-orders" element={<MyOrders user={user}/>} />
                                    <Route path="shipping-address" element={<ShippingAddress user={user}/>} />
                                    <Route path="personal-info" element={<PersonalInfo user={user}/>} />
                                    <Route path="my-reviews" element={<MyReview user={user}/>} />
                                    <Route path="notifications" element={<Notifications user={user}/>} />
                                    <Route path="payment-methods" element={<PaymentMethod user={user}/>} />
                                    <Route path="password-security" element={<PasswordSecurity user={user}/>} />
                                    <Route path="help-and-support" element={<HelpSupport user={user}/>} />
                                </Routes>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Recommended For You Hardware Row */}
                <section className="home-section home-section-subtle" aria-label="Account Recommendations">
                    <div className="container">
                        <div className="home-section-header">
                            <div>
                                <span className="home-section-eyebrow">MATCHED FOR YOUR BUILDS</span>
                                <h2 className="home-section-title">Recommended For You</h2>
                            </div>
                            <a href="products.html" className="home-view-all-link">Browse Full Catalog &rarr;</a>
                        </div>

                        <div className="home-product-grid">
                            {productsData.map(product => (<ProductCard key={product.id} productId={product.id} />))}
                        </div>
                    </div>
                </section>
            </main>

            {/* LOGOUT CONFIRMATION MODAL */}
            <div className="account-modal-backdrop" id="logout-modal-backdrop" style={{ display: 'none' }}>
                <div className="account-modal-box">
                    <div className="account-modal-header">
                        <h3 className="account-modal-title">Sign Out of LUMEN Account?</h3>
                        <button className="account-modal-close" id="logout-modal-close">&times;</button>
                    </div>
                    <p className="account-modal-body">Are you sure you want to log out? Your cart and saved wishlist will remain securely synced when you return.</p>
                    <div className="account-modal-footer">
                        <button className="btn btn-secondary" id="logout-cancel-btn">Cancel</button>
                        <a href="login.html" className="btn btn-primary">Log Out</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Account;