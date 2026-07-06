import { useEffect, useState } from "react";
import { getNotifications, markAsRead } from "../services/notificationService";
import DoctorLayout from "../components/DoctorLayout";
import axios from "axios";
import "../css/doctorNotifications.css";

const DoctorNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [processingId, setProcessingId] = useState(null);
  
  // Clean session handling targets
  const userId = localStorage.getItem("userId") || sessionStorage.getItem("userId");
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  const load = async () => {
    try {
      const res = await getNotifications(userId);
      setNotifications(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error loading notification ledger:", error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (userId) load();

    const interval = setInterval(() => {
      if (userId) load();
    }, 5000);

    return () => clearInterval(interval);
  }, [userId]);

  const handleRead = async (id) => {
    try {
      await markAsRead(id);
      load();
    } catch (error) {
      console.error("Failed to mark item as read:", error);
    }
  };

  const handleAction = async (notificationId, actionType, appointmentId) => {
    setProcessingId(notificationId);
    try {
      const url = `http://localhost:8080/api/appointments/${actionType}/${appointmentId}`;
      await axios.put(url, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert(`🎉 Appointment successfully ${actionType.toUpperCase()}D!`);
      await markAsRead(notificationId);
      load();
    } catch (error) {
      console.error(`Action execution failed for ${actionType}:`, error);
      alert("Failed to change status. Check database constraints.");
    } finally {
      setProcessingId(null);
    }
  };

  return (
          <DoctorLayout >

    <div className="doctor-portal-container">

      <div className="notifications-workspace">
        <div className="notifications-inner">
          
          <div className="notifications-header-banner p-4 mb-4 text-white">
            <h1 className="fw-bold m-0"><i className="bi bi-bell-fill me-2"></i>Practitioner Inbox</h1>
            <p className="m-0 mt-1 opacity-75 small">Manage incoming booking requests and actionable status alerts instantly.</p>
          </div>

          {notifications.length === 0 ? (
            <div className="empty-notification-card text-center p-5 bg-white shadow-sm border rounded-4">
              <i className="bi bi-mailbox display-3 text-muted"></i>
              <h3 className="mt-3 text-secondary fw-semibold">Inbox is Empty</h3>
            </div>
          ) : (
            <div className="notifications-stack-list">
              {notifications.map((n) => {
                const textContent = (n.title + " " + n.message).toLowerCase();
                const isActionable = textContent.includes("booked") || textContent.includes("appointment") || textContent.includes("new");
                
                // ✅ FIXED: Read the direct appointment ID sent down from the backend
                const directAppointmentId = n.appointmentId;

                return (
                  <div key={n.id} className={`doctor-notification-card bg-white p-4 mb-3 shadow-sm rounded-4 border ${n.readStatus ? "alert-read" : "alert-unread"}`}>
                    
                    <div className="d-flex justify-content-between align-items-start gap-3">
                      <div className="d-flex align-items-start gap-3">
                        <div className={`alert-badge-icon ${isActionable && !n.readStatus ? "icon-action-needed" : "icon-standard"}`}>
                          <i className={`bi ${isActionable ? "bi-calendar-plus-fill" : "bi-info-circle-fill"}`}></i>
                        </div>
                        <div>
                          <h4 className="alert-title m-0 fw-bold text-dark">{n.title}</h4>
                          <p className="alert-body-text text-secondary m-0 mt-2">{n.message}</p>
                        </div>
                      </div>
                      <span className="alert-time text-muted small">{n.createdAt || "Just Now"}</span>
                    </div>

                    <div className="card-action-footer-bar mt-4 pt-3 d-flex justify-content-between align-items-center gap-2 border-top">
                      {!n.readStatus ? (
                        <button className="btn btn-link text-decoration-none small text-muted p-0" onClick={() => handleRead(n.id)}>
                          <i className="bi bi-check2-all me-1"></i>Mark as read
                        </button>
                      ) : (
                        <span className="small text-muted opacity-50"><i className="bi bi-check-circle me-1"></i>Archived</span>
                      )}

                      {/* ✅ FIXED ACTION CONDITIONS */}
                      {isActionable && !n.readStatus && directAppointmentId && (
                        <div className="d-flex gap-2">
                          <button 
                            className="btn btn-reject-action btn-sm px-3 rounded-pill fw-semibold"
                            disabled={processingId === n.id}
                            onClick={() => handleAction(n.id, "reject", directAppointmentId)}
                          >
                            <i className="bi bi-x-circle me-1"></i>Reject
                          </button>
                          <button 
                            className="btn btn-approve-action btn-sm px-3 rounded-pill fw-semibold text-white"
                            disabled={processingId === n.id}
                            onClick={() => handleAction(n.id, "approve", directAppointmentId)}
                          >
                            <i className="bi bi-check-circle me-1"></i>Approve
                          </button>
                        </div>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </div>
    </DoctorLayout>
  );
};

export default DoctorNotifications;