import React, { useState } from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ShopCategory from "./pages/ShopCategory";
import Shop from "./pages/Shop";
import Login from "./pages/Login";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import "./App.css";

import men_banner from "./assets/banner_mens.png";
import women_banner from "./assets/banner_women.png";
import kids_banner from "./assets/banner_kids.png";

import { ShopContext } from "./components/Context/ShopContext";
import all_product from "./assets/all_product";

const getDefaultCart = () => {
  const cart = {};
  for (let index = 0; index < all_product.length + 1; index++) {
    cart[index] = 0;
  }
  return cart;
};

function App() {
  const [cartItems, setCartItems] = useState(getDefaultCart());

  const addToCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev,  [itemId]: prev[itemId] - 1}));
  };
  
  // ✅ FIXED getTotalCartAmount function
  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = all_product.find(
          (product) => product.id === Number(item)
        );
        if (itemInfo) {
          totalAmount += itemInfo.new_price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };
  const getTotalCartItems = () => {
    let totalItem = 0;
    for (const item in cartItems) {
      if (cartItems[item]>0){
        totalItem += cartItems[item]
      }
    }
    return totalItem;
  }

  return (
    <ShopContext.Provider
      value={{ products: all_product, cartItems, addToCart, removeFromCart , getTotalCartAmount, getTotalCartItems }}
    >
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Shop />} />
          <Route
            path="/mens"
            element={<ShopCategory category="men" banner={men_banner} />}
          />
          <Route
            path="/womens"
            element={<ShopCategory category="women" banner={women_banner} />}
          />
          <Route
            path="/kids"
            element={<ShopCategory category="kid" banner={kids_banner} />}
          />
          <Route path="/product/:productId" element={<Product />} />{" "}
          {/* Dynamic ID */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </ShopContext.Provider>
  );
}

export default App;
