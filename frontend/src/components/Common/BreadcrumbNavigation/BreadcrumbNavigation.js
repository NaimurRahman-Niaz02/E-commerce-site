import React from 'react';

const BreadcrumbNavigation = ({ path }) => {
    const pathLenght = path.length;

    return (
        <div className="catalog-breadcrumb-wrapper">
            <div className="container">
                <nav className="catalog-breadcrumb" aria-label="Breadcrumb">
                    <ol>
                        {path.map((page, index) => (
                            <React.Fragment key={index}>
                                <li><a href="../index.html">{page}</a></li>
                                {index !== pathLenght - 1 && <li className="catalog-sep">/</li>}
                            </React.Fragment>
                        ))}
                    </ol>
                </nav>
            </div>
        </div>
    );
};

export default BreadcrumbNavigation;
