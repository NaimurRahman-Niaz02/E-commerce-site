import React from 'react';
import './PasswordSecurity.css';

const PasswordSecurity = ({ user }) => {
    return (
        <div >
            <div className="account-card-section">
                <h2 className="account-section-title" style={{ fontSize: '1.35rem', marginBottom: 'var(--space-4)' }}>Change Password</h2>
                <form className="profile-form-grid" >
                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                        <label className="form-label" htmlFor="prof-cur-pass">Current Password</label>
                        <input type="password" id="prof-cur-pass" className="input" placeholder="••••••••••••" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label" htmlFor="prof-new-pass">New Password</label>
                        <input type="password" id="prof-new-pass" className="input" placeholder="••••••••••••" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label" htmlFor="prof-conf-pass">Confirm New Password</label>
                        <input type="password" id="prof-conf-pass" className="input" placeholder="••••••••••••" required />
                    </div>
                    <div className="security-rules-box" style={{ gridColumn: 'span 2' }}>
                        <div>✓ Minimum 8 characters</div>
                        <div>✓ At least 1 uppercase letter and 1 number</div>
                    </div>
                    <div style={{ gridColumn: 'span 2', marginTop: 'var(--space-2)' }}>
                        <button type="submit" className="btn btn-primary">Update Password</button>
                    </div>
                </form>
            </div>

            {/* Two-Factor Authentication & Active Sessions */}
            <div className="account-card-section" style={{ marginTop: 'var(--space-6)' }}>
                <h3 className="account-section-title" style={{ fontSize: '1.15rem', marginBottom: 'var(--space-3)' }}>Two-Factor Authentication (2FA)</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
                    Protect your hardware warranty registrations and payment methods by enabling authenticator app verification.
                </p>
                <div className="security-2fa-card">
                    <div>
                        <strong>Authenticator App (TOTP)</strong>
                        <span className={`badge ${user?.security?.twoFactorEnabled ? 'badge-success' : 'badge-warning'}`} style={{ marginLeft: '8px' }}>
                            {user?.security?.twoFactorEnabled ? 'Enabled & Protected' : 'Disabled'}
                        </span>
                    </div>
                    <button className="btn btn-xs btn-outline">Manage 2FA</button>
                </div>

                <hr className="divider" style={{ marginBlock: 'var(--space-5)' }} />

                <h3 className="account-section-title" style={{ fontSize: '1.15rem', marginBottom: 'var(--space-3)' }}>Active Device Sessions</h3>
                <div className="security-sessions-list">
                    {user?.security?.activeSessions?.map((session) => (
                        <div key={session.sessionId} className="security-session-item">
                            <div>
                                <strong>{session.deviceInfo} {session.isCurrentDevice && '(Current Device)'}</strong>
                                <small style={{ display: 'block', color: 'var(--color-text-muted)' }}>
                                    {session.location} &bull; {session.isCurrentDevice ? `IP: ${session.ipAddress}` : `Active ${new Date(session.lastActive).toLocaleDateString('en-US')}`}
                                </small>
                            </div>
                            {session.isCurrentDevice ? (
                                <span className="badge badge-success">Active Now</span>
                            ) : (
                                <button className="btn btn-xs btn-ghost text-error">Revoke</button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PasswordSecurity;