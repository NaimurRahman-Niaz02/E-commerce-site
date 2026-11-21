import React from 'react';
import './shared.css';

const EmptyState = ({ icon: Icon, title = 'No records found', description, action }) => {
    return (
        <div className="admin-empty-state">
            {Icon && (
                <div className="admin-empty-icon">
                    <Icon size={28} />
                </div>
            )}
            <h4 className="admin-empty-title">{title}</h4>
            {description && <p className="admin-empty-desc">{description}</p>}
            {action && <div>{action}</div>}
        </div>
    );
};

export default EmptyState;
