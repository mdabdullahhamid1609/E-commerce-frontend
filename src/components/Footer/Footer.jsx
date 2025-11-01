import React from 'react'
import './Footer.css'
import footer_logo from '../../assets/logo_big.png'
import insta_icon from '../../assets/instagram_icon.png'
import whatsapp_icon from '../../assets/whatsapp_icon.png'
import printest_icon from '../../assets/pintester_icon.png' //

const Footer = () => {
  return (
    <>
    <div className='footer'>
        <div className='footer-logo'>
            <img src={footer_logo} alt="" />
            <p>Shopper</p>
        </div>
        <ul className='footerl-links'>
            <li>Company</li>
            <li>Offices</li>
            <li>Products</li>
            <li>About</li>
            <li>Contact</li>

        </ul>
        <div className='footer-icon-social'>
        <div className='footer-icons-containers'><img src={insta_icon} alt="" /></div>
        <div className='footer-icons-containers'><img src={whatsapp_icon} alt="" /></div>
        <div className='footer-icons-containers'><img src={printest_icon} alt="" /></div>
        </div>
        <div className="footer-copyrights"><hr /> <p>Copyrights @ 2025 = all rights are reserved</p></div>
    </div>
    </>  
  )
}

export default Footer
