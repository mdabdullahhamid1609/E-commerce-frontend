// src/components/Breadcrumbs/Breadcrumbs.jsx
import React from 'react';
import arrow_icons from '../../assets/breadcrum_arrow.png'; // Correct path
import './Breadcrumb.css';

const Breadcrumbs = ({ product }) => {
  return (
    <div className='breadcrumbs'>
      HOME <img src={arrow_icons} alt="arrow" />
      SHOP <img src={arrow_icons} alt="arrow" />
      {product.category.toUpperCase()} <img src={arrow_icons} alt="arrow" />
      {product.name}
    </div>
  );
};

export default Breadcrumbs;
