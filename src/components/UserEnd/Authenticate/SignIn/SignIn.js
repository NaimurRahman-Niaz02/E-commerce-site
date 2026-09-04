import React, { useContext, useState } from 'react';
import './SignIn.css'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { signInWithPopup, GoogleAuthProvider, FacebookAuthProvider, signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { auth } from '../../../../Authentication/firebase.config';
import { AuthContext } from '../../../../App';
import { BrandLogoIcon } from '../../../../icons/icons';


const SignIn = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { setAuthData } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const handleFormDataChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    const handleEmailPasswordSignIn = async (e) => {
        e.preventDefault();

        try {

            const result = await signInWithEmailAndPassword(auth, formData.email, formData.password);
            const user = result.user;

            const newAuthData = {
                isSignedIn: true,
                email: user.email,
                name: user.displayName,
                imgUrl: user.photoURL
            };

            setAuthData(newAuthData);

            const destination = location.state?.from || "/";
            navigate(destination);

        } catch (error) {
            console.log(error.message);
        }
    };

    const handleGoogleSignIn = async (e) => {
        try {
            const provider = new GoogleAuthProvider();

            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            console.log(user)

            const newAuthData = {
                isSignedIn: true,
                email: user.email,
                name: user.displayName,
                imgUrl: user.photoURL
            };

            setAuthData(newAuthData);

            const destination = location.state?.from || "/";
            // const destination =  "/temppage";
            navigate(destination);

        } catch (error) {
            console.log(error.message);
        }
    };

    const handleFacebookSignIn = async () => {
        try {
            const provider = new FacebookAuthProvider();

            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            console.log(user);

            const newAuthData = {
                isSignedIn: true,
                email: user.email,
                name: user.displayName,
                imgUrl: user.photoURL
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

                    <div className="auth-header">
                        <h1 className="h2" style={{ marginBottom: '4px' }}>Welcome Back</h1>
                        <p className="body-sm">Sign in to manage your orders and saved gear.</p>
                    </div>

                    <form id="login-form" onSubmit={handleEmailPasswordSignIn}>
                        <div className="form-group">
                            <label className="form-label" for="login-email">Email Address <span className="required">*</span></label>
                            <input type="email" id="login-email" name='email' className="input" placeholder="name@example.com" value={formData.email} onChange={handleFormDataChange} required />
                        </div>

                        <div className="form-group">
                            <div className="flex-between">
                                <label className="form-label" for="login-password" style={{ marginBottom: '0' }}>Password <span
                                    className="required">*</span></label>
                                <a href="forgot-password.html" className="caption"
                                    style={{ color: 'var(--color-accent)', fontWeight: '600' }}>Forgot password?</a>
                            </div>
                            <div className="input-wrapper" style={{ marginTop: 'var(--space-2)' }}>
                                <input type="password" id="reg-password" name='password' className="input" placeholder="••••••••" value={formData.password} onChange={handleFormDataChange} required
                                    style={{ paddingLeft: '14px', paddingRight: '40px' }} />
                                <button type="button" className="input-action-right icon-btn icon-btn-ghost icon-btn-sm"
                                    onClick="togglePasswordVisibility('login-password', this)"
                                    aria-label="Toggle password visibility">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="flex-between" style={{ marginBottom: 'var(--space-6)' }}>
                            <label className="checkbox-group">
                                <input type="checkbox" id="remember-me" checked />
                                <span>Remember me for 30 days</span>
                            </label>
                        </div>

                        <button type="submit" id="submit-login-btn" className="btn btn-lg btn-primary btn-block">
                            Sign In to Account
                        </button>

                    </form>

                    <div className="auth-divider"> <span>OR CONTINUE WITH</span> </div>

                    <div className="social-login-group">
                        <button type="button" className="social-login-btn google-login" onClick={handleGoogleSignIn}>
                            <span className="social-icon google-icon"> G </span>
                            <span>Continue withhh Google</span>
                        </button>
                        <button type="button" className="social-login-btn facebook-login" onClick={handleFacebookSignIn}>
                            <span className="social-icon facebook-icon"> f </span>
                            <span>Continue with Facebook</span>
                        </button>
                    </div>

                    <div className="text-center" style={{ marginTop: 'var(--space-6)', fontSize: 'var(--font-size-body-sm)', color: 'var(--color-text-secondary)' }}>
                        Don't have an account yet?
                        <Link to="/create-new-accout" style={{ color: 'var(--color-accent)', fontWeight: '600' }}>Create an account</Link>
                    </div>


                </div>
            </main>
        </div>
    );
};

export default SignIn;