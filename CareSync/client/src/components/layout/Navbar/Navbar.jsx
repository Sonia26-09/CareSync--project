import React from "react";
import Topbar from "./Topbar";
import NavMenu from "./NavMenu";
import { NavLink } from "react-router";
import logo from "../../../assets/Caresynclogo.jpg";

const Navbar = () => {
  return (
    <div className="navbar-container sticky-top">
      <div className="row">
        {/* Logo Section */}
        <div className="col-md-3">
          <NavLink to="/" className="text-decoration-none">
            <div className="logo-section">
              <img
                src={logo}
                alt="CareSync Logo"
                className="brand-logo"
              />

              <div className="brand-text">
                <h3>CareSync</h3>
                <p>Digital Healthcare Platformm</p>
              </div>
            </div>
          </NavLink>
        </div>

        {/* Topbar + Menu */}
        <div className="col-md-9">
          <div>
            <Topbar />
          </div>

          <div>
            <NavMenu />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;