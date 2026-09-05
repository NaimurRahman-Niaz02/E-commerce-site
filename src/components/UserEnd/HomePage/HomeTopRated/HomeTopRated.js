import React from 'react';
import HomeTopRatedProduct from '../HomeTopRatedProduct/HomeTopRatedProduct';
import { getProductsByRange } from '../../../../FakeData/manageDataset';
import ProductCard from '../../ProductCard/ProductCard';

const HomeTopRated = () => {
    const prodcutsData = getProductsByRange(8, 12);
    return (
        <section className="home-section" aria-label="Best Sellers and Top Rated Hardware">
            <div className="container">
                <div className="home-section-box">

                    <div className="home-section-header">
                        <div>
                            <h2 className="home-section-title">Best Sellers & Top Rated</h2>
                            <span className="home-section-eyebrow">HIGHEST RATED & TOP SALES VOLUME</span>
                        </div>
                        <a href="pages/products.html?sort=bestselling" className="home-view-all-link">View All Top Hardware &rarr;</a>
                    </div>

                    <div className="home-product-grid">
                        {prodcutsData.map(product => (<ProductCard key={product.id} productId={product.id} block='homeTopRated'></ProductCard>))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HomeTopRated;