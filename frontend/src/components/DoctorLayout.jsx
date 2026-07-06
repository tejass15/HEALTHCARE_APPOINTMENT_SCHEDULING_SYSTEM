import { Link, useNavigate } from "react-router-dom";
import "../css/doctorLayout.css";
import { useEffect, useState } from "react";
import { getUnreadCount } from "../services/notificationService";

const DoctorLayout = ({ children }) => {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);

  // Safe session context parsing strings 
  const user = JSON.parse(sessionStorage.getItem("user"));
  const userId = user?.id || user?.userId || sessionStorage.getItem("userId");
  const doctorName = user?.fullName || sessionStorage.getItem("fullName") || "Specialist";

  const loadCount = async () => {
    try {
      if (userId) {
        const res = await getUnreadCount(userId);
        setCount(res.data);
      }
    } catch (err) {
      console.error("Layout notification badge aggregation block error:", err);
    }
  };

  useEffect(() => {
    if (userId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadCount();
    }
    const interval = setInterval(loadCount, 5000); // auto refresh every 5 sec
    return () => clearInterval(interval);
  }, [userId]);

  const handleLogout = () => {
    sessionStorage.clear(); // Clear all dead context tokens cleanly out of the active window tab
    alert("Logout Successfully");
    navigate("/login");
  };

  return (
    <div className="doctor-sidebar-layout">
      {/* PERSISTENT LEFT SIDEBAR ACCESSIBILITY LAYER */}
      <div className="doctor-sidebar">
        
        <div className="sidebar-top">
          <h2 className="logo-text">Healthcare</h2>
          <span className="doctor-panel-badge">Doctor Panel</span>
        </div>

        {/* ✅ ADDED: Doctor Mini Profile Identity Panel */}
        <div className="sidebar-doctor-profile-card">
          <div className="sidebar-avatar-frame">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png" 
              alt="Active Practitioner Account Avatar" 
            />
          </div>
          <div className="sidebar-profile-meta">
            <h4 className="sidebar-doctor-name">Dr. {doctorName}</h4>
            <p className="sidebar-doctor-status"><span className="status-dot"></span> Active Duty</p>
          </div>
        </div>

        {/* NAVIGATION LINKS GRID MATRIX */}
        <div className="sidebar-links">
          <Link to="/doctor-dashboard" className="sidebar-link">
            <i className="bi bi-speedometer2"></i>
            <span>Dashboard</span>
          </Link>

          <Link to="/doctor-appointments" className="sidebar-link">
            <i className="bi bi-calendar-check"></i>
            <span>Appointments</span>
          </Link>

          <Link to="/doctor-availability" className="sidebar-link">
            <i className="bi bi-calendar2-week"></i>
            <span>Availability</span>
          </Link>

          <Link to="/doctor-patients" className="sidebar-link">
            <i className="bi bi-people-fill"></i>
            <span>Patients</span>
          </Link>

          <Link to="/doctor/create-report" className="sidebar-link">
            <i className="bi bi-file-earmark-medical"></i>
            <span>Create Report</span>
          </Link>

          <Link to="/doctor/patient-report" className="sidebar-link">
            <i className="bi bi-journal-medical"></i>
            <span>Reports</span>
          </Link>

          <Link to="/doctor-profile" className="sidebar-link">
            <i className="bi bi-person-circle"></i>
            <span>Profile</span>
          </Link>

          <Link to="/doctorNotifications" className="sidebar-link bell-wrapper">
            <i className="bi bi-bell"></i>
            <span>Notifications</span>
            {count > 0 && (
              <span className="bell-badge animate__animated animate__pulse animate__infinite">
                {count}
              </span>
            )}
          </Link>
        </div>

        {/* DESTRUCTIVE SESSION CLEANER OUTLET */}
        <div className="logout-section">
          <button className="logout-btn" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right"></i>
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* CORE WRAPPED SUB-PAGES INJECT HERE WITHOUT OVERLAPS */}
      <div className="doctor-main-content">
        {children}
      </div>
    </div>
  );
};

export default DoctorLayout;