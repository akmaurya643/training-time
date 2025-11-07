import React from 'react';
import './Menu.css';

const Menu = ({ items, onItemClick }) => {
    return (
        <nav className="menu">
            <ul>
                {items.map((item, index) => (
                    <li key={index} onClick={() => onItemClick(item)}>
                        {item}
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Menu;