import React from 'react';
import './HomeReview.css';
import HomeReviewCard from '../HomeReviewCard/HomeReviewCard';

const HomeReview = () => {
    const customerReviews = [
        {
            id: 'review-1',
            rating: '★★★★★',
            quote: 'Ordered an entire component package for my RTX 5080 build. Delivered in 48 hours in double-boxed anti-static packaging. Every serial number matched manufacturer records perfectly.',
            author: {
                avatar: 'AC',
                name: 'Alexander Chen',
                verified: true,
                roleInfo: 'Software Architect • San Francisco, CA'
            }
        },
        {
            id: 'review-2',
            rating: '★★★★★',
            quote: 'The Clarity 27-inch 4K Studio Display matched my print proof color profile right out of the box with zero tweaking needed. Single-cable 90W charging keeps my desk completely wire-free.',
            author: {
                avatar: 'ER',
                name: 'Elena Rostova',
                verified: true,
                roleInfo: 'Lead Product Designer • Austin, TX'
            }
        },
        {
            id: 'review-3',
            rating: '★★★★★',
            quote: 'The Apex Pro wireless keyboard is solid CNC aluminum with zero hollow reverberation. It has replaced my previous custom mechanical board for daily coding and late-night editing.',
            author: {
                avatar: 'MV',
                name: 'Marcus Vance',
                verified: true,
                roleInfo: 'Hardware Reviewer • Seattle, WA'
            }
        }
    ];

    return (
        <section className="home-reviews-section" aria-label="Customer Reviews">
            <div className="container">
                <div className="home-section-box">
                    <div className="home-section-header home-header-center">
                        <h2 className="home-section-title">Trusted by Thousands of Enthusiasts</h2>
                        <span className="home-section-eyebrow">VERIFIED PC BUILDER TESTIMONIALS</span>
                    </div>

                    <div className="home-reviews-grid">
                        {customerReviews.map((review) => (
                            <HomeReviewCard key={review.id} review={review} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeReview;