import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
const NotFoundPage = () => {
    return (
        <div className="text-center p-5">
            <h1 className="display-1">404</h1>
            <h2>Página No Encontrada</h2>
            <p className="lead">El recurso que buscas no existe.</p>
            <Button as={Link} to="/" variant="dark">Volver al Inicio</Button>
        </div>
    );
};
export default NotFoundPage;