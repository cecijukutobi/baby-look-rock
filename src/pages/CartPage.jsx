import React from 'react';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/formatPrice.js';
import { Button, ListGroup, Image, Row, Col, Card, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import { Helmet } from 'react-helmet-async';

const CartPage = () => {
    const { cartItems, removeFromCart, cartTotal, clearCart } = useCart();

    if (cartItems.length === 0) {
        return (
            <>
                <Helmet><title>Carrito Vacío</title></Helmet>
                <Card className="text-center p-5">
                    <Card.Body>
                        <h2>Tu carrito está vacío</h2>
                        <Button as={Link} to="/" variant="dark" className="mt-3">Ir a la tienda</Button>
                    </Card.Body>
                </Card>
            </>
        );
    }
    return (
        <>
            <Helmet><title>Mi Carrito - Baby Look Rock</title></Helmet>
            <h1 className="mb-4">Tu Carrito de Compras</h1>
            <Card className="p-3">
                <ListGroup variant="flush">
                    {cartItems.map(item => (
                        <ListGroup.Item key={item.id} className="px-0 d-flex justify-content-between align-items-center">
                            <Image src={item.imageUrl} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover' }} rounded />
                            <div className="flex-grow-1 mx-3">
                                <h5 className="mb-1">{item.name}</h5>
                                <p className="mb-0 text-muted">{item.quantity} x {formatPrice(item.price)}</p>
                            </div>
                            <Button variant="outline-danger" size="sm" onClick={() => removeFromCart(item.id)} aria-label={`Eliminar ${item.name}`}>
                                <FaTrash />
                            </Button>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
                <div className="text-end mt-4">
                    <h2>Total: {formatPrice(cartTotal)}</h2>
                    <Button variant="outline-secondary" onClick={clearCart} className="me-2">Vaciar Carrito</Button>
                    <Button variant="success">Proceder al Pago (Simulación)</Button>
                </div>
            </Card>
        </>
    );
};
export default CartPage;