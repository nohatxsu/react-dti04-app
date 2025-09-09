import React from 'react'
import NavBar from './../components/NavBar'

function NotFound() {
  return (
    <>
    <NavBar />
    <h1 style={{textAlign: 'center', marginTop: '100px',fontFamily: 'Itim',}}>
        404 - Page Not Found
    </h1>
    <h1 style={{textAlign: 'center', fontFamily: 'Noto Sans Thai',}}>
        ไม่พบเพจที่คุณต้องการ
    </h1> 
    </>
  )
}

export default NotFound