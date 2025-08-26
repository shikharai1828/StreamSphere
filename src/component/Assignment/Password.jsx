import React, { useState } from 'react'

const Password = () => {
  const[pass,setPass]=useState(false);
  
  

  return (
    <div className='pass'>
        <label>Password Toggler</label><br/>
        < input type={pass?"password":"text" }placeholder="Enter Your Password"/><br/>
        <input type="checkbox" onClick={()=>{setPass(!pass)}}/>Show Password
    
    </div>
  )
}

export default Password
