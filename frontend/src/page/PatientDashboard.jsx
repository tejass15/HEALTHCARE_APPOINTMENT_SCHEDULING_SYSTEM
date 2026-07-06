// src/pages/PatientDashboard.jsx
import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../css/patientDashboard.css";
import PatientLayout from "../components/PatientLayout";
import { useSelector } from "react-redux";

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. SAFE SESSION DETECTOR (Checks Redux FIRST, falls back to sessionStorage immediately)
  const reduxUser = useSelector((state) => state.auth?.user);
  const storedUser = sessionStorage.getItem("user");
  const user = reduxUser || (storedUser ? JSON.parse(storedUser) : null);

  const fullName = user?.fullName || "Patient";
  const patientId = user?.id;

  useEffect(() => {
    let isMounted = true;

    const fetchAppointments = async () => {
      // If there's no patientId yet, don't let axios make a broken request
      if (!patientId) {
        console.warn("⚠️ Dashboard Warning: patientId is missing or empty.");
        setLoading(false);
        return;
      }

      try {
        const token = sessionStorage.getItem("token");
        if (!token) return;

        const response = await axios.get(
          `http://localhost:8080/api/appointments/patient/${patientId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (isMounted) {
          setAppointments(Array.isArray(response.data) ? response.data : []);
          setLoading(false);
        }
      } catch (error) {
        console.error("❌ Dashboard Synchronization Error:", error);
        if (isMounted) {
          setAppointments([]);
          setLoading(false);
        }
      }
    };

    fetchAppointments();

    return () => {
      isMounted = false;
    };
  }, [patientId]);

  // 2. COUNTS CALCULATION
  const counts = useMemo(() => {
    return {
      total: appointments.length,
      pending: appointments.filter((a) => a.status?.toUpperCase() === "PENDING").length,
      approved: appointments.filter((a) => a.status?.toUpperCase() === "APPROVED").length,
      completed: appointments.filter((a) => a.status?.toUpperCase() === "COMPLETED").length,
    };
  }, [appointments]);

  // 3. DIAGNOSTIC GUARD: If session data is completely missing, show a clear warning instead of a blank screen
  if (!patientId) {
    return (
      <div className="p-5 text-center text-danger fw-bold">
        <h3>Session Authentication Broken</h3>
        <p className="text-muted">Could not read your Patient ID. Please try logging out and logging back in again.</p>
        <Link to="/login" className="btn btn-primary mt-3">Go to Login</Link>
      </div>
    );
  }

  return (
          

      <div className="patient-dashboard">
          <PatientLayout/>
        <div className="dashboard-content animate__animated animate__fadeIn">
          
          {/* WELCOME BANNER */}  
          <div className="welcome-section d-flex align-items-center justify-content-between p-4 mb-4 rounded-4 bg-light shadow-sm">
            <div>
              <h1 className="fw-bold text-dark">Welcome, {fullName}!</h1>
              <p className="text-muted">Manage your healthcare appointments and tracking metrics easily.</p>
            </div>
            <img
              src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg"
              alt="medical decoration"
              style={{ width: "120px", height: "auto" }}
            />
          </div>

          {/* METRICS CARDS ROW */}
          <div className="dashboard-cards row g-3 mb-4">
            <div className="col-md-3">
              <div className="card border-0 p-4 shadow-sm text-center bg-white rounded-3">
                <h2 className="text-primary fw-bold display-5">{counts.total}</h2>
                <p className="text-muted mb-0 fw-semibold">Total Appointments</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 p-4 shadow-sm text-center bg-white rounded-3 border-start border-warning border-4">
                <h2 className="text-warning fw-bold display-5">{counts.pending}</h2>
                <p className="text-muted mb-0 fw-semibold">Pending Review</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 p-4 shadow-sm text-center bg-white rounded-3 border-start border-success border-4">
                <h2 className="text-success fw-bold display-5">{counts.approved}</h2>
                <p className="text-muted mb-0 fw-semibold">Approved Slots</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 p-4 shadow-sm text-center bg-white rounded-3 border-start border-info border-4">
                <h2 className="text-info fw-bold display-5">{counts.completed}</h2>
                <p className="text-muted mb-0 fw-semibold">Completed Visits</p>
              </div>
            </div>
          </div>

          {/* QUICK ACTION CONTROLS */}
          <div className="quick-actions d-flex gap-3 mb-4">
            <Link to="/doctors" className="btn btn-primary px-4 py-2 rounded-pill shadow-sm fw-bold">
              <i className="bi bi-calendar-plus me-2"></i> Book Appointment
            </Link>
            <Link to="/my-appointments" className="btn btn-outline-secondary px-4 py-2 rounded-pill fw-bold">
              <i className="bi bi-eye me-2"></i> View All Records
            </Link>
          </div>

          {/* DATA RECENT APPOINTMENTS INTERACTIVE TABLE */}
          <div className="appointment-section bg-white p-4 shadow-sm rounded-4">
            <h3 className="fw-bold mb-3 text-dark">Recent Appointments</h3>

            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" role="status"></div>
                <h5 className="mt-2 text-muted">Loading schedule details...</h5>
              </div>
            ) : appointments.length === 0 ? (
              <div className="text-center py-4">
                <i className="bi bi-calendar-x display-4 text-muted"></i>
                <p className="text-muted mt-2">No upcoming or historical appointments logged.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle table-hover border-0">
                  <thead className="table-light">
                    <tr>
                      <th>Doctor Name</th>
                      <th>Appointment Date</th>
                      <th>Time Slot</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appointment) => (
                      <tr key={appointment.id}>
                        <td className="fw-semibold text-dark">
                          Dr. {appointment.doctor?.fullName || "Specialist"}
                        </td>
                        <td className="text-muted">{appointment.appointmentDate}</td>
                        <td className="text-muted">{appointment.appointmentTime}</td>
                        <td>
                          <span className={`badge px-3 py-2 rounded-pill fs-6 bg-${
                            appointment.status === "PENDING" ? "warning text-dark" :
                            appointment.status === "APPROVED" ? "success" :
                            appointment.status === "COMPLETED" ? "info" : "secondary"
                          }`}>
                            {appointment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      </div>
  
  );
};

export default PatientDashboard;