import React from 'react';
import './AnnouncementBar.css'

const AnnouncementBar = () => {
    return (
        <div class="announcement-bar home-announcement" role="region" aria-label="Store Announcement">
            <div class="container announcement-content">
            <div class="home-announcement-pill">
                <span class="home-badge-pulse"></span>
                <span>NEXT-GEN HARDWARE IN STOCK</span>
            </div>
            <div class="home-announcement-text">
                <span>Free Express Shipping on Orders Over $50</span>
                <span class="home-announcement-sep">•</span>
                <span>Official Manufacturer Warranty Included</span>
                <span class="home-announcement-sep">•</span>
                <span>Same-Day Dispatch Before 3PM EST</span>
            </div>
            <button class="announcement-close" aria-label="Dismiss Announcement">&times;</button>
            </div>
        </div>
    );
};

export default AnnouncementBar;