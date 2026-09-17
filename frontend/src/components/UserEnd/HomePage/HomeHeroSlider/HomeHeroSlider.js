import React from 'react';
import './HomeHeroSlider.css';

const HomeHeroSlider = ({ slider }) => {
    return (
        <div className="home-hero-slide" data-slide-index={slider.id}>
            <div className="home-hero-grid">
                <div className="home-hero-content">
                    <div className="home-hero-eyebrow">
                        <span className="home-eyebrow-pill">{slider.eyebrow.pill}</span>
                        <span className="home-eyebrow-sub">{slider.eyebrow.sub}</span>
                    </div>

                    <h1 className="home-hero-title">{slider.title}</h1>
                    <p className="home-hero-desc">{slider.description}</p>

                    <div className="home-hero-specs-strip">
                        {slider.specs.map((spec, index) => (
                            <div key={index} className="home-spec-tag">
                                <strong>{spec.label}</strong>{spec.value}
                            </div>
                        ))}
                    </div>

                    <div className="home-hero-pricing">
                        <div className="home-price-col">
                            <span className="home-price-label">{slider.pricing.label}</span>
                            <span className="home-price-main">{slider.pricing.main}</span>
                            <span className="home-price-old">{slider.pricing.old}</span>
                        </div>
                        <span className="home-badge-savings">{slider.pricing.savings}</span>
                    </div>

                    <div className="home-hero-actions">
                        <a
                            href="pages/product-details.html?id=prod-1"
                            className="btn btn-lg btn-primary"
                            data-action="add-to-cart"
                            data-product-id="prod-1"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="8" cy="21" r="1" />
                                <circle cx="19" cy="21" r="1" />
                                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                            </svg>
                            <span>{slider.actions.primary.text}</span>
                        </a>
                        <a href={slider.actions.secondary.link} className="btn btn-lg btn-outline">
                            {slider.actions.secondary.text}
                        </a>
                    </div>
                </div>

                <div className="home-hero-visual">
                    <div className="home-hero-image-frame">
                        <img src={slider.image.src} alt={slider.image.alt} />
                        <div className="home-hero-floating-badge">
                            <div className="home-badge-icon">{slider.floatingBadge.icon}</div>
                            <div>
                                <div className="home-badge-title">{slider.floatingBadge.title}</div>
                                <div className="home-badge-sub">{slider.floatingBadge.sub}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeHeroSlider;