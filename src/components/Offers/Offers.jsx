import React from 'react'
import './Offer.css'
import exclusive_image from '../../assets/exclusive_image.png'
const Offers = () => {
  return (
    <>
    <div  className='offers'>
        <div className='offer-left'>
            <h1>Exclusive</h1>
            <h1>Offer for you</h1>
            <p>only on best sellers</p>
            <button>Check Offer</button>
        </div>
        <div className='offer-right'>
            <img src={exclusive_image}alt="" />
        </div>
    </div>

    </>
  )
}

export default Offers
