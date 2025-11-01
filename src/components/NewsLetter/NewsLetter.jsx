import React from 'react'
import './NewsLetter.css'
const NewsLetter = () => {
  return (
    <>
    <div className='newsletter'>
        <h1>get exclusive offer on your emails</h1>
        <p>subscribe to our newsletter and stsy updated</p>
        <div>
            <input type="email" placeholder='email enter your'/>
            <button>Subscribe</button>
        </div>

    </div>
    </>
  )
}

export default NewsLetter
