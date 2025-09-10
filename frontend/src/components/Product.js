import React from 'react';
import { Link } from 'react-router-dom';

const Product = ({ product }) => {
  return (
    <div className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} className="card-img-top" alt={product.name} />
      </Link>
      <div className="card-body">
        <Link to={`/product/${product.id}`}>
          <h5 className="card-title">{product.name}</h5>
        </Link>
        <p className="card-text">{product.description}</p>
        <h3 className="card-text">${product.price}</h3>
      </div>
    </div>
  );
};

export default Product;
