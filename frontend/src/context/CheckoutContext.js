import React, { createContext, useContext, useEffect, useState } from 'react';

const CheckoutContext = createContext(null);

export const CheckoutProvider = ({ children }) => {
    const [checkout, setCheckout] = useState(() => {
        const storedCheckout = sessionStorage.getItem('checkoutData');
        if (!storedCheckout) {
            return {
                source: '',
                checkoutItems: [],
                address: null,
                delivery: null
            };
        }

        try {
            return JSON.parse(storedCheckout);
        } catch (error) {
            console.error('Failed to load checkout data:', error);
            return {
                source: '',
                checkoutItems: [],
                address: null,
                delivery: null
            };
        }
    });

    useEffect(() => {
        sessionStorage.setItem('checkoutData', JSON.stringify(checkout));
    }, [checkout]);

    const clearCheckout = () => {
        setCheckout({
            source: '',
            checkoutItems: [],
            address: null,
            delivery: null
        });
        sessionStorage.removeItem('checkoutData');
    };

    return (
        <CheckoutContext.Provider value={{ checkout, setCheckout, clearCheckout }}>
            {children}
        </CheckoutContext.Provider>
    );
};

export const useCheckout = () => {
    const context = useContext(CheckoutContext);

    if (!context) {
        throw new Error('useCheckout must be used inside CheckoutProvider');
    }

    return context;
};

export default CheckoutContext;
