import React from 'react'
import NavBar from './../components/NavBar'
import HeaderCal from './../components/HeaderCal'
import money from './../assets/money.png'
import Footer from '../components/Footer'


function MoneyCal() {
  return (
    <>
      <NavBar />
      <HeaderCal titleName="Money Calculator" titleColor="Yellow" imgName={money}/>
      <Footer emoji="💰"/>
    </>
  )
}

export default MoneyCal