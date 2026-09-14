const API_BASE_URL = 'http://localhost:5000/api';
export const BACKEND_ROOT = 'http://localhost:5000/'


// =========================================================
// GENERIC API REQUEST
// =========================================================
const request = async ( endpoint, options = {} ) => {

    try {

        const response = await fetch( `${API_BASE_URL}${endpoint}`, {
                headers: {
                    'Content-Type': 'application/json',
                    ...(options.headers || {})
                },
                ...options
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                data: null,
                error: data.message || 'Request failed'
            };
        }

        return {
            success: true,
            data,
            error: null
        };

    } catch (error) {
        console.error('API request failed:', error);

        return {
            success: false,
            data: null,
            error: 'Unable to connect to the server'
        };
    }
};

// =========================================================
// CREATE NEW USER
// =========================================================

export const createNewUser = async (userData) => {

    const result = await request( '/users', {
            method: 'POST',
            body: JSON.stringify(userData)
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


// =========================================================
// SITE DATA
// =========================================================

export const getAuthBanners = async () => {

    const result = await request(
        '/site-data/auth-banners'
    );

    if (!result.success) {
        return {
            success: false,
            authBanners: [],
            error: result.error
        };
    }

    return {
        success: true,
        authBanners: result.data.authBanners || [],
        error: null
    };
};



// =========================================================
// PRODUCT
// =========================================================

export const getProductDataById = async (id) => {

    const result = await request(
        `/products/${id}`
    );

    return {
        success: result.success,
        product: result.data,
        error: result.error
    };
};



export const getHomepageProducts = async () => {

    const result = await request(
        '/homepage/products'
    );

    console.log('homepage products result ', result);

    return {
        success: result.success,
        products: result.data?.products || {
            group1: [],
            group2: []
        },
        bestSellers: result.data?.bestSellers || [],
        topRated: result.data?.topRated || [],
        error: result.error
    };
};


// =========================================================
// USER
// =========================================================

export const getUserData = async (userId) => {

    const result = await request(
        `/users/${userId}`
    );

    return {
        success: result.success,
        user: result.data,
        error: result.error
    };
};


// =========================================================
// WISHLIST
// =========================================================

export const getWishListByUser = async (userId) => {

    const result = await request(
        `/users/${userId}/wishlist`
    );

    return {
        success: result.success,
        wishList: result.data?.wishlist || [],
        error: result.error
    };
};


export const checkWishlistCartStatus = async (
    userId,
    productId
) => {

    const result = await request(
        `/users/${userId}`
    );

    if (!result.success) {

        return {
            success: false,
            wishlistStatus: false,
            cartStatus: false,
            cartData: null,
            error: result.error
        };
    }

    const user = result.data;

    const wishlistStatus =
        (user.wishlist || []).includes(productId);

    const cartData =
        (user.cartList || []).find(
            item => item.id === productId
        ) || null;

    return {
        success: true,
        wishlistStatus,
        cartStatus: cartData !== null,
        cartData,
        error: null
    };
};


export const addProductToWishlist = async (
    userId,
    productId
) => {

    const result = await request(
        `/users/${userId}/wishlist`,
        {
            method: 'POST',
            body: JSON.stringify({
                productId
            })
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


export const removeProductFromWishlist = async (
    userId,
    productId
) => {

    const result = await request(
        `/users/${userId}/wishlist/${productId}`,
        {
            method: 'DELETE'
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


export const clearWishlist = async (
    userId
) => {

    const result = await request(
        `/users/${userId}/wishlist`,
        {
            method: 'DELETE'
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


export const moveWishlistToCart = async (
    userId
) => {

    const result = await request(
        `/users/${userId}/wishlist/move-to-cart`,
        {
            method: 'POST'
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


// =========================================================
// CART
// =========================================================

export const getCartByUser = async (
    userId
) => {

    const result = await request(
        `/users/${userId}/cart`
    );

    return {
        success: result.success,
        cartList: result.data?.cartList || [],
        error: result.error
    };
};


export const addProductToCartlist = async (
    userId,
    productId,
    quantity = 1,
    variant = []
) => {

    const result = await request(
        `/users/${userId}/cart`,
        {
            method: 'POST',

            body: JSON.stringify({
                productId,
                quantity,
                variant
            })
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


export const updateCartItemQuantity = async (
    userId,
    productId,
    quantity
) => {

    const result = await request(
        `/users/${userId}/cart/${productId}`,
        {
            method: 'PATCH',

            body: JSON.stringify({
                quantity
            })
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


export const removeProductFromCartlist = async (
    userId,
    productId
) => {

    const result = await request(
        `/users/${userId}/cart/${productId}`,
        {
            method: 'DELETE'
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


export const clearCart = async (
    userId
) => {

    const result = await request(
        `/users/${userId}/cart`,
        {
            method: 'DELETE'
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


export const moveCartItemToWishlist = async (
    userId,
    productId
) => {

    const result = await request(
        `/users/${userId}/cart/${productId}/move-to-wishlist`,
        {
            method: 'POST'
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


// =========================================================
// ADDRESSES
// =========================================================

export const getAddresses = async (
    userId
) => {

    const result = await request(
        `/users/${userId}/addresses`
    );

    return {
        success: result.success,
        addresses: result.data?.addresses || [],
        error: result.error
    };
};


export const addShippingAddress = async (
    userId,
    address
) => {

    const result = await request(
        `/users/${userId}/addresses`,
        {
            method: 'POST',
            body: JSON.stringify(address)
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        address: result.data?.address || null,
        error: result.error
    };
};


export const updateShippingAddress = async (
    userId,
    addressId,
    updatedAddress
) => {

    const result = await request(
        `/users/${userId}/addresses/${addressId}`,
        {
            method: 'PATCH',
            body: JSON.stringify(updatedAddress)
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        address: result.data?.address || null,
        error: result.error
    };
};


export const setDefaultShippingAddress = async (
    userId,
    addressId
) => {

    const result = await request(
        `/users/${userId}/addresses/${addressId}/default`,
        {
            method: 'PATCH'
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


export const deleteShippingAddress = async (
    userId,
    addressId
) => {

    const result = await request(
        `/users/${userId}/addresses/${addressId}`,
        {
            method: 'DELETE'
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


// =========================================================
// PAYMENT METHODS
// =========================================================

export const getPaymentMethods = async (
    userId
) => {

    const result = await request(
        `/users/${userId}/payment-methods`
    );

    return {
        success: result.success,
        paymentMethods:
            result.data?.paymentMethods || [],
        error: result.error
    };
};


export const addPaymentMethod = async (
    userId,
    paymentMethod
) => {

    const result = await request(
        `/users/${userId}/payment-methods`,
        {
            method: 'POST',
            body: JSON.stringify(paymentMethod)
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        paymentMethod:
            result.data?.paymentMethod || null,
        error: result.error
    };
};


export const setDefaultPaymentMethod = async (
    userId,
    paymentMethodId
) => {

    const result = await request(
        `/users/${userId}/payment-methods/${paymentMethodId}/default`,
        {
            method: 'PATCH'
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};


export const deletePaymentMethod = async (
    userId,
    paymentMethodId
) => {

    const result = await request(
        `/users/${userId}/payment-methods/${paymentMethodId}`,
        {
            method: 'DELETE'
        }
    );

    return {
        success: result.success,
        user: result.data?.user || null,
        error: result.error
    };
};

