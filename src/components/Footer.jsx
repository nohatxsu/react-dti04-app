import React from 'react'

const footerStyle = {
    fontFamily: 'Itim',
    fontsize: '20px',
}

export default function Footer({emoji}) {
  return (
    <div style={{textAlign: 'center'}}>
        <h1 style={footerStyle}>Created by A {emoji}</h1>
        <br />
        <h1 style={footerStyle}>Copyright © 2025 Southeast Asia University</h1>
    </div>
  )
}
