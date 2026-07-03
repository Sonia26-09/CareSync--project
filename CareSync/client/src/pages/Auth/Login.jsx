import React, { useEffect, useState } from 'react'
import './Auth.css'
import { NavLink, useNavigate } from "react-router";
import { useDispatch,useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { reset } from '../../redux/slice/authSlice';
import { login } from '../../redux/actions/authActions';
const Login = () => {
    const[email,setemail]=useState('');
    const[password,setpassword]=useState('');

const dispatch=useDispatch();
const navigate=useNavigate();

const {error,success} =useSelector(state =>state.auth)

   const handleSubmit = (e) => {
      e.preventDefault();
    if( !email || !password){
    toast.error("Please fill all the fields");
    return;
  }
  dispatch(login({ email, password }));
};

useEffect(()=>{
if(success){
  toast.success("login successful");
   navigate("/doctors");
    setemail("");
    setpassword("");
    dispatch(reset());
}
if(error){
  console.log(error);
    toast.error(error)
}

},[dispatch,error,success,navigate])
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
