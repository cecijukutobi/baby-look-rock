import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap';
import { FaShoppingCart, FaSignInAlt, FaSignOutAlt, FaUserCog } from 'react-icons/fa';
import logo from '../../assets/logo-rock.jpg'; // Asegúrate de tener el logo en src/assets

const CustomNavbar = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    return (
        <Navbar bg="light" expand="lg" className="shadow-sm" sticky="top">
            <Container>
                <Navbar.Brand as={Link} to="/">
                    <img src={logo} height="50" alt="Baby Look Rock Logo" />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link as={Link} to="/cart" className="position-relative me-3">
                            <FaShoppingCart size="1.5em" />
                            {cartCount > 0 && (
                                <Badge pill bg="danger" style={{ position: 'absolute', top: '0', right: '-10px' }}>
                                    {cartCount}
                                </Badge>
                            )}
                        </Nav.Link>
                        {user ? (
                            <>
                                <Nav.Link as={Link} to="/admin" className="me-3">
                                    <FaUserCog size="1.5em" /> Admin
                                </Nav.Link>
                                <Button variant="dark" onClick={logout}><FaSignOutAlt className="me-1" /> Cerrar Sesión</Button>
                            </>
                        ) : (
                           <Button as={Link} to="/login" variant="dark"><FaSignInAlt className="me-1" /> Iniciar Sesión</Button>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};
export default CustomNavbar;