import React, { useState,useEffect } from "react";
import { useDispatch,useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { getUserData } from "../../redux/actions/authActions";
import { reset } from "../../redux/slice/authSlice";
import toast from "react-hot-toast";
import { updateUserData } from "../../redux/actions/authActions";
import {getLoginUserDetails} from "../../redux/actions/authActions";


const EditUserProfile = ({ isOpen, onClose }) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
const [gender, setGender] = useState("");
const [phone, setPhone] = useState("");
const [dob, setDob] = useState("");
const [address, setAddress] = useState("");
const [image, setImage] = useState("");

useEffect(() => {
  dispatch(getUserData());
}, [dispatch]);

const { user, success, error } = useSelector(
  (state) => state.auth
);
useEffect(() => {
  if (user) {
    setName(user?.name);
    setPhone(user?.phone || "");
    setGender(user?.gender || "");
    setDob(user?.dob || "");
    setAddress(user?.address || "");
    setImage(user?.image || "");
  }
}, [user]);

//handle Update
const handleUpdate = (id) => {
  const formData = new FormData();
formData.append("image", image);
formData.append("name", name);
formData.append("phone", phone);
formData.append("address", address);
formData.append("gender", gender);
dispatch(reset());
dispatch(updateUserData({id, formData}));

};

useEffect(() => {
  if (success) {
    toast.success("User Updated");
    dispatch(reset());
    onClose();
  }
  if(error){
    toast.error(error);
  }
}, [dispatch, success, error, onClose]);


  if (!isOpen) return null;

  return (
    <>
      <div
        className="modal d-block"
        tabIndex="-1"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            
            <div className="modal-header">
              <h5 className="modal-title">Edit Your Profile</h5>

              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              ></button>
            </div>

            <div className="modal-body">
              {/* Profile Image */}
              <div className="text-center mb-3">
                <img
                 src={`data:image/jpeg;base64,${user?.image}`}
                  alt="profile"
                  width="100"
                  height="100"
                  className="rounded-circle border"
                />
              </div>

              <div className="mb-3">
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="row mb-3">
                <div className="col">
                  <select
                    className="form-select"
                    name="gender"
                   value={gender}
                   onChange={(e) => setGender(e.target.value)}
                  >
                    <option>Female</option>
                    <option>Male</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="col">
                  <input
                    type="date"
                    className="form-control"
                    name="dob"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                  />
                </div>
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Phone"
                  name="phone"
                 value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Address"
                  name="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Close
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={()=>handleUpdate(user?._id)}
              >
                Save Changes
              </button>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default EditUserProfile;