import React from 'react';

const BuildPCOption = ({ opt }) => {
    return (
        <div
            className={`build-part-card ${opt.isSelected ? 'selected' : ''}`}
            data-category={opt.category}
            data-id={opt.id}
            data-name={opt.dataName}
            data-price={opt.price}
            data-watts={opt.watts}
            data-socket={opt.brands}
            data-brand={opt.brand}
        >
            <div className="build-part-top">
                <span className={`badge badge-${opt.badge.type}`}>{opt.badge.text}</span>
                <span className="build-part-price">{opt.displayPrice}</span>
            </div>

            <strong className="build-part-title">{opt.title}</strong>

            <div className="build-part-chips">
                {opt.chips.map((chip, idx) => (
                    <span key={idx}>{chip}</span>
                ))}
            </div>

            <div className="build-part-bottom">
                {opt.compatibility !== null && (
                    <span className={`build-compat-pill ${opt.compatibility.isMatch ? 'match' : ''}`}>
                        {opt.compatibility.text}
                    </span>
                )}
                <button className={`btn btn-sm btn-${opt.button.type} build-select-btn`}>
                    {opt.button.text}
                </button>
            </div>
        </div>
    );
};

export default BuildPCOption;