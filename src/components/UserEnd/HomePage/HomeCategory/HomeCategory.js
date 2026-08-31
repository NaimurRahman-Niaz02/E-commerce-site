import React from 'react';
import './HomeCategory.css'
import HomeCategoryBox from '../HomeCategoryBox/HomeCategoryBox';

const HomeCategory = () => {
    const hardwareCategories = [
        {
            id: "cat-gpu",
            link: "pages/products.html?category=graphics-cards",
            icon: "🎮",
            name: "Graphics Cards",
            count: "NVIDIA & AMD GPUs"
        },
        {
            id: "cat-cpu",
            link: "pages/products.html?category=processors",
            icon: "⚡",
            name: "Processors",
            count: "Intel Core & AMD Ryzen"
        },
        {
            id: "cat-mobo",
            link: "pages/products.html?category=motherboards",
            icon: "🔌",
            name: "Motherboards",
            count: "Z890, X870 & B650"
        },
        {
            id: "cat-ram",
            link: "pages/products.html?category=memory",
            icon: "🧠",
            name: "Memory (RAM)",
            count: "DDR5 Up to 8000MT/s"
        },
        {
            id: "cat-storage",
            link: "pages/products.html?category=storage",
            icon: "💾",
            name: "NVMe Storage",
            count: "PCIe Gen5 & Gen4"
        },
        {
            id: "cat-cooling",
            link: "pages/products.html?category=cooling",
            icon: "❄️",
            name: "Cooling & Fans",
            count: "360mm AIOs & Paste"
        },
        {
            id: "cat-cases",
            link: "pages/products.html?category=cases",
            icon: "🖥️",
            name: "PC Cases",
            count: "Panoramic Glass & ITX"
        },
        {
            id: "cat-psu",
            link: "pages/products.html?category=power-supplies",
            icon: "🔋",
            name: "Power Supplies",
            count: "ATX 3.1 & Platinum"
        },
        {
            id: "cat-display",
            link: "pages/products.html?category=displays",
            icon: "📺",
            name: "Gaming Monitors",
            count: "OLED 240Hz & 4K IPS"
        },
        {
            id: "cat-peripherals",
            link: "pages/products.html?category=keyboards",
            icon: "⌨️",
            name: "Keyboards & Mice",
            count: "Custom Mechanical Gear"
        }
    ];

    return (
        <section className="home-categories-section" aria-label="Hardware Categories">
            <div className="container">
                <div className="home-section-box">

                    <div className="home-section-header">
                        <div>
                            <h2 className="home-section-title">Hardware & PC Categories</h2>
                            <span className="home-section-eyebrow">EXPLORE BY COMPONENT</span>
                        </div>
                        <a href="pages/products.html" className="home-view-all-link">Browse Full Catalog &rarr;</a>
                    </div>

                    <div className="home-category-grid">
                        {hardwareCategories.map(data => (<HomeCategoryBox key={data.id} info={data}></HomeCategoryBox>))}
                    </div>
                </div>

            </div>
        </section>


    );
};

export default HomeCategory;