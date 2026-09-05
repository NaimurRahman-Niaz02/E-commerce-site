import React from 'react';
import './HomeCategoryBox.css'

const HomeCategoryBox = ({ info }) => {
    return (
        <a href={info.link} class="home-cat-tile">
            <div class="home-cat-icon">{info.icon}</div>
            <div class="home-cat-info">
                <span class="home-cat-name">{info.name}</span>
                <span class="home-cat-count">{info.count}</span>
            </div>
        </a>
    );
};

export default HomeCategoryBox;