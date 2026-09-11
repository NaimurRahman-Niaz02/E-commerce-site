import React, { useState, useEffect } from 'react';
import './ForgetPassword.css';
import { Link } from 'react-router-dom';
import { BrandLogoIcon, LockIcon, ShieldIcon } from '../../../../icons/icons';
import { sendResetEmail } from '../AuthService/AuthService';

import banner1 from '../../../../resources/banners/banner_1.jpeg';
import banner2 from '../../../../resources/banners/banner_2.jpeg';
import banner3 from '../../../../resources/banners/banner_3.jpeg';
import banner4 from '../../../../resources/banners/banner_4.jpeg';
import banner5 from '../../../../resources/banners/banner_5.jpeg';

const BANNER_SLIDES = [
    {
        id: 1,
        image: banner1,
        title: "Next-Gen Performance",
        subtitle: "Experience extreme compute power with top-tier GPUs, CPUs, and ultra-fast PCIe Gen5 storage.",
        badge: "HARDWARE HUB"
    },
    {
        id: 2,
        image: banner2,
        title: "Custom PC Configurator",
        subtitle: "Precision engineering tailored for maximum high-framerate gaming and heavy workstation workloads.",
        badge: "WORKSTATION GRADE"
    },
    {
        id: 3,
        image: banner3,
        title: "Competitive Gaming Displays",
        subtitle: "Ultra-low latency OLED panels with calibrated color accuracy and blisteringly smooth refresh rates.",
        badge: "ESPORTS READY"
    },
    {
        id: 4,
        image: banner4,
        title: "Enthusiast Liquid Cooling",
        subtitle: "Whisper-quiet thermal solutions engineered for sustained clock speeds and extreme overclocking.",
        badge: "MAXIMUM THERMALS"
    },
    {
        id: 5,
        image: banner5,
        title: "Official LUMEN Warranty",
        subtitle: "Verified authentic components, rapid priority shipping, and dedicated 24/7 technical support.",
        badge: "AUTHENTIC TECH"
    }
];

