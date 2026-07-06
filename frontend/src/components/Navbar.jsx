import "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      {/* 🛠️ FIXED TO TOP ADDED HERE */}
      <nav className="navbar navbar-expand-lg custom-navbar fixed-top">
        <div className="container">

          {/* Logo */}
          <Link className="navbar-brand brand-logo" to="/">
            HealthCare+
          </Link>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link nav-custom-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link nav-custom-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link nav-custom-link" to="/services">Services</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link nav-custom-link" to="/contact">Contact</Link>
              </li>
            </ul>

            {/* Buttons */}
            <div className="d-flex ms-lg-4 mt-3 mt-lg-0">
              <Link className="btn login-btn me-2" to="/login">Login</Link>
            </div>
          </div>

        </div>
      </nav>
    </>
  );
}

export default Navbar;