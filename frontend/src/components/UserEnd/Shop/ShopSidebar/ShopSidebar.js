import React from 'react';
import './ShopSidebar.css';

const ShopSidebar = () => {
    const filterCategories = [
        { value: 'all', label: 'All Components & Peripherals', count: 1248, isChecked: false },
        { value: 'graphics-cards', label: 'Graphics Cards (GPUs)', count: 124, isChecked: true },
        { value: 'processors', label: 'Processors (CPUs)', count: 98, isChecked: false },
        { value: 'motherboards', label: 'Motherboards (Z890, X870)', count: 86, isChecked: false },
        { value: 'memory', label: 'Memory (DDR5 & DDR4)', count: 72, isChecked: false },
        { value: 'storage', label: 'Storage (PCIe Gen5 NVMe)', count: 110, isChecked: false },
        { value: 'cooling', label: 'Cooling & AIO Radiators', count: 64, isChecked: false },
        { value: 'displays', label: 'Gaming & Studio Monitors', count: 82, isChecked: false },
        { value: 'keyboards', label: 'Mechanical Keyboards', count: 142, isChecked: false }
    ];

    const filterBrands = [
        { value: 'NVIDIA', label: 'NVIDIA', count: 148, isChecked: true },
        { value: 'AMD', label: 'AMD', count: 132, isChecked: false },
        { value: 'Intel', label: 'Intel', count: 95, isChecked: false },
        { value: 'ASUS ROG', label: 'ASUS ROG', count: 114, isChecked: true },
        { value: 'MSI', label: 'MSI', count: 88, isChecked: false },
        { value: 'Corsair', label: 'Corsair', count: 76, isChecked: false },
        { value: 'Samsung', label: 'Samsung', count: 62, isChecked: false },
        { value: 'Logitech', label: 'Logitech G', count: 84, isChecked: false },
        { value: 'Keychronix', label: 'Keychronix', count: 45, isChecked: false }
    ];

    const filterAvailability = [
        { value: 'in-stock', label: '● In Stock (Warehouse Ready)', count: 1180, isChecked: true, statusClass: 'in-stock' },
        { value: 'low-stock', label: '● Low Stock (< 10 left)', count: 42, isChecked: false, statusClass: 'low-stock' },
        { value: 'preorder', label: '● Pre-Order Next Batch', count: 26, isChecked: false, statusClass: 'preorder' }
    ];

    const filterCustomerRatings = [
        { value: '4.8', stars: '★★★★★', label: '4.8 & Above', count: 512 },
        { value: '4.5', stars: '★★★★☆', label: '4.5 & Above', count: 890 },
        { value: '4.0', stars: '★★★★☆', label: '4.0 & Above', count: 1150 }
    ];

    const filterTechnicalSpecs = [
        { value: '16gb-vram', label: '16GB+ GDDR7/GDDR6X VRAM', count: 68, isChecked: false },
        { value: 'am5-socket', label: 'Socket AM5 (Ryzen 9000/7000)', count: 54, isChecked: false },
        { value: 'pcie5-interface', label: 'PCIe Gen5 Interface', count: 92, isChecked: false },
        { value: 'atx31-ready', label: 'ATX 3.1 & 12V-2x6 Cable', count: 41, isChecked: false }
    ];

    const filterPromotions = [
        { value: 'on-sale', label: 'On Sale & Rebates', count: 218, isChecked: false },
        { value: '20-off', label: '20% Off or More', count: 64, isChecked: false },
        { value: 'free-bundle', label: 'Free Game/Item Bundle', count: 32, isChecked: false }
    ];

    return (
        <aside className="catalog-filter-sidebar" id="catalog-filter-sidebar">
            <div className="catalog-sidebar-header">
                <h3 className="catalog-sidebar-title">Filters</h3>
                <button className="catalog-clear-link" id="catalog-clear-filters-btn">Clear All</button>
            </div>

            {/* Filter Groups are preserved for future filter activation */}
        </aside>
    );
};

export default ShopSidebar;