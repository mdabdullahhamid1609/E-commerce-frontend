
import React, { useContext } from 'react';
import './ProductDisplay.css';
import star_icon from '../../assets/star_icon.png';
import star_dull from '../../assets/star_dull_icon.png';
import { ShopContext } from '../Context/ShopContext';

const ProductDisplay = ({ product }) => {
  const { addToCart } = useContext(ShopContext);

  return (
    <div className='productdisplay'>
      <div className="product-display-left">
        <div className="productdisplay-image-list">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="productdisplay-img">
          <img className='product-main-img' src={product.image} alt="" />
        </div>
      </div>

      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="product-right-star">
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_dull} alt="" />
          <p>(122)</p>
        </div>

        <div className='product-right-prices'>
          <div className="product-right-price-old">${product.old_price}</div>
          <div className="product-right-price-new">${product.new_price}</div>
        </div>

        <div className="product-description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit...
        </div>

        <div className="productdisplay-right-size">
          <h1>select size</h1>
          <div className="productdisplay-right-size">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>

          <div>
      <h1>{product.name}</h1>
      <p>Price: ${product.new_price}</p>
      <button onClick={() => addToCart(product.id)}>Add to cart</button>
    </div>
          <p className='productdisplay-right-category'>
            <span>category:</span>Women, tshirt, crop top
          </p>
          <p className='productdisplay-right-category'>
            <span>Tags:</span>Modern, latest, crop top
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
