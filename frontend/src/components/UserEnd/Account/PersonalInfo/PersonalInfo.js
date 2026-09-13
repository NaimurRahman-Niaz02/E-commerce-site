import React from 'react';
import './PersonalInfo.css';

const PersonalInfo = ({ user }) => {
    return (
            <div className="profile-tab-pane active" id="pane-profile">
              <div className="account-card-section">
                <h1 className="account-section-title" style={{ fontSize: '1.35rem', marginBottom: 'var(--space-4)' }}>Personal Information</h1>
                
                {/* Avatar row */}
                <div className="profile-avatar-row">
                  <div className="profile-large-avatar">{user?.profile?.avatarInitials}</div>
                  <div>
                    <strong style={{ display: 'block', marginBottom: '4px' }}>Profile Photo</strong>
                    <div className="flex gap-2">
                      <button className="btn btn-xs btn-outline" >Upload New</button>
                      <button className="btn btn-xs btn-ghost text-muted">Remove</button>
                    </div>
                  </div>
                </div>

                <form className="profile-form-grid" >
                  <div className="form-group">
                    <label className="form-label" htmlFor="prof-fname">First Name</label>
                    {/* Changed value to defaultValue so you can still type in the input in React */}
                    <input type="text" id="prof-fname" className="input" defaultValue={user?.profile?.firstName} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="prof-lname">Last Name</label>
                    <input type="text" id="prof-lname" className="input" defaultValue={user?.profile?.lastName} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="prof-email">Email Address</label>
                    <input type="email" id="prof-email" className="input" defaultValue={user?.profile?.email} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="prof-phone">Phone Number</label>
                    <input type="tel" id="prof-phone" className="input" defaultValue={user?.profile?.phone} />
                  </div>
                  <div style={{ gridColumn: 'span 2', marginTop: 'var(--space-2)' }}>
                    <button type="submit" className="btn btn-primary">Save Profile Changes</button>
                  </div>
                </form>
              </div>
              
            </div>
    );
};

export default PersonalInfo;