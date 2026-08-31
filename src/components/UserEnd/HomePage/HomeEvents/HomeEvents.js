import React from 'react';
import './HomeEvents.css'
import HomeEventsBanner from '../HomeEventsBanner/HomeEventsBanner';

const HomeEvents = () => {
    const promotionalEvents = [
        {
            id: "event-1",
            styles: {
                background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)"
            },
            tag: {
                text: "SUMMER STUDIO EVENT",
                background: "#ef4444"
            },
            title: "Next-Gen Audio & ANC Drop",
            description: "Save up to 25% on Nova ANC Studio headphones & reference desktop monitors with code ",
            highlightText: "ACOUSTIC25",
            button: {
                text: "Shop Audio Deals",
                link: "pages/products.html?category=audio"
            },
            image: {
                src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
                alt: "Audio Drop"
            }
        },
        {
            id: "event-2",
            styles: {
                background: "linear-gradient(135deg, #09090b 0%, #064e3b 100%)"
            },
            tag: {
                text: "CREATOR BUNDLE",
                background: "#10b981"
            },
            title: "4K Monitor + Solid Walnut Stand",
            description: "Get a complimentary $139 TimberCraft Walnut Desk Shelf with every 4K Clarity 27\" Display order.",
            highlightText: null, // No bold text needed for this event
            button: {
                text: "Claim Bundle Pack",
                link: "pages/products.html?category=displays"
            },
            image: {
                src: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80",
                alt: "Monitor Bundle"
            }
        }
    ];

    return (
        <section className="home-events-section" aria-label="Promotional Events">
            <div className="container">
                <div className="home-section-box">

                    <div className="home-section-header">
                        <div>
                            <h2 className="home-section-title">Current Hardware Events</h2>
                            <span className="home-section-eyebrow">SPECIAL PROMOTIONS</span>
                        </div>
                        <a href="pages/events.html" className="home-view-all-link">View All Events &rarr;</a>
                    </div>

                    <div className="home-events-grid">
                        {promotionalEvents.map(banner => (<HomeEventsBanner key={banner.id} banner={banner} ></HomeEventsBanner>))}
                    </div>
                    
                </div>
            </div>
        </section>



    );
};

export default HomeEvents;