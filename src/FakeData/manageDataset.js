import productData from './productData.json';

// Export the whole productData
export const getProductData = () => {
    return productData;
};

// Export a function to get specific data
export const getProductDataById = (id) => {
    return productData.find(item => item.id === id);
};