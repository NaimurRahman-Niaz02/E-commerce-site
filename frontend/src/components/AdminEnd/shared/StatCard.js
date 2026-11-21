import React from 'react';
import './shared.css';

const StatCard = ({ title, value, icon: Icon, subtitle, trend, trendType = 'neutral', onClick }) => {
    return (
        <div className="admin-stat-card" onClick={onClick} style={onClick ? { cursor: 'pointer' } : {}}>
            <div className="admin-stat-top">
                <span className="admin-stat-title">{title}</span>
                {Icon && (
                    <div className="admin-stat-icon-wrap">
                        <Icon size={20} />
                    </div>
                )}
            </div>
            <div className="admin-stat-value">{value}</div>
            {(subtitle || trend) && (
                <div className="admin-stat-subtitle">
                    {trend && (
                        <span style={{
                            fontWeight: 600,
                            color: trendType === 'up' ? '#10b981' : trendType === 'down' ? '#ef4444' : '#64748b'
                        }}>
                            {trendType === 'up' ? '↑ ' : trendType === 'down' ? '↓ ' : ''}{trend}
                        </span>
                    )}
                    {subtitle && <span>{subtitle}</span>}
                </div>
            )}
        </div>
    );
};

export default StatCard;
