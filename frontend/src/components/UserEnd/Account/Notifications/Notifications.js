import React from 'react';
import './Notifications.css';

const Notifications = ({ user }) => {
    return (
        <div >
            <div className="account-card-section">
                <div className="account-section-header">
                    <h2 className="account-section-title" style={{ fontSize: '1.35rem' }}>Notifications ({user?.notifications?.length || 0})</h2>
                    <button className="btn btn-xs btn-outline" >Mark All as Read</button>
                </div>

                <div className="notifications-list">
                    {user?.notifications?.map((notif) => (
                        <div key={notif.id} className={`notification-item ${!notif.isRead ? 'unread' : ''}`}>
                            <span className="notif-icon">{notif.icon}</span>
                            <div className="notif-content">
                                <strong>{notif.title}</strong>
                                <p>{notif.message}</p>
                                <small>
                                    {new Date(notif.timestamp).toLocaleDateString('en-US', {
                                        month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'
                                    })}
                                </small>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Notifications;