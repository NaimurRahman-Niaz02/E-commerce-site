import React, { useState, useEffect } from 'react';
import './VerifyEmail.css';
import { Link } from 'react-router-dom';
import { BrandLogoIcon, ShieldIcon } from '../../../../icons/icons';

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

const VerifyEmail = () => {
    // 3 Primary States:
    // 'enter_email': Entering user's email state where user sends his email
    // 'email_sent': Verification email sent / pending inbox check
    // 'email_verified': Verification confirmed / account activated
    const [viewState, setViewState] = useState('enter_email');
    const [email, setEmail] = useState('');

    // Banner carousel state
    const [activeBanner, setActiveBanner] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Interaction states
    const [sending, setSending] = useState(false);
    const [resending, setResending] = useState(false);
    const [resendSuccess, setResendSuccess] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');

    // Auto-advance banner slides every 5.5s unless hovered
    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setActiveBanner((prev) => (prev + 1) % BANNER_SLIDES.length);
        }, 5500);
        return () => clearInterval(timer);
    }, [isPaused]);

    // Handle initial Send Verification Email submission
    const handleSendVerification = (e) => {
        e.preventDefault();
        if (!email.trim()) return;

        setSending(true);
        setStatusMessage('');
        setTimeout(() => {
            setSending(false);
            setViewState('email_sent');
            setStatusMessage(`Verification link successfully dispatched to ${email.trim()}.`);
            setTimeout(() => setStatusMessage(''), 5000);
        }, 800);
    };

    // Handle Resend Verification Email
    const handleResend = () => {
        if (resending) return;
        setResending(true);
        setStatusMessage('');
        setTimeout(() => {
            setResending(false);
            setResendSuccess(true);
            setStatusMessage('A fresh verification link has been dispatched to your inbox.');
            setTimeout(() => {
                setResendSuccess(false);
                setStatusMessage('');
            }, 5000);
        }, 800);
    };

    // Quick demo email autofill
    const handleQuickDemoFill = () => {
        setEmail('alex.vance@example.com');
    };

    // Cycle preview states (Enter Email -> Email Sent -> Email Verified)
    const cycleState = () => {
        if (viewState === 'enter_email') {
            if (!email) setEmail('alex.vance@example.com');
            setViewState('email_sent');
        } else if (viewState === 'email_sent') {
            setViewState('email_verified');
        } else {
            setViewState('enter_email');
        }
    };

    return (
        <div className="verify-page-root">
            <div className="verify-split-container">

                {/* =========================================================
                    LEFT COLUMN: FULL-HEIGHT BANNER & ROTATING SLIDES
                   ========================================================= */}
                <div
                    className="verify-banner-column"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {/* Brand Logo in Upper Left Corner */}
                    <div className="verify-brand-corner">
                        <Link to="/" className="verify-brand-link" aria-label="LUMEN Hardware Homepage">
                            <div className="verify-brand-icon"><BrandLogoIcon /></div>
                            <div className="verify-brand-text">
                                <span className="verify-brand-name">LUMEN</span>
                                <span className="verify-brand-tag">HARDWARE</span>
                            </div>
                        </Link>
                    </div>

                    {/* All Banners in Entire Block */}
                    <div className="verify-banner-viewport">
                        {BANNER_SLIDES.map((slide, index) => (
                            <div
                                key={slide.id}
                                className={`verify-banner-slide ${activeBanner === index ? 'active' : ''}`}
                                aria-hidden={activeBanner !== index}
                            >
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="verify-banner-img"
                                    loading={index === 0 ? "eager" : "lazy"}
                                />
                                <div className="verify-banner-gradient-top" />
                                <div className="verify-banner-gradient-bottom" />
                            </div>
                        ))}
                    </div>

                    {/* Bottom Content & Dots Indicator */}
                    <div className="verify-banner-footer">
                        <div className="verify-banner-caption">
                            <span className="verify-banner-badge">{BANNER_SLIDES[activeBanner].badge}</span>
                            <h2 className="verify-banner-title">{BANNER_SLIDES[activeBanner].title}</h2>
                            <p className="verify-banner-desc">{BANNER_SLIDES[activeBanner].subtitle}</p>
                        </div>

                        {/* Pagination Dots to Swap Banners */}
                        <div className="verify-banner-dots" role="tablist" aria-label="Banner slides">
                            {BANNER_SLIDES.map((slide, index) => (
                                <button
                                    key={slide.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeBanner === index}
                                    aria-label={`Switch to slide ${index + 1}: ${slide.title}`}
                                    className={`verify-banner-dot ${activeBanner === index ? 'active' : ''}`}
                                    onClick={() => setActiveBanner(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* =========================================================
                    RIGHT COLUMN: VERIFICATION CONTENT
                   ========================================================= */}
                <div className="verify-form-column">
                    <div className="verify-form-scroll-container">
                        {/* Top Action Bar */}
                        <div className="verify-top-bar">
                            <Link to="/" className="verify-back-link">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="19" y1="12" x2="5" y2="12" />
                                    <polyline points="12 19 5 12 12 5" />
                                </svg>
                                <span>Back to Store</span>
                            </Link>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                {/* Demo Autofill Pill */}
                                {viewState === 'enter_email' && (
                                    <button
                                        type="button"
                                        className="verify-state-toggle-btn"
                                        onClick={handleQuickDemoFill}
                                        title="Autofill sample email"
                                        style={{ color: '#047857', background: '#ecfdf5', borderColor: '#a7f3d0' }}
                                    >
                                        <span className="verify-toggle-dot" style={{ background: '#10b981' }} />
                                        <span>Demo Email</span>
                                    </button>
                                )}

                                {/* Interactive State Switcher Toggle Pill */}
                                <button
                                    type="button"
                                    className="verify-state-toggle-btn"
                                    onClick={cycleState}
                                    title="Click to cycle between Enter Email, Email Sent, and Email Verified states"
                                >
                                    <span className="verify-toggle-dot" />
                                    <span>
                                        State:{' '}
                                        {viewState === 'enter_email'
                                            ? 'Enter Email'
                                            : viewState === 'email_sent'
                                            ? 'Email Sent'
                                            : 'Email Verified'}
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Card Body */}
                        <div className="verify-card-body">
                            {/* Message / Status Area */}
                            <div className="verify-message-slot" aria-live="polite">
                                {statusMessage ? (
                                    <div className="verify-alert-banner success" role="status">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        <span>{statusMessage}</span>
                                    </div>
                                ) : null}
                            </div>

                            {/* =========================================
                               STATE 1: ENTER USER'S EMAIL
                               ========================================= */}
                            {viewState === 'enter_email' && (
                                <div className="verify-input-view">
                                    {/* Title Row with Mail Icon on Same Line */}
                                    <div className="verify-title-row">
                                        <div className="verify-icon-badge">
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <rect x="2" y="4" width="20" height="16" rx="2" />
                                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                            </svg>
                                        </div>
                                        <h1 className="verify-title">Verify Your Email</h1>
                                    </div>
                                    <p className="verify-subtitle">
                                        Enter your registered email address and we'll send you a secure verification link to activate your LUMEN account.
                                    </p>

                                    {/* Email Input Form */}
                                    <form id="send-verify-email-form" className="verify-form" onSubmit={handleSendVerification}>
                                        <div className="form-group verify-form-group">
                                            <label className="form-label" htmlFor="user-verify-email">
                                                Email Address <span className="required">*</span>
                                            </label>
                                            <div className="verify-input-wrapper">
                                                <span className="verify-input-icon">
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <rect x="2" y="4" width="20" height="16" rx="2" />
                                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                                    </svg>
                                                </span>
                                                <input
                                                    type="email"
                                                    id="user-verify-email"
                                                    name="email"
                                                    className="input verify-input"
                                                    placeholder="name@example.com"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    required
                                                    autoComplete="email"
                                                />
                                            </div>
                                        </div>

                                        {/* Security Notice Box */}
                                        <div className="verify-security-notice">
                                            <div className="notice-icon">
                                                <ShieldIcon />
                                            </div>
                                            <span className="notice-text">
                                                Verification links are encrypted and expire automatically after 24 hours.
                                            </span>
                                        </div>

                                        {/* Action Submit Button */}
                                        <button
                                            type="submit"
                                            id="send-verification-btn"
                                            className="verify-primary-btn"
                                            disabled={sending}
                                        >
                                            {sending ? (
                                                <>
                                                    <span className="verify-spinner" />
                                                    Sending Verification Link...
                                                </>
                                            ) : (
                                                <>
                                                    Send Verification Email
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                                        <line x1="5" y1="12" x2="19" y2="12" />
                                                        <polyline points="12 5 19 12 12 19" />
                                                    </svg>
                                                </>
                                            )}
                                        </button>

                                        {/* Footer Links */}
                                        <div className="verify-footer-text">
                                            Already verified your account?{' '}
                                            <Link to="/signin" className="verify-accent-link">
                                                Sign in here
                                            </Link>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {/* =========================================
                               STATE 2: EMAIL SENT / VERIFICATION PENDING
                               ========================================= */}
                            {viewState === 'email_sent' && (
                                <div className="verify-pending-view">
                                    {/* Title Row with Mail Icon on Same Line */}
                                    <div className="verify-title-row">
                                        <div className="verify-icon-badge">
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <rect x="2" y="4" width="20" height="16" rx="2" />
                                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                            </svg>
                                        </div>
                                        <h1 className="verify-title">Check Your Email</h1>
                                    </div>
                                    <p className="verify-subtitle">
                                        We've sent a secure account verification link to your email address.
                                    </p>

                                    {/* Recipient Email Highlight Card with Change Email Trigger */}
                                    <div className="verify-email-card">
                                        <div className="verify-email-content">
                                            <div className="verify-email-icon">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                    <polyline points="22,6 12,13 2,6" />
                                                </svg>
                                            </div>
                                            <span className="verify-email-text">{email || 'alex.vance@example.com'}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span className="verify-email-status-pill">Pending</span>
                                            <button
                                                type="button"
                                                className="verify-email-edit-btn"
                                                onClick={() => setViewState('enter_email')}
                                                title="Change or re-enter email address"
                                            >
                                                Change
                                            </button>
                                        </div>
                                    </div>

                                    {/* 3-Step Instruction Box */}
                                    <div className="verify-instructions-card">
                                        <ul className="verify-step-list">
                                            <li className="verify-step-item">
                                                <span className="verify-step-number">1</span>
                                                <span className="verify-step-text">
                                                    Open your email inbox and look for a message from <strong>LUMEN Hardware</strong>.
                                                </span>
                                            </li>
                                            <li className="verify-step-item">
                                                <span className="verify-step-number">2</span>
                                                <span className="verify-step-text">
                                                    Click the <strong>Verify Email Address</strong> button inside the email.
                                                </span>
                                            </li>
                                            <li className="verify-step-item">
                                                <span className="verify-step-number">3</span>
                                                <span className="verify-step-text">
                                                    Can't find it? Check your <strong>Spam</strong> or Promotions tab.
                                                </span>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* Security Notice Box */}
                                    <div className="verify-security-notice">
                                        <div className="notice-icon">
                                            <ShieldIcon />
                                        </div>
                                        <span className="notice-text">
                                            Verification links expire automatically after 24 hours for account protection.
                                        </span>
                                    </div>

                                    {/* Actions */}
                                    <div className="verify-actions-group">
                                        <button
                                            type="button"
                                            className="verify-primary-btn"
                                            onClick={handleResend}
                                            disabled={resending}
                                        >
                                            {resending ? (
                                                <>
                                                    <span className="verify-spinner" />
                                                    Dispatching Link...
                                                </>
                                            ) : resendSuccess ? (
                                                <>
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                        <polyline points="20 6 9 17 4 12" />
                                                    </svg>
                                                    Verification Link Resent!
                                                </>
                                            ) : (
                                                <>
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                                                    </svg>
                                                    Resend Verification Email
                                                </>
                                            )}
                                        </button>

                                        <button
                                            type="button"
                                            className="verify-secondary-btn"
                                            onClick={() => setViewState('email_verified')}
                                            title="Simulate successful email verification"
                                        >
                                            <span>Simulate Verified State (Preview)</span>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <line x1="5" y1="12" x2="19" y2="12" />
                                                <polyline points="12 5 19 12 12 19" />
                                            </svg>
                                        </button>
                                    </div>

                                    {/* Webmail Quick Open Row */}
                                    <div className="verify-providers-row">
                                        <span className="verify-providers-label">Open in:</span>
                                        <a
                                            href="https://mail.google.com"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="verify-provider-chip"
                                        >
                                            Gmail
                                        </a>
                                        <a
                                            href="https://outlook.live.com"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="verify-provider-chip"
                                        >
                                            Outlook
                                        </a>
                                        <a
                                            href="https://mail.yahoo.com"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="verify-provider-chip"
                                        >
                                            Yahoo
                                        </a>
                                    </div>

                                    {/* Footer */}
                                    <div className="verify-footer-text">
                                        Already verified your email?{' '}
                                        <Link to="/signin" className="verify-accent-link">
                                            Sign in here
                                        </Link>
                                    </div>
                                </div>
                            )}

                            {/* =========================================
                               STATE 3: EMAIL VERIFIED SUCCESS STATE
                               ========================================= */}
                            {viewState === 'email_verified' && (
                                <div className="verify-success-view">
                                    {/* Radiant Green Success Badge */}
                                    <div className="verify-success-icon">
                                        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </div>

                                    <span className="verify-success-badge">Account Activated</span>
                                    <h1 className="verify-success-title">Email Verified!</h1>
                                    <p className="verify-success-desc">
                                        Your email address has been successfully confirmed. Your LUMEN Hardware account is now fully active.
                                    </p>

                                    {/* Member Perks Unlocked Box */}
                                    <div className="verify-perks-box">
                                        <div className="verify-perks-heading">Unlocked Member Benefits</div>
                                        <ul className="verify-perks-list">
                                            <li className="verify-perk-item">
                                                <span className="verify-perk-check">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                        <polyline points="20 6 9 17 4 12" />
                                                    </svg>
                                                </span>
                                                <span>Instant high-priority checkout & live order tracking</span>
                                            </li>
                                            <li className="verify-perk-item">
                                                <span className="verify-perk-check">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                        <polyline points="20 6 9 17 4 12" />
                                                    </svg>
                                                </span>
                                                <span>Official LUMEN manufacturer warranty registration</span>
                                            </li>
                                            <li className="verify-perk-item">
                                                <span className="verify-perk-check">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                        <polyline points="20 6 9 17 4 12" />
                                                    </svg>
                                                </span>
                                                <span>Priority alerts for high-demand GPU & CPU hardware drops</span>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="verify-actions-group">
                                        <Link to="/" className="verify-primary-btn">
                                            Continue to LUMEN Store
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                                <line x1="5" y1="12" x2="19" y2="12" />
                                                <polyline points="12 5 19 12 12 19" />
                                            </svg>
                                        </Link>

                                        <Link to="/signin" className="verify-secondary-btn">
                                            Sign In to Your Account
                                        </Link>
                                    </div>

                                    {/* Footer Switch back link */}
                                    <div className="verify-footer-text">
                                        Testing other states?{' '}
                                        <button
                                            type="button"
                                            onClick={() => setViewState('enter_email')}
                                            className="verify-accent-link"
                                            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                                        >
                                            Return to Enter Email screen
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

export default VerifyEmail;
