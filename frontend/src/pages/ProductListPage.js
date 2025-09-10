import React, { useState, useEffect } from 'react';
import Product from '../components/Product';
import productService from '../services/productService';

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getAllProducts();
        setProducts(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Latest Products</h1>
      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-sm-12 col-md-6 col-lg-4 col-xl-3">
            <Product product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductListPage;
