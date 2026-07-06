import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import "../css/doctorDashboard.css";
import DoctorLayout from "../components/DoctorLayout";
import { useSelector } from "react-redux";

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // REDUX USER CONTEXT
  const user = useSelector((state) => state.user?.user);

  // ✅ FIXED: Reading exclusively from sessionStorage fallback values
  const doctorName = user?.fullName || sessionStorage.getItem("fullName") || "Doctor";
  
  const doctorId = useMemo(() => {
    return user?.id || user?.userId || Number(sessionStorage.getItem("userId"));
  }, [user]);

  // FETCH APPOINTMENTS FROM SERVER
  // Inside DoctorDashboard.jsx -> Look for your fetchAppointments function block:

const fetchAppointments = async () => {
  try {
    const token = sessionStorage.getItem("token"); 
    if (!token || !doctorId) return;

    const response = await axios.get("http://localhost:8080/api/appointments", {
      headers: { Authorization: `Bearer ${token}` }
    });

    // 1. Filter to only get this doctor's rows
    const doctorAppointments = (Array.isArray(response.data) ? response.data : []).filter(
      (appointment) => appointment.doctor?.id === doctorId
    );

    // 2. 🛠️ FRONTEND FALLBACK SORTING: Sort by Date and Time Descending (Newest First)
    doctorAppointments.sort((a, b) => {
      const dateA = new Date(`${a.appointmentDate}T${a.appointmentTime || "00:00"}`);
      const dateB = new Date(`${b.appointmentDate}T${b.appointmentTime || "00:00"}`);
      return dateB - dateA; // Returns the newest timestamp mapping at index 0
    });

    setAppointments(doctorAppointments);
  } catch (error) {
    console.error("Dashboard data fetching failure:", error);
    setAppointments([]);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    if (doctorId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchAppointments();
    }
  }, [doctorId]);

  // CARDS COUNTER CALCULATIONS
  const counts = useMemo(() => {
    return {
      total: appointments.length,
      pending: appointments.filter((a) => a.status?.toUpperCase() === "PENDING").length,
      approved: appointments.filter((a) => a.status?.toUpperCase() === "APPROVED").length,
      completed: appointments.filter((a) => a.status?.toUpperCase() === "COMPLETED").length,
    };
  }, [appointments]);

  // UPDATE STATUS ACTION CONTROLLER
  const updateStatus = async (id, action) => {
    try {
      const token = sessionStorage.getItem("token"); // ✅ Read cleanly from sessionStorage

      console.log(`🚀 Dispatching Status Mutation [${action.toUpperCase()}] for Appointment #${id}`);

      await axios.put(
        `http://localhost:8080/api/appointments/${action}/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(`🎉 Appointment status successfully marked as ${action.toUpperCase()}!`);
      
      // Refresh list dataset layout instantly from server
      fetchAppointments();

    } catch (error) {
      console.error(`Status change operation rejected for ${action}:`, error.response?.data || error);
      alert("Failed to alter appointment tracking status constraint rules.");
    }
  };

  return (
          <DoctorLayout >

    <div className="doctor-portal-container">

      <div className="notifications-workspace animate__animated animate__fadeIn">
        <div className="notifications-inner" style={{ maxWidth: "100%" }}>
          
          {/* WELCOME BANNER PANEL */}
          <div className="welcome-section d-flex align-items-center justify-content-between p-4 mb-4 rounded-4 bg-white border border-secondary-subtle shadow-sm">
            <div>
              <h1 className="fw-bold text-dark m-0">Welcome, Dr. {doctorName}</h1>
              <p className="text-muted m-0 mt-2 small">Manage incoming medical visit schedules, review symptoms, and sign off diagnostics.</p>
            </div>
            <img
              src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg"
              alt="Practitioner Node"
              style={{ width: "100px", height: "auto" }}
            />
          </div>

          {/* COUNTER CARDS PANEL */}
          <div className="dashboard-cards row g-3 mb-4">
            <div className="col-md-3">
              <div className="card border p-3 shadow-sm text-center bg-white rounded-4">
                <h2 className="text-primary fw-bold display-6 m-0">{counts.total}</h2>
                <p className="text-muted mb-0 small fw-medium mt-1">Total Assignments</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card p-3 shadow-sm text-center bg-white rounded-4 border-start border-warning border-4">
                <h2 className="text-warning fw-bold display-6 m-0">{counts.pending}</h2>
                <p className="text-muted mb-0 small fw-medium mt-1">Pending Requests</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card p-3 shadow-sm text-center bg-white rounded-4 border-start border-success border-4">
                <h2 className="text-success fw-bold display-6 m-0">{counts.approved}</h2>
                <p className="text-muted mb-0 small fw-medium mt-1">Approved Visits</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card p-3 shadow-sm text-center bg-white rounded-4 border-start border-info border-4">
                <h2 className="text-info fw-bold display-6 m-0">{counts.completed}</h2>
                <p className="text-muted mb-0 small fw-medium mt-1">Completed Diagnostics</p>
              </div>
            </div>
          </div>

          {/* TABLE CONTAINER CARD */}
          <div className="appointment-section bg-white p-4 shadow-sm border rounded-4">
            <h3 className="fw-bold mb-3 text-dark custom-section-title"><i className="bi bi-person-lines-fill me-2 text-primary"></i>Patient Appointment Roster</h3>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="text-muted mt-2 small">Retrieving current hospital clinic entries...</p>
              </div>
            ) : appointments.length === 0 ? (
              <div className="text-center py-5 text-muted border rounded-3 bg-light-subtle">
                <i className="bi bi-calendar-x display-4 text-secondary opacity-50"></i>
                <p className="mt-2 small fw-medium">No appointments have been linked to your profile ID repository.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle table-hover border-top m-0">
                  <thead className="table-light text-secondary uppercase small">
                    <tr>
                      <th>Patient Name</th>
                      <th>Scheduled Date</th>
                      <th>Time Window</th>
                      <th>Symptoms Profile</th>
                      <th>Status Banner</th>
                      <th className="text-center">Action Framework</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appointment) => (
                      <tr key={appointment.id}>
                        <td className="fw-bold text-dark">{appointment.patient?.fullName || "General Patient"}</td>
                        <td className="text-muted">{appointment.appointmentDate}</td>
                        <td className="text-muted-emphasis fw-medium">{appointment.appointmentTime}</td>
                        <td className="text-secondary small text-truncate" style={{ maxWidth: "200px" }} title={appointment.symptoms}>
                          {appointment.symptoms || "Routine Checkup"}
                        </td>
                        <td>
                          <span className={`badge px-3 py-2 rounded-pill font-semibold uppercase ${
                            appointment.status === "PENDING" ? "bg-warning-subtle text-warning-emphasis" :
                            appointment.status === "APPROVED" ? "bg-success-subtle text-success-emphasis" :
                            appointment.status === "COMPLETED" ? "bg-info-subtle text-info-emphasis" : "bg-danger-subtle text-danger-emphasis"
                          }`}>
                            {appointment.status}
                          </span>
                        </td>
                        <td className="text-center">
                          {appointment.status === "PENDING" && (
                            <div className="d-flex justify-content-center gap-2">
                              <button
                                className="btn btn-sm btn-reject-action px-3 rounded-pill fw-semibold"
                                onClick={() => updateStatus(appointment.id, "reject")}
                              >
                                <i className="bi bi-x-circle me-1"></i>Reject
                              </button>
                              <button
                                className="btn btn-sm btn-approve-action px-3 rounded-pill fw-semibold text-white"
                                onClick={() => updateStatus(appointment.id, "approve")}
                              >
                                <i className="bi bi-check-circle me-1"></i>Approve
                              </button>
                            </div>
                          )}

                          {appointment.status === "APPROVED" && (
                            <button
                              className="btn btn-sm btn-primary px-4 rounded-pill fw-semibold shadow-sm"
                              onClick={() => updateStatus(appointment.id, "complete")}
                            >
                              <i className="bi bi-shield-check me-1"></i>Mark Complete
                            </button>
                          )}

                          {appointment.status === "COMPLETED" && (
                            <span className="text-muted small fst-italic opacity-75"><i className="bi bi-lock-fill me-1"></i>Archived</span>
                          )}

                          {appointment.status === "REJECTED" && (
                            <span className="text-danger small fw-medium"><i className="bi bi-dash-circle-fill me-1"></i>Cancelled</span>
                          )}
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
    </div>
    </DoctorLayout>
  );
};

export default DoctorDashboard;