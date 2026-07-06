import { useEffect, useState } from "react";
import { getPatientAppointments, cancelAppointment } from "../services/appointmentService";
import "../css/appointment.css";
import PatientLayout from "../components/PatientLayout";

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const patientId = sessionStorage.getItem("userId");

  useEffect(() => {
    if (patientId) {
      // eslint-disable-next-line react-hooks/immutability
      fetchAppointments();
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoading(false);
    }
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await getPatientAppointments(patientId);
      if (Array.isArray(response.data)) {
        setAppointments(response.data);
      } else {
        setAppointments([]);
      }
    } catch (error) {
      console.error("Error fetching appointments:", error);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;
    try {
      await cancelAppointment(id);
      alert("Appointment Cancelled Successfully");
      fetchAppointments();
    } catch (error) {
      console.error(error);
      alert("Failed to cancel appointment.");
    }
  };

  return (
    <div className="patient-portal-container">
      {/* SIDEBAR STAYS FIXED ON THE LEFT */}
      <PatientLayout />

      {/* CORE CONTENT WORKSPACE ON THE RIGHT */}
      <div className="appointments-workspace">
        <div className="appointments-inner">
          
          {/* HEADER SECTION */}
          <div className="appointments-header d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="page-title m-0">My Appointments</h1>
              <p className="text-muted small m-0 mt-1">Track your booking statuses, schedules, and clinical consultation updates.</p>
            </div>
            {patientId && appointments.length > 0 && (
              <div className="appointment-counter-badge">
                Total Bookings: <strong>{appointments.length}</strong>
              </div>
            )}
          </div>

          {/* GUARD STATES */}
          {!patientId ? (
            <div className="auth-alert-card text-center p-5 rounded-4 border bg-white shadow-sm">
              <i className="bi bi-shield-lock-fill text-danger display-4"></i>
              <h3 className="mt-3 text-dark fw-bold">Session Context Missing</h3>
              <p className="text-muted small">Please clear cookies or log back in to reload your secure user records identity.</p>
            </div>
          ) : loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
              <p className="text-muted small mt-2">Retrieving your consultation bookings timeline...</p>
            </div>
          ) : appointments.length === 0 ? (
            <div className="empty-appointments-card text-center p-5 bg-white rounded-4 border shadow-sm">
              <i className="bi bi-calendar-x text-muted display-3"></i>
              <h3 className="mt-3 text-secondary fw-semibold">No Appointments Found</h3>
              <p className="text-muted small mb-0">You don't have any active or previous scheduled sessions logged in this system space.</p>
            </div>
          ) : (
            /* RESPONSIVE CARDS GRID */
            <div className="appointment-grid">
              {appointments.map((item) => (
                <div className="appointment-card bg-white shadow-sm rounded-4 border overflow-hidden" key={item.id}>
                  
                  {/* Top Header Strip matching status */}
                  <div className={`card-status-bar status-${item.status?.toLowerCase()}`}></div>
                  
                  <div className="card-body-content p-4">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <img
                        src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg"
                        alt="Doctor Portrait Graphic"
                        className="doctor-thumb"
                      />
                      <div>
                        <h2 className="doctor-name text-dark m-0">Dr. {item.doctor?.fullName || "Medical Specialist"}</h2>
                        <span className={`status-pill pill-${item.status?.toLowerCase()}`}>{item.status}</span>
                      </div>
                    </div>

                    <hr className="card-divider" />

                    <div className="booking-meta-details mb-4">
                      <p className="m-0 mb-2">
                        <i className="bi bi-calendar-event-fill text-primary me-2"></i>
                        <strong>Date:</strong> {item.appointmentDate}
                      </p>
                      <p className="m-0 mb-2">
                        <i className="bi bi-clock-fill text-primary me-2"></i>
                        <strong>Time:</strong> {item.appointmentTime || "Not Specified"}
                      </p>
                      <p className="m-0 symptoms-paragraph text-muted">
                        <i className="bi bi-textarea-resize text-secondary me-2"></i>
                        <strong>Symptoms:</strong> {item.symptoms || "General Checkup"}
                      </p>
                    </div>

                    {item.status?.toUpperCase() === "PENDING" && (
                      <button className="cancel-booking-btn btn w-100" onClick={() => handleCancel(item.id)}>
                        <i className="bi bi-calendar-x-fill me-2"></i>Cancel Appointment
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default MyAppointments;