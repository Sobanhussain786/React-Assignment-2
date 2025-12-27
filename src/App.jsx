
import React from 'react'
import "./App.css"
import Input from './Components/Input'
import Button from './Components/Button'

const App = () => {
  return (
    <div >
      <h1 style={{marginLeft:"18px"}}>Login Form</h1>
      <Input type="email"  label="Enter Email" />
      <Input type="password" label="Enter Password" />
      <Button text="Log In" />
      <Button text="Cancel" /><br/><br/>


      <h1 style={{marginLeft:"18px"}}>SignUp Form</h1>

       <Input type="text"  label="Enter Name" />
       <Input type="text"  label="Enter Surname" />
       <Input type="number"  label="Enter Phone Number" />

       <p style={{marginLeft:"29px",
        fontSize:"18px",
        marginTop:"0"
       }}>Date of Birth:</p>

       <Input type="date"   />
       <Input type="password" label="Enter New Password" />
       <Input type="email" label="Enter New Email" />


       {/* <p style={{marginLeft:"29px",
        fontSize:"18px",
        marginTop:"0"
       }}>Select Gender:</p>

       <Input className="radio" type="radio"/>Male 
       <Input className="radio" type="radio"/>Female */}
       <Button text="Sign In" />
      <Button text="Cancel" /><br/><br/>

    </div>
       
      
       
        
    
  )
}
export default App

