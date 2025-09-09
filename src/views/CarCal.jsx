import React from 'react'
import NavBar from './../components/NavBar'
import HeaderCal from './../components/HeaderCal'
import car from './../assets/car.png'
import Footer from '../components/Footer'

function CarCal() {
  return (
    <>
      <NavBar />
      <HeaderCal titleName="Car Calculator" titleColor="Red" imgName={car}/>
      <Footer emoji="🚗"/>
    </>

  )
}

export default 
CarCal