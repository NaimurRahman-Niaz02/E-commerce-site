import React, { useEffect, useState } from 'react';
import './Shop.css';
import BreadcrumbNavigation from '../../Common/BreadcrumbNavigation/BreadcrumbNavigation';
import ShopSearchBox from './ShopSearchBox/ShopSearchBox';
import ShopQuickCategory from './ShopQuickCategory/ShopQuickCategory';
import ShopSidebar from './ShopSidebar/ShopSidebar';
import ShopCatalogToolbar from './ShopCatalogToolbar/ShopCatalogToolbar';
import ShopProduct from './ShopProduct/ShopProduct';
import ShopRecommand from './ShopRecommand/ShopRecommand';
import { getShoppageProducts } from '../../../api/apiManager';
import ProductCard from '../ProductCard/ProductCard';

const Shop = () => {
    const activeFilters = [
        {
            id: 'chip-brand-asus',
            type: 'brand',
            value: 'ASUS ROG',
            label: 'ASUS ROG'
        },
        {
            id: 'chip-brand-nvidia',
            type: 'brand',
            value: 'NVIDIA',
            label: 'NVIDIA'
        },
        {
            id: 'chip-stock-in',
            type: 'stock',
            value: 'In Stock',
            label: 'In Stock'
        },
        {
            id: 'chip-price-max',
            type: 'price',
            value: 'Under $1,200',
            label: 'Under $1,200'
        }
    ];

    const catalogProducts = [
        {
            id: 'prod-1',
            badge: { text: 'FLASH SALE', type: 'flash' },
            image: {
                src: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80',
                alt: 'NVIDIA GeForce RTX 5080 16GB GDDR7 Graphics Card'
            },
            brand: 'NVIDIA • ASUS ROG',
            stock: {
                statusClass: 'in-stock',
                text: 'In Stock'
            },
            title: 'ASUS ROG Strix GeForce RTX 5080 16GB GDDR7',
            link: 'product-details.html?id=prod-1',
            specs: ['16GB GDDR7', '10,752 CUDA', 'PCIe 5.0', '2.65 GHz Boost'],
            rating: {
                stars: '★★★★★',
                text: '4.9 (128 reviews)'
            },
            price: {
                current: '$999.00',
                original: '$1,199.00'
            }
        },
        {
            id: 'prod-2',
            badge: { text: 'NEW RELEASE', type: 'new' },
            image: {
                src: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800&auto=format&fit=crop&q=80',
                alt: 'AMD Ryzen 9 9950X 16-Core Processor'
            },
            brand: 'AMD',
            stock: {
                statusClass: 'in-stock',
                text: 'In Stock'
            },
            title: 'AMD Ryzen™ 9 9950X 16-Core 32-Thread AM5 Processor',
            link: 'product-details.html?id=prod-2',
            specs: ['16C / 32T', '5.7 GHz Boost', '80MB Cache', 'Socket AM5'],
            rating: {
                stars: '★★★★★',
                text: '4.9 (94 reviews)'
            },
            price: {
                current: '$599.00',
                original: '$649.00'
            }
        },
        {
            id: 'prod-3',
            badge: { text: 'SAVE $50', type: 'savings' },
            image: {
                src: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&auto=format&fit=crop&q=80',
                alt: 'Samsung 990 EVO Plus 4TB PCIe Gen5 NVMe'
            },
            brand: 'Samsung V-NAND',
            stock: {
                statusClass: 'in-stock',
                text: 'In Stock'
            },
            title: 'Samsung 990 EVO Plus 4TB PCIe Gen5 x4 NVMe M.2 SSD',
            link: 'product-details.html?id=prod-3',
            specs: ['14,500 MB/s', '4TB Capacity', 'PCIe 5.0', '2400 TBW'],
            rating: {
                stars: '★★★★★',
                text: '4.8 (210 reviews)'
            },
            price: {
                current: '$289.00',
                original: '$349.00'
            }
        },
        {
            id: 'prod-4',
            badge: { text: 'SPECIAL PRICE', type: 'special-price' },
            image: {
                src: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80',
                alt: 'Clarity Pro 32-inch 4K QD-OLED Studio Monitor'
            },
            brand: 'ViewMaster Tech',
            stock: {
                statusClass: 'in-stock',
                text: 'In Stock'
            },
            title: 'Clarity Pro 32" 4K UHD 240Hz 0.03ms QD-OLED Studio Gaming Monitor',
            link: 'product-details.html?id=prod-4',
            specs: ['3840 x 2160', '240Hz OLED', '0.03ms GtG', '90W USB-C'],
            rating: {
                stars: '★★★★★',
                text: '4.9 (86 reviews)'
            },
            price: {
                current: '$849.00',
                original: '$999.00'
            }
        },
        {
            id: 'prod-33',
            badge: { text: '-20% OFF', type: 'discount' },
            image: {
                src: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
                alt: 'Apex Pro CNC Aluminum Mechanical Keyboard'
            },
            brand: 'Keychronix',
            stock: {
                statusClass: 'in-stock',
                text: 'In Stock'
            },
            title: 'Apex Pro Solid CNC Aluminum Gasket Wireless Keyboard',
            link: 'product-details.html?id=prod-1',
            specs: ['Gasket Mount', 'Hot-Swap MX', '2.4GHz / BT 5.3', 'RGB Backlit'],
            rating: {
                stars: '★★★★★',
                text: '4.9 (128 reviews)'
            },
            price: {
                current: '$183.20',
                original: '$229.00'
            }
        },
        {
            id: 'prod-8',
            badge: { text: 'TRENDING NOW', type: 'trending' },
            image: {
                src: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80',
                alt: 'Aerox Ultralight Wireless Gaming Mouse'
            },
            brand: 'AeroTech',
            stock: {
                statusClass: 'in-stock',
                text: 'In Stock'
            },
            title: 'Aerox 59g Ultra-Lightweight 26K DPI Optical Switch Mouse',
            link: 'product-details.html?id=prod-8',
            specs: ['59g Weight', '26K PixArt Sensor', '90M Click Optical', '80h Battery'],
            rating: {
                stars: '★★★★★',
                text: '4.7 (164 reviews)'
            },
            price: {
                current: '$79.00',
                original: '$99.00'
            }
        },
        {
            id: 'prod-9',
            badge: { text: 'FREE SHIPPING', type: 'shipping' },
            image: {
                src: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=800&auto=format&fit=crop&q=80',
                alt: 'Corsair Dominator Titanium 64GB DDR5 RAM Kit'
            },
            brand: 'Corsair Memory',
            stock: {
                statusClass: 'in-stock',
                text: 'In Stock'
            },
            title: 'Corsair Dominator Titanium 64GB (2x32GB) DDR5 7200MHz CL34',
            link: 'product-details.html?id=prod-9',
            specs: ['64GB (2x32GB)', '7200 MT/s', 'CL34 Latency', 'XMP & EXPO'],
            rating: {
                stars: '★★★★★',
                text: '4.9 (78 reviews)'
            },
            price: {
                current: '$249.00',
                original: '$289.00'
            }
        },
        {
            id: 'prod-10',
            badge: { text: 'TOP RATED', type: 'toprated' },
            image: {
                src: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
                alt: 'ASUS ROG Thor 1000W ATX 3.1 Power Supply'
            },
            brand: 'ASUS ROG',
            stock: {
                statusClass: 'in-stock',
                text: 'In Stock'
            },
            title: 'ASUS ROG Thor 1000W Platinum II ATX 3.1 Modular Power Supply',
            link: 'product-details.html?id=prod-10',
            specs: ['1000 Watts', '80+ Platinum', 'PCIe Gen5 12V-2x6', 'OLED Power Meter'],
            rating: {
                stars: '★★★★★',
                text: '4.8 (64 reviews)'
            },
            price: {
                current: '$329.00',
                original: '$369.00'
            }
        },
        {
            id: 'prod-11',
            badge: { text: 'DEAL OF THE DAY', type: 'deal' },
            image: {
                src: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&auto=format&fit=crop&q=80',
                alt: 'NZXT Kraken Elite 360 RGB AIO Liquid CPU Cooler'
            },
            brand: 'NZXT',
            stock: {
                statusClass: 'in-stock',
                text: 'In Stock'
            },
            title: 'NZXT Kraken Elite 360 RGB 360mm AIO Liquid Cooler with LCD Display',
            link: 'product-details.html?id=prod-11',
            specs: ['360mm Radiator', '2.36" LCD Screen', 'AM5 / LGA1851', 'PWM F120 Core'],
            rating: {
                stars: '★★★★★',
                text: '4.9 (112 reviews)'
            },
            price: {
                current: '$279.00',
                original: '$309.00'
            }
        },
        {
            id: 'prod-32',
            badge: { text: 'LOW STOCK', type: 'stock' },
            image: {
                src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
                alt: 'Nova ANC Spatial Audio Headset'
            },
            brand: 'Acoustix',
            stock: {
                statusClass: 'in-stock',
                text: 'In Stock'
            },
            title: 'Nova ANC Spatial Audio 2.4GHz Lossless Gaming Headset',
            link: 'product-details.html?id=prod-2',
            specs: ['40mm Beryllium', 'Hybrid ANC', '2.4GHz + BT 5.3', '45h Battery'],
            rating: {
                stars: '★★★★★',
                text: '4.8 (94 reviews)'
            },
            price: {
                current: '$279.00',
                original: '$329.00'
            }
        },
        {
            id: 'prod-36',
            badge: { text: 'BEST SELLER', type: 'bestseller' },
            image: {
                src: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80',
                alt: 'ErgoFlow MagSpeed Wireless Mouse'
            },
            brand: 'LogiTech',
            stock: {
                statusClass: 'low-stock',
                text: 'Only 4 left'
            },
            title: 'ErgoFlow 8,000 DPI MagSpeed Darkfield Ergonomic Mouse',
            link: 'product-details.html?id=prod-3',
            specs: ['8,000 DPI Glass', 'MagSpeed Wheel', 'Multi-Device Flow', 'USB-C Quick'],
            rating: {
                stars: '★★★★★',
                text: '4.9 (210 reviews)'
            },
            price: {
                current: '$99.00',
                original: '$119.00'
            }
        },
        {
            id: 'prod-7',
            badge: null,
            image: {
                src: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80',
                alt: 'Custom Aviator USB-C Fast Charge Cable'
            },
            brand: 'LUMEN Craft',
            stock: {
                statusClass: 'in-stock',
                text: 'In Stock'
            },
            title: 'Custom Double-Sleeved GX16 Aviator USB-C Braided Fast Charge Cable',
            link: 'product-details.html?id=prod-7',
            specs: ['GX16 Metal Quick', 'PET Double Sleeve', '6-Inch Coiled', 'Gold USB-C'],
            rating: {
                stars: '★★★★★',
                text: '4.9 (310 reviews)'
            },
            price: {
                current: '$34.00',
                original: '$42.00'
            }
        }
    ];

    const recommendedComponents = [
        {
            id: 'prod-8',
            image: {
                src: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80',
                alt: 'Aerox Gaming Mouse'
            },
            brand: 'AeroTech',
            title: 'Aerox 59g Ultralight 26K DPI Wireless Mouse',
            link: 'product-details.html?id=prod-8',
            rating: {
                stars: '★★★★★',
                text: '4.7 (164)'
            },
            price: {
                current: '$79.00'
            }
        },
        {
            id: 'prod-6',
            image: {
                src: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80',
                alt: 'Merino Wool Desk Mat'
            },
            brand: 'NordicCraft',
            title: 'Merino Wool Acoustic XXL Desk Pad (900x400)',
            link: 'product-details.html?id=prod-6',
            rating: {
                stars: '★★★★★',
                text: '4.8 (220)'
            },
            price: {
                current: '$45.00'
            }
        },
        {
            id: 'prod-1',
            image: {
                src: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
                alt: 'Apex Pro Keyboard'
            },
            brand: 'Keychronix',
            title: 'Apex Pro Aluminum Wireless Keyboard',
            link: 'product-details.html?id=prod-1',
            rating: {
                stars: '★★★★★',
                text: '4.9 (128)'
            },
            price: {
                current: '$183.20'
            }
        },
        {
            id: 'prod-4',
            image: {
                src: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80',
                alt: 'Clarity 27 4K Studio Display'
            },
            brand: 'ViewMaster',
            title: 'Clarity 27" 4K UHD 90W USB-C Display',
            link: 'product-details.html?id=prod-4',
            rating: {
                stars: '★★★★★',
                text: '4.9 (86)'
            },
            price: {
                current: '$549.00'
            }
        }
    ];

    const storeGuarantees = [
        {
            id: 'guarantee-1',
            icon: '🛡️',
            title: '100% Genuine Hardware',
            description: 'Authorized retailer direct from manufacturers'
        },
        {
            id: 'guarantee-2',
            icon: '📜',
            title: 'Manufacturer Warranty',
            description: 'Full brand warranty on every part'
        },
        {
            id: 'guarantee-3',
            icon: '🚚',
            title: 'Fast Insured Shipping',
            description: 'Anti-static boxed with signature required'
        },
        {
            id: 'guarantee-4',
            icon: '🔄',
            title: '30-Day Easy Returns',
            description: 'No hassle refund & exchange policy'
        }
    ];

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadHomepageProducts = async () => {
            const result = await getShoppageProducts();

            if (!result.success) {
                console.log(result.error);
                return;
            }

            setProducts(result.products);
        };

        loadHomepageProducts();
    }, []);

    return (
        <main>
            {/* <ShopSearchBox /> */}
            {/* <ShopQuickCategory /> */}

            <section className="catalog-main-section">
                <div className="container">
                    <div className="catalog-layout">
                        <ShopSidebar />

                        <div className="catalog-content-col">
                            {/* <ShopCatalogToolbar /> */}

                            <div className="catalog-product-grid" id="catalog-products-container">
                                {products.map((item) => (
                                    <ProductCard key={item.id} productId={item.it} productData={item} block="shop" />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Shop;