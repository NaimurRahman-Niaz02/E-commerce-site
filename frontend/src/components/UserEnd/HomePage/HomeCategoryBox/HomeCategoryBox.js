import React from 'react';
import './HomeCategoryBox.css';

const HomeCategoryBox = ({ info }) => {
    return (
        <div className="home-cat-tile">
            <div className="home-cat-icon">{info.icon}</div>
            <div className="home-cat-info">
                <span className="home-cat-name">{info.name}</span>
                <a href={info.link} className="home-cat-show-all">Show all</a>
            </div>
        </div>
    );
};

export default HomeCategoryBox;