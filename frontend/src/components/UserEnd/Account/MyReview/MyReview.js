import React from 'react';
import './MyReview.css';

const MyReview = ({ user }) => {
    return (
        <div>
            <div className="account-card-section">
                <h2 className="account-section-title" style={{ fontSize: '1.35rem', marginBottom: 'var(--space-4)' }}>
                    My Product Reviews ({user?.reviewsSummary?.length || 0})
                </h2>

                <div className="reviews-history-list">
                    {user?.reviewsSummary?.map((review) => (
                        <div key={review.id} className="reviews-history-item">
                            <div className="review-prod-header">
                                {/* Assuming productImage exists in your data, otherwise add a fallback placeholder */}
                                <img src={review.productImage || "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100&auto=format&fit=crop&q=80"} alt={review.productName} />
                                <div>
                                    <strong>{review.productName}</strong>
                                    <div className="star-rating">
                                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                                    </div>
                                </div>
                                <span className="review-date-badge">
                                    Reviewed {new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </span>
                            </div>
                            <p className="review-history-body">"{review.comment}"</p>
                            <button className="btn btn-xs btn-outline">Edit Review</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MyReview;