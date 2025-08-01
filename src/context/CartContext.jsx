import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) => {
        setCartItems(prevItems => {
            const itemInCart = prevItems.find(item => item.id === product.id);
            if (itemInCart) {
                toast.info(`Se agregó otra unidad de ${product.name}`);
                return prevItems.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            toast.success(`${product.name} agregado al carrito!`);
            return [...prevItems, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
        toast.error("Producto eliminado del carrito.");
    };

    const clearCart = () => {
        setCartItems([]);
        toast.warn("El carrito ha sido vaciado.");
    };
    
    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
    const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    const value = { cartItems, addToCart, removeFromCart, clearCart, cartCount, cartTotal };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};