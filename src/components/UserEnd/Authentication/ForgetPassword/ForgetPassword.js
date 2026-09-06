import React, { useState } from 'react';
import './ForgetPassword.css';
import { Link } from 'react-router-dom';
import { BrandLogoIcon, LockIcon, ShieldIcon } from '../../../../icons/icons';
import { sendResetEmail } from '../AuthService/AuthService';

const ForgetPassword = () => {

    const [email, setEmail] = useState('');
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [sent, setSent] = useState(false)

    const handleSendResetEmail = async (e) => {
        e.preventDefault();

        setError("")
        setLoading(true);
        const result = await sendResetEmail(email)

        setLoading(false);
        if (!result.success) {
            setError(result.error.message);
            console.log(result.error.message)
            return;
        }
        setSent(true)
    }
    return (
        <div className="auth-layout">
            {/* Minimal Header */}
            <header className="auth-site-header">
                <div className="container flex-between" style={{ height: 'var(--header-height)' }}>
                    <Link to="/" className="brand-logo">
                        <div className="brand-icon"> <BrandLogoIcon /> </div>
                        <div className="brand-text">
                            <span className="brand-name">LUMEN</span>
                            <span className="brand-tag">HARDWARE</span>
                        </div>
                    </Link>

                    <Link to="/signin" className="btn btn-sm btn-outline">
                        Back to Sign In
                    </Link>
                </div>
            </header>

            {/* Main Auth Content */}
            <main className="auth-page-wrapper">
                <div className="auth-card">

                    {/* Visual Icon Badge */}
                    <div className="auth-icon-badge">
                        <LockIcon />
                    </div>

                    {/* Card Header */}
                    <div className="auth-header">
                        <h1 className="h2 auth-title">Forgot Password?</h1>
                        <p className="body-sm auth-desc">
                            Enter the email address associated with your LUMEN account and we will send you a secure link to reset your password.
                        </p>
                    </div>


                    {sent ? (
                        <div className="auth-success">
                            <h1 className="h2 auth-title"> Check Your Email </h1>
                            <p className="body-sm auth-desc">
                                We've sent a password reset link to <strong> {email}</strong>.
                            </p>
                            <p className="body-sm"> Open the email and follow the link to create a new password. </p>

                            <Link to="/signin" className="btn btn-lg btn-primary btn-block" >
                                Back to Sign In
                            </Link>
                        </div>
                    ) :
                        (<form className="auth-form" onSubmit={handleSendResetEmail}>
                            <div className="form-group">
                                <label className="form-label" htmlFor="recovery-email">
                                    Email Address <span className="required">*</span>
                                </label>
                                <input type="email" id="recovery-email" name="email" className="input" placeholder="name@example.com"
                                    value={email} onChange={(e) => setEmail(e.target.value)} required />
                            </div>

                            {/* Security Notice Pill */}
                            <div className="auth-security-notice">
                                <div className="notice-icon"> <ShieldIcon /> </div>
                                <span className="notice-text">
                                    Password reset links are encrypted and expire automatically after 15 minutes.
                                </span>
                            </div>

                            {/* Action Button */}

                            <button type="submit" className="btn btn-lg btn-primary btn-block auth-submit-btn" disabled={loading} >
                                {loading ? 'Sending Reset Link...' : 'Send Password Reset Link'}
                            </button>


                            {/* Card Footer Links */}
                            <div className="auth-footer-text">
                                Remember your password?{' '}
                                <Link to="/signin" className="auth-accent-link">
                                    Sign In
                                </Link>
                            </div>

                            <div className="auth-back-wrapper">
                                <Link to="/" className="auth-back-link">
                                    ← Return to LUMEN Store
                                </Link>
                            </div>
                        </form>
                    )}


                </div>
            </main>
        </div>
    );
};

export default ForgetPassword;