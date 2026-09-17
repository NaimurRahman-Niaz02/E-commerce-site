import React from 'react';
import './HomeAboutTrust.css';

const HomeAboutTrust = ({ trust }) => {
    return (
        <div className="home-trust-card">
            <div className="home-trust-icon">{trust.icon}</div>
            <h3 className="home-trust-title">{trust.title}</h3>
            <p className="home-trust-text">{trust.text}</p>
        </div>
    );
};

export default HomeAboutTrust;