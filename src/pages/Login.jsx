import React from 'react'
import './CSS/login.css'
const Login = () => {
  return (
    <>
    <div className='loginsignup'>
      <div className="login-signup-container">
        <h1>Sign up</h1>
        <div className="loginsignup-feilds">
          <input type="text" placeholder='yourname' />
          <input type="email" placeholder='email address' />
          <input type="password" placeholder='password' />
          </div>
          <button>Continue</button>
          <p className='loginsignup-login'>Already have an account ? <span>login</span></p>
<div className="loginsiginup-agree">
  <input type="checkbox" name="" id="" />
  <p>by continuing.., i agree to the terms of use & privacy policies</p>
</div>
</div>
    </div>
    </>
  )
}

export default Login
