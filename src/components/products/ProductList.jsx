import React from 'react';
import { Row, Col, Alert } from 'react-bootstrap';
import ProductCard from './ProductCard';
import { useProducts } from '../../hooks/useProducts';

const ProductList = ({ products, isAdminView, onEdit, onDelete }) => {
    const { loading, error } = useProducts();

    if (loading) return <p className="text-center">Cargando productos...</p>;
    if (error) return <Alert variant="danger">{error}</Alert>;
    if (products.length === 0) return <p className="text-center">No se encontraron productos.</p>;

    return (
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {products.map(product => (
                <Col key={product.id}>
                    <ProductCard product={product} isAdminView={isAdminView} onEdit={onEdit} onDelete={onDelete} />
                </Col>
            ))}
        </Row>
    );
};
export default ProductList;