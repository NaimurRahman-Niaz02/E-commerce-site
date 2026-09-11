import React, { useState, useEffect } from 'react';
import './SignUp.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogoIcon, EyeOffIcon, EyeOnIcon } from '../../../../icons/icons';
import { logout, register, sendLoginLink } from '../AuthService/AuthService';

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

const SignUp = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConPassword, setShowConPassword] = useState(false);
    const [confirmPasswordError, setConfirmPasswordError] = useState('');
    const [activeBanner, setActiveBanner] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const from = location.state?.from;
    // const redirectTo = from ? (`${from.pathname}${from.search || ""}${from.hash || ""}`) : ("/home");
    const redirectTo = "/verify-email"

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    // Auto-swap banners every 5 seconds (pauses on hover)
    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setActiveBanner((prev) => (prev + 1) % BANNER_SLIDES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [isPaused]);

    const handleFormDataChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setError('');
        if (name === "confirmPassword") {
            setConfirmPasswordError("");
        }
    };

    const passwordRequirements = [
        {
            key: "minLength",
            text: "At least 8 characters in length",
            valid: formData.password.length >= 8
        },
        {
            key: "uppercase",
            text: "At least one uppercase letter (A–Z)",
            valid: /[A-Z]/.test(formData.password)
        },
        {
            key: "numberOrSymbol",
            text: "At least one number (0-9)",
            valid: /\d/.test(formData.password)
        },
        {
            key: "special",
            text: "At least one special symbol",
            valid: /[^\w\s]/.test(formData.password)
        }
    ];

    const handleConfirmPasswordBlur = () => {
        if (
            formData.confirmPassword &&
            formData.password !== formData.confirmPassword
        ) {
            setConfirmPasswordError("Passwords do not match.");
        } else {
            setConfirmPasswordError("");
        }
    };

    const isPasswordValid = passwordRequirements.every(requirement => requirement.valid);

    const handleCreateNewUser = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setConfirmPasswordError("Passwords do not match.");
            return;
        }
        if (!isPasswordValid) {
            setError("Please meet all password requirements.");
            return;
        }

        setLoading(true);
        const resultReg = await register({
            email: formData.email.trim().toLowerCase(),
            password: formData.password,
            displayName: `${formData.firstName} ${formData.lastName}`.trim()
        });

        if (!resultReg.success) {
            setError(resultReg.error);
            setLoading(false);
            return;
        }

        const resultLogOut = await logout();

        if (!resultLogOut.success) {
            setError(resultReg.error);
            setLoading(false);
            return
        }

        const resultLoginLink = await sendLoginLink(
            formData.email.trim().toLowerCase()
        );

        if (!resultLoginLink.success) {
            setError(resultLoginLink.error);
            setLoading(false);
            return
        }

        setLoading(false);

        navigate(redirectTo, { replace: true });
    };

    const handleQuickDemoFill = () => {
        setFormData({
            firstName: 'Alex',
            lastName: 'Vance',
            email: 'alex.vance@example.com',
            password: 'Password123!',
            confirmPassword: 'Password123!'
        });
        setError('');
        setConfirmPasswordError('');
    };

    return (
        <div className="signup-page-root">
            <div className="signup-split-container">

                {/* =========================================================
                    LEFT COLUMN: FULL-HEIGHT BANNER & ROTATING SLIDES
                   ========================================================= */}
                <div
                    className="signup-banner-column"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {/* Brand Logo in Upper Left Corner */}
                    <div className="signup-brand-corner">
                        <Link to="/" className="signup-brand-link" aria-label="LUMEN Hardware Homepage">
                            <div className="brand-icon"><BrandLogoIcon /></div>
                            <div className="brand-text">
                                <span className="brand-name">LUMEN</span>
                                <span className="brand-tag">HARDWARE</span>
                            </div>
                        </Link>
                    </div>

                    {/* All Banners in Entire Block */}
                    <div className="signup-banner-viewport">
                        {BANNER_SLIDES.map((slide, index) => (
                            <div
                                key={slide.id}
                                className={`signup-banner-slide ${activeBanner === index ? 'active' : ''}`}
                                aria-hidden={activeBanner !== index}
                            >
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="signup-banner-img"
                                    loading={index === 0 ? "eager" : "lazy"}
                                />
                                <div className="signup-banner-gradient-top" />
                                <div className="signup-banner-gradient-bottom" />
                            </div>
                        ))}
                    </div>

                    {/* Bottom Content & Dots Indicator */}
                    <div className="signup-banner-footer">
                        <div className="signup-banner-caption">
                            <span className="signup-banner-badge">{BANNER_SLIDES[activeBanner].badge}</span>
                            <h2 className="signup-banner-title">{BANNER_SLIDES[activeBanner].title}</h2>
                            <p className="signup-banner-desc">{BANNER_SLIDES[activeBanner].subtitle}</p>
                        </div>

                        {/* Pagination Dots to Swap Banners (No Shift Buttons) */}
                        <div className="signup-banner-dots" role="tablist" aria-label="Banner slides">
                            {BANNER_SLIDES.map((slide, index) => (
                                <button
                                    key={slide.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeBanner === index}
                                    aria-label={`Switch to slide ${index + 1}: ${slide.title}`}
                                    className={`signup-banner-dot ${activeBanner === index ? 'active' : ''}`}
                                    onClick={() => setActiveBanner(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* =========================================================
                    RIGHT COLUMN: REGISTRATION CREDENTIALS & FORM
                   ========================================================= */}
                <div className="signup-form-column">
                    <div className="signup-form-scroll-container">
                        {/* Top Action Bar */}
                        <div className="signup-top-bar">
                            <Link to="/" className="signup-back-link">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="19" y1="12" x2="5" y2="12" />
                                    <polyline points="12 19 5 12 12 5" />
                                </svg>
                                <span>Back to Store</span>
                            </Link>

                            {/* Demo Autofill Shortcut */}
                            <button
                                type="button"
                                className="signup-demo-btn"
                                onClick={handleQuickDemoFill}
                                title="Autofill sample registration details"
                            >
                                <span className="signup-demo-pulse" />
                                <span>Quick Demo Fill</span>
                            </button>
                        </div>

                        {/* Form Card Content */}
                        <div className="signup-card-body">
                            <div className="signup-header">
                                <h1 className="signup-title">Create an Account</h1>
                            </div>

                            {/* Dedicated Message / Error Slot (Fixed slot prevents form from jumping) */}
                            <div className="signup-message-slot" aria-live="polite">
                                {error ? (
                                    <div className="signup-error-banner" role="alert">
                                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                            <circle cx="12" cy="12" r="10" />
                                            <line x1="12" y1="8" x2="12" y2="12" />
                                            <line x1="12" y1="16" x2="12.01" y2="16" />
                                        </svg>
                                        <span>{error}</span>
                                    </div>
                                ) : null}
                            </div>

                            {/* Main Registration Form */}
                            <form id="register-form" className="signup-form" onSubmit={handleCreateNewUser}>
                                {/* First & Last Name Grid */}
                                <div className="signup-name-grid">
                                    <div className="form-group signup-form-group" style={{ marginBottom: 0 }}>
                                        <label className="form-label" htmlFor="reg-fname">
                                            First Name <span className="required">*</span>
                                        </label>
                                        <div className="signup-input-wrapper">
                                            <span className="signup-input-icon">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                                    <circle cx="12" cy="7" r="4" />
                                                </svg>
                                            </span>
                                            <input
                                                type="text"
                                                id="reg-fname"
                                                name="firstName"
                                                className="input signup-input"
                                                placeholder="Naimur"
                                                value={formData.firstName}
                                                onChange={handleFormDataChange}
                                                required
                                                autoComplete="given-name"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group signup-form-group" style={{ marginBottom: 0 }}>
                                        <label className="form-label" htmlFor="reg-lname">
                                            Last Name <span className="required">*</span>
                                        </label>
                                        <div className="signup-input-wrapper">
                                            <span className="signup-input-icon">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                                    <circle cx="12" cy="7" r="4" />
                                                </svg>
                                            </span>
                                            <input
                                                type="text"
                                                id="reg-lname"
                                                name="lastName"
                                                className="input signup-input"
                                                placeholder="Rahman"
                                                value={formData.lastName}
                                                onChange={handleFormDataChange}
                                                required
                                                autoComplete="family-name"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Email Address (Same Line) */}
                                <div className="form-group signup-form-group signup-inline-row">
                                    <label className="form-label signup-inline-label" htmlFor="reg-email">
                                        Email Address <span className="required">*</span>
                                    </label>
                                    <div className="signup-input-wrapper signup-inline-input">
                                        <span className="signup-input-icon">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="2" y="4" width="20" height="16" rx="2" />
                                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                            </svg>
                                        </span>
                                        <input
                                            type="email"
                                            id="reg-email"
                                            name="email"
                                            className="input signup-input"
                                            placeholder="user@example.com"
                                            value={formData.email}
                                            onChange={handleFormDataChange}
                                            required
                                            autoComplete="email"
                                        />
                                    </div>
                                </div>

                                {/* Password (Same Line) */}
                                <div className="form-group signup-form-group">
                                    <div className="signup-inline-row">
                                        <label className="form-label signup-inline-label" htmlFor="reg-password">
                                            Password <span className="required">*</span>
                                        </label>
                                        <div className="signup-input-wrapper signup-inline-input">
                                            <span className="signup-input-icon">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                                </svg>
                                            </span>
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                id="reg-password"
                                                name="password"
                                                className="input signup-input"
                                                placeholder="••••••••"
                                                value={formData.password}
                                                onChange={handleFormDataChange}
                                                required
                                                minLength={8}
                                                autoComplete="new-password"
                                            />
                                            <button
                                                type="button"
                                                className="signup-password-toggle"
                                                onClick={() => setShowPassword(!showPassword)}
                                                title={showPassword ? 'Hide password' : 'Show password'}
                                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                            >
                                                {showPassword ? <EyeOnIcon size={18} /> : <EyeOffIcon size={18} />}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Password Requirements Checklist */}
                                    <div className="signup-requirements-box">
                                        <div className="signup-requirements-heading">Password must contain:</div>
                                        <ul className="signup-requirements-list">
                                            {passwordRequirements.map((requirement) => (
                                                <li
                                                    key={requirement.key}
                                                    className={`signup-requirement-item ${requirement.valid ? "valid" : ""}`}
                                                >
                                                    <span className="signup-requirement-check" aria-hidden="true">
                                                        {requirement.valid ? "✓" : "○"}
                                                    </span>
                                                    <span className="signup-requirement-text">{requirement.text}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Confirm Password (Same Line) */}
                                <div className="form-group signup-form-group">
                                    <div className="signup-inline-row">
                                        <label className="form-label signup-inline-label" htmlFor="reg-confirm-password">
                                            Confirm Password <span className="required">*</span>
                                        </label>
                                        <div className="signup-input-wrapper signup-inline-input">
                                            <span className="signup-input-icon">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                                </svg>
                                            </span>
                                            <input
                                                type={showConPassword ? 'text' : 'password'}
                                                id="reg-confirm-password"
                                                name="confirmPassword"
                                                className={`input signup-input ${confirmPasswordError ? 'has-error' : ''}`}
                                                placeholder="Re-enter password"
                                                value={formData.confirmPassword}
                                                onChange={handleFormDataChange}
                                                onBlur={handleConfirmPasswordBlur}
                                                required
                                                autoComplete="new-password"
                                            />
                                            <button
                                                type="button"
                                                className="signup-password-toggle"
                                                onClick={() => setShowConPassword(!showConPassword)}
                                                title={showConPassword ? 'Hide password' : 'Show password'}
                                                aria-label={showConPassword ? 'Hide password' : 'Show password'}
                                            >
                                                {showConPassword ? <EyeOnIcon size={18} /> : <EyeOffIcon size={18} />}
                                            </button>
                                        </div>
                                    </div>
                                    {confirmPasswordError && (
                                        <div className="signup-field-error signup-inline-error" role="alert">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <circle cx="12" cy="12" r="10" />
                                                <line x1="12" y1="8" x2="12" y2="12" />
                                                <line x1="12" y1="16" x2="12.01" y2="16" />
                                            </svg>
                                            <span>{confirmPasswordError}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Terms & Conditions */}
                                <div className="signup-terms-row">
                                    <label className="signup-checkbox-label">
                                        <input type="checkbox" required />
                                        <span>
                                            I agree to the{' '}
                                            <span className="signup-terms-link">Terms of Service</span> and{' '}
                                            <span className="signup-terms-link">Privacy Policy</span>.
                                        </span>
                                    </label>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    id="submit-reg-btn"
                                    className="btn btn-lg btn-primary btn-block signup-submit-btn"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <span className="signup-btn-loading">
                                            <span className="signup-spinner" />
                                            Creating Account...
                                        </span>
                                    ) : (
                                        <span className="signup-btn-content">
                                            Create My Account
                                        </span>
                                    )}
                                </button>
                            </form>

                            {/* Sign In Footer Link */}
                            <div className="signup-footer-signin">
                                Already have an account?{' '}
                                <Link to="/signin" className="signup-signin-link">
                                    Sign in here
                                </Link>
                            </div>


                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default SignUp;