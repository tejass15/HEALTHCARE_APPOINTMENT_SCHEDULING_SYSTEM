import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminLayout";
import "../css/adminAppointments.css";

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const token = sessionStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:8080/api/admin/appointments",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setAppointments(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error fetching system appointments:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-layout-container">
      {/* PERSISTENT FIXED LEFT SIDEBAR */}
      <AdminSidebar />

      {/* MAIN MAIN VIEW CONTENT MAIN AREA */}
      <div className="admin-main-workspace animate__animated animate__fadeIn">
        
        <div className="admin-page-header mb-4">
          <div>
            <h1 className="page-title m-0">Global Appointments</h1>
            <p className="text-muted small m-0 mt-1">Monitor, trace, and audit schedule bookings across the active clinic user networks.</p>
          </div>
          <div className="system-counter-badge">
            Total Sessions: <strong>{appointments.length}</strong>
          </div>
        </div>

        {/* DATA CONTAINER CARD LAYOUT */}
        <div className="admin-table-card shadow-sm">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
              <p className="text-muted mt-2 small">Syncing global appointment registries...</p>
            </div>
          ) : appointments.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-calendar-x display-4"></i>
              <p className="mt-2">No booked patient sessions found inside the database logs.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="admin-table align-middle">
                <thead>
                  <tr>
                    <th>Patient Identification</th>
                    <th>Assigned Practitioner</th>
                    <th>Consultation Date</th>
                    <th className="text-center">Live Status Tracking</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td className="fw-semibold text-dark">
                        <i className="bi bi-person me-2 text-muted"></i>
                        {appointment.patient?.fullName || "Walk-In Patient"}
                      </td>
                      <td>
                        <span className="doctor-inline-badge">
                          <i className="bi bi-heart-pulse-fill me-2 text-danger small"></i>
                          Dr. {appointment.doctor?.fullName || "Unassigned Provider"}
                        </span>
                      </td>
                      <td className="text-muted">
                        <i className="bi bi-clock me-2 small"></i>
                        {appointment.appointmentDate}
                      </td>
                      <td className="text-center">
                        <span className={`status-badge ${
                          appointment.status === "PENDING" ? "status-pending" :
                          appointment.status === "APPROVED" ? "status-approved" :
                          appointment.status === "COMPLETED" ? "status-completed" :
                          appointment.status === "REJECTED" ? "status-rejected" : "status-cancelled"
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

export default AdminAppointments;