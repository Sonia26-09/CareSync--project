import React, { useState } from "react";

const EditUserProfile = ({ isOpen, onClose }) => {
  const [userData, setUserData] = useState({
    name: "",
    gender: "Female",
    dob: "",
    phone: "",
    address: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    console.log(userData);
    onClose();
  };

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
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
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
                />
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
                  name="name"
                  value={userData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="row mb-3">
                <div className="col">
                  <select
                    className="form-select"
                    name="gender"
                    value={userData.gender}
                    onChange={handleChange}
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
                    value={userData.dob}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Phone"
                  name="phone"
                  value={userData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Address"
                  name="address"
                  value={userData.address}
                  onChange={handleChange}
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
                onClick={handleSubmit}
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