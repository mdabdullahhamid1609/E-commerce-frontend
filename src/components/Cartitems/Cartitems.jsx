

import React, { useContext } from 'react';
import './Cartitems.css';
import { ShopContext } from '../Context/ShopContext';
import removeicon from '../../assets/cart_cross_icon.png';

const Cartitems = () => {
  const { products, cartItems, removeFromCart, getTotalCartAmount  } = useContext(ShopContext);

  const cartProductList = products.filter((product) => cartItems[product.id] > 0);

  const getTotal = () => {
    return cartProductList.reduce(
      (total, item) => total + item.new_price * cartItems[item.id],
      0
    );
  };

  return (
    <div className='cartitems'>
      <div className='cartitems-format-main'>
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      {cartProductList.map((item) => (
        <div className='cartitems-format' key={item.id}>
          <img src={item.image} alt={item.name} className='carticon-product-icon' />
          <p>{item.name}</p>
          <p>${item.new_price}</p>
          <button className='cartitems-quantity'>{cartItems[item.id]}</button>
          <p>${item.new_price * cartItems[item.id]}</p>
          <img
            src={removeicon}
            alt='remove'
            onClick={() => removeFromCart(item.id)}
            className='cart-remove-icon'
          />
        </div>
      ))}

      <div className='cartitems-down'>
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
          <p>Items: {cartProductList.length}</p>
          <p>Subtotal: ${getTotal()}</p>
          <p>${getTotalCartAmount()}</p>
        </div>
        <hr />
        <div className='cartitems-total-items'>
          <p>Shipping:</p>
          <p>Free</p>
        </div>
        <hr />
        <div className='cartitems-total-items'>
          <h3>Total:</h3>
          <h3>${getTotal()}</h3>
        </div>
      </div>

      <button>Proceed to Checkout</button>

      <div className='cartitems-promocodes'>
        <p>If you have a promo code, enter it here:</p>
        <div className='cartitems-promobox'>
          <input type="text" placeholder='Promocode' />
          <button>Submit</button>
        </div>
      </div>
    </div>
  );
};

export default Cartitems;
