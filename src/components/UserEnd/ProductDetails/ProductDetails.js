import React from 'react';
import './ProductDetails.css'
import BreadcrumbNavigation from '../../Common/BreadcrumbNavigation/BreadcrumbNavigation';
import { Link } from 'react-router-dom';
import { getProductDataById } from '../../../FakeData/manageDataset';
import { CartIcon, SettingsIcon, WishlistHeartIcon } from '../../../icons/icons';

const ProductDetails = ({ productId }) => {
    const breadcrumbSections = [
        "Home",
        "Catalog",
        "Graphics Cards",
        "ASUS ROG Strix GeForce RTX 5080 16GB GDDR7"
    ];
    const pd = getProductDataById('lap-010');
    return (
        <main>
            {/* ======================= BREADCRUMB NAVIGATION ======================= */}
            <BreadcrumbNavigation path={breadcrumbSections} />

            <section className="details-main-section">
                <div className="container">
                    <div className="details-grid">
                        {/* --------------- LEFT COLUMN --------------- */}
                        <div className="details-gallery-col">
                            <div className="details-main-image-frame" id="details-main-image-frame">
                                <img src={pd.mainImage} alt={pd.name} id="details-main-img" />
                                <span className="details-badge-overlay">{pd.badgeOverlay}</span>
                            </div>
                            <div className="details-thumbs-row" id="details-thumbs-row">
                                {pd.thumbnails.map((thumbnail, index) => (
                                    <button key={index} className="details-thumb-btn active" data-img={thumbnail} aria-label="Front View">
                                        <img src={thumbnail} alt={`${pd.name} Front View`} />
                                    </button>
                                ))}
                            </div>

                            {/* UPGRADED HARDWARE SPECIFICATION CHOOSER CARD */}
                            <div className="details-chooser-card">
                                <div className="details-chooser-header">
                                    <div className="details-chooser-title">
                                        <SettingsIcon /> <span>Hardware Specification Chooser</span>
                                    </div>
                                    <span className="details-chooser-badge">Select Specs</span>
                                </div>

                                {/* DYNAMIC VARIANTS MAPPING */}
                                {pd.variants.map((variant, vIndex) => (
                                    <div className="details-chooser-group" key={vIndex}>
                                        <div className="details-chooser-label-row">
                                            <span>{variant.label}:</span>
                                            <strong id={`selected-${variant.type.toLowerCase()}-label`}>
                                                {variant.options.find(opt => opt.isDefault)?.name}
                                            </strong>
                                        </div>
                                        <div className="details-chooser-options">
                                            {variant.options.map((opt, oIndex) => (
                                                <button
                                                    key={oIndex}
                                                    className={`details-choice-btn ${opt.isDefault ? 'active' : ''}`}
                                                    disabled={opt.stock === 'Out of Stock'}
                                                    title={opt.stock === 'Out of Stock' ? 'Currently out of stock' : ''}
                                                >
                                                    <span>{opt.name}</span>
                                                    <span className="choice-price-tag">
                                                        {opt.priceModifier > 0 ? `+$${opt.priceModifier}` : opt.stock}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* --------------- RIGHT COLUMN --------------- */}
                        <div className="details-info-col">
                            <div className="details-meta-top">
                                <span className="details-brand-pill">{pd.brandPill}</span>
                                <span className="details-sku-label">{`SKU: ${pd.sku}`}</span>
                            </div>

                            <h1 className="details-product-title">{pd.title}</h1>

                            {/* PRODUCT BADGES ROW */}
                            <div className="details-hero-badges-row">
                                {pd.badges.map((badge, index) => (
                                    <span key={index} className={`badge ${badge.style}`}>{badge.text}</span>
                                ))}
                            </div>

                            {/* UPGRADED QUICK HARDWARE OVERVIEW (TELEMETRY SPEC MATRIX) */}
                            <div className="details-quick-overview-card">
                                <div className="details-quick-overview-header">
                                    <div className="details-telemetry-badge">
                                        <span className="telemetry-live-dot"></span>
                                        <span className="telemetry-title">Primary Hardware Specifications</span>
                                    </div>
                                    <span className="badge badge-accent">{pd.category}</span>
                                </div>

                                {/* Modular Stat Matrix Grid (3 Columns on Desktop) */}
                                <div className="details-stat-matrix-grid">
                                    {pd.quickOverview.map((spec, index) => (
                                        <div className="details-stat-tile" key={index}>
                                            <div className="stat-tile-icon">{spec.icon}</div>
                                            <div className="stat-tile-content">
                                                <span className="stat-tile-val">{spec.value}</span>
                                                <span className="stat-tile-lbl">{spec.label}</span>
                                                <span className="stat-tile-sub">{spec.sub}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Technology Pills Strip */}
                                <div className="details-feature-pills-strip">
                                    {pd.featurePills.map((pill, index) => (
                                        <span key={index} className="quick-feature-pill">{pill}</span>
                                    ))}
                                </div>
                            </div>

                            {/* PRICING PART WITH STOCK INFORMATION IN RIGHT BLOCK */}
                            <div className="details-price-stock-box">
                                <div className="details-price-pane">
                                    <div className="details-price-main-row">
                                        <span className="details-price-current">${pd.price.current.toFixed(2)}</span>
                                        <span className="details-price-old">${pd.price.old.toFixed(2)}</span>
                                        <span className="badge badge-error">{pd.price.discount}</span>
                                    </div>
                                    <div className="details-savings-text">
                                        <span className="details-tag-icon">⚡</span>
                                        <span>{pd.promo.savingsText} with code: <strong>{pd.promo.code}</strong></span>
                                    </div>
                                </div>
                                <div className="details-price-stock-divider"></div>
                                <div className="details-stock-pane">
                                    <div className="details-stock-badge in-stock">
                                        <span className="details-dot"></span>
                                        <span>{pd.stock.status}</span>
                                    </div>
                                    <div className="details-dispatch-note">
                                        {pd.stock.dispatchNote}
                                    </div>
                                    <div className="details-shipping-tag">
                                        <span>{pd.stock.shippingTag}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Compatibility Notice Box */}
                            <div className="details-compat-notice-box">
                                <div className="details-compat-icon">⚠️</div>
                                <div className="details-compat-text">
                                    <strong>{pd.compatibilityNotice.title}</strong>
                                    <div>{pd.compatibilityNotice.text}</div>
                                </div>
                            </div>

                            {/* Purchase Actions: Quantity + Add to Cart + Wishlist */}
                            <div className="details-purchase-row">
                                <div className="details-quantity-control">
                                    <button className="details-qty-btn" id="qty-minus-btn" aria-label="Decrease quantity">-</button>
                                    <input type="number" id="details-qty-input" defaultValue="1" min="1" max="5" aria-label="Product quantity" />
                                    <button className="details-qty-btn" id="qty-plus-btn" aria-label="Increase quantity">+</button>
                                </div>
                                <button className="btn btn-lg btn-primary details-add-cart-btn" id="details-add-cart-btn" data-action="add-to-cart" data-product-id={pd.id}>
                                    <CartIcon /> <span>{`Add to Cart • $${pd.price.current.toFixed(2)}`}</span>
                                </button>
                                <button className="btn btn-lg btn-secondary details-wishlist-btn" id="details-wishlist-toggle-btn" data-action="wishlist" data-product-id={pd.id}>
                                    <WishlistHeartIcon />
                                </button>
                            </div>

                            {/* Instant Buy Now Action */}
                            <Link to='/product-delivary' className="btn btn-lg btn-outline details-buy-now-btn">
                                <span>Buy Now with Express 1-Click Checkout &rarr;</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================================
                5. LOWER SECTION: TABS FILTER + DETAILED CONTENT + NARROW SIMILAR SIDEBAR
                ========================================================================= */}
            <section className="details-bottom-section">
                <div className="container">
                    <div className="details-bottom-layout-grid">
                        {/* LEFT / MAIN CONTENT AREA */}
                        <div className="details-main-content-col">
                            {/* Tab Navigation Filter Buttons */}
                            <div className="details-nav-tabs-bar" role="tablist" aria-label="Product Details Navigation">
                                <button className="details-nav-tab-btn active" data-target="all" role="tab" aria-selected="true">
                                    <span>📋 All Details</span>
                                </button>
                                <button className="details-nav-tab-btn" data-target="specs" role="tab" aria-selected="false">
                                    <span>⚙️ Specifications</span>
                                </button>
                                <button className="details-nav-tab-btn" data-target="description" role="tab" aria-selected="false">
                                    <span>📖 Description & Overview</span>
                                </button>
                                <button className="details-nav-tab-btn" data-target="reviews" role="tab" aria-selected="false">
                                    <span>⭐ Customer Reviews ({pd.reviews.count})</span>
                                </button>
                                <button className="details-nav-tab-btn" data-target="faq" role="tab" aria-selected="false">
                                    <span>💬 Frequently Asked Questions</span>
                                </button>
                            </div>

                            {/* Tab Content Wrapper */}
                            <div className="details-tabs-content-wrapper">
                                {/* PANE 1: SPECIFICATIONS */}
                                <div className="details-tab-pane" id="tab-pane-specs" data-tab="specs">
                                    <div className="home-section-header" style={{ marginBottom: 'var(--space-4)' }}>
                                        <div>
                                            <span className="home-section-eyebrow">COMPREHENSIVE HARDWARE DATA</span>
                                            <h2 className="home-section-title" style={{ fontSize: '1.4rem' }}>Technical Specifications</h2>
                                        </div>
                                    </div>
                                    <div className="details-specs-table-wrapper">
                                        <table className="details-specs-table">
                                            <tbody>
                                                {pd.specs.map((spec, index) => (
                                                    <React.Fragment key={index}>
                                                        <tr className="details-spec-category"><th colSpan="2">{spec.category}</th></tr>
                                                        {spec.rows.map((row, rIndex) => (
                                                            <tr key={rIndex}>
                                                                <td className="details-spec-name">{row.name}</td>
                                                                <td className="details-spec-val">{row.value}</td>
                                                            </tr>
                                                        ))}
                                                    </React.Fragment>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* PANE 2: DESCRIPTION & WHAT'S IN THE BOX */}
                                <div className="details-tab-pane" id="tab-pane-description" data-tab="description">
                                    <div className="home-section-header" style={{ marginBottom: 'var(--space-4)' }}>
                                        <div>
                                            <span className="home-section-eyebrow">ENGINEERING & OVERVIEW</span>
                                            <h2 className="home-section-title" style={{ fontSize: '1.4rem' }}>Product Overview & Box Contents</h2>
                                        </div>
                                    </div>
                                    <div className="details-overview-box">
                                        <div className="details-overview-grid">
                                            <div className="details-overview-text">
                                                <h3 className="details-section-heading">{pd.description.heading}</h3>
                                                {pd.description.paragraphs.map((paragraph, index) => (
                                                    <p key={index}>{paragraph}</p>
                                                ))}
                                                <h4 style={{ marginTop: 'var(--space-5)', fontSize: '1.05rem', fontWeight: '700' }}>What's in the Box</h4>
                                                <ul className="details-box-list">
                                                    {pd.description.boxContents.map((content, index) => (
                                                        <li key={index}>{content}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div className="details-overview-visual">
                                                <div className="details-box-card">
                                                    <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>Verified Clearance & Compatibility</h4>
                                                    <div className="details-compat-check-list">
                                                        {pd.compatibilityChecks.map((compatibility, index) => (
                                                            <div key={index} className={`compat-check-item ${compatibility.icon}`}><strong>{compatibility.text}</strong></div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* PANE 3: REVIEWS & BENCHMARKS */}
                                <div className="details-tab-pane" id="tab-pane-reviews" data-tab="reviews">
                                    <div className="home-section-header" style={{ marginBottom: 'var(--space-4)' }}>
                                        <div>
                                            <span className="home-section-eyebrow">VERIFIED BUILDER FEEDBACK</span>
                                            <h2 className="home-section-title" style={{ fontSize: '1.4rem' }}>Customer Reviews & Benchmarks</h2>
                                        </div>
                                        <button className="btn btn-outline" >Write a Review</button>
                                    </div>
                                    <div className="details-reviews-summary-grid">
                                        {/* Score summary */}
                                        <div className="details-reviews-score-box">
                                            <div className="details-score-number">{pd.reviews.score}</div>
                                            <div className="star-rating" style={{ fontSize: '1.35rem', marginBottom: '4px' }}>★★★★★</div>
                                            <div className="details-score-count">{`Based on ${pd.reviews.count} verified purchases`}</div>
                                            <div className="details-recommend-rate">{`${pd.reviews.recommendRate}% of customers recommend this product`}</div>
                                        </div>
                                        {/* Rating breakdown bars */}
                                        <div className="details-rating-bars">
                                            {pd.reviews.bars.map((bar, index) => (
                                                <div key={index} className="details-bar-row">
                                                    <span>{`${bar.stars} Stars`} </span>
                                                    <div className="details-bar-track">
                                                        <div className="details-bar-fill" style={{ width: `${bar.percentage}%` }}></div>
                                                    </div>
                                                    <span>{`${bar.percentage}%`}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Verified Reviews List */}
                                    <div className="details-reviews-list">
                                        {pd.reviews.list.map((review, index) => (
                                            <div key={index} className="details-review-card">
                                                <div className="details-review-header">
                                                    <div>
                                                        <div className="star-rating">★★★★★</div>
                                                        <h4 className="details-review-title">{review.title}</h4>
                                                    </div>
                                                    <span className="details-review-date">{review.date}</span>
                                                </div>
                                                <p className="details-review-body">{review.body}</p>
                                                <div className="details-reviewer-meta">
                                                    <strong>{review.reviewer}</strong>
                                                    <span className="home-verified-check">✓ Verified Purchase</span>
                                                    <span className="details-helpful-count">{`Helpful (${review.helpful})`}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* PANE 4: FREQUENTLY ASKED QUESTIONS */}
                                <div className="details-tab-pane" id="tab-pane-faq" data-tab="faq">
                                    <div className="home-section-header" style={{ marginBottom: 'var(--space-4)' }}>
                                        <div>
                                            <span className="home-section-eyebrow">COMMUNITY HARDWARE QUESTIONS</span>
                                            <h2 className="home-section-title" style={{ fontSize: '1.4rem' }}>Frequently Asked Questions</h2>
                                        </div>
                                        <button className="btn btn-outline" >Ask a Question</button>
                                    </div>
                                    <div className="details-qa-list">
                                        {pd.faq.map((faq, index) => (
                                            <div key={index} className="details-qa-item">
                                                <div className="details-qa-q"><strong>Q:</strong> {faq.q}</div>
                                                <div className="details-qa-a"><strong>A:</strong> {faq.a}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: NARROW VERTICAL BLOCK OF SIMILAR PRODUCTS */}
                        <aside className="details-similar-sidebar-col" aria-label="Similar Hardware">
                            <div className="details-similar-sidebar-card">
                                <div className="details-similar-header">
                                    <div>
                                        <span className="details-similar-eyebrow">MATCHING GEAR</span>
                                        <h3 className="details-similar-title">Similar Products</h3>
                                    </div>
                                    <a href="products.html?category=graphics-cards" className="details-similar-view-all">All GPUs &rarr;</a>
                                </div>
                                <div className="details-similar-list">
                                    {/* Similar Products */}
                                    {pd.similarProducts.map((product, index) => (
                                        <div key={index} className="similar-product-card">
                                            <img src={product.image} alt={product.title} className="similar-product-thumb" />
                                            <div className="similar-product-details">
                                                <span className="similar-product-brand">{product.brand}</span>
                                                <h4 className="similar-product-title" title={product.title}>{product.title}</h4>
                                                <span className="similar-product-spec">{product.spec}</span>
                                                <div className="similar-product-bottom">
                                                    <span className="similar-product-price">${product.price.toFixed(2)}</span>
                                                    <button className="similar-add-btn" data-product-id={product.id} data-product-title={product.title}>Add</button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* =========================================================================
                6. FREQUENTLY BOUGHT TOGETHER (CROSS-SELLING BUNDLE)
                ========================================================================= */}
            <section className="details-bundle-section">
                <div className="container">
                    <div className="details-bundle-card">
                        <div className="home-section-header" style={{ marginBottom: 'var(--space-4)' }}>
                            <div>
                                <span className="home-section-eyebrow">RECOMMENDED BUILD BUNDLE</span>
                                <h3 className="home-section-title" style={{ fontSize: '1.35rem' }}>Frequently Bought Together</h3>
                            </div>
                        </div>
                        <div className="details-bundle-grid">
                            {/* Items in Bundle */}
                            <div className="details-bundle-items">
                                {pd.bundle.items.map((item, index) => (
                                    <div key={index} className="details-bundle-item">
                                        <img src={item.image} alt={item.name} />
                                        <div>
                                            <strong>{item.name}</strong>
                                            <div style={{ color: 'var(--color-accent)', fontWeight: '700' }}>${item.price.toFixed(2)}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {/* Bundle Action & Savings */}
                            <div className="details-bundle-cta">
                                <div className="details-bundle-total-label">Combined Bundle Price:</div>
                                <div className="details-bundle-total-price">{`$${pd.bundle.totalPrice.toFixed(2)}`}</div>
                                <div className="details-bundle-savings">{pd.bundle.savings}</div>
                                <button className="btn btn-primary btn-block" style={{ marginTop: 'var(--space-3)' }} >
                                    {`Add All ${pd.bundle.items.length} to Cart`}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================================
                7. BUYING GUIDE LINK BANNER
                ========================================================================= */}
            <section className="details-guide-banner-section">
                <div className="container">
                    <div className="details-guide-banner">
                        <div>
                            <span className="home-section-eyebrow" style={{ color: '#a5b4fc' }}>{pd.guideBanner.eyebrow}</span>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#ffffff', margin: '4px 0' }}>{pd.guideBanner.title}</h3>
                            <p style={{ fontSize: '0.85rem', color: '#cbd5e1', margin: '0' }}>{pd.guideBanner.text}</p>
                        </div>
                        <a href={pd.guideBanner.link} className="btn btn-secondary">Read GPU Guide &rarr;</a>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ProductDetails;