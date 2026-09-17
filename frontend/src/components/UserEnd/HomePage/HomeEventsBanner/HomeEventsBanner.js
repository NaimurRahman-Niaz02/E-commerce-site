import React from 'react';
import './HomeEventsBanner.css';

const HomeEventsBanner = ({ banner }) => {
    return (
        <div className="home-event-banner" style={banner.styles}>
            <div className="home-event-content">
                <span className="home-event-tag" style={{ background: banner.tag.background }}>
                    {banner.tag.text}
                </span>
                <h3 className="home-event-title">{banner.title}</h3>
                <p className="home-event-desc">
                    {banner.description} <strong>{banner.highlightText}</strong>
                </p>
                <a href={banner.button.link} className="btn btn-primary">{banner.button.text}</a>
            </div>
            <div className="home-event-img">
                <img src={banner.image.src} alt={banner.image.alt} />
            </div>
        </div>
    );
};

export default HomeEventsBanner;