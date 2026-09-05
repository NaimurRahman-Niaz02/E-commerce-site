import React from 'react';
import HomeNewProduct from '../HomeNewProduct/HomeNewProduct';
import { getProductsByRange } from '../../../../FakeData/manageDataset';
import ProductCard from '../../ProductCard/ProductCard';

const HomeNew = () => {
    const prodcutsData = getProductsByRange(0, 4);
    return (
        <div>
            <section className="home-section" id="new-arrivals" aria-label="New Hardware Arrivals">
                <div className="container">

                    <div className="home-section-box">
                        <div className="home-section-header">
                            <div>
                                <h2 className="home-section-title">New Arrivals</h2>
                                <span className="home-section-eyebrow">JUST ADDED TO WAREHOUSE</span>
                            </div>
                            <a href="pages/products.html?filter=new" className="home-view-all-link">View All New Gear &rarr;</a>
                        </div>

                        <div className="home-product-grid">
                            {prodcutsData.map(product => (<ProductCard key={product.id} productId={product.id} block='homeNewProduct'></ProductCard>))}
                        </div>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default HomeNew;