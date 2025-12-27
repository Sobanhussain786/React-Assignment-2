import React from 'react'

const Button = (btn) => {
  return (
    <>
      <button style={{
        padding:"10px 20px",
        borderRadius:"160px",
        marginLeft:"20px",
        fontSize:"16px",
        backgroundColor:"black",
        color:"white",
       
        cursor:"pointer"
      }}>{btn.text}</button>
    </>
  )
}

export default Button
