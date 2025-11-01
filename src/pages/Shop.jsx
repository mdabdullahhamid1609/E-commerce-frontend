import React from 'react'
import Hero1 from '../components/HeroBar/Hero1'
import Popular from '../components/Popular/Popular'
import Offers from '../components/Offers/Offers'
import NewColl from '../components/NewCollections/NewColl'
import NewsLetter from '../components/NewsLetter/NewsLetter'

const Shop = () => {
  return (
    <>
    <div>
      <Hero1 />
      <Popular />
      <Offers/>
      <NewColl />
      <NewsLetter />
      
    </div>
    </>
  )
}

export default Shop
