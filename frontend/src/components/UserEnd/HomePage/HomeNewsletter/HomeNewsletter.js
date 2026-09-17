import React from 'react';
import './HomeNewsletter.css';

const HomeNewsletter = () => {
    return (
        <section className="home-newsletter-section">
            <div className="container">
                <div className="home-newsletter-card">
                    <span className="home-newsletter-badge">RESTOCK & DROP ALERTS</span>
                    <h2 className="home-newsletter-title">Never Miss a High-Demand Hardware Drop</h2>
                    <p className="home-newsletter-desc">
                        Subscribe for instantaneous notifications on new GPU restocks, exclusive builder discount codes, and
                        hardware benchmark breakdowns.
                    </p>

                    <form
                        className="home-newsletter-form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (window.UI?.showToast) {
                                window.UI.showToast({
                                    title: 'Subscribed!',
                                    message: 'You are now registered for hardware drop alerts.',
                                    type: 'success'
                                });
                            }
                        }}
                    >
                        <div className="home-newsletter-input-group">
                            <input
                                type="email"
                                className="input home-newsletter-input"
                                placeholder="Enter your email for hardware drop alerts..."
                                required
                            />
                            <button type="submit" className="btn btn-primary home-newsletter-btn">
                                Subscribe
                            </button>
                        </div>
                        <div className="home-newsletter-terms">No spam ever. Unsubscribe at any time with one click.</div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default HomeNewsletter;