import React, { useState, useEffect } from 'react';
import './ResetPassword.css';
import { Link } from 'react-router-dom';
import { BrandLogoIcon, EyeOffIcon, EyeOnIcon, LockIcon } from '../../../../icons/icons';

import banner1 from '../../../../resources/banners/banner_1.jpeg';
import banner2 from '../../../../resources/banners/banner_2.jpeg';
import banner3 from '../../../../resources/banners/banner_3.jpeg';
import banner4 from '../../../../resources/banners/banner_4.jpeg';
import banner5 from '../../../../resources/banners/banner_5.jpeg';

import {
    verifyPasswordResetCode,
    confirmPasswordReset
} from 'firebase/auth';

import { auth } from '../../../../Firebase/firebase.config';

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

const ResetPassword = () => {

    const [oobCode, setOobCode] = useState('');
    const [email, setEmail] = useState('');
    const [checkingCode, setCheckingCode] = useState(true);

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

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

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);

        const mode = params.get('mode');
        const code = params.get('oobCode');

        if (mode !== 'resetPassword' || !code) {
            setError('Invalid or missing password reset link.');
            setCheckingCode(false);
            return;
        }

        setOobCode(code);

        verifyPasswordResetCode(auth, code)
            .then((userEmail) => {
                setEmail(userEmail);
            })
            .catch((error) => {
                console.error('Reset code verification failed:', error);

                setError(
                    'This password reset link is invalid or has expired.'
                );
            })
            .finally(() => {
                setCheckingCode(false);
            });
    }, []);

    // Live password requirements
    const passwordRequirements = [
        {
            key: "length",
            text: "At least 8 characters in length",
            valid: password.length >= 8
        },
        {
            key: "uppercase",
            text: "At least one uppercase letter (A–Z)",
            valid: /[A-Z]/.test(password)
        },
        {
            key: "number",
            text: "At least one number (0–9)",
            valid: /[0-9]/.test(password)
        },
        {
            key: "special",
            text: "At least one special symbol",
            valid: /[^\w\s]/.test(password)
        }
    ];

    const isPasswordValid = passwordRequirements.every((req) => req.valid);

    // const handleResetPassword = async (e) => {
    //     e.preventDefault();

    //     if (password !== confirmPassword) {
    //         setError("Passwords do not match.");
    //         return;
    //     }

    //     if (!isPasswordValid) {
    //         setError("Please satisfy all password requirements before continuing.");
    //         return;
    //     }

    //     setError("");
    //     setLoading(true);

    //     // Simulate secure password update
    //     setTimeout(() => {
    //         setLoading(false);
    //         setSuccess(true);
    //     }, 800);
    // };

    const handleResetPassword = async (e) => {
        e.preventDefault();

        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (!isPasswordValid) {
            setError(
                'Please satisfy all password requirements before continuing.'
            );
            return;
        }

        try {
            setLoading(true);

            await confirmPasswordReset(
                auth,
                oobCode,
                password
            );

            setSuccess(true);

        } catch (error) {
            console.error('Password reset failed:', error);

            switch (error.code) {
                case 'auth/expired-action-code':
                    setError(
                        'This password reset link has expired. Please request a new one.'
                    );
                    break;

                case 'auth/invalid-action-code':
                    setError(
                        'This password reset link is invalid or has already been used.'
                    );
                    break;

                case 'auth/weak-password':
                    setError(
                        'The password is too weak.'
                    );
                    break;

                default:
                    setError(
                        'Unable to reset your password. Please try again.'
                    );
            }

        } finally {
            setLoading(false);
        }
    };

    const handleQuickDemoFill = () => {
        setPassword('LumenMasterPass2026!');
        setConfirmPassword('LumenMasterPass2026!');
        setError('');
    };

    if (checkingCode) {
        return (
            <div className="reset-page-root">
                <div className="reset-split-container">
                    <div className="reset-form-column">
                        <div className="reset-form-scroll-container">
                            <div className="reset-card-body">
                                <p>Checking password reset link...</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="reset-page-root">
            <div className="reset-split-container">

                {/* =========================================================
                    LEFT COLUMN: FULL-HEIGHT BANNER & ROTATING SLIDES
                   ========================================================= */}
                <div
                    className="reset-banner-column"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {/* Brand Logo in Upper Left Corner */}
                    <div className="reset-brand-corner">
                        <Link to="/" className="reset-brand-link" aria-label="LUMEN Hardware Homepage">
                            <div className="reset-brand-icon"><BrandLogoIcon /></div>
                            <div className="reset-brand-text">
                                <span className="reset-brand-name">LUMEN</span>
                                <span className="reset-brand-tag">HARDWARE</span>
                            </div>
                        </Link>
                    </div>

                    {/* All Banners in Entire Block */}
                    <div className="reset-banner-viewport">
                        {BANNER_SLIDES.map((slide, index) => (
                            <div
                                key={slide.id}
                                className={`reset-banner-slide ${activeBanner === index ? 'active' : ''}`}
                                aria-hidden={activeBanner !== index}
                            >
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="reset-banner-img"
                                    loading={index === 0 ? "eager" : "lazy"}
                                />
                                <div className="reset-banner-gradient-top" />
                                <div className="reset-banner-gradient-bottom" />
                            </div>
                        ))}
                    </div>

                    {/* Bottom Content & Dots Indicator */}
                    <div className="reset-banner-footer">
                        <div className="reset-banner-caption">
                            <span className="reset-banner-badge">{BANNER_SLIDES[activeBanner].badge}</span>
                            <h2 className="reset-banner-title">{BANNER_SLIDES[activeBanner].title}</h2>
                            <p className="reset-banner-desc">{BANNER_SLIDES[activeBanner].subtitle}</p>
                        </div>

                        {/* Pagination Dots to Swap Banners */}
                        <div className="reset-banner-dots" role="tablist" aria-label="Banner slides">
                            {BANNER_SLIDES.map((slide, index) => (
                                <button
                                    key={slide.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeBanner === index}
                                    aria-label={`Switch to slide ${index + 1}: ${slide.title}`}
                                    className={`reset-banner-dot ${activeBanner === index ? 'active' : ''}`}
                                    onClick={() => setActiveBanner(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* =========================================================
                    RIGHT COLUMN: PASSWORD FORM & RECOVERY
                   ========================================================= */}
                <div className="reset-form-column">
                    <div className="reset-form-scroll-container">
                        {/* Top Action Bar */}
                        <div className="reset-top-bar">
                            <Link to="/" className="reset-back-link">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="19" y1="12" x2="5" y2="12" />
                                    <polyline points="12 19 5 12 12 5" />
                                </svg>
                                <span>Back to Store</span>
                            </Link>

                            {/* Demo Autofill Shortcut */}
                            <button
                                type="button"
                                className="reset-demo-btn"
                                onClick={handleQuickDemoFill}
                                title="Autofill valid sample password"
                            >
                                <span className="reset-demo-pulse" />
                                <span>Quick Demo Fill</span>
                            </button>
                        </div>

                        {/* Form Card Body */}
                        <div className="reset-card-body">
                            {!success ? (
                                <>
                                    {/* Card Header with Lock Icon and Title in Same Line */}
                                    <div className="reset-header">
                                        <div className="reset-title-row">
                                            <div className="reset-icon-badge">
                                                <LockIcon size={22} />
                                            </div>
                                            <h1 className="reset-title">Create New Password</h1>
                                        </div>
                                        <p className="reset-subtitle">
                                            {email
                                                ? `Enter a new secure password for ${email}.`
                                                : 'Your new password must be secure and different from previously used passwords.'}
                                        </p>
                                    </div>

                                    {/* Message / Error Area (Fixed slot prevents layout shifts) */}
                                    <div className="reset-message-slot" aria-live="polite">
                                        {error ? (
                                            <div className="reset-error-banner" role="alert">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="12" cy="12" r="10" />
                                                    <line x1="12" y1="8" x2="12" y2="12" />
                                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                                </svg>
                                                <span>{error}</span>
                                            </div>
                                        ) : null}
                                    </div>

                                    {/* Reset Form */}
                                    <form id="reset-form" className="reset-form" onSubmit={handleResetPassword}>
                                        {/* New Password Field */}
                                        <div className="form-group reset-form-group">
                                            <label className="form-label" htmlFor="new-password">
                                                New Password <span className="required">*</span>
                                            </label>
                                            <div className="reset-input-wrapper">
                                                <span className="reset-input-icon">
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                                    </svg>
                                                </span>
                                                <input
                                                    type={showPassword ? 'text' : 'password'}
                                                    id="new-password"
                                                    name="newPassword"
                                                    className="input reset-input"
                                                    placeholder="••••••••"
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    required
                                                    autoComplete="new-password"
                                                />
                                                <button
                                                    type="button"
                                                    className="reset-password-toggle"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    title={showPassword ? "Hide password" : "Show password"}
                                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                                >
                                                    {showPassword ? <EyeOnIcon size={18} /> : <EyeOffIcon size={18} />}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Confirm Password Field */}
                                        <div className="form-group reset-form-group">
                                            <label className="form-label" htmlFor="confirm-password">
                                                Confirm New Password <span className="required">*</span>
                                            </label>
                                            <div className="reset-input-wrapper">
                                                <span className="reset-input-icon">
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                                    </svg>
                                                </span>
                                                <input
                                                    type={showConfirmPassword ? 'text' : 'password'}
                                                    id="confirm-password"
                                                    name="confirmPassword"
                                                    className="input reset-input"
                                                    placeholder="••••••••"
                                                    value={confirmPassword}
                                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                                    required
                                                    autoComplete="new-password"
                                                />
                                                <button
                                                    type="button"
                                                    className="reset-password-toggle"
                                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                    title={showConfirmPassword ? "Hide password" : "Show password"}
                                                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                                >
                                                    {showConfirmPassword ? <EyeOnIcon size={18} /> : <EyeOffIcon size={18} />}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Password Requirements Guide */}
                                        <div className="reset-requirements-box">
                                            <div className="reset-requirements-heading">Password must contain:</div>
                                            <ul className="reset-requirements-list">
                                                {passwordRequirements.map((req) => (
                                                    <li
                                                        key={req.key}
                                                        className={`reset-requirement-item ${req.valid ? "valid" : ""}`}
                                                    >
                                                        <span className="reset-requirement-check" aria-hidden="true">
                                                            {req.valid ? "✓" : "○"}
                                                        </span>
                                                        <span className="reset-requirement-text">{req.text}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Submit Action Button */}
                                        <button
                                            type="submit"
                                            id="submit-reset-btn"
                                            className="btn btn-lg btn-primary btn-block reset-submit-btn"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <span className="reset-btn-loading">
                                                    <span className="reset-spinner" />
                                                    Updating Password...
                                                </span>
                                            ) : (
                                                <span className="reset-btn-content">
                                                    Update & Set New Password
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                                        <line x1="5" y1="12" x2="19" y2="12" />
                                                        <polyline points="12 5 19 12 12 19" />
                                                    </svg>
                                                </span>
                                            )}
                                        </button>

                                        {/* Card Footer Link */}
                                        <div className="reset-footer-signin">
                                            Remember your password?{' '}
                                            <Link to="/signin" className="reset-signin-link">
                                                Sign in here
                                            </Link>
                                        </div>
                                    </form>
                                </>
                            ) : (
                                /* Success Confirmation State */
                                <div className="reset-success-card">
                                    <div className="reset-success-icon">
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </div>

                                    <h1 className="reset-success-title">Password Reset Complete</h1>
                                    <p className="reset-success-desc">
                                        Your password has been successfully updated. You can now use your new credentials to sign into your LUMEN account.
                                    </p>

                                    <div className="reset-success-actions">
                                        <Link to="/signin" className="btn btn-lg btn-primary btn-block reset-submit-btn">
                                            Continue to Sign In
                                        </Link>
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

export default ResetPassword;
