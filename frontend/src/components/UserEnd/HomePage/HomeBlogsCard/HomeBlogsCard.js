import React from 'react';
import './HomeBlogsCard.css';

const HomeBlogsCard = ({ article }) => {
    return (
        <a href={article.linkUrl} className="home-blog-card">
            <div className="home-blog-img-wrap">
                <img src={article.image.src} alt={article.image.alt} loading="lazy" />
            </div>
            <div className="home-blog-content">
                <span className="home-blog-category">{article.category}</span>
                <h3 className="home-blog-title">{article.title}</h3>
                <div className="home-blog-meta">
                    By {article.author} / {article.date}
                </div>
            </div>
        </a>
    );
};

export default HomeBlogsCard;