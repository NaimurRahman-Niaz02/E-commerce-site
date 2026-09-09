import productData from './productData.json';
import userData from './userData.json'


export const getProductDataById = async (id) => {
    try {
        const url = `http://localhost:3001/productData/${id}`;

        const response = await fetch(url);

        if (!response.ok) {
            return {
                success: false,
                product: null,
                error: "Failed to fetch product"
            };
        }

        const productData = await response.json();

        return {
            success: true,
            product: productData,
            error: null
        };

    } catch (error) {
        return {
            success: false,
            product: null,
            error: "Unable to connect to the server"
        };
    }
};


export const checkWishlistCartStatus = async (userId, productId) => {
    let wishlistStatus = false
    let cartStatus = false
    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const userDataResponse = await fetch(url);
        if (!userDataResponse.ok) {
            return {
                success: false,
                wishlistStatus,
                cartStatus,
                error: "Failed to get user data"
            };
        }
        const userData = await userDataResponse.json();

        wishlistStatus = userData.wishlist.includes(productId);

        return {
            success: true,
            wishlistStatus,
            cartStatus,
            error: null
        };

    } catch (error) {
        return {
            success: false,
            wishlistStatus,
            cartStatus,
            error: "Unable to connect to the server"
        };
    }
};


export const addProductToWishlist = async (userId, productId) => {
    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const userDataResponse = await fetch(url);
        if (!userDataResponse.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to get user data"
            };
        }

        const userData = await userDataResponse.json();
        const updatedWishlist = [...userData.wishlist, productId]

        const response = await fetch(url, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },

            body: JSON.stringify({ wishlist: updatedWishlist })
        }
        );

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "product adding to wish list failed"
            };
        }

        const result = await response.json();

        return {
            success: true,
            user: result,
            error: null
        };

    } catch (error) {
        return {
            success: false,
            user: null,
            error: "Unable to connect to the server"
        };
    }
};


export const removeProductFromWishlist = async (userId, productId) => {
    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const userDataResponse = await fetch(url);
        if (!userDataResponse.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to get user data"
            };
        }

        const userData = await userDataResponse.json();
        const updatedWishlist = userData.wishlist.filter( id => (id !== productId));

        const response = await fetch(url, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },

            body: JSON.stringify({ wishlist: updatedWishlist })
        }
        );

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "product adding to wish list failed"
            };
        }

        const result = await response.json();

        return {
            success: true,
            user: result,
            error: null
        };

    } catch (error) {
        return {
            success: false,
            user: null,
            error: "Unable to connect to the server"
        };
    }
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