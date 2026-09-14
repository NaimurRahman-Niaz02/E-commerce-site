import React, { useState } from 'react';
import './SignUp.css'
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircleIcon, ArrowLeftIcon, EyeOffIcon, EyeOnIcon, LockIcon, MailIcon, UserIcon } from '../../../../../assets/icons/icons';
import { logout, register, sendLoginLink, updateNewProfile } from '../../Core/AuthService';
import { createNewUser } from '../../../../../api/apiManager';

const SignUp = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConPassword, setShowConPassword] = useState(false);
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');

    // const from = location.state?.from;
    // const redirectTo = from ? (`${from.pathname}${from.search || ""}${from.hash || ""}`) : ("/home");
    const redirectTo = "/authentication/verify-email"

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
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
    const isPasswordValid = passwordRequirements.every(requirement => requirement.valid);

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


    const handleCreateNewUser = async (e) => {
    e.preventDefault();


    setError('');
    setLoading(true);

    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();
    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (password !== formData.confirmPassword) {
        setError('Passwords do not match.');
        setLoading(false);
        return;
    }

    if (!isPasswordValid) {
        setError('Please meet all password requirements.');
        setLoading(false);
        return;
    }


    try {

        sessionStorage.setItem( 'pendingSignup', JSON.stringify({ firstName, lastName, email }));
        sessionStorage.setItem( 'pendingSignupPassword', password );

        const result = await sendLoginLink(email);

        if (!result.success) {
            sessionStorage.removeItem('pendingSignup');
            sessionStorage.removeItem('pendingSignupPassword');

            setError(result.error);
            return;
        }

        navigate( '/authentication/verify-email', { replace: true } );

    } catch (error) {

        setError( error?.message || 'Unable to start registration.' );
    } finally {
        
        setLoading(false);
    }
};


    // const handleCreateNewUser = async (e) => {
    //     e.preventDefault();

    //     if (formData.password !== formData.confirmPassword) {
    //         setConfirmPasswordError("Passwords do not match.");
    //         return;
    //     }

    //     if (!isPasswordValid) {
    //         setError("Please meet all password requirements.");
    //         return;
    //     }

    //     setLoading(true);
    //     setError('');

    //     const resultReg = await register({
    //         email: formData.email.trim().toLowerCase(),
    //         password: formData.password,
    //         displayName: `${formData.firstName} ${formData.lastName}`.trim()
    //     });

    //     if (!resultReg.success) {
    //         setError(resultReg.error);
    //         setLoading(false);
    //         return;
    //     }

    //     const newUserData = {
    //         profile: {
    //             firstName: formData.firstName.trim(),
    //             lastName: formData.lastName.trim(),
    //             email: formData.email.trim().toLowerCase()
    //         }
    //     };

    //     const resultServer = await createNewUser(newUserData);

    //     if (!resultServer.success) {
    //         setError(resultServer.error);
    //         setLoading(false);
    //         return;
    //     }


    //     const resultUpdated = await updateNewProfile({
    //         displayName: `${resultServer.user.profile.firstName} ${resultServer.user.profile.lastName}`,
    //         photoURL: resultServer.user.profile.avatarUrl || null
    //     });

    //     if (!resultUpdated.success) {
    //         setError(resultUpdated.error);
    //         setLoading(false);
    //         return;
    //     }


    //     const resultLogOut = await logout();

    //     if (!resultLogOut.success) {
    //         setError(resultLogOut.error);
    //         setLoading(false);
    //         return;
    //     }


    //     const resultLoginLink = await sendLoginLink(
    //         formData.email.trim().toLowerCase()
    //     );

    //     if (!resultLoginLink.success) {
    //         setError(resultLoginLink.error);
    //         setLoading(false);
    //         return;
    //     }

    //     setLoading(false);

    //     navigate(redirectTo, { replace: true });
    // };

    const handleQuickDemoFill = () => {
        setFormData({
            firstName: 'Naimur',
            lastName: 'Rahman',
            email: 'naim.rahman@example.com',
            password: 'Password!123',
            confirmPassword: 'Password!123'
        });
        setError('');
        setConfirmPasswordError('');
    };

    return (
        <div className="auth-form-scroll-container">
            {/* Top Action Bar */}
            <div className="signup-top-bar">
                <Link to="/" className="signup-back-link">
                    <ArrowLeftIcon /> <span>Back to Store</span>
                </Link>

                <button type="button" className="signup-demo-btn" onClick={handleQuickDemoFill} title="Autofill sample registration details" >
                    <span className="signup-demo-pulse" />
                    <span>Quick Demo Fill</span>
                </button>
            </div>

            {/* Form Card Content */}
            <div className="signup-card-body">
                <div className="signup-header">
                    <h1 className="signup-title">Create an Account</h1>
                </div>

                <div className="signup-message-slot" aria-live="polite">
                    {error ? (
                        <div className="signup-error-banner" role="alert">
                            <AlertCircleIcon size='17' strokeWidth='2.2' /> <span>{error}</span>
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
                                <span className="signup-input-icon"> <UserIcon /> </span>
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
                                <span className="signup-input-icon"> <UserIcon /> </span>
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
                            <span className="signup-input-icon"> <MailIcon /> </span>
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
                                <span className="signup-input-icon"> <LockIcon /> </span>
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
                                <span className="signup-input-icon"> <LockIcon /> </span>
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
                                <AlertCircleIcon size={14} strokeWidth={2} /> <span>{confirmPasswordError}</span>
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
                    <Link to="/authentication/signin" className="signup-signin-link">
                        Sign in here
                    </Link>
                </div>


            </div>
        </div>
    );
};

export default SignUp;