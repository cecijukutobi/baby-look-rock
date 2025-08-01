import React from 'react';
import { Pagination } from 'react-bootstrap';

const Paginator = ({ currentPage, totalPages, onPageChange }) => {
    const items = [];
    for (let number = 1; number <= totalPages; number++) {
        items.push(
            <Pagination.Item key={number} active={number === currentPage} onClick={() => onPageChange(number)}>
                {number}
            </Pagination.Item>,
        );
    }
    if (totalPages <= 1) return null;
    return <Pagination className="justify-content-center">{items}</Pagination>;
};
export default Paginator;