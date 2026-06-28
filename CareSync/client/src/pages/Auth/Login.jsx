import React, { useState } from 'react'
import './Auth.css'
import { NavLink, useNavigate } from "react-router";
import toast from 'react-hot-toast';
const Login = () => {
    const[email,setemail]=useState('');
    const[password,setpassword]=useState('');

const navigate=useNavigate()


   const handleSubmit = (e) => {
      e.preventDefault();

  try {
    console.log("login", {name,email,password,});
    toast.success("login successful");
navigate("/user/profile");
    setname("");
    setemail("");
    setpassword("");
  } catch (error) {
    console.log(error);
    toast.error(error)
  }
};
  return (
    <>
    <div className="auth-container">
      <div className="card">
        <h2>Login</h2>
        <p>Please enter your email & password </p>
        <div className=" form -group mb-3">
        </div>

        <div className=" form -group mb-3">
         <input type='email' placeholder="Enter your email address" value={email} onChange={(e) => setemail(e.target.value)}/>
        </div>

        <div className=" form -group mb-3">
         <input type='password' 
         placeholder="Enter your password" 
         value={password} 
         onChange={(e) => setpassword(e.target.value)}/>
        </div>
        <button className="btn btn-primary" 
        disabled ={ !email ||!password }
        onClick ={handleSubmit}
         >
        LOGIN
        </button>
        <p className="mt-3"> Not A user ? <NavLink to ="/register"> Register here</NavLink></p>
    </div>
    </div>
    </>
  )
}

export default Login
