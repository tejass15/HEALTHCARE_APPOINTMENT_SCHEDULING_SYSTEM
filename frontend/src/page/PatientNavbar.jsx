
import { Link } from "react-router-dom";

import "../css/doctors.css";

function PatientNavbar(){
    return(
        
            <div className="patient-dashboard">

      {/* SIDEBAR */}

      <div className="sidebar">

        <h2>HealthCare</h2>

        <Link to="/patient/dashboard">
          Dashboard
        </Link>

        <Link to="/doctors">
          Doctors
        </Link>

        <Link to="/my-appointments">
          Appointments
        </Link>

        <Link to="/notifications">
          Notifications
        </Link>

        <Link to="/profile">
          Profile
        </Link>

      </div>
    </div>
        
    );
}

export default PatientNavbar;