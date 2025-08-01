import React, { createContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { API_URL } from '../config';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(API_URL);
            setProducts(response.data);
        } catch (err) {
            setError('Error al cargar los productos. Por favor, intenta más tarde.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const addProduct = async (productData) => {
        try {
            const response = await axios.post(API_URL, productData);
            setProducts(prev => [...prev, response.data]);
            return response.data;
        } catch (err) {
            console.error(err);
            throw new Error('No se pudo agregar el producto.');
        }
    };

    const updateProduct = async (productId, productData) => {
        try {
            const response = await axios.put(`${API_URL}/${productId}`, productData);
            setProducts(prev => prev.map(p => (p.id === productId ? response.data : p)));
            return response.data;
        } catch (err) {
            console.error(err);
            throw new Error('No se pudo actualizar el producto.');
        }
    };

    const deleteProduct = async (productId) => {
        try {
            await axios.delete(`${API_URL}/${productId}`);
            setProducts(prev => prev.filter(p => p.id !== productId));
        } catch (err) {
            console.error(err);
            throw new Error('No se pudo eliminar el producto.');
        }
    };

    const value = { products, loading, error, fetchProducts, addProduct, updateProduct, deleteProduct };

    return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};