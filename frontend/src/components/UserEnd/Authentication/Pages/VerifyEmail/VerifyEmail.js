import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import './VerifyEmail.css';

import { ArrowLeftIcon, CheckIcon, MailIcon, RefreshIcon, AlertCircleIcon } from '../../../../../assets/icons/icons';
import { sendLoginLink, completePasswordlessSignIn } from '../../Core/AuthService';
import useAuth from '../../Core/useAuth';


const VerifyEmail = () => {

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { user } = useAuth();

    const [email, setEmail] = useState('');
    const [viewState, setViewState] = useState('processing');

    const [resending, setResending] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');
    const [error, setError] = useState('');


    useEffect(() => {

        const mode = searchParams.get('mode');
        const oobCode = searchParams.get('oobCode');
        const storedEmail = localStorage.getItem('emailForSignIn');


        const completeSignIn = async () => {

            setViewState('processing');
            setError('');
            setStatusMessage('');


            const result = await completePasswordlessSignIn(storedEmail);

            if (!result.success) {

                console.error(result.error);

                setError(result.error);
                setViewState('email_sent');

                return;
            }


            setEmail(result.user.email);
            setViewState('email_verified');

            navigate('/authentication/verify-email', { replace: true });

        };


        if (user) {

            setEmail(user.email);
            setViewState('email_verified');

        } else if (mode === 'signIn' && oobCode && storedEmail) {

            setEmail(storedEmail);
            completeSignIn();

        } else if (storedEmail) {

            setEmail(storedEmail);
            setViewState('email_sent');

        } else {

            setViewState('enter_email');

        }

    }, [searchParams, navigate, user]);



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
