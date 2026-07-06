import { Link, useNavigate } from "react-router-dom";

import "../css/adminSidebar.css";

const AdminSidebar = () => {

  const navigate = useNavigate();

  const handleLogout = () => {

    sessionStorage.clear();

    navigate("/login");
  };

  return (

    <div className="admin-sidebar">

      {/* LOGO */}

      <div className="sidebar-logo">

        <h2>
          HealthCare
        </h2>

        <p>
          Admin Panel
        </p>

      </div>

      {/* MENU */}

      <ul className="sidebar-menu">

        <li>

          <Link to="/admin/dashboard">

            <i className="bi bi-speedometer2"></i>

            Dashboard

          </Link>

        </li>

        <li>

          <Link to="/admin/add-doctor">

            <i className="bi bi-person-badge"></i>

            Add Doctor

          </Link>

        </li>

        <li>

          <Link to="/admin/doctors">

            <i className="bi bi-person-badge"></i>

             Doctor

          </Link>

        </li>

        <li>

          <Link to="/admin/patients">

            <i className="bi bi-people"></i>

            Patients

          </Link>

        </li>

        <li>

          <Link to="/admin/appointments">

            <i className="bi bi-calendar-check"></i>

            Appointments

          </Link>

        </li>

        <li>

          <Link to="/admin/profile">

            <i className="bi bi-person-circle"></i>

            Profile

          </Link>

        </li>

      </ul>

      {/* LOGOUT */}

      <div className="sidebar-bottom">

        <button
          onClick={handleLogout}
          className="logout-btn"
        >

          <i className="bi bi-box-arrow-right"></i>

          Logout

        </button>

      </div>

    </div>
  );
};

export default AdminSidebar;