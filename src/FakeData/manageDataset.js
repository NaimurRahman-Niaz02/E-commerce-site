import productData from './productData.json';
import userData from './userData.json'

export const getProductDataById = (id) => {
    return productData.find(item => item.id === id);
};

export const getProductsByRange = (startIndex, endIndex) => {
    return productData.slice(startIndex, endIndex);
};

export const getProductsByPriceRange = (minPrice, maxPrice) => {
    return productData.filter(item => item.price >= minPrice && item.price <= maxPrice);
};

export const getRandomProducts = (n) => {
    const shuffled = [...productData];
    
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.slice(0, n);
};

export const getAllProductData = () => {
    return productData;
};

export const getUserDataById = (id) => {
    return userData.find(item => item.id === id);
};

export const addNewUser = (userData) => {
    
}