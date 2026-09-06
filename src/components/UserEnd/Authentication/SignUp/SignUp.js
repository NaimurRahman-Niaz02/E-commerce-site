import React, { useState } from 'react';
import './SignUp.css'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogoIcon, EyeOffIcon, EyeOnIcon } from '../../../../icons/icons';
import { register } from '../AuthService/AuthService';


const SignUp = () => {

    const location = useLocation();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConPassword, setShowConPassword] = useState(false)
    const [confirmPasswordError, setConfirmPasswordError] = useState('')

    const from = location.state?.from;
    const redirectTo = from ? (`${from.pathname}${from.search || ""}${from.hash || ""}`) : ("/home");

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    })

    const handleFormDataChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        setError('')
        if (name === "confirmPassword") {
            setConfirmPasswordError("");
        }
    }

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

        setLoading(true)
        const result = await register({
            email: formData.email.trim().toLowerCase(),
            password: formData.password,
            displayName: `${formData.firstName} ${formData.lastName}`
        });

        setLoading(false)
        if (!result.success) {
            setError(result.error.message)
            return
        }

        navigate(redirectTo, { replace: true });
    };
    return (
        <div>
            <header>
                <div className="container flex-between" style={{ height: 'var(--header-height)' }}>
                    <Link to="/" className="brand-logo">
                        <div className="brand-icon"><BrandLogoIcon /></div>
                        <div className="brand-text">
                            <span className="brand-name">LUMEN</span>
                            <span className="brand-tag">HARDWARE</span>
                        </div>
                    </Link>
                </div>
            </header>

            <main className="auth-page-wrapper">
                <div className="auth-card">
                    <div className="text-center" style={{ marginBottom: 'var(--space-6)' }}>
                        <h1 className="h2" style={{ marginBottom: '4px' }}>Create an Account</h1>
                        <p className="body-sm">{error ? error : 'Join LUMEN hardware for warranty and instant order'}</p>
                    </div>

                    <form id="register-form" onSubmit={handleCreateNewUser}>
                        <div className="grid grid-cols-2" style={{ gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" htmlFor="reg-fname">First Name <span className="required">*</span></label>
                                <input type="text" id="reg-fname" name='firstName' className="input" placeholder="Naimur" value={formData.firstName} onChange={handleFormDataChange} required />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" htmlFor="reg-lname">Last Name <span className="required">*</span></label>
                                <input type="text" id="reg-lname" name='lastName' className="input" placeholder="Naimur" value={formData.lastName} onChange={handleFormDataChange} required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="reg-email">Email Address <span className="required">*</span></label>
                            <input type="email" id="reg-email" name='email' className="input" placeholder="user@example.com" value={formData.email} onChange={handleFormDataChange} required />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="reg-phone">Phone Number</label>
                            <input type="tel" id="reg-phone" name='phone' className="input" placeholder="010 00 000000" value={formData.phone} onChange={handleFormDataChange} />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="reg-password">Password <span className="required">*</span></label>
                            <div className="input-wrapper" style={{ marginTop: 'var(--space-2)', marginBottom: '10px' }}>
                                <input type={showPassword ? 'text' : 'password'} id="reg-password" name='password' className="input" placeholder="••••••••" value={formData.password} onChange={handleFormDataChange} required
                                    minLength={8} style={{ paddingLeft: '14px', paddingRight: '40px' }} />
                                <button type="button" className="input-action-right icon-btn icon-btn-ghost icon-btn-sm"
                                    onClick={() => setShowPassword(!showPassword)} title={showPassword ? 'Hide Password' : 'Show Password'}>
                                    {showPassword ? <EyeOnIcon /> : <EyeOffIcon />}
                                </button>
                            </div>

                            <div className="auth-requirements-box">
                                <div className="requirements-heading"> Password must contain: </div>
                                <ul className="requirements-list">
                                    {passwordRequirements.map((requirement) => (
                                        <li key={requirement.key} className={`requirement-item ${requirement.valid ? "valid" : ""}`} >
                                            <span className="requirement-check"> {requirement.valid ? "✓" : "○"} </span>
                                            <span> {requirement.text} </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="reg-confirm-password">Confirm Password <span className="required">*</span></label>
                            <div className="input-wrapper" style={{ marginTop: 'var(--space-2)', marginBottom: '10px' }}>
                                <input type={showConPassword ? 'text' : 'password'} id="reg-confirm-password" name='confirmPassword' className="input" placeholder="Re-enter password" value={formData.confirmPassword} onChange={handleFormDataChange} required
                                    onBlur={handleConfirmPasswordBlur} style={{ paddingLeft: '14px', paddingRight: '40px' }} />
                                <button type="button" className="input-action-right icon-btn icon-btn-ghost icon-btn-sm"
                                    onClick={() => setShowConPassword(!showConPassword)} title={showConPassword ? 'Hide Password' : 'Show Password'}>
                                    {showConPassword ? <EyeOnIcon /> : <EyeOffIcon />}
                                </button>

                            </div>
                            {confirmPasswordError && (
                                <div className="caption" style={{ color: "red", marginTop: "4px" }}>
                                    {confirmPasswordError}
                                </div>
                            )}
                        </div>

                        <div style={{ marginBottom: 'var(--space-6)' }}>
                            <label className="checkbox-group">
                                <input type="checkbox" required />
                                <span>I agree to the <span style={{ textDecoration: 'underline', color: 'var(--color-text-primary)' }}>Terms of Service</span> and <span style={{ textDecoration: 'underline', color: 'var(--color-text-primary)' }}>Privacy Policy</span>.</span>
                            </label>
                        </div>

                        <button type="submit" id="submit-reg-btn" className="btn btn-lg btn-primary btn-block" disabled={loading}>
                            {loading ? 'Creating Account...' : 'Create My Account'}
                        </button>

                        <div className="text-center" style={{ marginTop: 'var(--space-6)', fontSize: 'var(--font-size-body-sm)', color: 'var(--color-text-secondary)' }}>
                            Already have an account?
                            <Link to='/signin' style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Sign in here</Link>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default SignUp;