import React from 'react';
import BuildPCOption from '../BuildPCOption/BuildPCOption';

const BuildPCStage = ({ stage }) => {
    return (
        <div className="build-stage-card" id={stage.id}>
            <div className="build-stage-header">
                <div className="build-stage-title-wrap">
                    <span className="build-stage-num">{stage.stepNumber}</span>
                    <div>
                        <h3 className="build-stage-name">{stage.title}</h3>
                        <small className="build-stage-hint">{stage.hint}</small>
                    </div>
                </div>
                <div className="build-stage-header-right">
                    <span className="build-stage-avail-count">{stage.availableCount}</span>
                    <span className={`build-stage-status ${stage.status.isSelected ? 'selected' : ''}`} id={stage.status.id}>
                        {stage.status.text}
                    </span>
                </div>
            </div>

            {stage.filters !== null && (
                <div className="build-filter-toolbar">
                    <div className="build-filter-search">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                        </svg>
                        <input type="search" className="build-search-input" placeholder={stage.filters.searchPlaceholder} data-stage="cpu" />
                    </div>
                    <div className="build-filter-pills">
                        {stage.filters.pills.map((pill, idx) => (
                            <button
                                key={idx}
                                className={`build-pill ${pill.isActive ? 'active' : ''}`}
                                data-filter-group={pill.group}
                                data-filter={pill.value}
                            >
                                {pill.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="build-components-grid" id={`grid-${stage.components.category}`}>
                {stage.components.map((opt) => (
                    <BuildPCOption key={opt.id} opt={opt} />
                ))}
            </div>
        </div>
    );
};

export default BuildPCStage;