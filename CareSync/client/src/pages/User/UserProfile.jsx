import React, { useState ,useEffect} from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'
import EditUserProfile from './EditUserProfile'
import { useDispatch,useSelector } from 'react-redux'
import { getLoginUserDetails } from '../../redux/actions/authActions'
import { logout } from '../../redux/slice/authSlice'
import { reset } from '../../redux/slice/authSlice'
import { Link } from 'react-router'
const UserProfile = () => {

const navigate =useNavigate()
const[isOpen,setIsOpen]=useState(false)
const dispatch=useDispatch();
const {user}=useSelector(state =>state.auth)

useEffect(()=>{
dispatch(reset());
const localData=localStorage.getItem('appData');
const appData = JSON.parse(localData);
if (appData?.user?._id) {
  dispatch(getLoginUserDetails(appData.user._id));
}
}, [dispatch]);
const handleLogout =() =>{
   dispatch(logout());
   localStorage.removeItem('appData');
   navigate('/login')
   toast.success('logout successfully')
};


  return (
    <>
    <div className="container mt-5">
        <div className="row">
            <h2 className="text-center">Manage Your Account & Appointments</h2>
            <div className="col-md-3">
                <img src={`data:image/jpeg;base64,${user?.image}`} alt="userPic" className="card p-2" width={200}  />
            </div>
            <div className="col-md-8 mb-3">
             <div className="user-container mb-3">
                <h6>Name:{user?.name}</h6>
                 <h6>Gender:{user?.gender|| "NA"}</h6>
                  <h6>DOB :{user?.dob|| "NA"}</h6>
                   <h6>Email :{user?.email}</h6>
                    <h6>Phone :{user?.phone|| "NA"}</h6>
                     <h6>Address:{user?.address || "NA"}</h6>
                     <h4>
                     < Link to={`/user/reset-password/${user?._id}`}>Reset Password</Link>
                     </h4>
             </div>
             {/* {buttons} */}
             <div className="button-container mt-5">
            <button className="btn btn-warning " onClick={() =>setIsOpen(!isOpen)}>
            <i className="fa-solid fa-pen-to-square"></i>Edit Profile</button>
             <button className="btn btn-primary ms-3" onClick={() =>navigate('/user/appointments')}>
            <i className="fa-solid fa-list"></i> Appointments</button>
             <button className="btn btn-danger  ms-3" onClick={handleLogout}>
            <i className="fa-solid fa-power-off"></i> LOGOUT</button>
             </div>
            </div>
        </div>
    </div>

    {/* {edit modal} */}
    {isOpen && <EditUserProfile isOpen={isOpen} onClose={() =>setIsOpen(false)}   /> }
    </>
  )
}

export default UserProfile
