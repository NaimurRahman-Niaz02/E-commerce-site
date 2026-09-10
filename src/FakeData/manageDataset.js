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


export const getWishListByUser = async (id) => {
    try {
        const url = `http://localhost:3001/userData/${id}`;

        const response = await fetch(url);

        if (!response.ok) {
            return {
                success: false,
                wishList: null,
                error: "Failed to fetch user"
            };
        }

        const userData = await response.json();

        return {
            success: true,
            wishList: userData.wishlist,
            error: null
        };

    } catch (error) {
        return {
            success: false,
            wishList: null,
            error: "Unable to connect to the server"
        };
    }
};

export const checkWishlistCartStatus = async (userId, productId) => {
    let wishlistStatus = false;
    let cartStatus = false;
    let cartData = null;

    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const userDataResponse = await fetch(url);

        if (!userDataResponse.ok) {
            return {
                success: false,
                wishlistStatus,
                cartStatus,
                cartData,
                error: "Failed to get user data"
            };
        }

        const userData = await userDataResponse.json();

        // Check wishlist
        wishlistStatus = userData.wishlist.includes(productId);

        // Find the product in cart
        cartData = userData.cartList.find(
            item => item.id === productId
        );

        cartStatus = cartData !== undefined;

        return {
            success: true,
            wishlistStatus,
            cartStatus,
            cartData,
            error: null
        };

    } catch (error) {
        return {
            success: false,
            wishlistStatus,
            cartStatus,
            cartData,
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

        const updatedWishlist = [
            ...userData.wishlist,
            productId
        ];

        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                wishlist: updatedWishlist
            })
        });

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Product adding to wishlist failed"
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

        const updatedWishlist = userData.wishlist.filter(
            id => id !== productId
        );

        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                wishlist: updatedWishlist
            })
        });

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Product removing from wishlist failed"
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


export const clearWishlist = async (userId) => {
    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                wishlist: []
            })
        });

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to clear wishlist"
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

export const moveWishlistToCart = async (userId, wishlist) => {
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

        const currentCartList = userData.cartList || [];

        // Product IDs that are already in the cart
        const existingCartProductIds = new Set(
            currentCartList.map(item => item.id)
        );

        // Only add wishlist products that are not already in cart
        const newCartItems = wishlist
            .filter(productId => !existingCartProductIds.has(productId))
            .map(productId => ({
                id: productId,
                quantity: 1,
                variant: []
            }));

        const updatedCartList = [
            ...currentCartList,
            ...newCartItems
        ];

        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                cartList: updatedCartList
            })
        });

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to move wishlist to cart"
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


export const addProductToCartlist = async (
    userId,
    productId,
    quantity = 1,
    variant = []
) => {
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

        const cartProduct = {
            id: productId,
            quantity: quantity,
            variant: variant
        };

        const updatedCartList = [
            ...userData.cartList,
            cartProduct
        ];

        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                cartList: updatedCartList
            })
        });

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Product adding to cart list failed"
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


export const getCartByUser = async (userId) => {
    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const response = await fetch(url);

        if (!response.ok) {
            return {
                success: false,
                cartList: [],
                error: "Failed to get user data"
            };
        }

        const userData = await response.json();

        return {
            success: true,
            cartList: userData.cartList || [],
            error: null
        };

    } catch (error) {
        return {
            success: false,
            cartList: [],
            error: "Unable to connect to the server"
        };
    }
};


export const updateCartItemQuantity = async (
    userId,
    productId,
    quantity
) => {
    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const response = await fetch(url);

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to get user data"
            };
        }

        const userData = await response.json();

        const updatedCartList = userData.cartList.map(item =>
            item.id === productId
                ? {
                    ...item,
                    quantity
                }
                : item
        );

        const updateResponse = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                cartList: updatedCartList
            })
        });

        if (!updateResponse.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to update cart quantity"
            };
        }

        const result = await updateResponse.json();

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


