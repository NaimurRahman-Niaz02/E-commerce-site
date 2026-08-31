import React, { useState } from 'react';
import './HomeHero.css'
import HomeHeroSlider from '../HomeHeroSlider/HomeHeroSlider';

const HomeHero = () => {
    const heroSlidesData = [
        {
            id: "0",
            eyebrow: {
                pill: "FLAGSHIP GPU DROP",
                sub: "BLACKWELL ARCHITECTURE",
                styles: null
            },
            title: "NVIDIA GeForce RTX 5080 16GB GDDR7",
            description: "Next-generation ray tracing compute, 4th Gen Tensor Cores with neural DLSS 4.0 frame reconstruction, and 1,000 GB/s ultra-high memory bandwidth.",
            specs: [
                { label: "10,752", value: "CUDA Cores" },
                { label: "16 GB", value: "GDDR7" },
                { label: "2.65 GHz", value: "Boost" },
                { label: "PCIe 5.0", value: "Ready" }
            ],
            pricing: {
                label: "Launch Special:",
                main: "$999.00",
                old: "$1,199.00",
                savings: "Save $200 with Code RTX5080",
                savingsStyles: null
            },
            actions: {
                primary: {
                    text: "Add to Cart • $999",
                    link: "pages/product-details.html?id=prod-1",
                    icon: "cart"
                },
                secondary: {
                    text: "Explore All GPUs →",
                    link: "pages/products.html?category=graphics-cards"
                }
            },
            image: {
                src: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900&auto=format&fit=crop&q=80",
                alt: "NVIDIA GeForce RTX 5080 Flagship Graphics Card"
            },
            floatingBadge: {
                icon: "⚡",
                title: "4K 240Hz Ready",
                sub: "Ultra Ray Tracing Enabled"
            }
        },
        {
            id: "1",
            eyebrow: {
                pill: "ZEN 5 ARCHITECTURE",
                sub: "SOCKET AM5 16-CORE",
                styles: { background: '#fef2f2', color: '#dc2626', borderColor: '#fecaca' }
            },
            title: "AMD Ryzen™ 9 9950X 16-Core Processor",
            description: "Engineered for workstation rendering and uncompromising competitive gaming. 32 threads, 80MB combined cache, and 5.7 GHz max boost clock.",
            specs: [
                { label: "16 Cores", value: "/ 32 Threads" },
                { label: "5.7 GHz", value: "Max Boost" },
                { label: "80 MB", value: "L3+L2 Cache" },
                { label: "170W", value: "TDP" }
            ],
            pricing: {
                label: "Builder Bundle Price:",
                main: "$599.00",
                old: "$649.00",
                savings: "Free 1TB NVMe with Motherboard",
                savingsStyles: { background: '#ecfdf5', color: '#059669' }
            },
            actions: {
                primary: {
                    text: "Claim Processor Deal",
                    link: "pages/products.html?category=processors",
                    icon: "arrow-right"
                },
                secondary: {
                    text: "Compare Zen 5 CPUs",
                    link: "pages/products.html?category=processors"
                }
            },
            image: {
                src: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=900&auto=format&fit=crop&q=80",
                alt: "AMD Ryzen 9 9950X 16 Core Flagship Processor"
            },
            floatingBadge: {
                icon: "🚀",
                title: "#1 Creator Benchmark",
                sub: "Precision Boost Overdrive"
            }
        },
        {
            id: "2",
            eyebrow: {
                pill: "STORAGE PROMOTION",
                sub: "UP TO 14,500 MB/S",
                styles: { background: '#eff6ff', color: '#2563eb', borderColor: '#bfdbfe' }
            },
            title: "Samsung 990 EVO Plus 4TB PCIe Gen5 NVMe",
            description: "Blistering read speeds, intelligent thermal heatsink controller, and 2,400 TBW endurance. DirectStorage ready for instantaneous game loading.",
            specs: [
                { label: "14,500 MB/s", value: "Read" },
                { label: "4 TB", value: "Capacity" },
                { label: "Gen 5 x4", value: "Interface" },
                { label: "5-Year", value: "Warranty" }
            ],
            pricing: {
                label: "Flash Price:",
                main: "$289.00",
                old: "$349.00",
                savings: "Instant $60 Rebate",
                savingsStyles: null
            },
            actions: {
                primary: {
                    text: "Shop NVMe Storage",
                    link: "pages/products.html?category=storage",
                    icon: "arrow-right"
                },
                secondary: {
                    text: "Explore 1TB to 8TB",
                    link: "pages/products.html?category=storage"
                }
            },
            image: {
                src: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=900&auto=format&fit=crop&q=80",
                alt: "Samsung 990 NVMe Solid State Drive"
            },
            floatingBadge: {
                icon: "⚡",
                title: "DirectStorage 1.2",
                sub: "Zero Load Times in AAA Games"
            }
        },
        {
            id: "3",
            eyebrow: {
                pill: "CREATOR & GAMING",
                sub: "4K QD-OLED 240HZ",
                styles: { background: '#f5f3ff', color: '#7c3aed', borderColor: '#ddd6fe' }
            },
            title: "Clarity Pro 32\" 4K QD-OLED Studio Gaming Monitor",
            description: "0.03ms GtG response time, 99.5% DCI-P3 color gamut, 90W USB-C single cable dock hub, and infinite contrast certified VESA DisplayHDR True Black 400.",
            specs: [
                { label: "3840 x 2160", value: "4K UHD" },
                { label: "240 Hz", value: "QD-OLED" },
                { label: "0.03 ms", value: "Response" },
                { label: "90W USB-C", value: "Hub" }
            ],
            pricing: {
                label: "Promotional Drop:",
                main: "$849.00",
                old: "$999.00",
                savings: "Includes Solid Metal Desk Arm",
                savingsStyles: null
            },
            actions: {
                primary: {
                    text: "Order QD-OLED Monitor",
                    link: "pages/product-details.html?id=prod-4",
                    icon: "arrow-right"
                },
                secondary: {
                    text: "Explore All Monitors",
                    link: "pages/products.html?category=displays"
                }
            },
            image: {
                src: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=900&auto=format&fit=crop&q=80",
                alt: "Clarity Pro 4K QD-OLED Gaming Monitor"
            },
            floatingBadge: {
                icon: "🎯",
                title: "VESA True Black 400",
                sub: "0.03ms Instant GtG"
            }
        }
    ];


    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = heroSlidesData.length;

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    };
    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
    };
    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const sliderMove = {
        transform: `translateX(-${currentSlide * 100}%)`,
        transition: 'transform 0.5s ease-in-out',
        display: 'flex'
    }


    return (
        <section className="home-hero-section" id="hero-slider-section" aria-label="Current Hardware Specials">
            <div className="container">
                <div className="home-hero-viewport" id="home-hero-viewport">

                    {/* Floating Chevrons */}
                    <button className="home-hero-arrow prev" onClick={prevSlide} aria-label="Previous Hardware Deal">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                    </button>
                    <button className="home-hero-arrow next" onClick={nextSlide} aria-label="Next Hardware Deal">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m9 18 6-6-6-6" />
                        </svg>
                    </button>

                    {/* Carousel Track Container */}
                    <div className="home-hero-track" id="home-hero-track" style={sliderMove}>
                        {heroSlidesData.map(slider => (<HomeHeroSlider key={slider.id} slider={slider} />))}
                    </div>

                    {/* Slide Pagination Dots */}
                    <div className="home-hero-pagination" id="home-hero-dots">
                        {heroSlidesData.map((_, index) => (
                            <button key={index} className={`home-hero-dot ${currentSlide === index ? 'active' : ''}`}
                                onClick={() => goToSlide(index)} aria-label={`Go to slide ${index + 1}`}></button>
                        ))}
                    </div>
                </div>
            </div>
        </section>

    );
};

export default HomeHero;