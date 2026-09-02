import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogoIcon } from '../../../../icons/icons';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../../../Authentication/firebase.config';
import { AuthContext } from '../../../../App';

const SignUp = () => {
    const { setAuthData } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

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
    }
    const handleCreateNewUser = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            console.log("Passwords do not match");
            return;
        }
        try {
            const result = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
            const user = result.user;
            console.log(user);

            const newAuthData = {
                isSignedIn: true,
                email: user.email,
                name: formData.firstName,
                imgUrl: ''
            };

            setAuthData(newAuthData);

            const destination = location.state?.from || "/";
            navigate(destination);

        } catch (error) {
            console.log(error.code);
            console.log(error.message);
        }
    };
    return (
        <div>
            <header>
                <div className="container flex-between" style={{ height: 'var(--header-height)' }}>
                    <Link to="/" class="brand-logo">
                        <div class="brand-icon"><BrandLogoIcon /></div>
                        <div class="brand-text">
                            <span class="brand-name">LUMEN</span>
                            <span class="brand-tag">HARDWARE</span>
                        </div>
                    </Link>
                    <div className="demo-credential-box">
                        <div style={{ fontWeight: '700', color: 'var(--color-text-primary)', marginBottom: '4px' }}>Quick Demo Fill:
                        </div>
                        <div className="flex gap-2">
                            <button type="button" className="btn btn-sm btn-outline btn-block"
                                onClick="fillLogin('alex.chen@example.com', 'password123')">
                                Quick Fill Demo Customer Account
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="auth-page-wrapper">
                <div className="auth-card">
                    <div className="text-center" style={{ marginBottom: 'var(--space-6)' }}>
                        <h1 className="h2" style={{ marginBottom: '4px' }}>Create an Account</h1>
                        <p className="body-sm">Join LUMEN hardware for warranty and instant order</p>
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
                            <input type="password" id="reg-password" name='password' className="input" placeholder="At least 8 characters" value={formData.password} onChange={handleFormDataChange} required />
                            <div className="strength-meter">
                                <div className="strength-bar" id="str-1"></div>
                                <div className="strength-bar" id="str-2"></div>
                                <div className="strength-bar" id="str-3"></div>
                                <div className="strength-bar" id="str-4"></div>
                            </div>
                            <div id="str-text" className="caption" style={{ marginTop: '4px', color: 'var(--color-text-muted)' }}>Password strength</div>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="reg-confirm-password">Confirm Password <span className="required">*</span></label>
                            <input type="password" id="reg-confirm-password" name='confirmPassword' className="input" placeholder="Re-enter password" value={formData.confirmPassword} onChange={handleFormDataChange} required />
                        </div>

                        <div style={{ marginBottom: 'var(--space-6)' }}>
                            <label className="checkbox-group">
                                <input type="checkbox" required />
                                <span>I agree to the <span style={{ textDecoration: 'underline', color: 'var(--color-text-primary)' }}>Terms of Service</span> and <span style={{ textDecoration: 'underline', color: 'var(--color-text-primary)' }}>Privacy Policy</span>.</span>
                            </label>
                        </div>

                        <button type="submit" id="submit-reg-btn" className="btn btn-lg btn-primary btn-block">
                            Create My Account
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