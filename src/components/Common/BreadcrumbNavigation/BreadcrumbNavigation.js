import React from 'react';

const BreadcrumbNavigation = ({ path }) => {
    const pathLenght = path.length;

    return (
        <div class="catalog-breadcrumb-wrapper">
            <div class="container">
                <nav class="catalog-breadcrumb" aria-label="Breadcrumb">
                    <ol>
                        {path.map((page, index) => (
                            <React.Fragment key={index}>
                                <li><a href="../index.html">{page}</a></li>
                                {index !== pathLenght -1 && <li class="catalog-sep">/</li>}
                            </React.Fragment>
                        ))}
                    </ol>
                </nav>
            </div>
        </div>
    );
};

export default BreadcrumbNavigation;