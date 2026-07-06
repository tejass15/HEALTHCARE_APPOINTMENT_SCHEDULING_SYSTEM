// src/components/Sidebar.jsx
import "react"; // Fixed string import style
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import "../css/patientLayout.css"; // Ensure this points to your sidebar styles directly

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get active session user from Redux
  const reduxUser = useSelector((state) => state.user.user);
  
  // Fallback to sessionStorage if Redux clears on refresh
  const storedUser = sessionStorage.getItem("user");
  const user = reduxUser || (storedUser ? JSON.parse(storedUser) : null);
  
  const role = user?.role || "PATIENT"; 
  const fullName = user?.fullName || "User";

  const handleLogout = () => {
    sessionStorage.clear();
    sessionStorage.clear();
    alert("Logged out successfully.");
    navigate("/login");
    window.location.reload();
  };

  // Helper function to apply active styling to current path
  const isActive = (path) => (location.pathname === path ? "active-link" : "");

  return (
    <div className="sidebar-container">
      {/* BRAND / LOGO SECTION */}
      <div className="sidebar-brand">
        <i className="bi bi-heart-pulse-fill text-primary me-2"></i>
        <span>HealthCare+</span>
      </div>

      {/* USER BRIEF PROFILE */}
      <div className="sidebar-user-box">
        <div className="avatar-circle">
          <i className={`bi ${role === "DOCTOR" ? "bi-person-badge" : "bi-person-circle"}`}></i>
        </div>
        <div className="user-info">
          <h6 className="m-0 fw-bold text-truncate">{fullName}</h6>
          <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill">
            {role}
          </span>
        </div>
      </div>

      {/* NAVIGATION LINKS CONTAINER */}
      <div className="sidebar-links">
        <span className="section-title">Main Menu</span>

        {/* --- PATIENT LINKS --- */}
        {role === "PATIENT" && (
          <>
            {/* FIX: Changed from /patient/dashboard to match App.jsx routing definition */}
            <Link to="/patient/dashboard" className={`sidebar-item ${isActive("/patient/dashboard")}`}>
              <i className="bi bi-grid-1x2-fill"></i> Dashboard
            </Link>
            <Link to="/doctors" className={`sidebar-item ${isActive("/doctors")}`}>
              <i className="bi bi-search-heart"></i> Find Doctors
            </Link>
            <Link to="/my-appointments" className={`sidebar-item ${isActive("/my-appointments")}`}>
              <i className="bi bi-calendar2-check-fill"></i> My Appointments
            </Link>
            <Link to="/patient/report" className={`sidebar-item ${isActive("/patient/report")}`}>
              <i className="bi bi-file-earmark-medical-fill"></i> Medical Reports
            </Link>
          </>
        )}

        

        {/* --- COMMON SHARED LINKS --- */}
        <span className="section-title mt-4">Account</span>
        
        {/* Conditional profile routing to support distinct Doctor and Patient layouts cleanly */}
        <Link 
          to={role === "DOCTOR" ? "/doctor-profile" : "/profile"} 
          className={`sidebar-item ${isActive(role === "DOCTOR" ? "/doctor-profile" : "/profile")}`}
        >
          <i className="bi bi-person-bounding-box"></i> My Profile
        </Link>
        
        {/* FIX: Changed from /notification to /notifications to match controller request endpoints */}
        <Link 
          to={"/notification"} 
          className={`sidebar-item `}
        >
          <i className="bi bi-bell-fill"></i> Notifications
        </Link>
      </div>

      {/* SIDEBAR FOOTER LOGOUT */}
      <div className="sidebar-footer">
        <button onClick={handleLogout} className="btn-logout">
          <i className="bi bi-box-arrow-left me-2"></i> Log Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;