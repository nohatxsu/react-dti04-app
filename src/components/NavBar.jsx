import React from 'react'
import { Link } from 'react-router-dom'


function NavBar() {
const container = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1c6dc3ff',
    padding: '10px 40px',
}

const menu = {
    listStyleType: 'none',
    display: 'flex',
    gap: '15px',
}
    
const menuAction = {
    color: 'white',
    fontWeight: 'bold',
}

const linkAction = {
    textDecoration: 'none',
    color: '#ffffffff',
}

  return (
    <div style={container}>
    <div style = {{fontSize: '30px', fontWeight: 'bold', color: 'white'}}>DTI Calculator</div>
        <div>
        <ul style={menu}>
            <li style={menuAction}><Link style={linkAction} to="/">HOME</Link></li>
            <li style={menuAction}><Link style={linkAction} to="/calculator/moneyCal">MONEY Cal</Link></li>
            <li style={menuAction}><Link style={linkAction} to="/calculator/square">SQUARE Cal</Link></li>
            <li style={menuAction}><Link style={linkAction} to="/calculator/carCal">CAR Cal</Link></li>
            <li style={menuAction}><Link style={linkAction} to ="/calculator/bmrCal">BMR Cal</Link></li>
        </ul>
        </div>
    </div>
  )
}

export default NavBar