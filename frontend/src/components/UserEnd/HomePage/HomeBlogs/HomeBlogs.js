import React from 'react';
import './HomeBlogs.css';
import HomeBlogsCard from '../HomeBlogsCard/HomeBlogsCard';

const HomeBlogs = () => {
    const articlesData = [
        {
            id: 'guide-1',
            type: 'guide',
            category: 'GPU Benchmarks',
            title: '2026 GPU Hierarchy: 1080p, 1440p & 4K Performance Tier List',
            author: 'Mr Admin',
            date: 'Apr 06, 2026',
            linkUrl: 'pages/blog.html',
            image: {
                src: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80',
                alt: 'GPU Tier List 2026'
            }
        },
        {
            id: 'guide-2',
            type: 'guide',
            category: 'Memory Tuning',
            title: 'DDR5 6000MHz vs 7200MHz: Real Gaming & Render Impact',
            author: 'Mr Robin',
            date: 'Jan 18, 2026',
            linkUrl: 'pages/blog.html',
            image: {
                src: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=80',
                alt: 'DDR5 RAM Timing Guide'
            }
        },
        {
            id: 'guide-3',
            type: 'guide',
            category: 'Power Supplies',
            title: 'Power Supply Sizing: ATX 3.1 & 12V-2x6 Cable Standards',
            author: 'Mr Selsa',
            date: 'Feb 10, 2026',
            linkUrl: 'pages/blog.html',
            image: {
                src: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
                alt: 'Power Supply Sizing Guide'
            }
        },
        {
            id: 'blog-1',
            type: 'blog',
            category: 'Acoustics',
            title: 'The Science of Gasket Mount Acoustics: Eliminating Case Resonance',
            author: 'Mr Pawar',
            date: 'Mar 15, 2026',
            linkUrl: 'pages/blog.html',
            image: {
                src: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
                alt: 'Mechanical Keyboard Modding'
            }
        }
    ];

    return (
        <section className="home-section home-blogs-section" id="hardware-guides" aria-label="Hardware Benchmarks and Blogs">
            <div className="container">
                <div className="home-blogs-header">
                    <h2 className="home-blogs-title">Hardware Guides & Tech Journal</h2>
                </div>

                <div className="home-blog-grid">
                    {articlesData.map((article) => (
                        <HomeBlogsCard key={article.id} article={article} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HomeBlogs;