import React from 'react';
import './HomeFlashDeal.css';
import ProductCard from '../../ProductCard/ProductCard';

const HomeFlashDeal = () => {
    const prodcutsData = ['lap-001', 'lap-002', 'lap-003', 'lap-004'];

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
                    </div>

                    <div className="home-product-grid home-deals-grid">
                        {prodcutsData.map((productID) => (
                            <ProductCard key={productID} productId={productID} block="homeFlashDeal" />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeFlashDeal;