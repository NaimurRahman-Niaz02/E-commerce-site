import React from 'react';
import './HomeAbout.css'
import HomeAboutTrust from '../HomeAboutTrust/HomeAboutTrust';

const HomeAbout = () => {
    const trustPillars = [
        {
            id: "trust-1",
            icon: "🛡️",
            title: "100% Genuine Hardware",
            text: "Direct from authorized manufacturers (NVIDIA, AMD, Intel, ASUS, Corsair) with serial verification."
        },
        {
            id: "trust-2",
            icon: "📜",
            title: "Official Manufacturer Warranty",
            text: "Full 3-year to 10-year official brand warranty coverage plus complimentary 30-day no-hassle returns."
        },
        {
            id: "trust-3",
            icon: "🚚",
            title: "Insured Express Shipping",
            text: "Anti-static protective packaging with real-time GPS tracking and signature-required delivery on GPUs."
        },
        {
            id: "trust-4",
            icon: "👨‍💻",
            title: "Expert Tech Support",
            text: "Live chat with certified PC hardware technicians for compatibility advice and build troubleshooting."
        }
    ];

    const brandPartners = [
        { id: "brand-nv", name: "NVIDIA", category: "GeForce RTX" },
        { id: "brand-amd", name: "AMD", category: "Ryzen & Radeon" },
        { id: "brand-intel", name: "Intel", category: "Core Ultra" },
        { id: "brand-asus", name: "ASUS ROG", category: "Motherboards & GPUs" },
        { id: "brand-msi", name: "MSI", category: "Gaming Hardware" },
        { id: "brand-corsair", name: "Corsair", category: "RAM, PSUs & AIOs" },
        { id: "brand-samsung", name: "Samsung", category: "V-NAND NVMe" },
        { id: "brand-logitech", name: "Logitech G", category: "LIGHTSPEED Gear" },
        { id: "brand-nzxt", name: "NZXT", category: "Cases & Cooling" },
        { id: "brand-wd", name: "Western Digital", category: "Black NVMe" }
    ];


    return (
        <section className="home-section" id="trust-section" aria-label="Official Partners and Store Guarantees">
            <div className="container">
                <div className="home-section-box">

                    <div className="home-section-header">
                        <div>
                            <h2 className="home-section-title">Authorized Partners & Store Guarantees</h2>
                            <span className="home-section-eyebrow">100% GENUINE HARDWARE & DIRECT MANUFACTURER WARRANTY</span>
                        </div>
                        <a href="pages/about.html" className="home-view-all-link">Learn More About Guarantees &rarr;</a>
                    </div>

                    <div className="home-trust-grid" style={{ marginBottom: 'var(--space-8)' }}>
                        {trustPillars.map(trust => (<HomeAboutTrust key={trust.id} trust={trust}></HomeAboutTrust>))}
                    </div>

                    <div className="home-brand-tiles">
                        {brandPartners.map(partner => (
                            <div className="home-brand-tile"><strong>{partner.name}</strong><small>{partner.category}</small></div>
                        ))}
                    </div>

                </div>
            </div>
        </section>

    );
};

export default HomeAbout;