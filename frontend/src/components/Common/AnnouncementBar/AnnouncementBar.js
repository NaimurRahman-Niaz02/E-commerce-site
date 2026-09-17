import React from 'react';
import './AnnouncementBar.css';

const AnnouncementBar = () => {
    return (
        <div className="announcement-bar home-announcement" role="region" aria-label="Store Announcement">
            <div className="container announcement-content">
                <div className="home-announcement-pill">
                    <span className="home-badge-pulse" />
                    <span>NEXT-GEN HARDWARE IN STOCK</span>
                </div>
                <div className="home-announcement-text">
                    <span>Free Express Shipping on Orders Over $50</span>
                    <span className="home-announcement-sep">•</span>
                    <span>Official Manufacturer Warranty Included</span>
                    <span className="home-announcement-sep">•</span>
                    <span>Same-Day Dispatch Before 3PM EST</span>
                </div>
                <button className="announcement-close" aria-label="Dismiss Announcement">&times;</button>
            </div>
        </div>
    );
};

export default AnnouncementBar;