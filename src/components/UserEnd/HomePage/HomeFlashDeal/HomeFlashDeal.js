import React from 'react';
import './HomeFlashDeal.css'
import { getProductsByRange } from '../../../../FakeData/manageDataset';
import ProductCard from '../../ProductCard/ProductCard';

const HomeFlashDeal = () => {
    const prodcutsData = getProductsByRange(0, 4);
    return (
        <section className="home-deals-section" id="featured-deals" aria-label="Today's Flash Deals">
            <div className="container">
                <div className="home-deals-banner">

                    <div className="home-deals-header-row">
                        <div>
                            <h2 className="home-deals-title">Today's Best Hardware Deals</h2>
                            <div className="home-deal-badge" style={{ marginTop: '6px' }}>
                                <span className="home-badge-fire">🔥</span>
                                <span>LIMITED TIME FLASH DEALS</span>
                            </div>
                        </div>

                        {/* Static Countdown Display --> */}
                        {/* <div className="home-deal-timer-box" id="flash-deal-countdown">
                            <span className="home-timer-label">OFFER EXPIRES IN:</span>
                            <div className="home-timer-digits">
                                <div className="home-timer-unit"><span id="cd-hours">06</span><small>HRS</small></div>
                                <span className="home-timer-colon">:</span>
                                <div className="home-timer-unit"><span id="cd-mins">42</span><small>MIN</small></div>
                                <span className="home-timer-colon">:</span>
                                <div className="home-timer-unit"><span id="cd-secs">19</span><small>SEC</small></div>
                            </div>
                        </div> */}
                    </div>

                    {/* Flash Deals Product Grid --> */}
                    <div className="home-product-grid home-deals-grid">
                        {prodcutsData.map(product => (<ProductCard key={product.id} productId={product.id} block='homeFlashDeal'></ProductCard>))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HomeFlashDeal;