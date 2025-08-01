import React, { useState } from 'react';
import { useProducts } from '../../hooks/useProducts';
import ProductList from '../../components/products/ProductList';
import ProductForm from './ProductForm';
import ModalConfirm from '../../components/common/ModalConfirm';
import { Button, Modal } from 'react-bootstrap';
import { FaPlus } from 'react-icons/fa';
import { Helmet } from 'react-helmet-async';
import { toast } from 'react-toastify';

const ProductAdmin = () => {
    const { products, deleteProduct } = useProducts();
    const [showFormModal, setShowFormModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const handleOpenForm = (product = null) => {
        setSelectedProduct(product);
        setShowFormModal(true);
    };

    const handleCloseForm = () => {
        setShowFormModal(false);
        setSelectedProduct(null);
    };
    
    const handleDeleteClick = (product) => {
        setSelectedProduct(product);
        setShowConfirmModal(true);
    };

    const handleConfirmDelete = async () => {
        try {
            await deleteProduct(selectedProduct.id);
            toast.success(`Producto "${selectedProduct.name}" eliminado.`);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setShowConfirmModal(false);
            setSelectedProduct(null);
        }
    };

    return (
        <>
            <Helmet><title>Administrar Productos</title></Helmet>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Gestión de Productos</h1>
                <Button variant="primary" onClick={() => handleOpenForm()}>
                    <FaPlus className="me-1" /> Agregar Producto
                </Button>
            </div>
            
            <ProductList products={products} isAdminView={true} onEdit={handleOpenForm} onDelete={handleDeleteClick} />

            <Modal show={showFormModal} onHide={handleCloseForm} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>{selectedProduct ? 'Editar Producto' : 'Agregar Nuevo Producto'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <ProductForm product={selectedProduct} onFormSubmit={handleCloseForm} />
                </Modal.Body>
            </Modal>

            <ModalConfirm
                show={showConfirmModal}
                onHide={() => setShowConfirmModal(false)}
                onConfirm={handleConfirmDelete}
                title="Confirmar Eliminación"
                message={`¿Estás seguro de que deseas eliminar el producto "${selectedProduct?.name}"? Esta acción no se puede deshacer.`}
            />
        </>
    );
};
export default ProductAdmin;