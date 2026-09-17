import React from 'react';
import './HomeReviewCard.css';

const HomeReviewCard = ({ review }) => {
    return (
        <div className="home-review-card">
            <div className="home-review-rating">{review.ratings}</div>
            <p className="home-review-quote">{review.quote}</p>
            <div className="home-review-author">
                <div className="home-author-avatar">{review.author.avatar}</div>
                <div>
                    <div className="home-author-name">
                        {review.author.name}
                        <span className="home-verified-check">✓ Verified Purchase</span>
                    </div>
                    <div className="home-author-role">{review.author.ruleInfo}</div>
                </div>
            </div>
        </div>
    );
};

export default HomeReviewCard;