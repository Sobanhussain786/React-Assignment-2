import React from 'react'
import Button from './Button'

const Input = ({type,label}) => {
  
    return (
    <>
      <input style={{
        width:"50%",
        borderRadius:"24px",
        padding:"12px",
        border:"1px solid black",
         marginLeft:"12px"
      }} type={type} placeholder={label}></input><br /><br />
    

    </>
  )
}

export default Input
