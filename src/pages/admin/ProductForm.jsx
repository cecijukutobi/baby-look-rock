import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useProducts } from '../../hooks/useProducts';
import { Form, Button, Row, Col } from 'react-bootstrap'; // Agregué 'Row' y 'Col' aquí
import { toast } from 'react-toastify';

const ProductForm = ({ product, onFormSubmit }) => {
    const { addProduct, updateProduct, fetchProducts } = useProducts(); // Agregué 'fetchProducts'

    const formik = useFormik({
        initialValues: {
            name: product?.name || '',
            price: product?.price || 0,
            description: product?.description || '',
            category: product?.category || 'remeras',
            imageUrl: product?.imageUrl || '',
            stock: product?.stock || 0,
        },
        validationSchema: Yup.object({
            name: Yup.string().required('El nombre es obligatorio.'),
            price: Yup.number().positive('El precio debe ser mayor a 0.').required('El precio es obligatorio.'),
            description: Yup.string().min(10, 'La descripción debe tener al menos 10 caracteres.').required('La descripción es obligatoria.'),
            category: Yup.string().required('La categoría es obligatoria.'),
            imageUrl: Yup.string().url('Debe ser una URL válida.').required('La URL de la imagen es obligatoria.'),
            stock: Yup.number().min(0, 'El stock no puede ser negativo.').integer('El stock debe ser un número entero.').required('El stock es obligatorio.'),
        }),
        onSubmit: async (values, { setSubmitting }) => {
            try {
                if (product) {
                    await updateProduct(product.id, values);
                    toast.success(`Producto "${values.name}" actualizado.`);
                } else {
                    await addProduct(values);
                    toast.success(`Producto "${values.name}" agregado.`);
                }
                onFormSubmit(); // Cierra el modal y/o actualiza la lista
            } catch (error) {
                toast.error(error.message);
            } finally {
                setSubmitting(false);
                fetchProducts(); // Vuelve a cargar la lista de productos actualizada
            }
        },
        enableReinitialize: true,
    });

    return (
        <Form noValidate onSubmit={formik.handleSubmit}>
            {/* Name Field */}
            <Form.Group className="mb-3">
                <Form.Label>Nombre del Producto</Form.Label>
                <Form.Control type="text" {...formik.getFieldProps('name')} isInvalid={formik.touched.name && !!formik.errors.name} />
                <Form.Control.Feedback type="invalid">{formik.errors.name}</Form.Control.Feedback>
            </Form.Group>
            {/* Price and Stock Fields */}
            <Row className="mb-3">
                <Form.Group as={Col}>
                    <Form.Label>Precio</Form.Label>
                    <Form.Control type="number" {...formik.getFieldProps('price')} isInvalid={formik.touched.price && !!formik.errors.price} />
                    <Form.Control.Feedback type="invalid">{formik.errors.price}</Form.Control.Feedback>
                </Form.Group>
                <Form.Group as={Col}>
                    <Form.Label>Stock</Form.Label>
                    <Form.Control type="number" {...formik.getFieldProps('stock')} isInvalid={formik.touched.stock && !!formik.errors.stock} />
                    <Form.Control.Feedback type="invalid">{formik.errors.stock}</Form.Control.Feedback>
                </Form.Group>
            </Row>
            {/* Category Field */}
            <Form.Group className="mb-3">
                <Form.Label>Categoría</Form.Label>
                <Form.Select {...formik.getFieldProps('category')} isInvalid={formik.touched.category && !!formik.errors.category}>
                    <option value="remeras">Remeras</option>  
                    <option value="conjuntos">Conjuntos</option>  
                    <option value="madre e hijos">Madre e Hijos</option>
                      <option value="outfit completo">Outfit completo</option>
                    <option value="buzos">Buzos</option>
                    <option value="pantalones">Pantalones</option>
                    <option value="accesorios">Accesorios</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">{formik.errors.category}</Form.Control.Feedback>
            </Form.Group>
            {/* Image URL Field */}
            <Form.Group className="mb-3">
                <Form.Label>URL de la Imagen</Form.Label>
                <Form.Control type="text" {...formik.getFieldProps('imageUrl')} isInvalid={formik.touched.imageUrl && !!formik.errors.imageUrl} />
                <Form.Control.Feedback type="invalid">{formik.errors.imageUrl}</Form.Control.Feedback>
            </Form.Group>
            {/* Description Field */}
            <Form.Group className="mb-3">
                <Form.Label>Descripción</Form.Label>
                <Form.Control as="textarea" rows={3} {...formik.getFieldProps('description')} isInvalid={formik.touched.description && !!formik.errors.description} />
                <Form.Control.Feedback type="invalid">{formik.errors.description}</Form.Control.Feedback>
            </Form.Group>
            <Button type="submit" disabled={formik.isSubmitting}>{product ? 'Actualizar Producto' : 'Guardar Producto'}</Button>
        </Form>
    );
};
export default ProductForm;