export const removeProductFromCartlist = async (
    userId,
    productId
) => {
    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const response = await fetch(url);

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to get user data"
            };
        }

        const userData = await response.json();

        const updatedCartList = userData.cartList.filter(
            item => item.id !== productId
        );

        const updateResponse = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                cartList: updatedCartList
            })
        });

        if (!updateResponse.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to remove product from cart"
            };
        }

        const result = await updateResponse.json();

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


export const clearCart = async (userId) => {
    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                cartList: []
            })
        });

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to clear cart"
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


export const moveCartItemToWishlist = async (
    userId,
    productId
) => {
    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const response = await fetch(url);

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to get user data"
            };
        }

        const userData = await response.json();

        const wishlist = userData.wishlist || [];
        const cartList = userData.cartList || [];

        const updatedWishlist = wishlist.includes(productId)
            ? wishlist
            : [...wishlist, productId];

        const updatedCartList = cartList.filter(
            item => item.id !== productId
        );

        const updateResponse = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                wishlist: updatedWishlist,
                cartList: updatedCartList
            })
        });

        if (!updateResponse.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to move product to wishlist"
            };
        }

        const result = await updateResponse.json();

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




export const getUserData = async (id) => {
    try {
        const url = `http://localhost:3001/userData/${id}`;

        const response = await fetch(url);

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to fetch user"
            };
        }

        const userData = await response.json();

        return {
            success: true,
            user: userData,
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


const updateUserAddresses = async (userId, addresses) => {
    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                addresses: addresses
            })
        });

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to update addresses"
            };
        }

        const updatedUser = await response.json();

        return {
            success: true,
            user: updatedUser,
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


export const addShippingAddress = async (userId, newAddress) => {
    try {
        const result = await getUserData(userId);

        if (!result.success) {
            return result;
        }

        const currentAddresses = result.user.addresses || [];

        const address = {
            id: `addr_${Date.now()}`,
            ...newAddress
        };

        let updatedAddresses;

        // If this is the first address, automatically make it default
        if (currentAddresses.length === 0) {
            address.isDefault = true;
            updatedAddresses = [address];
        } else if (address.isDefault) {
            updatedAddresses = [
                ...currentAddresses.map(item => ({
                    ...item,
                    isDefault: false
                })),
                address
            ];
        } else {
            updatedAddresses = [
                ...currentAddresses,
                address
            ];
        }

        return await updateUserAddresses(userId, updatedAddresses);

    } catch (error) {
        return {
            success: false,
            user: null,
            error: "Unable to add shipping address"
        };
    }
};


export const updateShippingAddress = async (userId, addressId, updatedAddress) => {
    try {
        const result = await getUserData(userId);

        if (!result.success) {
            return result;
        }

        const currentAddresses = result.user.addresses || [];

        let updatedAddresses = currentAddresses.map(address =>
            address.id === addressId
                ? {
                    ...address,
                    ...updatedAddress,
                    id: address.id
                }
                : address
        );

        // If updated address is default, remove default from all others
        const selectedAddress = updatedAddresses.find(
            address => address.id === addressId
        );

        if (selectedAddress?.isDefault) {
            updatedAddresses = updatedAddresses.map(address => ({
                ...address,
                isDefault: address.id === addressId
            }));
        }

        return await updateUserAddresses(userId, updatedAddresses);

    } catch (error) {
        return {
            success: false,
            user: null,
            error: "Unable to update shipping address"
        };
    }
};


export const setDefaultShippingAddress = async (userId, addressId) => {
    try {
        const result = await getUserData(userId);

        if (!result.success) {
            return result;
        }

        const currentAddresses = result.user.addresses || [];

        const updatedAddresses = currentAddresses.map(address => ({
            ...address,
            isDefault: address.id === addressId
        }));

        return await updateUserAddresses(userId, updatedAddresses);

    } catch (error) {
        return {
            success: false,
            user: null,
            error: "Unable to set default address"
        };
    }
};


export const deleteShippingAddress = async (userId, addressId) => {
    try {
        const result = await getUserData(userId);

        if (!result.success) {
            return result;
        }

        const currentAddresses = result.user.addresses || [];

        const addressToDelete = currentAddresses.find(
            address => address.id === addressId
        );

        if (!addressToDelete) {
            return {
                success: false,
                user: null,
                error: "Address not found"
            };
        }

        // Don't allow deleting the default address
        if (addressToDelete.isDefault) {
            return {
                success: false,
                user: null,
                error: "Default address cannot be deleted"
            };
        }

        const updatedAddresses = currentAddresses.filter(
            address => address.id !== addressId
        );

        return await updateUserAddresses(userId, updatedAddresses);

    } catch (error) {
        return {
            success: false,
            user: null,
            error: "Unable to delete shipping address"
        };
    }
};


const updateUserPaymentMethods = async (userId, paymentMethods) => {
    try {
        const url = `http://localhost:3001/userData/${userId}`;

        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                paymentMethods: paymentMethods
            })
        });

        if (!response.ok) {
            return {
                success: false,
                user: null,
                error: "Failed to update payment methods"
            };
        }

        const updatedUser = await response.json();

        return {
            success: true,
            user: updatedUser,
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


export const addPaymentMethod = async (userId, paymentMethod) => {
    try {
        const result = await getUserData(userId);

        if (!result.success) {
            return result;
        }

        const currentPaymentMethods = result.user.paymentMethods || [];

        const newPaymentMethod = {
            id: `pm_${Date.now()}`,
            ...paymentMethod
        };

        let updatedPaymentMethods;

        // First payment method becomes default automatically
        if (currentPaymentMethods.length === 0) {
            newPaymentMethod.isDefault = true;
            updatedPaymentMethods = [newPaymentMethod];
        }
        // New method is selected as default
        else if (newPaymentMethod.isDefault) {
            updatedPaymentMethods = [
                ...currentPaymentMethods.map(method => ({
                    ...method,
                    isDefault: false
                })),
                newPaymentMethod
            ];
        }
        // Normal payment method
        else {
            updatedPaymentMethods = [
                ...currentPaymentMethods,
                newPaymentMethod
            ];
        }

        return await updateUserPaymentMethods(
            userId,
            updatedPaymentMethods
        );

    } catch (error) {
        return {
            success: false,
            user: null,
            error: "Unable to add payment method"
        };
    }
};


export const setDefaultPaymentMethod = async (userId, paymentMethodId) => {
    try {
        const result = await getUserData(userId);

        if (!result.success) {
            return result;
        }

        const currentPaymentMethods =
            result.user.paymentMethods || [];

        const updatedPaymentMethods = currentPaymentMethods.map(method => ({
            ...method,
            isDefault: method.id === paymentMethodId
        }));

        return await updateUserPaymentMethods(
            userId,
            updatedPaymentMethods
        );

    } catch (error) {
        return {
            success: false,
            user: null,
            error: "Unable to set default payment method"
        };
    }
};


export const deletePaymentMethod = async (userId, paymentMethodId) => {
    try {
        const result = await getUserData(userId);

        if (!result.success) {
            return result;
        }

        const currentPaymentMethods =
            result.user.paymentMethods || [];

        const methodToDelete = currentPaymentMethods.find(
            method => method.id === paymentMethodId
        );

        if (!methodToDelete) {
            return {
                success: false,
                user: null,
                error: "Payment method not found"
            };
        }

        // Don't allow deleting the default payment method
        if (methodToDelete.isDefault) {
            return {
                success: false,
                user: null,
                error: "Default payment method cannot be deleted"
            };
        }

        const updatedPaymentMethods =
            currentPaymentMethods.filter(
                method => method.id !== paymentMethodId
            );

        return await updateUserPaymentMethods(
            userId,
            updatedPaymentMethods
        );

    } catch (error) {
        return {
            success: false,
            user: null,
            error: "Unable to delete payment method"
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