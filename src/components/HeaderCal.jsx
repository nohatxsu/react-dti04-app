import React from 'react'

function HeaderCal(props) {
  return (
    <div>
      <h1 style={{textAlign: 'center', color: props.titleColor}}>
      {props.titleName}
      </h1>
      <img style={{display: 'block', margin: '0 auto', width: '150px'}}
        src={props.imgName} alt=""/>
    </div>
  )
}

export default HeaderCal