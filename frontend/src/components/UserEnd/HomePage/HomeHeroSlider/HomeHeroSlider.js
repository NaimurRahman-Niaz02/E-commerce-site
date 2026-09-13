import React from 'react';
import './HomeHeroSlider.css'

const HomeHeroSlider = ({ slider }) => {

    return (
        <div class="home-hero-slide" data-slide-index={slider.id}>
            <div class="home-hero-grid">

                <div class="home-hero-content">
                    <div class="home-hero-eyebrow">
                        <span class="home-eyebrow-pill">{slider.eyebrow.pill}</span>
                        <span class="home-eyebrow-sub">{slider.eyebrow.sub}</span>
                    </div>
                    <h1 class="home-hero-title">{slider.title}</h1>
                    <p class="home-hero-desc">{slider.description}</p>
                    <div class="home-hero-specs-strip">
                        {slider.specs.map((spec, index) => (<div key={index} class="home-spec-tag"><strong>{spec.label}</strong>{spec.value}</div>))}
                    </div>
                    <div class="home-hero-pricing">
                        <div class="home-price-col">
                            <span class="home-price-label">{slider.pricing.label}</span>
                            <span class="home-price-main">{slider.pricing.main}</span>
                            <span class="home-price-old">{slider.pricing.old}</span>
                        </div>
                        <span class="home-badge-savings">{slider.pricing.savings}</span>
                    </div>

                    <div class="home-hero-actions">
                        <a href="pages/product-details.html?id=prod-1" class="btn btn-lg btn-primary"
                            data-action="add-to-cart" data-product-id="prod-1">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2">
                                <circle cx="8" cy="21" r="1" />
                                <circle cx="19" cy="21" r="1" />
                                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                            </svg>
                            <span>{slider.actions.primary.text}</span>
                        </a>
                        <a href={slider.actions.secondary.link} class="btn btn-lg btn-outline">{slider.actions.secondary.text}</a>
                    </div>
                </div>

                <div class="home-hero-visual">
                    <div class="home-hero-image-frame">
                        <img src={slider.image.src} alt={slider.image.alt} />
                        <div class="home-hero-floating-badge">
                            <div class="home-badge-icon">{slider.floatingBadge.icon}</div>
                            <div>
                                <div class="home-badge-title">{slider.floatingBadge.title}</div>
                                <div class="home-badge-sub">{slider.floatingBadge.sub}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default HomeHeroSlider;