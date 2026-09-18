import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCompare } from '../../../../context/CompareContext';
import { generateSlug } from '../../../Common/Functions';
import './HomeInlineCompare.css';

const DEFAULT_MODELS = [
    {
        id: 'lap-002',
        title: 'Dell XPS 17 (2026)',
        name: 'Dell XPS 17 (2026) Intel Core i9, 64GB RAM, 2TB SSD, RTX 4080',
        brand: 'Dell',
        price: 2899,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80',
        category: 'Laptops & Notebooks',
    },
    {
        id: 'lap-004',
        title: 'ASUS ProArt 16 OLED',
        name: 'ASUS ProArt Studiobook 16 OLED (Ryzen 9, 64GB RAM, 4TB SSD, RTX 4080)',
        brand: 'ASUS',
        price: 3199,
        image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&auto=format&fit=crop&q=80',
        category: 'Laptops & Notebooks',
    }
];

const HomeInlineCompare = () => {
    const { compareProducts, compareCategory, addToCompare } = useCompare();
    const navigate = useNavigate();

    const hasActiveItems = compareProducts && compareProducts.length > 0;

    // Use active compare products if available, otherwise default showcase models
    const prod1 = hasActiveItems ? compareProducts[0] : DEFAULT_MODELS[0];
    const prod2 = hasActiveItems
        ? (compareProducts[1] || null)
        : DEFAULT_MODELS[1];

    const handleCompareClick = (e) => {
        if (!hasActiveItems) {
            e.preventDefault();
            // Preload the showcase models into compare list
            addToCompare({
                id: DEFAULT_MODELS[0].id,
                name: DEFAULT_MODELS[0].name,
                title: DEFAULT_MODELS[0].title,
                brand: DEFAULT_MODELS[0].brand,
                currentPrice: DEFAULT_MODELS[0].price,
                mainImage: DEFAULT_MODELS[0].image,
                category: DEFAULT_MODELS[0].category,
                sku: 'LAP-DELL-XPS17-9730'
            }, true);
            addToCompare({
                id: DEFAULT_MODELS[1].id,
                name: DEFAULT_MODELS[1].name,
                title: DEFAULT_MODELS[1].title,
                brand: DEFAULT_MODELS[1].brand,
                currentPrice: DEFAULT_MODELS[1].price,
                mainImage: DEFAULT_MODELS[1].image,
                category: DEFAULT_MODELS[1].category,
                sku: 'LAP-ASUS-PROART16-H7604'
            });
            navigate('/compare');
        }
    };

    return (
        <section className="home-inline-compare-card" aria-label="Hardware Comparison Showcase">
            {/* Left Column: Informative & Action */}
            <div className="home-inline-compare-content">
                <div className="home-inline-compare-badge">
                    <span className="home-inline-badge-dot" />
                    <span>
                        {hasActiveItems
                            ? `${compareProducts.length} OF 3 MODELS SELECTED`
                            : 'HARDWARE SPEC COMPARATOR'}
                    </span>
                </div>

                <h3 className="home-inline-compare-title">
                    {hasActiveItems ? (
                        <>
                            Compare Your Selected <span>{compareCategory || 'Hardware'}</span>
                        </>
                    ) : (
                        <>
                            Compare Hardware <span>Side-by-Side</span>
                        </>
                    )}
                </h3>

                <p className="home-inline-compare-desc">
                    Evaluate CPU clock speeds, GPU power, memory bandwidth, and 50+ technical specifications across up to 3 models simultaneously with live difference highlighting.
                </p>

                <div className="home-inline-compare-pillars">
                    <div className="home-inline-pillar">
                        <span className="home-inline-pillar-icon">⚖️</span>
                        <span>Up to 3 Models</span>
                    </div>
                    <div className="home-inline-pillar">
                        <span className="home-inline-pillar-icon">⚡</span>
                        <span>Diff Highlighter</span>
                    </div>
                    <div className="home-inline-pillar">
                        <span className="home-inline-pillar-icon">📋</span>
                        <span>50+ Specs Matrix</span>
                    </div>
                </div>

                <div className="home-inline-compare-actions">
                    <Link
                        to="/compare"
                        onClick={handleCompareClick}
                        className="home-inline-compare-btn-primary"
                    >
                        {hasActiveItems
                            ? `Open Comparison Matrix (${compareProducts.length}) →`
                            : 'Launch Comparison Tool →'}
                    </Link>

                    <Link
                        to="/shop?category=Laptops%20%26%20Notebooks"
                        className="home-inline-compare-btn-secondary"
                    >
                        Browse Catalog
                    </Link>
                </div>
            </div>

            {/* Right Column: Visual Head-to-Head Showcase */}
            <div className="home-inline-compare-visual">
                <div className="home-inline-showcase-wrapper">
                    {/* Product Card 1 */}
                    <Link
                        to={`/product-details/${prod1.id}/${generateSlug(prod1.name || prod1.title || '')}`}
                        className="home-inline-showcase-card"
                        title={prod1.title || prod1.name}
                    >
                        <div className="home-inline-showcase-img">
                            <img src={prod1.mainImage || prod1.image} alt={prod1.title || prod1.name} loading="lazy" />
                        </div>
                        <div className="home-inline-showcase-info">
                            <span className="home-inline-showcase-brand">{prod1.brandPill || prod1.brand || 'Hardware'}</span>
                            <h4 className="home-inline-showcase-name">{prod1.title || prod1.name}</h4>
                            <span className="home-inline-showcase-price">
                                {typeof (prod1.currentPrice ?? prod1.price) === 'number'
                                    ? `$${(prod1.currentPrice ?? prod1.price).toLocaleString()}`
                                    : (prod1.currentPrice ?? prod1.price)}
                            </span>
                        </div>
                    </Link>

                    {/* VS Circle */}
                    <div className="home-inline-showcase-vs">
                        <span>VS</span>
                    </div>

                    {/* Product Card 2 (or Slot placeholder if 1 item) */}
                    {prod2 ? (
                        <Link
                            to={`/product-details/${prod2.id}/${generateSlug(prod2.name || prod2.title || '')}`}
                            className="home-inline-showcase-card"
                            title={prod2.title || prod2.name}
                        >
                            <div className="home-inline-showcase-img">
                                <img src={prod2.mainImage || prod2.image} alt={prod2.title || prod2.name} loading="lazy" />
                            </div>
                            <div className="home-inline-showcase-info">
                                <span className="home-inline-showcase-brand">{prod2.brandPill || prod2.brand || 'Hardware'}</span>
                                <h4 className="home-inline-showcase-name">{prod2.title || prod2.name}</h4>
                                <span className="home-inline-showcase-price">
                                    {typeof (prod2.currentPrice ?? prod2.price) === 'number'
                                        ? `$${(prod2.currentPrice ?? prod2.price).toLocaleString()}`
                                        : (prod2.currentPrice ?? prod2.price)}
                                </span>
                            </div>
                        </Link>
                    ) : (
                        <Link
                            to={compareCategory ? `/shop?category=${encodeURIComponent(compareCategory)}` : '/shop'}
                            className="home-inline-showcase-card empty"
                            title={`Browse ${compareCategory || 'hardware'} models`}
                        >
                            <div className="home-inline-slot-plus">+</div>
                            <span className="home-inline-slot-label">Add 2nd Model</span>
                            <span className="home-inline-slot-sub">{compareCategory || 'Category'}</span>
                        </Link>
                    )}
                </div>

                {/* Floating Bottom Difference Callout */}
                <div className="home-inline-showcase-diff">
                    <span className="home-inline-diff-glow" />
                    <span>⚡ 14 Technical Differences Detected</span>
                </div>
            </div>
        </section>
    );
};

export default HomeInlineCompare;
