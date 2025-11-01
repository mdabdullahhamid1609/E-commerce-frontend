import { ShopContext } from '../components/Context/ShopContext';
import all_product from "../assets/all_product"
import '../pages/CSS/ShopCatogery.css'
import BasicComponent from '../components/BasicComponent';
import dropdown_icon from '../assets/dropdown_icon.png';
import Items from '../components/Items/Items';

// import { useState } from "react";
// import all_product from "../components/assets/all_product";

const ShopCategory = ({ category, banner }) => {
  console.log(category);
  console.log(banner);
  console.log(all_product);
  
  
  return (
    <ShopContext.Provider value={{ products: all_product }}>
      <div className='shop-category'>
        <img className='shopcategory-banner' src={banner} alt="Banner" style={{ width: "100%", height: "auto" }} />
        <div className='shopcategory-indexsort'>
          <p>
            <span> <b>showing 1-12</b></span> out of 36 products
          </p>
          <div className='shopcategory-shot'> 
            <div className="sort"><img src={dropdown_icon} alt="" />sort by</div>
            <div className='shopcategory-products'>
              {all_product.filter(x => x.category === category).map((item, i) =>{
                return <Items  key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
              })}
            </div>
            </div>
        </div>
        <div className="shopcategory-loadmore">
          explore more
        </div>
    </div>
        <BasicComponent />
    </ShopContext.Provider>
  )
}

export default ShopCategory




// const contextvalue = {all_product};
// const getdefaultcart = () => {
//   let cart={}
//   for (let i = 0; i < all_product.length+1; i++) {
//     cart[index] =0
//   } return cart;
// }

// const [cartItem, setCartItem] = useState(getdefaultcart())
// const contextValue = {all_product, cartItem }
// console.log(cartItem);
// const addtocart = (itemId) =>{
//   setCartItem((prev) => ({...prev,[itemId]: prev[itemId]-1}))
// }
// const removeFromCart = (itemId) =>{
//   setCartItem((prev) => ({...prev,[itemId]: prev[itemId]-1}))
// }
//  const contextvalue = {all_product, setCartItem, addtocart, removeFromCart}