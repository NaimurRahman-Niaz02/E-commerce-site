import React, { useState, useEffect } from 'react';
import './SignIn.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogoIcon, EyeOffIcon, EyeOnIcon } from '../../../../icons/icons';
import useAuth from '../useAuth/useAuth';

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

const SignIn = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [activeBanner, setActiveBanner] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const from = location.state?.from;
    const redirectTo = from ? (`${from.pathname}${from.search || ""}${from.hash || ""}`) : ("/home");

    // Auto-swap banners every 5 seconds (pauses on hover)
    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setActiveBanner((prev) => (prev + 1) % BANNER_SLIDES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [isPaused]);

    const handleLogin = async (method) => {
        setError("");
        setLoading(method);
        const result = await login({ method, email, password });

        setLoading(false);
        if (!result.success) {
            setError(result.error.message);
            return;
        }

        navigate(redirectTo, { replace: true });
    };

    return (
        <div className="signin-page-root">
            <div className="signin-split-container">

                <div
                    className="signin-banner-column"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {/* Brand Logo in Upper Left Corner */}
                    <div className="signin-brand-corner">
                        <Link to="/" className="signin-brand-link" aria-label="LUMEN Hardware Homepage">
                            <div className="brand-icon"><BrandLogoIcon /></div>
                            <div className="brand-text">
                                <span className="brand-name">LUMEN</span>
                                <span className="brand-tag">HARDWARE</span>
                            </div>
                        </Link>
                    </div>

                    {/* All Banners in Entire Block */}
                    <div className="signin-banner-viewport">
                        {BANNER_SLIDES.map((slide, index) => (
                            <div
                                key={slide.id}
                                className={`signin-banner-slide ${activeBanner === index ? 'active' : ''}`}
                                aria-hidden={activeBanner !== index}
                            >
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="signin-banner-img"
                                    loading={index === 0 ? "eager" : "lazy"}
                                />
                                <div className="signin-banner-gradient-top" />
                                <div className="signin-banner-gradient-bottom" />
                            </div>
                        ))}
                    </div>

                    {/* Bottom Content & Dots Indicator */}
                    <div className="signin-banner-footer">
                        <div className="signin-banner-caption">
                            <span className="signin-banner-badge">{BANNER_SLIDES[activeBanner].badge}</span>
                            <h2 className="signin-banner-title">{BANNER_SLIDES[activeBanner].title}</h2>
                            <p className="signin-banner-desc">{BANNER_SLIDES[activeBanner].subtitle}</p>
                        </div>

                        {/* Pagination Dots to Swap Banners (No Shift Buttons) */}
                        <div className="signin-banner-dots" role="tablist" aria-label="Banner slides">
                            {BANNER_SLIDES.map((slide, index) => (
                                <button
                                    key={slide.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeBanner === index}
                                    aria-label={`Switch to slide ${index + 1}: ${slide.title}`}
                                    className={`signin-banner-dot ${activeBanner === index ? 'active' : ''}`}
                                    onClick={() => setActiveBanner(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* =========================================================
                    RIGHT COLUMN: LOGIN CREDENTIALS & AUTHENTICATION
                   ========================================================= */}
                <div className="signin-form-column">
                    <div className="signin-form-scroll-container">
                        {/* Top Action Bar */}
                        <div className="signin-top-bar">
                            <Link to="/" className="signin-back-link">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="19" y1="12" x2="5" y2="12" />
                                    <polyline points="12 19 5 12 12 5" />
                                </svg>
                                <span>Back to Store</span>
                            </Link>

                            {/* Demo Autofill Shortcut */}
                            <button
                                type="button"
                                className="signin-demo-btn"
                                onClick={() => {
                                    setEmail('demo.account@lumen.com');
                                    setPassword('Demo.Password');
                                    setError('');
                                }}
                                title="Autofill test customer credentials"
                            >
                                <span className="signin-demo-pulse" />
                                <span>Quick Demo Login</span>
                            </button>
                        </div>

                        {/* Form Card Content */}
                        <div className="signin-card-body">
                            <div className="signin-header">
                                <h1 className="signin-title">Welcome Back</h1>
                            </div>

                            {/* Message / Error Area (Fixed slot prevents Welcome Back & Form from shifting) */}
                            <div className="signin-message-slot" aria-live="polite">
                                {error ? (
                                    <div className="signin-error-banner" role="alert">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="10" />
                                            <line x1="12" y1="8" x2="12" y2="12" />
                                            <line x1="12" y1="16" x2="12.01" y2="16" />
                                        </svg>
                                        <span>{error}</span>
                                    </div>
                                ) : location.state?.message ? (
                                    <div className="signin-info-banner" role="status">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="10" />
                                            <line x1="12" y1="16" x2="12" y2="12" />
                                            <line x1="12" y1="8" x2="12.01" y2="8" />
                                        </svg>
                                        <span>{location.state.message}</span>
                                    </div>
                                ) : null}
                            </div>

                            {/* Main Sign-In Form */}
                            <form id="login-form" className="signin-form" onSubmit={(e) => { e.preventDefault(); handleLogin('email'); }}>
                                <div className="form-group signin-form-group">
                                    <label className="form-label" htmlFor="login-email">
                                        Email Address <span className="required">*</span>
                                    </label>
                                    <div className="signin-input-wrapper">
                                        <span className="signin-input-icon">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="2" y="4" width="20" height="16" rx="2" />
                                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                            </svg>
                                        </span>
                                        <input
                                            type="email"
                                            id="login-email"
                                            name="email"
                                            className="input signin-input"
                                            placeholder="name@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            autoComplete="email"
                                        />
                                    </div>
                                </div>

                                <div className="form-group signin-form-group">
                                    <div className="signin-password-label-row">
                                        <label className="form-label" htmlFor="login-password">
                                            Password <span className="required">*</span>
                                        </label>
                                        <Link to="/forgot-password" className="signin-forgot-link">
                                            Forgot password?
                                        </Link>
                                    </div>
                                    <div className="signin-input-wrapper">
                                        <span className="signin-input-icon">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                            </svg>
                                        </span>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            id="login-password"
                                            name="password"
                                            className="input signin-input"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            autoComplete="current-password"
                                        />
                                        <button
                                            type="button"
                                            className="signin-password-toggle"
                                            onClick={() => setShowPassword(!showPassword)}
                                            title={showPassword ? 'Hide password' : 'Show password'}
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        >
                                            {showPassword ? <EyeOnIcon size={18} /> : <EyeOffIcon size={18} />}
                                        </button>
                                    </div>
                                </div>


                                <button
                                    type="submit"
                                    id="submit-login-btn"
                                    className="btn btn-lg btn-primary btn-block signin-submit-btn"
                                    disabled={loading}
                                >
                                    {loading === 'email' ? (
                                        <span className="signin-btn-loading">
                                            <span className="signin-spinner" />
                                            Signing in...
                                        </span>
                                    ) : (
                                        <span className="signin-btn-content">
                                            Sign In
                                        </span>
                                    )}
                                </button>
                            </form>

                            {/* Divider */}
                            <div className="auth-divider">
                                <span>OR CONTINUE WITH</span>
                            </div>

                            {/* Social Logins */}
                            <div className="social-login-group">
                                <button
                                    type="button"
                                    className="social-login-btn google-login"
                                    onClick={() => handleLogin('google')}
                                    disabled={loading}
                                >
                                    <span className="social-icon google-icon">G</span>
                                    <span>{loading === 'google' ? 'Signing In with Google...' : 'Continue with Google'}</span>
                                </button>
                                <button
                                    type="button"
                                    className="social-login-btn facebook-login"
                                    onClick={() => handleLogin('facebook')}
                                    disabled={loading}
                                >
                                    <span className="social-icon facebook-icon">f</span>
                                    <span>{loading === 'facebook' ? 'Signing In with Facebook...' : 'Continue with Facebook'}</span>
                                </button>
                            </div>

                            {/* Create Account Link */}
                            <div className="signin-footer-register">
                                Don't have an account yet?{' '}
                                <Link to="/create-new-account" className="signin-register-link">
                                    Create an account
                                </Link>
                            </div>

                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignIn;