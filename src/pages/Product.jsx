// src/pages/Product.jsx
import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../components/Context/ShopContext';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import ProductDisplay from '../components/ProductDisplay/ProductDisplay';
import Descriptions from '../components/DescriptionsBox/Descriptions';
import RelatedProduct from '../components/Relatedproduct/RelatedProduct';

const Product = () => {
  const { products } = useContext(ShopContext); // Get products from context
  const { productId } = useParams();           // Get product ID from URL

  // Find the product by ID
  const product = products.find((p) => p.id === Number(productId));

  if (!product) return <p>Product not found</p>;

  return (
    <div className="product-page">
      {/* Breadcrumb */}
      <Breadcrumbs product={product} />
     <ProductDisplay  product={product}/>
      {/* Product details */}
      <div className="product-detail">
        <img src={product.image} alt={product.name} className="product-image" />
        <h2>{product.name}</h2>
        <p>
          Price: <span className="new-price">{product.new_price}</span>{' '}
          <span className="old-price">{product.old_price}</span>
        </p>
        <Descriptions/>  
        <RelatedProduct currentProduct={product} />

      </div>
    </div>
  );
};

export default Product;
