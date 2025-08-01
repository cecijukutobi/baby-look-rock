import { useContext } from 'react';
import { ProductContext } from '../context/ProductContext.jsx';
export const useProducts = () => useContext(ProductContext);