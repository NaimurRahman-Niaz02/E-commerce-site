import React from 'react';
import HomeRecommandProduct from '../HomeRecommandProduct/HomeRecommandProduct';
import ProductCard from '../../ProductCard/ProductCard';

const HomeRecommand = () => {
    const prodcutsData = ['lap-001', 'lap-002', 'lap-003', 'lap-004'];

    return (
        <section className="home-section" aria-label="Recommended Hardware">
            <div className="container">
                <div className="home-section-box">
                    <div className="home-section-header">
                        <div>
                            <h2 className="home-section-title">Recommended For You</h2>
                            <span className="home-section-eyebrow">BASED ON SYSTEM BUILDS</span>
                        </div>
                        <a href="pages/products.html" className="home-view-all-link">Browse Full Store &rarr;</a>
                    </div>

                    <div className="home-product-grid">
                        {prodcutsData.map((productID) => (
                            <ProductCard key={productID} productId={productID} block="homeRecommanded" />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeRecommand;