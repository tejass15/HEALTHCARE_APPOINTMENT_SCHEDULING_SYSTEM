import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import PatientLayout from "../components/PatientLayout";
import "../css/notifications.css";

const PatientNotifications = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  
  const userId = sessionStorage.getItem("userId");
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    if (userId) {
      // eslint-disable-next-line react-hooks/immutability
      loadNotifications();
    }

    const interval = setInterval(() => {
      if (userId) loadNotifications();
    }, 5000); // Auto-refresh every 5 seconds

    return () => clearInterval(interval);
  }, [userId]);

  const loadNotifications = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/notifications/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (Array.isArray(response.data)) {
        // 🌟 SORT LOGIC: Organizes notifications strictly by timestamp (Newest First)
        const sortedNotifications = response.data.sort((a, b) => {
          return new Date(b.createdAt) - new Date(a.createdAt);
        });
        setNotifications(sortedNotifications);
      } else {
        setNotifications([]);
      }
    } catch (error) {
      console.error("Error loading alerts repository logs:", error);
    }
  };

  // HANDLES AUTOMATIC REDIRECTION ON CARD CLICK
  const handleNotificationClick = async (item) => {
    const textContent = (item.title + " " + item.message).toLowerCase();
    
    // Check if this alert contains indications of medical files
    if (textContent.includes("report") || textContent.includes("prescription") || textContent.includes("completed")) {
      navigate("/patient/report"); // Direct horizontal switch to reports viewport
    } else {
      // Fallback redirection to booking histories for approvals/rejections
      navigate("/my-appointments");
    }
  };

  return (
    <div className="patient-portal-container">
      {/* SECURE FIXED SIDEBAR POSITION */}
      <PatientLayout />

      {/* SCROLLABLE MAIN CONTENT CANVAS ON THE RIGHT */}
      <div className="notifications-workspace">
        <div className="notifications-inner">
          
          {/* HEADER SECTION */}
          <div className="notifications-header-banner p-4 mb-4 text-white">
            <h1 className="fw-bold m-0"><i className="bi bi-bell-fill me-2"></i>Notifications Inbox</h1>
            <p className="m-0 mt-1 opacity-75 small">Track real-time updates regarding your appointment reviews, rejections, and incoming medical charts.</p>
          </div>

          {/* LIST LOGICS */}
          {notifications.length === 0 ? (
            <div className="empty-notification-card text-center p-5 bg-white shadow-sm border rounded-4">
              <i className="bi bi-bell-slash text-muted display-4"></i>
              <h3 className="mt-3 text-secondary fw-semibold">Your Inbox is Clear</h3>
              <p className="text-muted small mb-0">No automated clinic alerts or diagnostic files have been logged for your account profile.</p>
            </div>
          ) : (
            <div className="notifications-stack-list">
              {notifications.map((item) => {
                const textContent = (item.title + " " + item.message).toLowerCase();
                const isReport = textContent.includes("report") || textContent.includes("prescription") || textContent.includes("completed");

                return (
                  <div
                    className={`notification-interactive-card bg-white p-4 mb-3 shadow-sm rounded-4 border ${
                      item.readStatus ? "alert-read" : "alert-unread"
                    } ${isReport ? "report-alert-type" : ""}`}
                    key={item.id}
                    onClick={() => handleNotificationClick(item)}
                    role="button"
                    title={isReport ? "Click here to read medical report file" : "Click to view appointment tracking panel"}
                  >
                    <div className="d-flex justify-content-between align-items-start mb-2 gap-3">
                      <div className="d-flex align-items-center gap-3">
                        <div className={`alert-badge-icon ${isReport ? "icon-report" : "icon-status"}`}>
                          <i className={`bi ${isReport ? "bi-file-earmark-pdf-fill" : "bi-calendar-event-fill"}`}></i>
                        </div>
                        <div>
                          <h3 className="alert-title m-0 fw-bold text-dark">{item.title}</h3>
                          {isReport && (
                            <span className="action-required-badge mt-1 d-inline-block">
                              <i className="bi bi-box-arrow-up-right me-1"></i>Click to View Report
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="alert-time text-muted small">{item.createdAt || "Just Now"}</span>
                    </div>
                    
                    <p className="alert-body-text text-secondary m-0 mt-2 ps-5">{item.message}</p>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default PatientNotifications;