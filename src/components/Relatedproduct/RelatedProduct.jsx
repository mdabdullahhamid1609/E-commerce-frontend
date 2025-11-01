import React, { useContext } from 'react';
import './RelatedProduct.css';
import Items from '../Items/Items';
import { ShopContext } from '../Context/ShopContext';

const RelatedProduct = ({ currentProduct }) => {
    const { products } = useContext(ShopContext); // Get all products from context

    // Filter products: same category, exclude current
    const relatedProducts = products.filter(
        (item) => item.category === currentProduct.category && item.id !== currentProduct.id
    );

    if (relatedProducts.length === 0) {
        return null; // No related products
    }

    return (
        <div className='relatedproducts'>
            <h1>Related products</h1>
            <hr />
            <div className="related-item">
                {relatedProducts.map((item) => (
                    <Items
                        key={item.id}
                        id={item.id}
                        name={item.name}
                        image={item.image}
                        new_price={item.new_price}
                        old_price={item.old_price}
                    />
                ))}
            </div>
        </div>
    );
};

export default RelatedProduct;
