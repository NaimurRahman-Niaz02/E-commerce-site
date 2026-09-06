import React, { useState } from 'react';
import './SignIn.css'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogoIcon, EyeOffIcon, EyeOnIcon } from '../../../../icons/icons';
import useAuth from '../useAuth/useAuth';


const SignIn = () => {

    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false)

    const from = location.state?.from;
    const redirectTo = from ? (`${from.pathname}${from.search || ""}${from.hash || ""}`) : ("/home");

    const handleLogin = async (method) => {
        setError("")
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

                    {/* ========= Demo Log in ========= */}
                    <div className="demo-credential-box">

                        <div className="flex gap-2">
                            <button type="button" className="btn btn-sm btn-outline btn-block"
                                onClick={() => {
                                    setEmail('demo.account@lumen.com')
                                    setPassword('Demo.Password')
                                }}>
                                Demo Customer Account
                            </button>
                        </div>
                    </div>

                </div>
            </header>

            <main className="auth-page-wrapper">
                <div className="auth-card">

                    <div className="auth-header">
                        <h1 className="h2" style={{ marginBottom: '4px' }}>Welcome Back</h1>
                        {error ?
                            <p className="body-sm" style={{ color: 'red', marginBottom: '16px', padding: '10px', backgroundColor: '#fee' }}>{error}</p> :
                            <p className="body-sm">Sign in to manage your orders and saved gear.</p>
                        }
                    </div>

                    <form id="login-form" onSubmit={(e) => { e.preventDefault(); handleLogin('email') }}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="login-email">Email Address <span className="required">*</span></label>
                            <input type="email" id="login-email" name='email' className="input" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>

                        <div className="form-group">
                            <div className="flex-between">
                                <label className="form-label" htmlFor="login-password" style={{ marginBottom: '0' }}>Password <span
                                    className="required">*</span></label>
                                <Link to='/forgot-password' className="caption" style={{ color: 'var(--color-accent)', fontWeight: '600' }}>
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="input-wrapper" style={{ marginTop: 'var(--space-2)' }}>
                                <input type={showPassword ? 'text' : 'password'} id="login-password" name='password' className="input" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required
                                    style={{ paddingLeft: '14px', paddingRight: '40px' }} />
                                <button type="button" className="input-action-right icon-btn icon-btn-ghost icon-btn-sm"
                                    onClick={() => setShowPassword(!showPassword)} title={showPassword ? 'Hide Password' : 'Show Password'}>
                                    {showPassword ? <EyeOnIcon /> : <EyeOffIcon />}
                                </button>
                            </div>
                        </div>

                        {/* <div className="flex-between" style={{ marginBottom: 'var(--space-6)' }}>
                            <label className="checkbox-group">
                                <input type="checkbox" id="remember-me" checked />
                                <span>Remember me for 30 days</span>
                            </label>
                        </div> */}

                        <button type="submit" id="submit-login-btn" className="btn btn-lg btn-primary btn-block" disabled={loading}>
                            {loading === 'email' ? 'Signing in ...' : 'Sign In to Account'}
                        </button>

                    </form>

                    <div className="auth-divider"> <span>OR CONTINUE WITH</span> </div>

                    <div className="social-login-group">
                        <button type="button" className="social-login-btn google-login" onClick={() => handleLogin('google')} disabled={loading}>
                            <span className="social-icon google-icon"> G </span>
                            <span>{loading === 'google' ? 'Signing in ...' : 'Continue with Google'}</span>
                        </button>
                        <button type="button" className="social-login-btn facebook-login" onClick={() => handleLogin('facebook')} disabled={loading}>
                            <span className="social-icon facebook-icon"> f </span>
                            <span>{loading === 'facebook' ? 'Signing in ...' : 'Continue with Facebook'}</span>
                        </button>
                    </div>

                    <div className="text-center" style={{ marginTop: 'var(--space-6)', fontSize: 'var(--font-size-body-sm)', color: 'var(--color-text-secondary)' }}>
                        Don't have an account yet?
                        <Link to="/create-new-account" style={{ color: 'var(--color-accent)', fontWeight: '600' }}>Create an account</Link>
                    </div>


                </div>
            </main>
        </div>
    );
};

export default SignIn;