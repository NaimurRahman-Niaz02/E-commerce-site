import React from 'react';
import './HomeBlogs.css'
import HomeBlogsCard from '../HomeBlogsCard/HomeBlogsCard';

const HomeBlogs = () => {
    const articlesData = [
        // --- GUIDES ---
        {
            id: "guide-1",
            type: "guide",
            category: "GPU BENCHMARKS",
            title: "2026 GPU Hierarchy: 1080p, 1440p & 4K Performance Tier List",
            description: "FPS per dollar benchmarks across RTX 5080, RTX 4070 Ti Super, and RX 7900 XTX in modern ray tracing titles.",
            readTime: "8 min read",
            linkText: "Read Guide →",
            linkUrl: "#",
            image: {
                src: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80",
                alt: "GPU Tier List 2026"
            }
        },
        {
            id: "guide-2",
            type: "guide",
            category: "MEMORY TUNING",
            title: "DDR5 6000MHz vs 7200MHz: Real Gaming & Render Impact",
            description: "How CAS latency, dual-channel sub-timings, and EXPO/XMP profiles influence 1% lows in CPU-bound games.",
            readTime: "6 min read",
            linkText: "Read Guide →",
            linkUrl: "#",
            image: {
                src: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=80",
                alt: "DDR5 RAM Timing Guide"
            }
        },
        {
            id: "guide-3",
            type: "guide",
            category: "PSU SIZING",
            title: "Power Supply Sizing: ATX 3.1 & 12V-2x6 Cable Standards",
            description: "Calculating transient power spikes, 80-Plus Gold vs Platinum efficiency curves, and cable management.",
            readTime: "5 min read",
            linkText: "Read Guide →",
            linkUrl: "#",
            image: {
                src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80",
                alt: "Power Supply Sizing Guide"
            }
        },

        // --- BLOGS ---
        {
            id: "blog-1",
            type: "blog",
            category: "Engineering",
            title: "The Science of Gasket Mount Acoustics: Eliminating Hollow Case Resonance",
            description: "Why poron foam dampeners, FR4 switch plates, and CNC aluminum unibodies transform clatter into deep tactile thock.",
            readTime: "5 min read",
            linkText: "Read In-Depth Review →",
            linkUrl: "#",
            image: {
                src: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
                alt: "Mechanical Keyboard Modding"
            }
        },
        {
            id: "blog-2",
            type: "blog",
            category: "Ergonomics",
            title: "Ergonomic Desk Hygiene: Designing Multi-Monitor Workspaces for 10-Hour Focus",
            description: "Neutral wrist angles, eye-level monitor alignment with walnut risers, and mitigating tendon strain.",
            readTime: "7 min read",
            linkText: "Read In-Depth Review →",
            linkUrl: "#",
            image: {
                src: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
                alt: "Desk Ergonomics"
            }
        },
        {
            id: "blog-3",
            type: "blog",
            category: "Studio Workflow",
            title: "Single-Cable Studio: How 90W USB-C PD Replaces Bulky Docking Stations",
            description: "Consolidating 4K 60Hz video streaming, peripheral hubs, Gigabit LAN, and fast laptop charging into one stealth cord.",
            readTime: "4 min read",
            linkText: "Read In-Depth Review →",
            linkUrl: "#",
            image: {
                src: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80",
                alt: "USB-C Single Cable Setup"
            }
        }
    ];


    return (
        <section className="home-section" id="hardware-guides" aria-label="Hardware Benchmarks and Blogs">
            <div className="container">
                <div className="home-section-box">
                    
                    <div className="home-section-header">
                        <div>
                            <h2 className="home-section-title">Hardware Benchmarks & Tech Journal</h2>
                            <span className="home-section-eyebrow">LAB BENCHMARKS, BUYER GUIDES & EDITORIALS</span>
                        </div>
                        <a href="pages/blog.html" className="home-view-all-link">Browse All Articles & Guides &rarr;</a>
                    </div>

                    <div className="home-blog-grid" style={{ marginBottom: 'var(--space-8)' }}>
                        {articlesData.map(article => <HomeBlogsCard key={article.id} article={article}></HomeBlogsCard>)}
                    </div>

                </div>
            </div>
        </section>

    );
};

export default HomeBlogs;