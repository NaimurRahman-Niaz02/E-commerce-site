import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import './VerifyEmail.css';

import { ArrowLeftIcon, CheckIcon, MailIcon, RefreshIcon, AlertCircleIcon } from '../../../../../assets/icons/icons';
import { sendLoginLink, completePasswordlessSignIn, linkPasswordCredential, updateNewProfile } from '../../Core/AuthService';
import { createNewUser } from '../../Core/UserService';
import useAuth from '../../Core/useAuth';


const VerifyEmail = () => {
    

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { user } = useAuth();

    const hasProcessedRef = useRef(false);

    const [email, setEmail] = useState('');
    const [viewState, setViewState] = useState('processing');

    const [resending, setResending] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');
    const [error, setError] = useState('');


    useEffect(() => {

        if (hasProcessedRef.current) {
            return;
        }

        hasProcessedRef.current = true;


        const mode = searchParams.get('mode');
        const oobCode = searchParams.get('oobCode');
        const storedEmail = localStorage.getItem('emailForSignIn');


        const completeRegistration = async () => {

            setViewState('processing');
            setError('');
            setStatusMessage('');


            try {

                // --------------------------------------------------
                // 1. CHECK PASSWORDLESS LINK
                // --------------------------------------------------

                if (mode !== 'signIn' || !oobCode) {
                    throw new Error('This is not a valid registration link.');
                }


                // --------------------------------------------------
                // 2. GET EMAIL
                // --------------------------------------------------

                let signInEmail = storedEmail;

                if (!signInEmail) {
                    signInEmail = window.prompt('Enter the email address you used to register:');
                }

                if (!signInEmail) {
                    throw new Error('Email address is required to complete sign in.');
                }

                signInEmail = signInEmail.trim().toLowerCase();


                // --------------------------------------------------
                // 3. READ PENDING REGISTRATION
                // --------------------------------------------------

                const pendingSignupRaw = sessionStorage.getItem('pendingSignup');

                let pendingSignup = null;

                if (pendingSignupRaw) {
                    try {
                        pendingSignup = JSON.parse(pendingSignupRaw);
                    } catch {
                        pendingSignup = null;
                    }
                }


                // --------------------------------------------------
                // 4. GET TEMPORARY PASSWORD
                // --------------------------------------------------

                const password = sessionStorage.getItem('pendingSignupPassword');


                // --------------------------------------------------
                // 5. COMPLETE FIREBASE PASSWORDLESS SIGN-IN
                // --------------------------------------------------

                const resultAuth = await completePasswordlessSignIn(signInEmail);

                if (!resultAuth.success) {
                    throw new Error(resultAuth.error);
                }


                const firebaseUser = resultAuth.user;


                // --------------------------------------------------
                // 6. EXISTING USER
                // --------------------------------------------------

                if (!resultAuth.isNewUser) {

                    setEmail(firebaseUser.email);
                    localStorage.removeItem('emailForSignIn');
                    setViewState('email_verified');

                    return;
                }


                // --------------------------------------------------
                // 7. REQUIRE REGISTRATION DATA
                // --------------------------------------------------

                if (!pendingSignup) {
                    throw new Error('Registration information is missing.');
                }


                // --------------------------------------------------
                // 8. VERIFY EMAIL CONSISTENCY
                // --------------------------------------------------

                if (pendingSignup.email.trim().toLowerCase() !== firebaseUser.email?.trim().toLowerCase()) {
                    throw new Error('Registration email does not match the verified email.');
                }


                // --------------------------------------------------
                // 9. CREATE USER IN YOUR DATABASE
                // --------------------------------------------------

                const newUserData = {
                    profile: {
                        firstName: pendingSignup.firstName,
                        lastName: pendingSignup.lastName,
                        email: firebaseUser.email
                    },
                    firebaseUid: firebaseUser.uid
                };


                const resultServer = await createNewUser(newUserData);

                if (!resultServer.success) {
                    throw new Error(resultServer.error);
                }


                // --------------------------------------------------
                // 10. UPDATE FIREBASE PROFILE
                // --------------------------------------------------

                const resultUpdated = await updateNewProfile({
                    displayName: `${pendingSignup.firstName} ${pendingSignup.lastName}`.trim(),
                    photoURL: resultServer.user?.profile?.avatarUrl || null
                });

                if (!resultUpdated.success) {
                    throw new Error(resultUpdated.error);
                }


                // --------------------------------------------------
                // 11. LINK PASSWORD FOR EMAIL/PASSWORD LOGIN
                // --------------------------------------------------

                if (password) {

                    const resultPassword = await linkPasswordCredential(password);

                    if (!resultPassword.success) {
                        throw new Error(resultPassword.error);
                    }
                }


                // --------------------------------------------------
                // 12. CLEAN TEMPORARY REGISTRATION DATA
                // --------------------------------------------------

                sessionStorage.removeItem('pendingSignup');
                sessionStorage.removeItem('pendingSignupPassword');
                localStorage.removeItem('emailForSignIn');


                // --------------------------------------------------
                // 13. UPDATE UI
                // --------------------------------------------------

                setEmail(firebaseUser.email);
                setViewState('email_verified');


            } catch (error) {

                console.error(error);

                setError(error?.message || 'Unable to complete registration.');
                setViewState('email_sent');

            } finally {

                setViewState(prev => prev === 'email_sent' ? prev : 'email_verified');

            }
        };


        if (user) {

            setEmail(user.email);
            setViewState('email_verified');

        } else if (mode === 'signIn' && oobCode) {

            setEmail(storedEmail || '');
            completeRegistration();

        } else if (storedEmail) {

            setEmail(storedEmail);
            setViewState('email_sent');

        } else {

            setViewState('enter_email');

        }

    }, [searchParams, user]);



    // --------------------------------------------------
    // RESEND PASSWORDLESS LINK
    // --------------------------------------------------

    const handleResend = async () => {

        if (resending) {
            return;
        }

        const normalizedEmail = email.trim().toLowerCase();
        if (!normalizedEmail) {
            setViewState('enter_email');
            return;
        }


        setResending(true);
        setError('');
        setStatusMessage('');


        const result = await sendLoginLink(normalizedEmail);

        if (!result.success) {
            setError(result.error);
            setResending(false);

            return;
        }

        setStatusMessage('A fresh secure sign-in link has been sent to your inbox.');
        setResending(false);
    };


    // --------------------------------------------------
    // DEMO EMAIL
    // --------------------------------------------------

    const handleQuickDemoFill = () => {
        setEmail('demo.account@lumen.com');
        setError('');
    };


    // --------------------------------------------------
    // RENDER
    // --------------------------------------------------

    return (

        <div className="auth-form-scroll-container">

            <div className="verify-top-bar">

                <Link to="/" className="verify-back-link" >
                    <ArrowLeftIcon />  <span> Back to Store </span>
                </Link>


                {viewState === 'enter_email' && (
                    <button
                        type="button"
                        className="verify-state-toggle-btn"
                        onClick={handleQuickDemoFill}
                    >
                        <span className="verify-toggle-dot" /> <span> Demo Email </span>
                    </button>

                )}
            </div>



            <div className="verify-card-body">

                {error && (
                    <div className="verify-alert-banner error" role="alert" >
                        <AlertCircleIcon /> <span> {error} </span>
                    </div>
                )}


                {statusMessage && viewState === 'email_sent' && (
                    <div className="verify-alert-banner success" role="status" >
                        <MailIcon /> <span> {statusMessage} </span>
                    </div>
                )}



                {viewState === 'processing' && (
                    <div className="verify-success-view">
                        <div className="verify-spinner" />
                        <h1 className="verify-success-title">
                            Verifying Your Email
                        </h1>
                        <p className="verify-success-desc">
                            We're completing your secure sign-in.
                        </p>
                    </div>
                )}


                {/* =====================================
                    EMAIL SENT
                ===================================== */}

                {viewState === 'email_sent' && (

                    <div className="verify-pending-view">
                        <div className="verify-title-row">
                            <div className="verify-icon-badge">
                                <MailIcon size={24} />
                            </div>
                            <h1 className="verify-title">
                                Check Your Email
                            </h1>
                        </div>

                        <p className="verify-subtitle">
                            We've sent a secure sign-in link to your email address. Click the link to verify your email and complete your first sign-in.
                        </p>


                        <div className="verify-email-card">
                            <div className="verify-email-content">
                                <div className="verify-email-icon"> <MailIcon /> </div>
                                <span className="verify-email-text">
                                    {email}
                                </span>
                            </div>
                        </div>


                        <div className="verify-actions-group">
                            <button
                                type="button"
                                className="verify-primary-btn"
                                onClick={handleResend}
                                disabled={resending}
                            >
                                {resending ? (
                                    <> <span className="verify-spinner" /> Sending... </>
                                ) : (
                                    <> <RefreshIcon /> Resend Secure Link </>
                                )}
                            </button>
                        </div>


                        <div className="verify-footer-text">
                            Already completed verification?{' '}
                            <Link to="/authentication/signin" className="verify-accent-link" >
                                Sign in here
                            </Link>
                        </div>
                    </div>
                )}



                {/* =====================================
                    VERIFIED / FIRST LOGIN COMPLETE
                ===================================== */}

                {viewState === 'email_verified' && (
                    <div className="verify-success-view">
                        <div className="verify-success-icon"> <CheckIcon size={34} /> </div>
                        <span className="verify-success-badge">
                            Account Activated
                        </span>

                        <h1 className="verify-success-title"> Email Verified! </h1>
                        <p className="verify-success-desc">
                            Your email address has been verified and your first sign-in is complete.
                        </p>


                        <div className="verify-actions-group">
                            <Link to="/" className="verify-primary-btn" style={{ padding: '0 30px' }} >
                                Continue to LUMEN
                            </Link>
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
};

export default VerifyEmail;
