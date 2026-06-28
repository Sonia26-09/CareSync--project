import React, { useState } from 'react'
import './Auth.css'
import { NavLink, useNavigate } from "react-router";
import toast from 'react-hot-toast';
const Register = () => {
    const[name,setname]=useState('');
    const[email,setemail]=useState('');
    const[password,setpassword]=useState('');

const navigate=useNavigate()


   const handleSubmit = (e) => {
      e.preventDefault();

  try {
    console.log("register", {name,email,password,});
    toast.success("Register successful");
    navigate("/login");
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
        <h2> Create a account</h2>
        <p>Please enter your details to register</p>
        <div className=" form -group mb-3">
         <input type='text' placeholder="Enter your name" value={name} onChange={(e) => setname(e.target.value)}/>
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
        disabled ={!name || !email ||!password }
        onClick ={handleSubmit}
         >
        REGISTER
        </button>
        <p className="mt-3">Already A user ? <NavLink to ="/login"> Login here</NavLink></p>
    </div>
    </div>
    </>
  )
}

export default Register
