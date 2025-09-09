import React from 'react'
import NavBar from './../components/NavBar'
import HeaderCal from '../components/HeaderCal'
import bmr from './../assets/bmr.png'
import Footer from './../components/Footer'


function BmrCal() {
  return (
    <>
      <NavBar />
      <HeaderCal titleName="BMR Calculator" titleColor="Green" imgName={bmr}/>
      <Footer emoji="💪"/>
    </>
  )
}

export default BmrCal