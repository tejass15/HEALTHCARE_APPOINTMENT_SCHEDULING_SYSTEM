import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import "../css/doctorAppointments.css";
import DoctorLayout from "../components/DoctorLayout";

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // SAFE SESSION STORAGE LOOKUPS
  const storedUser = JSON.parse(sessionStorage.getItem("user"));
  const token = sessionStorage.getItem("token");

  // ✅ FIXED: Safely read the true 'id' property or fallback to matching session blocks
  const doctorId = storedUser?.id || storedUser?.userId;

  // FETCH APPOINTMENTS FROM BACKEND
  const fetchAppointments = async () => {
    if (!doctorId || !token) {
      setLoading(false);
      return;
    }
    
    try {
      const response = await axios.get(
        `http://localhost:8080/api/appointments/doctor/${doctorId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAppointments(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error fetching doctor appointment repository maps:", error);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ FIXED: Added proper reactive dependencies to ensure clean lifecycle loading loops
  useEffect(() => {
    if (doctorId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchAppointments();
    }
  }, [doctorId]);

  // CARDS ANALYTICS MATHS 
  const counts = useMemo(() => {
    return {
      total: appointments.length,
      pending: appointments.filter((a) => a.status?.toUpperCase() === "PENDING").length,
      approved: appointments.filter((a) => a.status?.toUpperCase() === "APPROVED").length,
      completed: appointments.filter((a) => a.status?.toUpperCase() === "COMPLETED").length,
    };
  }, [appointments]);

  // APPROVE PIPELINE ACTION HANDLER
  const approveAppointment = async (id) => {
    try {
      await axios.put(
        `http://localhost:8080/api/appointments/approve/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("🎉 Appointment Approved Successfully");
      fetchAppointments(); // Fresh synchronization refresh callback loop
    } catch (error) {
      console.error("Approval state mutation rejected:", error);
      alert("Failed to approve appointment.");
    }
  };

  // REJECT PIPELINE ACTION HANDLER
  const rejectAppointment = async (id) => {
    try {
      await axios.put(
        `http://localhost:8080/api/appointments/reject/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("❌ Appointment Rejected Successfully");
      fetchAppointments(); // Fresh synchronization refresh callback loop
    } catch (error) {
      console.error("Rejection state mutation rejected:", error);
      alert("Failed to reject appointment.");
    }
  };

  // COMPLETE PIPELINE ACTION HANDLER
  const completeAppointment = async (id) => {
    try {
      await axios.put(
        `http://localhost:8080/api/appointments/complete/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("🏁 Appointment Marked As Completed");
      fetchAppointments(); // Fresh synchronization refresh callback loop
    } catch (error) {
      console.error("Completion state mutation rejected:", error);
      alert("Failed to complete appointment.");
    }
  };

  return (
          <DoctorLayout >

    <div className="doctor-page">
      {/* SIDEBAR COMPONENT ATTACHMENT MARGIN */}

      <div className="doctor-content">
        <h1 className="page-title">Doctor Appointments</h1>

        {/* ANALYTICS COUNTER HEADER STRIP */}
        <div className="appointment-cards">
          <div className="appointment-card total">
            <h2>{counts.total}</h2>
            <p>Total</p>
          </div>

          <div className="appointment-card pending">
            <h2>{counts.pending}</h2>
            <p>Pending</p>
          </div>

          <div className="appointment-card approved">
            <h2>{counts.approved}</h2>
            <p>Approved</p>
          </div>

          <div className="appointment-card completed">
            <h2>{counts.completed}</h2>
            <p>Completed</p>
          </div>
        </div>

        {/* INTERACTIVE ROSTER MATRIX SECTION */}
        <div className="table-section">
          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status"></div>
              <h5 className="mt-2 text-muted">Loading appointments portfolio...</h5>
            </div>
          ) : appointments.length === 0 ? (
            <div className="text-center py-5 bg-white border rounded-4 shadow-sm">
              <i className="bi bi-calendar-x text-muted display-4"></i>
              <h3 className="mt-3 text-secondary fw-semibold">No Appointments Found</h3>
              <p className="text-muted small">No patient visits are assigned to your medical profile ledger right now.</p>
            </div>
          ) : (
            <table className="appointment-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Symptoms</th>
                  <th>Status</th>
                  <th className="text-center">Actions Management</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td className="fw-semibold text-dark">
                      {appointment.patient?.fullName || "General Patient"}
                    </td>
                    <td>{appointment.appointmentDate}</td>
                    <td>{appointment.appointmentTime}</td>
                    <td className="text-secondary small">{appointment.symptoms || "Regular Checkup"}</td>
                    <td>
                      <span className={`status ${appointment.status?.toLowerCase() || "pending"}`}>
                        {appointment.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2 justify-content-center">
                        {appointment.status === "PENDING" && (
                          <>
                            <button
                              className="approve-btn"
                              onClick={() => approveAppointment(appointment.id)}
                            >
                              Approve
                            </button>
                            <button
                              className="reject-btn"
                              onClick={() => rejectAppointment(appointment.id)}
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {appointment.status === "APPROVED" && (
                          <button
                            className="complete-btn"
                            onClick={() => completeAppointment(appointment.id)}
                          >
                            Complete
                          </button>
                        )}

                        {appointment.status === "COMPLETED" && (
                          <span className="text-muted small fst-italic opacity-50">
                            <i className="bi bi-check-circle-fill me-1"></i>Archived
                          </span>
                        )}

                        {appointment.status === "REJECTED" && (
                          <span className="text-danger small fw-medium">
                            <i className="bi bi-dash-circle-fill me-1"></i>Rejected
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

    </div>
    </DoctorLayout>
  );
};

export default DoctorAppointments;