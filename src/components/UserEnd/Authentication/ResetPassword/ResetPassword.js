import React from 'react';
import './ResetPassword.css';
import { Link } from 'react-router-dom';
import { BrandLogoIcon, EyeOffIcon } from '../../../../icons/icons';

const ResetPassword = () => {
    return (
        <div className="auth-layout">
            {/* Minimal Header */}
            <header className="auth-site-header">
                <div className="container flex-between" style={{ height: 'var(--header-height)' }}>
                    <Link to="/" className="brand-logo" aria-label="LUMEN Hardware Homepage">
                        <div className="brand-icon">
                            <BrandLogoIcon />
                        </div>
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
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 2l-2 2m-1.5 1.5L10 13l-4-4L2 13.5V20h6.5l4.5-4.5 1.5-1.5M19 8l2 2" />
                            <circle cx="15.5" cy="8.5" r="2.5" />
                        </svg>
                    </div>

                    {/* Card Header */}
                    <div className="auth-header">
                        <h1 className="h2 auth-title">Create New Password</h1>
                        <p className="body-sm auth-desc">
                            Your new password must be secure and different from previously used passwords.
                        </p>
                    </div>

                    {/* Reset Password Form */}
                    <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                        {/* New Password Field */}
                        <div className="form-group">
                            <label className="form-label" htmlFor="new-password">
                                New Password <span className="required">*</span>
                            </label>
                            <div className="input-wrapper">
                                <input
                                    type="password"
                                    id="new-password"
                                    name="newPassword"
                                    className="input"
                                    placeholder="••••••••"
                                    autoComplete="new-password"
                                    style={{ paddingLeft: '14px', paddingRight: '42px' }}
                                />
                                <span className="input-action-right icon-btn icon-btn-ghost icon-btn-sm" aria-label="Toggle password visibility">
                                    <EyeOffIcon />
                                </span>
                            </div>
                        </div>

                        {/* Confirm Password Field */}
                        <div className="form-group">
                            <label className="form-label" htmlFor="confirm-password">
                                Confirm New Password <span className="required">*</span>
                            </label>
                            <div className="input-wrapper">
                                <input
                                    type="password"
                                    id="confirm-password"
                                    name="confirmPassword"
                                    className="input"
                                    placeholder="••••••••"
                                    autoComplete="new-password"
                                    style={{ paddingLeft: '14px', paddingRight: '42px' }}
                                />
                                <span className="input-action-right icon-btn icon-btn-ghost icon-btn-sm" aria-label="Toggle password visibility">
                                    <EyeOffIcon />
                                </span>
                            </div>
                        </div>

                        {/* Password Requirements Guide */}
                        <div className="auth-requirements-box">
                            <div className="requirements-heading">Password must contain:</div>
                            <ul className="requirements-list">
                                <li className="requirement-item">
                                    <span className="requirement-check">✓</span>
                                    <span>At least 8 characters in length</span>
                                </li>
                                <li className="requirement-item">
                                    <span className="requirement-check">✓</span>
                                    <span>At least one uppercase letter (A–Z)</span>
                                </li>
                                <li className="requirement-item">
                                    <span className="requirement-check">✓</span>
                                    <span>At least one number (0–9)</span>
                                </li>
                                <li className="requirement-item">
                                    <span className="requirement-check">✓</span>
                                    <span>At least one special symbol</span>
                                </li>
                            </ul>
                        </div>

                        {/* Submit Button */}
                        <button type="submit" className="btn btn-lg btn-primary btn-block auth-submit-btn">
                            Update & Set New Password
                        </button>

                        {/* Card Footer Links */}
                        <div className="auth-footer-text">
                            Already have your password?{' '}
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
                </div>
            </main>
        </div>
    );
};

export default ResetPassword;
