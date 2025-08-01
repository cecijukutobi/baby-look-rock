import React from 'react';
import { Form, InputGroup } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';

const SearchBar = ({ searchTerm, onSearchChange }) => {
    return (
        <InputGroup className="mb-4">
            <InputGroup.Text><FaSearch /></InputGroup.Text>
            <Form.Control
                type="text"
                placeholder="Buscar productos por nombre o categoría..."
                value={searchTerm}
                onChange={onSearchChange}
            />
        </InputGroup>
    );
};
export default SearchBar;