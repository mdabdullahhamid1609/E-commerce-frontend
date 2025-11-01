import React from 'react'
import '../HeroBar/Hero1.css'
import hand_icon from '../../assets/hand_icon.png'
import arrow from '../../assets/arrow.png'
import hero_img from '../../assets/hero_image.png'



const Hero1 = () => {
  return (
    <>
    <div className='hero'>
        <div className='hero-left'>
            <h2>NEW ARRIVALS</h2>
            <div>
                <div className='hand-icon'>
                    <p>new</p>
                    <img src={hand_icon} alt="" />
                </div>
                <p>collections</p>
                <p>for everyones</p>
            </div>
            <div className='hero-latest-btn'>
                <div>latest collections</div>
                <img src={arrow} alt="" className='bg-amber-800'/>
            </div>

        </div>
        <div className='hero-right'>
            <img src={hero_img} alt="" />

        </div>
    </div>
    </>
  )
}

export default Hero1
