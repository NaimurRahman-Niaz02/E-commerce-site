import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import AdminPageHeader from '../shared/AdminPageHeader';
import LoadingSpinner from '../shared/LoadingSpinner';
import { useAdminToast } from '../Layout/AdminLayout';
import {
    getAdminProductById,
    createAdminProduct,
    updateAdminProduct,
    getAdminCategories,
    BACKEND_ROOT
} from '../../../api/apiManager';
import './Products.css';

const DEFAULT_CATEGORIES = [
    'PC Components',
    'Desktop Computers',
    'Laptops & Notebooks',
    'Monitors',
    'Storage & Backup',
    'Networking',
    'Printers & Office',
    'Accessories'
];

const ProductForm = ({ mode = 'create' }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { showToast } = useAdminToast();

    const [loading, setLoading] = useState(mode === 'edit');
    const [submitting, setSubmitting] = useState(false);
    const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
    const [error, setError] = useState(null);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        id: '',
        sku: '',
        brand: 'LUMEN',
        category: 'PC Components',
        currentPrice: '',
        oldPrice: '',
        discount: '',
        stockQuantity: '25',
        stockStatus: 'In Stock',
        packageWeight: '1.2',
        featured: false,
        mainImage: '/images/banners/banner-1.jpg',
        badgeText: 'NEW',
        badgeType: 'accent',
        cardSpecs: 'PCIe 5.0, High Bandwidth, Gaming Ready',
        shortDescription: ''
    });

    // Load available categories
    useEffect(() => {
        const loadCategories = async () => {
            try {
                const res = await getAdminCategories();
                if (res.success && res.categories.length > 0) {
                    setCategories(res.categories.map((c) => c.name));
                }
            } catch (e) {
                // Keep default categories
            }
        };
        loadCategories();
    }, []);

    // Load existing product if editing
    useEffect(() => {
        if (mode === 'edit' && id) {
            const loadProduct = async () => {
                setLoading(true);
                try {
                    const res = await getAdminProductById(id);
                    if (res.success && res.product) {
                        const p = res.product;
                        const pricing = p.pricing || {};
                        const stock = p.stock || {};
                        const media = p.media || {};
                        const specs = p.specifications || {};
                        const badge = p.badge || {};

                        setFormData({
                            name: p.name || '',
                            id: p.id || '',
                            sku: p.sku || p.id || '',
                            brand: p.brand || 'LUMEN',
                            category: p.category || 'PC Components',
                            currentPrice: pricing.current !== undefined ? String(pricing.current) : '',
                            oldPrice: pricing.old ? String(pricing.old) : '',
                            discount: pricing.discount ? String(pricing.discount) : '',
                            stockQuantity: stock.quantity !== undefined ? String(stock.quantity) : '25',
                            stockStatus: stock.status || 'In Stock',
                            packageWeight: p.shipping?.weight ? String(p.shipping.weight) : '1.2',
                            featured: Boolean(p.featured),
                            mainImage: media.mainImage || p.mainImage || '',
                            badgeText: badge.text || '',
                            badgeType: badge.type || 'accent',
                            cardSpecs: Array.isArray(specs.cardSpecs) ? specs.cardSpecs.join(', ') : '',
                            shortDescription: p.description?.short || ''
                        });
                    } else {
                        setError('Product record could not be loaded.');
                    }
                } catch (e) {
                    setError('Connection error loading product.');
                } finally {
                    setLoading(false);
                }
            };
            loadProduct();
        }
    }, [mode, id]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (!formData.name.trim()) {
            setError('Product Name is required.');
            return;
        }
        if (!formData.currentPrice || isNaN(Number(formData.currentPrice))) {
            setError('Valid retail price is required.');
            return;
        }

        setSubmitting(true);

        const payload = {
            name: formData.name.trim(),
            id: formData.id.trim() || undefined,
            sku: formData.sku.trim() || undefined,
            brand: formData.brand.trim() || 'LUMEN',
            category: formData.category,
            currentPrice: parseFloat(formData.currentPrice),
            oldPrice: formData.oldPrice ? parseFloat(formData.oldPrice) : null,
            discount: formData.discount ? parseInt(formData.discount, 10) : 0,
            stockQuantity: parseInt(formData.stockQuantity, 10) || 0,
            stockStatus: formData.stockStatus,
            packageWeight: parseFloat(formData.packageWeight) || 1.2,
            featured: formData.featured,
            mainImage: formData.mainImage.trim() || '/images/banners/banner-1.jpg',
            badgeText: formData.badgeText.trim() || undefined,
            badgeType: formData.badgeType,
            cardSpecs: formData.cardSpecs.split(',').map((s) => s.trim()).filter(Boolean),
            shortDescription: formData.shortDescription.trim()
        };

        try {
            let res;
            if (mode === 'edit') {
                res = await updateAdminProduct(id, payload);
            } else {
                res = await createAdminProduct(payload);
            }

            if (res.success) {
                showToast({
                    title: mode === 'edit' ? 'Product Updated' : 'Product Created',
                    message: `${payload.name} saved to hardware catalog.`,
                    type: 'success'
                });
                navigate('/admin/products');
            } else {
                setError(res.error || 'Failed to save product record.');
            }
        } catch (err) {
            setError('Network error saving product.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <LoadingSpinner message="Retrieving hardware product specifications..." />;
    }

    const previewImg = formData.mainImage.startsWith('http')
        ? formData.mainImage
        : `${BACKEND_ROOT}${formData.mainImage.replace(/^\//, '')}`;

    return (
        <div className="admin-product-form-view">
            <AdminPageHeader
                title={mode === 'edit' ? `Edit Product: ${formData.name || id}` : 'Create New Catalog Product'}
                subtitle="Configure multi-attribute computer hardware, pricing, specifications, and warehouse stock."
                actions={
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <Link to="/admin/products" className="admin-btn admin-btn-outline">
                            Cancel
                        </Link>
                        <button
                            type="button"
                            className="admin-btn admin-btn-primary"
                            onClick={handleSubmit}
                            disabled={submitting}
                        >
                            {submitting ? 'Saving Hardware...' : mode === 'edit' ? 'Update Product' : 'Publish Product'}
                        </button>
                    </div>
                }
            />

            {error && (
                <div style={{ padding: '12px 16px', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: '8px', marginBottom: '20px', fontWeight: 600, fontSize: '0.875rem' }}>
                    ⚠ {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="product-form-grid">
                    {/* Left: Main Form Fields */}
                    <div>
                        {/* 1. Basic Information */}
                        <div className="admin-card">
                            <div className="admin-card-header">
                                <h3 className="admin-card-title">1. Basic Hardware Information</h3>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div className="admin-form-group">
                                    <label className="admin-form-label" htmlFor="f-name">
                                        Product Full Name <span className="required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="f-name"
                                        name="name"
                                        className="admin-input"
                                        placeholder="e.g. ASUS ROG Strix GeForce RTX 5080 OC 16GB GDDR7"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div className="admin-form-group">
                                        <label className="admin-form-label" htmlFor="f-brand">
                                            Manufacturer / Brand
                                        </label>
                                        <input
                                            type="text"
                                            id="f-brand"
                                            name="brand"
                                            className="admin-input"
                                            placeholder="e.g. ASUS, AMD, Intel, Corsair"
                                            value={formData.brand}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="admin-form-group">
                                        <label className="admin-form-label" htmlFor="f-category">
                                            Hardware Category <span className="required">*</span>
                                        </label>
                                        <select
                                            id="f-category"
                                            name="category"
                                            className="admin-select"
                                            style={{ width: '100%', padding: '10px 14px' }}
                                            value={formData.category}
                                            onChange={handleChange}
                                            required
                                        >
                                            {categories.map((cat) => (
                                                <option key={cat} value={cat}>
                                                    {cat}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="admin-form-group">
                                    <label className="admin-form-label" htmlFor="f-id">
                                        Custom Product SKU / ID
                                    </label>
                                    <input
                                        type="text"
                                        id="f-id"
                                        name="id"
                                        className="admin-input"
                                        placeholder="e.g. comp-gpu-009 (Leave blank to auto-generate)"
                                        value={formData.id}
                                        onChange={handleChange}
                                        disabled={mode === 'edit'}
                                    />
                                    <span className="admin-form-hint">
                                        {mode === 'edit' ? 'Product ID cannot be changed once created.' : 'Unique identifier for store routing and inventory tracking.'}
                                    </span>
                                </div>

                                <div className="admin-form-group" style={{ marginBottom: 0 }}>
                                    <label className="admin-form-label" htmlFor="f-desc">
                                        Short Description
                                    </label>
                                    <textarea
                                        id="f-desc"
                                        name="shortDescription"
                                        className="admin-textarea"
                                        placeholder="Key features, thermal architecture, power requirements..."
                                        value={formData.shortDescription}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* 2. Pricing & Warehouse Inventory */}
                        <div className="admin-card">
                            <div className="admin-card-header">
                                <h3 className="admin-card-title">2. Pricing & Inventory Controls</h3>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                                    <div className="admin-form-group">
                                        <label className="admin-form-label" htmlFor="f-price">
                                            Retail Price ($) <span className="required">*</span>
                                        </label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            id="f-price"
                                            name="currentPrice"
                                            className="admin-input"
                                            placeholder="1299.99"
                                            value={formData.currentPrice}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="admin-form-group">
                                        <label className="admin-form-label" htmlFor="f-oldprice">
                                            Compare-At / List Price ($)
                                        </label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            id="f-oldprice"
                                            name="oldPrice"
                                            className="admin-input"
                                            placeholder="1449.99"
                                            value={formData.oldPrice}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="admin-form-group">
                                        <label className="admin-form-label" htmlFor="f-discount">
                                            Discount Percentage (%)
                                        </label>
                                        <input
                                            type="number"
                                            id="f-discount"
                                            name="discount"
                                            className="admin-input"
                                            placeholder="10"
                                            value={formData.discount}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="admin-form-group" style={{ marginBottom: 0 }}>
                                    <label className="admin-form-label" htmlFor="f-stock">
                                        Warehouse Physical Stock Quantity <span className="required">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        id="f-stock"
                                        name="stockQuantity"
                                        className="admin-input"
                                        placeholder="25"
                                        value={formData.stockQuantity}
                                        onChange={handleChange}
                                        required
                                    />
                                    <span className="admin-form-hint">
                                        Units on hand. Setting to 0 will automatically mark the item as Out of Stock.
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* 3. Media & Technical Highlights */}
                        <div className="admin-card">
                            <div className="admin-card-header">
                                <h3 className="admin-card-title">3. Media & Key Specifications</h3>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div className="admin-form-group">
                                    <label className="admin-form-label" htmlFor="f-img">
                                        Main Product Image URL / Path
                                    </label>
                                    <input
                                        type="text"
                                        id="f-img"
                                        name="mainImage"
                                        className="admin-input"
                                        placeholder="/images/banners/banner-1.jpg or https://..."
                                        value={formData.mainImage}
                                        onChange={handleChange}
                                    />
                                    <span className="admin-form-hint">
                                        Provide a relative path (e.g. /images/...) or external HTTPS image URL.
                                    </span>
                                </div>

                                <div className="admin-form-group" style={{ marginBottom: 0 }}>
                                    <label className="admin-form-label" htmlFor="f-specs">
                                        Card Specification Badges (Comma-separated)
                                    </label>
                                    <input
                                        type="text"
                                        id="f-specs"
                                        name="cardSpecs"
                                        className="admin-input"
                                        placeholder="16GB GDDR7, PCIe 5.0, 2.65 GHz Boost Clock"
                                        value={formData.cardSpecs}
                                        onChange={handleChange}
                                    />
                                    <span className="admin-form-hint">
                                        Highlighted attributes displayed on product cards and catalog grids.
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* 4. Search Engine Optimization (SEO Preview) */}
                        <div className="admin-card">
                            <div className="admin-card-header">
                                <h3 className="admin-card-title">4. Search Engine Listing (SEO Preview)</h3>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div style={{
                                    padding: '16px',
                                    backgroundColor: '#f8fafc',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px'
                                }}>
                                    <div style={{ color: '#1a0dab', fontSize: '1.05rem', fontWeight: 600, marginBottom: '3px' }}>
                                        {formData.name || 'Hardware Product'} — LUMEN Hardware
                                    </div>
                                    <div style={{ color: '#006621', fontSize: '0.8rem', marginBottom: '6px', fontFamily: 'monospace' }}>
                                        https://lumenhardware.com/product-details/{formData.id || 'comp-item'}
                                    </div>
                                    <div style={{ color: '#4d5156', fontSize: '0.825rem', lineHeight: 1.45 }}>
                                        {formData.shortDescription || 'Engineered for high-performance computing, thermal headroom, and maximum stability across intense creator and gaming workloads.'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Promotion Badges & Live Card Preview */}
                    <div>
                        {/* Publishing & Warehouse Controls */}
                        <div className="admin-card">
                            <div className="admin-card-header">
                                <h3 className="admin-card-title">Publishing & Stock Attributes</h3>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div className="admin-form-group">
                                    <label className="admin-form-label" htmlFor="f-stockstatus">
                                        Stock Status
                                    </label>
                                    <select
                                        id="f-stockstatus"
                                        name="stockStatus"
                                        className="admin-select"
                                        style={{ width: '100%', padding: '10px 14px' }}
                                        value={formData.stockStatus}
                                        onChange={handleChange}
                                    >
                                        <option value="In Stock">In Stock (Active in Store)</option>
                                        <option value="Low Stock">Low Stock Warning</option>
                                        <option value="Out of Stock">Out of Stock (Depleted)</option>
                                    </select>
                                </div>

                                <div className="admin-form-group">
                                    <label className="admin-form-label" htmlFor="f-sku">
                                        SKU (Stock Keeping Unit)
                                    </label>
                                    <input
                                        type="text"
                                        id="f-sku"
                                        name="sku"
                                        className="admin-input"
                                        placeholder="e.g. KCX-APX-87W"
                                        value={formData.sku}
                                        onChange={handleChange}
                                        style={{ fontFamily: 'monospace' }}
                                    />
                                </div>

                                <div className="admin-form-group">
                                    <label className="admin-form-label" htmlFor="f-weight">
                                        Package Weight (kg)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        id="f-weight"
                                        name="packageWeight"
                                        className="admin-input"
                                        placeholder="1.2"
                                        value={formData.packageWeight}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div style={{ paddingTop: '8px' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500 }}>
                                        <input
                                            type="checkbox"
                                            name="featured"
                                            checked={formData.featured}
                                            onChange={handleChange}
                                            style={{ width: '16px', height: '16px' }}
                                        />
                                        <span>Feature on Homepage Spotlight</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div className="admin-card">
                            <div className="admin-card-header">
                                <h3 className="admin-card-title">Badges & Merchandising</h3>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div className="admin-form-group">
                                    <label className="admin-form-label" htmlFor="f-badgetext">
                                        Badge Label (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        id="f-badgetext"
                                        name="badgeText"
                                        className="admin-input"
                                        placeholder="e.g. HOT, NEW, -15% OFF"
                                        value={formData.badgeText}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="admin-form-group" style={{ marginBottom: 0 }}>
                                    <label className="admin-form-label" htmlFor="f-badgetype">
                                        Badge Theme
                                    </label>
                                    <select
                                        id="f-badgetype"
                                        name="badgeType"
                                        className="admin-select"
                                        style={{ width: '100%', padding: '10px 14px' }}
                                        value={formData.badgeType}
                                        onChange={handleChange}
                                    >
                                        <option value="accent">Indigo (Accent / Hot)</option>
                                        <option value="success">Green (New / In Stock)</option>
                                        <option value="warning">Orange (Limited / Promo)</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Live Customer Storefront Preview Card */}
                        <div className="admin-card">
                            <div className="admin-card-header">
                                <h3 className="admin-card-title">Live Storefront Card Preview</h3>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div className="form-preview-card">
                                    <div style={{ position: 'relative' }}>
                                        <img
                                            src={previewImg}
                                            alt="Preview"
                                            className="form-preview-img"
                                            onError={(e) => {
                                                e.target.src = 'https://placehold.co/400x300?text=Hardware+Preview';
                                            }}
                                        />
                                        {formData.badgeText && (
                                            <span
                                                className={`admin-status-badge ${formData.badgeType || 'accent'}`}
                                                style={{ position: 'absolute', top: '10px', left: '10px' }}
                                            >
                                                {formData.badgeText}
                                            </span>
                                        )}
                                    </div>
                                    <div className="form-preview-body">
                                        <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>
                                            {formData.brand || 'LUMEN'} &bull; {formData.category}
                                        </div>
                                        <div className="form-preview-title">
                                            {formData.name || 'Product Title'}
                                        </div>
                                        <div className="form-preview-pricing">
                                            <span className="form-preview-current-price">
                                                ${parseFloat(formData.currentPrice || 0).toFixed(2)}
                                            </span>
                                            {formData.oldPrice && (
                                                <span className="form-preview-old-price">
                                                    ${parseFloat(formData.oldPrice).toFixed(2)}
                                                </span>
                                            )}
                                        </div>
                                        {formData.cardSpecs && (
                                            <div className="form-specs-chips">
                                                {formData.cardSpecs.split(',').slice(0, 3).map((spec, i) => (
                                                    <span key={i} className="form-spec-chip">
                                                        {spec.trim()}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default ProductForm;
