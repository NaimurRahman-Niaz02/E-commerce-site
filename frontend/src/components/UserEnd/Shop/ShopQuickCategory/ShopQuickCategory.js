import React from 'react';
import './ShopQuickCategory.css';

const ShopQuickCategory = () => {
    const catalogCategories = [
        {
            id: 'cat-all',
            link: 'products.html?category=all',
            icon: null,
            label: 'All Hardware',
            count: '1,248',
            isActive: true
        },
        {
            id: 'cat-gpus',
            link: 'products.html?category=graphics-cards',
            icon: '🎮',
            label: 'GPUs',
            count: '124',
            isActive: false
        },
        {
            id: 'cat-cpus',
            link: 'products.html?category=processors',
            icon: '⚡',
            label: 'CPUs',
            count: '98',
            isActive: true
        },
        {
            id: 'cat-motherboards',
            link: 'products.html?category=motherboards',
            icon: '🔌',
            label: 'Motherboards',
            count: '86',
            isActive: false
        },
        {
            id: 'cat-memory',
            link: 'products.html?category=memory',
            icon: '🧠',
            label: 'DDR5 RAM',
            count: '72',
            isActive: false
        },
        {
            id: 'cat-storage',
            link: 'products.html?category=storage',
            icon: '💾',
            label: 'NVMe SSDs',
            count: '110',
            isActive: false
        },
        {
            id: 'cat-cooling',
            link: 'products.html?category=cooling',
            icon: '❄️',
            label: 'Cooling',
            count: '64',
            isActive: false
        },
        {
            id: 'cat-cases',
            link: 'products.html?category=cases',
            icon: '🖥️',
            label: 'Cases',
            count: '55',
            isActive: false
        },
        {
            id: 'cat-psus',
            link: 'products.html?category=power-supplies',
            icon: '🔋',
            label: 'PSUs',
            count: '48',
            isActive: false
        },
        {
            id: 'cat-monitors',
            link: 'products.html?category=displays',
            icon: '📺',
            label: 'Monitors',
            count: '82',
            isActive: false
        },
        {
            id: 'cat-keyboards',
            link: 'products.html?category=keyboards',
            icon: '⌨️',
            label: 'Keyboards',
            count: '142',
            isActive: false
        },
        {
            id: 'cat-mice',
            link: 'products.html?category=mice',
            icon: '🖱️',
            label: 'Mice',
            count: '96',
            isActive: false
        }
    ];

    return (
        <section className="catalog-category-strip-section" aria-label="Quick Category Jump">
            <div className="container">
                <div className="catalog-category-strip">
                    {catalogCategories.map((cat) => (
                        <a key={cat.id} href={cat.link} className={`catalog-cat-pill ${cat.isActive ? 'active' : ''}`}>
                            <span>{cat.icon ? `${cat.icon} ${cat.label}` : cat.label}</span>
                            <small>({cat.count})</small>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ShopQuickCategory;