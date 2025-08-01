import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, useLocation } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Form, Button, Container, Row, Col, Card, Alert } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import { toast } from 'react-toastify';

const LoginPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    const formik = useFormik({
        initialValues: { email: 'admin@tienda.com', password: 'password' },
        validationSchema: Yup.object({
            email: Yup.string().email('Email inválido').required('Requerido'),
            password: Yup.string().required('Requerido'),
        }),
        onSubmit: (values) => {
            // Simulación de validación de credenciales
            if (values.email === 'admin@tienda.com' && values.password === 'password') {
                login({ email: values.email });
                toast.success('¡Bienvenido de nuevo!');
                navigate(from, { replace: true });
            } else {
                formik.setFieldError('password', 'Email o contraseña incorrectos');
                toast.error('Credenciales incorrectas.');
            }
        },
    });

    return (
        <>
            <Helmet>
                <title>Iniciar Sesión - Baby Look Rock</title>
            </Helmet>
            <Container>
                <Row className="justify-content-md-center mt-4">
                    <Col md={6} lg={5}>
                        <Card className="p-4">
                            <h2 className="text-center mb-4">Acceso Administrador</h2>
                            <Form noValidate onSubmit={formik.handleSubmit}>
                                <Form.Group className="mb-3" controlId="email">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="email" {...formik.getFieldProps('email')} isInvalid={formik.touched.email && !!formik.errors.email} />
                                    <Form.Control.Feedback type="invalid">{formik.errors.email}</Form.Control.Feedback>
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="password">
                                    <Form.Label>Contraseña</Form.Label>
                                    <Form.Control type="password" {...formik.getFieldProps('password')} isInvalid={formik.touched.password && !!formik.errors.password} />
                                    <Form.Control.Feedback type="invalid">{formik.errors.password}</Form.Control.Feedback>
                                </Form.Group>
                                <div className="d-grid">
                                    <Button variant="dark" type="submit">Entrar</Button>
                                </div>
                            </Form>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    );
};
export default LoginPage;