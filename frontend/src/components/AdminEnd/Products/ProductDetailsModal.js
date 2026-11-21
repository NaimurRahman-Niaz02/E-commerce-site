import React from 'react';
import Modal from '../shared/Modal';
import StatusBadge from '../shared/StatusBadge';
import { BACKEND_ROOT } from '../../../api/apiManager';

const ProductDetailsModal = ({ isOpen, onClose, product, onEdit }) => {
    if (!product) return null;

    const pricing = product.pricing || {};
    const stock = product.stock || {};
    const media = product.media || {};
    const specs = product.specifications || {};
    const cardSpecs = specs.cardSpecs || product.cardSpecs || [];
    const reviews = product.review || {};

    const imageUrl = media.mainImage || product.mainImage || '/images/banners/banner-1.jpg';
    const displayImg = imageUrl.startsWith('http') ? imageUrl : `${BACKEND_ROOT}${imageUrl.replace(/^\//, '')}`;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={product.name || 'Hardware Specifications'}
            size="large"
            footer={
                <>
                    <button type="button" className="admin-btn admin-btn-outline" onClick={onClose}>
                        Close
                    </button>
                    {onEdit && (
                        <button
                            type="button"
                            className="admin-btn admin-btn-primary"
                            onClick={() => {
                                onClose();
                                onEdit(product.id);
                            }}
                        >
                            Edit Product Record
                        </button>
                    )}
                </>
            }
        >
            <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '24px', alignItems: 'start' }}>
                <div>
                    <img
                        src={displayImg}
                        alt={product.name}
                        style={{
                            width: '100%',
                            height: '240px',
                            objectFit: 'cover',
                            borderRadius: '8px',
                            border: '1px solid #e2e8f0',
                            backgroundColor: '#f8fafc'
                        }}
                        onError={(e) => {
                            e.target.src = 'https://placehold.co/400x300?text=Hardware+Preview';
                        }}
                    />
                    <div style={{ marginTop: '12px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        <StatusBadge status={product.stockStatus || stock.status || 'in_stock'} />
                        {product.badgeText && (
                            <span className="admin-status-badge info">{product.badgeText}</span>
                        )}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>
                            {product.brand || 'LUMEN'} &bull; {product.category}
                        </div>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', margin: '4px 0 8px' }}>
                            {product.name}
                        </h2>
                        <div style={{ fontSize: '0.8125rem', color: '#64748b', fontFamily: 'monospace' }}>
                            SKU / Catalog ID: {product.id}
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', padding: '12px 16px', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
                        <div>
                            <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'block' }}>RETAIL PRICE</span>
                            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>
                                ${Number(pricing.current || product.currentPrice || 0).toFixed(2)}
                            </span>
                        </div>
                        {(pricing.old || product.oldPrice) && (
                            <div>
                                <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'block' }}>COMPARE AT</span>
                                <span style={{ fontSize: '1.1rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                                    ${Number(pricing.old || product.oldPrice).toFixed(2)}
                                </span>
                            </div>
                        )}
                        <div>
                            <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'block' }}>STOCK ON HAND</span>
                            <span style={{ fontSize: '1.2rem', fontWeight: 600, color: '#334155' }}>
                                {stock.quantity !== undefined ? stock.quantity : (product.stockQuantity || 0)} units
                            </span>
                        </div>
                    </div>

                    {cardSpecs.length > 0 && (
                        <div>
                            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
                                Technical Highlights
                            </h4>
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                {cardSpecs.map((spec, i) => (
                                    <span key={i} className="form-spec-chip" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                                        {spec}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div>
                        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                            Customer Review Metric
                        </h4>
                        <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                            ⭐ <strong>{reviews.score || product.rating || 5.0}</strong> / 5.0 ({reviews.count || product.reviewCount || 0} customer reviews)
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default ProductDetailsModal;
