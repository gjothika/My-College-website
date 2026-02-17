import React from 'react'
import Carousel from '../components/Carousel'
import Welcome from '../components/Welcome'
import Activities from '../components/Activities'

const Home = () => {
  return (
    <div>
      <Carousel />
      <Welcome />
      <Activities />
    </div>
  )
}

export default Home
