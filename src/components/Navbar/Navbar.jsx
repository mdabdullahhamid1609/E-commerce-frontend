import React from 'react'
import './Navbar.css';
import logo from '../../assets/logo.png'
import cart_icon from "../../assets/cart_icon.png";
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../Context/ShopContext';
import { useContext } from 'react';
const Navbar = () => {
    const [menu , setMenu] = useState("")
    const { getTotalCartItems } = useContext(ShopContext)
  return (
    <>
    <div className='navbar'>
        <div className='nav-logo'>
            <img src={logo} alt="" />
            <p>Shopper</p>
            <ul className='nav-menu'>
                <li onClick={(()=> {setMenu("shop")})}><Link style={{textDecoration: 'none'}} to={'/'}>shop</Link>{menu ==="shop" ?<hr />: <></>}</li>
                <li onClick={(()=> {setMenu("mens")})}><Link  style={{textDecoration: 'none'}} to={'/mens'}>Men</Link>{menu ==="mens" ?<hr />: <></>}</li>
                <li onClick={(()=> {setMenu("womens")})}><Link  style={{textDecoration: 'none'}} to={'/womens'}>Women</Link>{menu ==="womens" ?<hr />: <></>}</li>
                <li onClick={(()=> {setMenu("kids")})}><Link   style={{textDecoration: 'none'}} to='/kids'>Kids</Link>{menu ==="kids" ?<hr />: <></>}</li>
                 
            </ul>
            <div className='nav-login-content'>
                <Link to='/Login'><button>Login</button></Link>
               <Link to='/Cart'> <img src={cart_icon} alt="" /></Link> 
                <div className="nav-cart-count">{getTotalCartItems()}</div>

            </div>
        </div>
    </div>
    </>
  )
}

export default Navbar