const ForgetPassword = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    // Banner carousel state
    const [activeBanner, setActiveBanner] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Auto-advance banner slides every 5.5s unless hovered
    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setActiveBanner((prev) => (prev + 1) % BANNER_SLIDES.length);
        }, 5500);
        return () => clearInterval(timer);
    }, [isPaused]);

    const handleSendResetEmail = async (e) => {
        if (e) e.preventDefault();

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        setError("");
        setLoading(true);
        const result = await sendResetEmail(email.trim().toLowerCase());

        setLoading(false);
        if (!result.success) {
            setError(result.error?.message || "Failed to send reset email. Please try again.");
            return;
        }
        setSent(true);
    };

    const handleQuickDemoFill = () => {
        setEmail('customer.support@lumen.com');
        setError('');
    };

    const handleTryAnotherEmail = () => {
        setSent(false);
        setError('');
    };

    return (
        <div className="forgot-page-root">
            <div className="forgot-split-container">

                {/* =========================================================
                    LEFT COLUMN: FULL-HEIGHT BANNER & ROTATING SLIDES
                   ========================================================= */}
                <div
                    className="forgot-banner-column"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {/* Brand Logo in Upper Left Corner */}
                    <div className="forgot-brand-corner">
                        <Link to="/" className="forgot-brand-link" aria-label="LUMEN Hardware Homepage">
                            <div className="forgot-brand-icon"><BrandLogoIcon /></div>
                            <div className="forgot-brand-text">
                                <span className="forgot-brand-name">LUMEN</span>
                                <span className="forgot-brand-tag">HARDWARE</span>
                            </div>
                        </Link>
                    </div>

                    {/* All Banners in Entire Block */}
                    <div className="forgot-banner-viewport">
                        {BANNER_SLIDES.map((slide, index) => (
                            <div
                                key={slide.id}
                                className={`forgot-banner-slide ${activeBanner === index ? 'active' : ''}`}
                                aria-hidden={activeBanner !== index}
                            >
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="forgot-banner-img"
                                    loading={index === 0 ? "eager" : "lazy"}
                                />
                                <div className="forgot-banner-gradient-top" />
                                <div className="forgot-banner-gradient-bottom" />
                            </div>
                        ))}
                    </div>

                    {/* Bottom Content & Dots Indicator */}
                    <div className="forgot-banner-footer">
                        <div className="forgot-banner-caption">
                            <span className="forgot-banner-badge">{BANNER_SLIDES[activeBanner].badge}</span>
                            <h2 className="forgot-banner-title">{BANNER_SLIDES[activeBanner].title}</h2>
                            <p className="forgot-banner-desc">{BANNER_SLIDES[activeBanner].subtitle}</p>
                        </div>

                        {/* Pagination Dots to Swap Banners */}
                        <div className="forgot-banner-dots" role="tablist" aria-label="Banner slides">
                            {BANNER_SLIDES.map((slide, index) => (
                                <button
                                    key={slide.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeBanner === index}
                                    aria-label={`Switch to slide ${index + 1}: ${slide.title}`}
                                    className={`forgot-banner-dot ${activeBanner === index ? 'active' : ''}`}
                                    onClick={() => setActiveBanner(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* =========================================================
                    RIGHT COLUMN: RECOVERY CREDENTIALS & FORM
                   ========================================================= */}
                <div className="forgot-form-column">
                    <div className="forgot-form-scroll-container">
                        {/* Top Action Bar */}
                        <div className="forgot-top-bar">
                            <Link to="/" className="forgot-back-link">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="19" y1="12" x2="5" y2="12" />
                                    <polyline points="12 19 5 12 12 5" />
                                </svg>
                                <span>Back to Store</span>
                            </Link>

                            {/* Demo Autofill Shortcut */}
                            <button
                                type="button"
                                className="forgot-demo-btn"
                                onClick={handleQuickDemoFill}
                                title="Autofill test recovery email"
                            >
                                <span className="forgot-demo-pulse" />
                                <span>Quick Demo Fill</span>
                            </button>
                        </div>

                        {/* Form Card Body */}
                        <div className="forgot-card-body">
                            {!sent ? (
                                <>
                                    {/* Visual Icon Badge */}
                                    <div className="forgot-icon-badge">
                                        <LockIcon size={24} />
                                    </div>

                                    {/* Card Header */}
                                    <div className="forgot-header">
                                        <h1 className="forgot-title">Forgot Password?</h1>
                                        <p className="forgot-subtitle">
                                            Enter the email address associated with your LUMEN account and we'll send you a secure link to reset your password.
                                        </p>
                                    </div>

                                    {/* Message / Error Area (Fixed slot prevents layout shift) */}
                                    <div className="forgot-message-slot" aria-live="polite">
                                        {error ? (
                                            <div className="forgot-error-banner" role="alert">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="12" cy="12" r="10" />
                                                    <line x1="12" y1="8" x2="12" y2="12" />
                                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                                </svg>
                                                <span>{error}</span>
                                            </div>
                                        ) : null}
                                    </div>

                                    {/* Recovery Form */}
                                    <form id="forgot-password-form" className="forgot-form" onSubmit={handleSendResetEmail}>
                                        <div className="form-group forgot-form-group">
                                            <label className="form-label" htmlFor="recovery-email">
                                                Email Address <span className="required">*</span>
                                            </label>
                                            <div className="forgot-input-wrapper">
                                                <span className="forgot-input-icon">
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <rect x="2" y="4" width="20" height="16" rx="2" />
                                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                                    </svg>
                                                </span>
                                                <input
                                                    type="email"
                                                    id="recovery-email"
                                                    name="email"
                                                    className="input forgot-input"
                                                    placeholder="name@example.com"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    required
                                                    autoComplete="email"
                                                />
                                            </div>
                                        </div>

                                        {/* Security Notice Box */}
                                        <div className="forgot-security-notice">
                                            <div className="notice-icon">
                                                <ShieldIcon />
                                            </div>
                                            <span className="notice-text">
                                                Password reset links are encrypted and expire automatically after 15 minutes.
                                            </span>
                                        </div>

                                        {/* Submit Action Button */}
                                        <button
                                            type="submit"
                                            id="send-reset-btn"
                                            className="btn btn-lg btn-primary btn-block forgot-submit-btn"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <span className="forgot-btn-loading">
                                                    <span className="forgot-spinner" />
                                                    Sending Reset Link...
                                                </span>
                                            ) : (
                                                <span className="forgot-btn-content">
                                                    Send Password Reset Link
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                                        <line x1="5" y1="12" x2="19" y2="12" />
                                                        <polyline points="12 5 19 12 12 19" />
                                                    </svg>
                                                </span>
                                            )}
                                        </button>

                                        {/* Back to Sign In Link */}
                                        <div className="forgot-footer-signin">
                                            Remember your password?{' '}
                                            <Link to="/signin" className="forgot-signin-link">
                                                Sign in here
                                            </Link>
                                        </div>
                                    </form>
                                </>
                            ) : (
                                /* Success Confirmation Card */
                                <div className="forgot-success-card">
                                    <div className="forgot-success-icon">
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </div>

                                    <h1 className="forgot-success-title">Check Your Email</h1>
                                    <p className="forgot-success-desc">
                                        We've sent a secure password reset link to <strong>{email}</strong>.
                                    </p>

                                    <div className="forgot-success-instruction">
                                        Open the email and follow the link to create a new password. If you don't receive an email within a few minutes, check your spam or junk folder.
                                    </div>

                                    <div className="forgot-success-actions">
                                        <Link to="/signin" className="btn btn-lg btn-primary btn-block forgot-submit-btn">
                                            Return to Sign In
                                        </Link>
                                        <button
                                            type="button"
                                            className="forgot-resend-btn"
                                            onClick={handleTryAnotherEmail}
                                        >
                                            Try another email address
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ForgetPassword;