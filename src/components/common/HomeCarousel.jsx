// src/components/common/HomeCarousel.jsx

import React from 'react';
import { Carousel } from 'react-bootstrap';

// Importa las imágenes que usarás desde la carpeta assets
import slide1 from '../../assets/chaqueta3jean.webp';
import slide2 from '../../assets/enterito.jpg';
import slide3 from '../../assets/brosis.jpg';

const HomeCarousel = () => {
    return (
        <Carousel pause="hover" className="mb-4">
            <Carousel.Item>
                <img
                    className="d-block w-100 carousel-image"
                    src={slide1}
                    alt="Nuevos Diseños"
                />
                <Carousel.Caption className="carousel-caption-background">
                    <h3>Nuevos Diseños</h3>
                    <p>Descubre los últimos estilos para los más rockeros.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100 carousel-image"
                    src={slide2}
                    alt="Ofertas Especiales"
                />
                <Carousel.Caption className="carousel-caption-background">
                    <h3>Ofertas Especiales</h3>
                    <p>Aprovecha descuentos exclusivos por tiempo limitado.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100 carousel-image"
                    src={slide3}
                    alt="Calidad Garantizada"
                />
                <Carousel.Caption className="carousel-caption-background">
                    <h3>Calidad Garantizada</h3>
                    <p>Prendas 100% algodón, suaves y duraderas.</p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
};

export default HomeCarousel;