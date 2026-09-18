import React, { useState, useEffect } from 'react';
import {
    createUserWithEmailAndPassword,
    updateProfile,
    signOut,
    onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../../../Firebase/firebase.config';
import { createNewUser } from '../../../api/apiManager';

const TempPage = () => {
    // Form state
    const [firstName, setFirstName] = useState('Demo');
    const [lastName, setLastName] = useState('User');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('Demo.123456');
    const [staySignedIn, setStaySignedIn] = useState(true);

    // Current auth state
    const [currentUser, setCurrentUser] = useState(null);

    // Execution state
    const [loading, setLoading] = useState(false);
    const [logs, setLogs] = useState([]);
    const [error, setError] = useState(null);
    const [successData, setSuccessData] = useState(null);
    const [createdAccounts, setCreatedAccounts] = useState([]);
    const [copiedIndex, setCopiedIndex] = useState(null);

    // Listen to Firebase auth status
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user ? {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName
            } : null);
        });

        // Initialize with a unique demo email
        generateRandomCredentials();

        return () => unsubscribe();
    }, []);

    const generateRandomCredentials = () => {
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        const randomEmail = `demo.user.${randomNum}@lumen.com`;
        const randomPassword = `Demo.${randomNum}!`;
        setEmail(randomEmail);
        setPassword(randomPassword);
        setError(null);
        setSuccessData(null);
    };

    const addLog = (message, type = 'info') => {
        setLogs((prev) => [...prev, { text: message, type, time: new Date().toLocaleTimeString() }]);
    };

    const handleCreateAccount = async (e) => {
        if (e) e.preventDefault();

        const cleanEmail = email.trim();
        const cleanPassword = password.trim();
        const cleanFirst = firstName.trim() || 'Demo';
        const cleanLast = lastName.trim() || 'User';

        if (!cleanEmail || !cleanPassword) {
            setError('Please provide both email and password.');
            return;
        }

        if (cleanPassword.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }

        setLoading(true);
        setError(null);
        setSuccessData(null);
        setLogs([]);

        addLog(`Starting account creation for: ${cleanEmail}...`, 'info');

        try {
            // =========================================================
            // 1. Create account in Firebase Auth (No email verification needed)
            // =========================================================
            addLog('Creating Firebase Auth record (Email + Password)...', 'info');
            const userCredential = await createUserWithEmailAndPassword(auth, cleanEmail, cleanPassword);
            const firebaseUser = userCredential.user;
            addLog(`Firebase Auth created successfully! UID: ${firebaseUser.uid}`, 'success');

            // Set displayName in Firebase Profile
            try {
                await updateProfile(firebaseUser, {
                    displayName: `${cleanFirst} ${cleanLast}`.trim()
                });
                addLog('Firebase user profile (displayName) updated.', 'success');
            } catch (profileErr) {
                addLog(`Note: Failed to update displayName in Firebase: ${profileErr.message}`, 'warning');
            }

            // =========================================================
            // 2. Create account on Backend Server (/api/users)
            // =========================================================
            addLog('Creating user record on backend server (/api/users)...', 'info');
            const serverPayload = {
                firebaseUid: firebaseUser.uid,
                profile: {
                    firstName: cleanFirst,
                    lastName: cleanLast,
                    email: cleanEmail
                }
            };

            let serverResult = null;
            try {
                serverResult = await createNewUser(serverPayload);
            } catch (apiErr) {
                // Fallback direct fetch if apiManager fails
                const res = await fetch('http://localhost:5000/api/users', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(serverPayload)
                });
                const resData = await res.json();
                serverResult = { success: res.ok, user: resData.user, error: resData.message };
            }

            if (!serverResult?.success) {
                const serverErrMsg = serverResult?.error || 'Failed to create user on backend server.';
                addLog(`Server creation warning: ${serverErrMsg}`, 'error');
                throw new Error(`Firebase created, but Server sync failed: ${serverErrMsg}`);
            }

            addLog('Backend server user record created successfully!', 'success');

            // =========================================================
            // 3. Optional: Sign out if staySignedIn is false
            // =========================================================
            if (!staySignedIn) {
                await signOut(auth);
                addLog('Signed out from Firebase (ready for testing login).', 'info');
            } else {
                addLog('Account is now active and currently signed in!', 'success');
            }

            const record = {
                email: cleanEmail,
                password: cleanPassword,
                firstName: cleanFirst,
                lastName: cleanLast,
                firebaseUid: firebaseUser.uid,
                serverUser: serverResult.user,
                createdAt: new Date().toLocaleTimeString()
            };

            setSuccessData(record);
            setCreatedAccounts((prev) => [record, ...prev]);
            addLog('Demo account ready for testing!', 'success');

        } catch (err) {
            console.error('Account creation failed:', err);
            setError(err.message || 'Failed to create account.');
            addLog(`Error: ${err.message}`, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            addLog('Signed out successfully.', 'info');
        } catch (err) {
            setError(err.message);
        }
    };

    const copyToClipboard = (text, index = null) => {
        navigator.clipboard.writeText(text);
        if (index !== null) {
            setCopiedIndex(index);
            setTimeout(() => setCopiedIndex(null), 2000);
        }
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.card}>
                {/* Header */}
                <div style={styles.header}>
                    <span style={styles.badge}>Development Tool</span>
                    <h1 style={styles.title}>Demo Account Creator</h1>
                    <p style={styles.subtitle}>
                        Instantly create accounts in both <strong>Firebase Auth</strong> and the <strong>Backend Database</strong> without email verification.
                    </p>
                </div>

                {/* Current Auth Status Banner */}
                <div style={styles.currentAuthBox}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{
                            width: '10px',
                            height: '10px',
                            borderRadius: '50%',
                            backgroundColor: currentUser ? '#10b981' : '#6b7280',
                            display: 'inline-block'
                        }} />
                        <span style={styles.authLabel}>
                            {currentUser ? (
                                <>Current Session: <strong>{currentUser.email}</strong> <span style={{ opacity: 0.7 }}>({currentUser.uid})</span></>
                            ) : (
                                'No user currently signed in.'
                            )}
                        </span>
                    </div>
                    {currentUser && (
                        <button
                            type="button"
                            onClick={handleSignOut}
                            style={styles.btnSecondary}
                        >
                            Sign Out
                        </button>
                    )}
                </div>

                {/* Form */}
                <form onSubmit={handleCreateAccount} style={styles.form}>
                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>First Name</label>
                            <input
                                type="text"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                placeholder="First Name"
                                style={styles.input}
                                required
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Last Name</label>
                            <input
                                type="text"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                placeholder="Last Name"
                                style={styles.input}
                                required
                            />
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <label style={styles.label}>Demo Email Address</label>
                            <button
                                type="button"
                                onClick={generateRandomCredentials}
                                style={styles.linkButton}
                            >
                                ⚡ Generate Random Credentials
                            </button>
                        </div>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="demo.user@lumen.com"
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="text"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="At least 6 characters"
                            style={styles.input}
                            required
                        />
                    </div>

                    {/* Stay Signed In Checkbox */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '4px 0 16px' }}>
                        <input
                            type="checkbox"
                            id="staySignedIn"
                            checked={staySignedIn}
                            onChange={(e) => setStaySignedIn(e.target.checked)}
                            style={{ cursor: 'pointer', width: '16px', height: '16px' }}
                        />
                        <label htmlFor="staySignedIn" style={{ ...styles.label, marginBottom: 0, cursor: 'pointer' }}>
                            Keep signed in after creation (uncheck to test SignIn page right away)
                        </label>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            ...styles.btnPrimary,
                            opacity: loading ? 0.7 : 1,
                            cursor: loading ? 'not-allowed' : 'pointer'
                        }}
                    >
                        {loading ? 'Creating Account (Firebase + Server)...' : '✨ Create Demo Account Now'}
                    </button>
                </form>

                {/* Error Banner */}
                {error && (
                    <div style={styles.errorBox}>
                        <strong>Creation Error:</strong> {error}
                    </div>
                )}

                {/* Success Banner */}
                {successData && (
                    <div style={styles.successBox}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0, fontSize: '16px', color: '#065f46' }}>
                                🎉 Account Created Successfully in Firebase & Server!
                            </h3>
                            <button
                                type="button"
                                onClick={() => copyToClipboard(`Email: ${successData.email}\nPassword: ${successData.password}`)}
                                style={styles.copyBadge}
                            >
                                📋 Copy Credentials
                            </button>
                        </div>
                        <div style={styles.metaGrid}>
                            <div><strong>Email:</strong> {successData.email}</div>
                            <div><strong>Password:</strong> {successData.password}</div>
                            <div><strong>Firebase UID:</strong> <code style={styles.code}>{successData.firebaseUid}</code></div>
                            <div><strong>Name:</strong> {successData.firstName} {successData.lastName}</div>
                        </div>
                    </div>
                )}

                {/* Realtime Execution Logs */}
                {logs.length > 0 && (
                    <div style={styles.logsBox}>
                        <div style={styles.logsHeader}>Process Logs:</div>
                        {logs.map((log, i) => (
                            <div
                                key={i}
                                style={{
                                    ...styles.logItem,
                                    color: log.type === 'error' ? '#ef4444' : log.type === 'success' ? '#10b981' : '#93c5fd'
                                }}
                            >
                                <span style={{ opacity: 0.6, marginRight: '8px' }}>[{log.time}]</span>
                                {log.text}
                            </div>
                        ))}
                    </div>
                )}

                {/* Accounts Created in this Session */}
                {createdAccounts.length > 0 && (
                    <div style={styles.historySection}>
                        <h2 style={styles.historyTitle}>Created Accounts In This Session ({createdAccounts.length})</h2>
                        <div style={styles.tableWrapper}>
                            <table style={styles.table}>
                                <thead>
                                    <tr>
                                        <th style={styles.th}>Name</th>
                                        <th style={styles.th}>Email</th>
                                        <th style={styles.th}>Password</th>
                                        <th style={styles.th}>UID</th>
                                        <th style={styles.th}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {createdAccounts.map((acc, idx) => (
                                        <tr key={idx} style={styles.tr}>
                                            <td style={styles.td}>{acc.firstName} {acc.lastName}</td>
                                            <td style={styles.td}><strong>{acc.email}</strong></td>
                                            <td style={styles.td}><code style={styles.code}>{acc.password}</code></td>
                                            <td style={styles.td} title={acc.firebaseUid}>
                                                <code style={styles.code}>{acc.firebaseUid.substring(0, 10)}...</code>
                                            </td>
                                            <td style={styles.td}>
                                                <button
                                                    type="button"
                                                    onClick={() => copyToClipboard(`${acc.email} | ${acc.password}`, idx)}
                                                    style={styles.copyBtn}
                                                >
                                                    {copiedIndex === idx ? '✓ Copied' : 'Copy'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Self-contained, responsive styles — no external CSS edits needed
const styles = {
    pageContainer: {
        minHeight: '85vh',
        backgroundColor: '#f8fafc',
        padding: '32px 16px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
    },
    card: {
        width: '100%',
        maxWidth: '780px',
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.03)',
        border: '1px solid #e2e8f0',
        padding: '32px'
    },
    header: {
        marginBottom: '24px'
    },
    badge: {
        display: 'inline-block',
        fontSize: '11px',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        backgroundColor: '#e0e7ff',
        color: '#4338ca',
        padding: '4px 10px',
        borderRadius: '9999px',
        marginBottom: '10px'
    },
    title: {
        fontSize: '26px',
        fontWeight: '800',
        color: '#0f172a',
        margin: '0 0 8px'
    },
    subtitle: {
        fontSize: '14px',
        color: '#64748b',
        lineHeight: '1.5',
        margin: 0
    },
    currentAuthBox: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#f1f5f9',
        border: '1px solid #cbd5e1',
        borderRadius: '10px',
        padding: '12px 16px',
        marginBottom: '24px'
    },
    authLabel: {
        fontSize: '13px',
        color: '#334155'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
    },
    row: {
        display: 'flex',
        gap: '16px',
        flexWrap: 'wrap'
    },
    inputGroup: {
        flex: 1,
        minWidth: '220px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
    },
    label: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#334155'
    },
    input: {
        width: '100%',
        padding: '10px 14px',
        fontSize: '14px',
        borderRadius: '8px',
        border: '1px solid #cbd5e1',
        backgroundColor: '#ffffff',
        outline: 'none',
        transition: 'border-color 0.2s',
        boxSizing: 'border-box'
    },
    linkButton: {
        background: 'none',
        border: 'none',
        color: '#2563eb',
        fontSize: '12px',
        fontWeight: '600',
        cursor: 'pointer',
        padding: 0
    },
    btnPrimary: {
        width: '100%',
        backgroundColor: '#2563eb',
        color: '#ffffff',
        border: 'none',
        borderRadius: '8px',
        padding: '13px 20px',
        fontSize: '15px',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'background-color 0.2s',
        boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)'
    },
    btnSecondary: {
        backgroundColor: '#ffffff',
        color: '#ef4444',
        border: '1px solid #fca5a5',
        borderRadius: '6px',
        padding: '6px 12px',
        fontSize: '12px',
        fontWeight: '600',
        cursor: 'pointer'
    },
    errorBox: {
        marginTop: '16px',
        padding: '12px 16px',
        backgroundColor: '#fef2f2',
        border: '1px solid #fecaca',
        borderRadius: '8px',
        color: '#991b1b',
        fontSize: '13px'
    },
    successBox: {
        marginTop: '20px',
        padding: '16px',
        backgroundColor: '#ecfdf5',
        border: '1px solid #a7f3d0',
        borderRadius: '10px'
    },
    metaGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '10px',
        marginTop: '12px',
        fontSize: '13px',
        color: '#064e3b'
    },
    code: {
        fontFamily: 'monospace',
        backgroundColor: '#e2e8f0',
        padding: '2px 6px',
        borderRadius: '4px',
        fontSize: '12px',
        color: '#1e293b'
    },
    copyBadge: {
        backgroundColor: '#10b981',
        color: '#ffffff',
        border: 'none',
        borderRadius: '6px',
        padding: '5px 10px',
        fontSize: '12px',
        fontWeight: '600',
        cursor: 'pointer'
    },
    logsBox: {
        marginTop: '20px',
        backgroundColor: '#0f172a',
        borderRadius: '8px',
        padding: '14px 16px',
        fontFamily: 'monospace',
        fontSize: '12px',
        maxHeight: '160px',
        overflowY: 'auto'
    },
    logsHeader: {
        color: '#94a3b8',
        fontSize: '11px',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        marginBottom: '6px',
        fontWeight: '700'
    },
    logItem: {
        lineHeight: '1.6'
    },
    historySection: {
        marginTop: '32px',
        borderTop: '1px solid #e2e8f0',
        paddingTop: '24px'
    },
    historyTitle: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#1e293b',
        margin: '0 0 12px'
    },
    tableWrapper: {
        overflowX: 'auto'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        fontSize: '13px'
    },
    th: {
        textAlign: 'left',
        padding: '8px 10px',
        borderBottom: '1px solid #cbd5e1',
        color: '#64748b',
        fontWeight: '600',
        fontSize: '12px'
    },
    tr: {
        borderBottom: '1px solid #f1f5f9'
    },
    td: {
        padding: '10px 10px',
        color: '#334155'
    },
    copyBtn: {
        backgroundColor: '#f1f5f9',
        border: '1px solid #cbd5e1',
        borderRadius: '4px',
        padding: '4px 8px',
        fontSize: '11px',
        fontWeight: '600',
        cursor: 'pointer'
    }
};

export default TempPage;