import React from 'react'
import NavBar from './../components/NavBar'
import HeaderCal from './../components/HeaderCal'
import square from './../assets/square.png'
import Footer from '../components/Footer'

function SquareCal() {
  return (
    <>
      <NavBar />
      <HeaderCal titleName="Square Calculator" titleColor="Blue" imgName={square}/>
      <Footer emoji="🟦"/>
    </>
  )
}

export default SquareCal