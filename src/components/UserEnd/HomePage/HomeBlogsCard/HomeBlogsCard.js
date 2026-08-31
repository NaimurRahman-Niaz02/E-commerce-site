import React from 'react';
import './HomeBlogsCard.css'

const HomeBlogsCard = ({article}) => {
    return (
        <div className="home-blog-card">
            <div className="home-blog-img">
                <img src={article.image.src} alt={article.image.alt} />
                <span className="home-blog-badge">{article.category}</span>
            </div>
            <div className="home-blog-body">
                <h3 className="home-blog-title">{article.title}</h3>
                <p className="home-blog-excerpt">{article.description}</p>
                <div className="home-blog-footer">
                    <span>{article.readTime}</span>
                    <a href={article.linkUrl} className="home-blog-link">{article.linkText}</a>
                </div>
            </div>
        </div>
    );
};

export default HomeBlogsCard;