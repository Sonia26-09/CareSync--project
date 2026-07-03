import React, { useState,useEffect } from "react";
import { useDispatch,useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { resetPassword } from "../../redux/actions/authActions";
import { reset } from "../../redux/slice/authSlice";
import toast from "react-hot-toast";
import { logout } from "../../redux/slice/authSlice";
const ResetPassword = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const {success,error}=useSelector((state) =>state.auth);
 const handleResetPassword = async () => {
  if (!oldPassword || !newPassword) {
    return toast.error("Please Provide old or new password");
  }

  const result = await dispatch(
    resetPassword({ id, oldPassword, newPassword })
  );

  if (resetPassword.fulfilled.match(result)) {
    toast.success("Password Updated Successfully");

    dispatch(logout());
    dispatch(reset());

    navigate("/login");
  } else {
    toast.error(result.payload);
  }
};
useEffect(()=>{},[dispatch,success,navigate,error]);

  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center"
      style={{ minHeight: "80vh" }}>
      <h1>Reset Your Password</h1>

      <div className="mb-3">
        <label htmlFor="" className="me-3">
          Enter Your Old Password
        </label>
        <input
        type="password"
       value={oldPassword}
       onChange={(e) => setOldPassword(e.target.value)}
       className="from-control"
/>
      </div>

      
      <div className="mb-3">
        <label htmlFor="" className="me-3">
          Enter Your New Password
        </label>
        <input
        type="password"
       value={newPassword}
       onChange={(e) => setNewPassword(e.target.value)}
       className="from-control"
/>
      </div>
      <button className="btn btn-primary" onClick={handleResetPassword}>
        Reset Password
      </button>
    </div>
  );
};

export default ResetPassword;