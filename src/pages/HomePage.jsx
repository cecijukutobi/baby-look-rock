// src/pages/HomePage.jsx

import React, { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductList from '../components/products/ProductList';
import SearchBar from '../components/common/SearchBar';
import Paginator from '../components/common/Paginator';
import { Helmet } from 'react-helmet-async';
import HomeCarousel from '../components/common/HomeCarousel';

const HomePage = () => {
    const { products } = useProducts();
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 8;

    const filteredProducts = useMemo(() => {
        return products.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [products, searchTerm]);

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const currentProducts = filteredProducts.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage);

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
        setCurrentPage(1);
    };

    return (
        <>
            <Helmet>
                <title>Baby Look Rock - Inicio</title>
                <meta name="description" content="La mejor ropa de rock para bebés. Encuentra remeras, buzos y más." />
            </Helmet>
            
            {/* LA LÍNEA QUE FALTABA ES ESTA: */}
            <HomeCarousel />

            <h1 className="text-center mb-4">Catálogo de Productos</h1>
            <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
            <ProductList products={currentProducts} />
            <Paginator currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </>
    );
};

export default HomePage;