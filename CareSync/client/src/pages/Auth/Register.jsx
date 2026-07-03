import React, { useEffect, useState } from 'react'
import './Auth.css'
import { NavLink, useNavigate } from "react-router";
import { useDispatch,useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { reset } from '../../redux/slice/authSlice';
import { register } from '../../redux/actions/authActions';

const Register = () => {
    const[name,setname]=useState('');
    const[email,setemail]=useState('');
    const[password,setpassword]=useState('');

const dispatch=useDispatch();
const navigate=useNavigate();

const {error,success} =useSelector(state =>state.auth)
   const handleSubmit = (e) => {
      e.preventDefault();
  if(!name || !email || !password){
    toast.error("Please fill all the fields");
    return;
  }
  dispatch(register({ name,email, password }));
};

useEffect(()=>{
if(success){
  toast.success("Register successful");
    navigate("/login");
    setname("");
    setemail("");
    setpassword("");
    dispatch(reset());
}
if(error){
  toast.error(error);
  dispatch(reset());
}

},[dispatch,error,success,navigate])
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
