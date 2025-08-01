import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';
import styled from 'styled-components';
import { FaShoppingCart, FaEdit, FaTrash } from 'react-icons/fa';

const Price = styled.h4`
  color: var(--color-rosa-principal);
  font-weight: bold;
`;

const ProductCard = ({ product, isAdminView, onEdit, onDelete }) => {
    const { addToCart } = useCart();
    return (
        <Card className="h-100 text-center">
            <Card.Img variant="top" src={product.imageUrl} style={{ height: '250px', objectFit: 'cover' }} />
            <Card.Body className="d-flex flex-column">
                <Card.Title as="h5" className="flex-grow-1">{product.name}</Card.Title>
                <Price className="my-2">{formatPrice(product.price)}</Price>
                <div className="mt-auto">
                    {isAdminView ? (
                        <div className="d-flex justify-content-around">
                            <Button variant="outline-primary" size="sm" onClick={() => onEdit(product)}><FaEdit /> Editar</Button>
                            <Button variant="outline-danger" size="sm" onClick={() => onDelete(product)}><FaTrash /> Eliminar</Button>
                        </div>
                    ) : (
                        <Button variant="dark" onClick={() => addToCart(product)}><FaShoppingCart className="me-1" /> Agregar al Carrito</Button>
                    )}
                </div>
            </Card.Body>
        </Card>
    );
};
export default ProductCard;