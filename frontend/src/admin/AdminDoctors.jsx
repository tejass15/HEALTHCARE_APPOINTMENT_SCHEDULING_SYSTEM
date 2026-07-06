import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminLayout";
import "../css/adminDoctors.css"; // Link your updated style document here

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const token = sessionStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:8080/api/admin/doctors",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setDoctors(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Failed loading doctor directories:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteDoctor = async (id) => {
    if (!window.confirm("Are you sure you want to permanently remove this doctor from the network?")) return;
    try {
      const token = sessionStorage.getItem("token");
      await axios.delete(
        `http://localhost:8080/api/admin/doctor/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      loadDoctors();
    } catch (error) {
      console.error(error);
    }
  };

  const changeStatus = async (id, active) => {
    try {
      const token = sessionStorage.getItem("token");
      const url = active
        ? `http://localhost:8080/api/admin/doctor/deactivate/${id}`
        : `http://localhost:8080/api/admin/doctor/activate/${id}`;

      await axios.put(
        url,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      loadDoctors();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="admin-layout-container">
      {/* PERSISTENT FIXED LEFT SIDEBAR */}
      <AdminSidebar />

      {/* CORE ADMIN CONTENT MAIN PANEL CONTAINER */}
      <div className="admin-main-workspace animate__animated animate__fadeIn">
        
        <div className="admin-page-header mb-4">
          <div>
            <h1 className="page-title m-0">Doctor Management</h1>
            <p className="text-muted small m-0 mt-1">Verify, activate, deactivate, or delete clinic provider credential structures.</p>
          </div>
          <div className="system-counter-badge">
            Total Doctors: <strong>{doctors.length}</strong>
          </div>
        </div>

        {/* DATA MANAGEMENT WORKSPACE LOG */}
        <div className="admin-table-card shadow-sm">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
              <p className="text-muted mt-2 small">Synchronizing system master records...</p>
            </div>
          ) : doctors.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-people-fill display-4"></i>
              <p className="mt-2">No registered doctors found inside the unified network schemas.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="admin-table align-middle">
                <thead>
                  <tr>
                    <th>Medical Professional</th>
                    <th>Email Address</th>
                    <th>Specialization Field</th>
                    <th>Network Status</th>
                    <th className="text-center">Account Operations Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {doctors.map((doctor) => (
                    <tr key={doctor.id}>
                      <td className="fw-semibold text-dark text-nowrap">
                        <i className="bi bi-person-badge-fill text-secondary me-2"></i>
                        Dr. {doctor.fullName}
                      </td>
                      <td className="text-muted">{doctor.email}</td>
                      <td>
                        <span className="spec-tag">{doctor.specialization || "General"}</span>
                      </td>
                      <td>
                        {doctor.active ? (
                          <span className="status-badge active-status">Active</span>
                        ) : (
                          <span className="status-badge inactive-status">Inactive</span>
                        )}
                      </td>
                      <td>
                        <div className="d-flex justify-content-center gap-2">
                          <button
                            className={`action-btn ${doctor.active ? "deactivate-btn" : "activate-btn"}`}
                            onClick={() => changeStatus(doctor.id, doctor.active)}
                          >
                            {doctor.active ? (
                              <><i className="bi bi-toggle-on me-1"></i>Deactivate</>
                            ) : (
                              <><i className="bi bi-toggle-off me-1"></i>Activate</>
                            )}
                          </button>
                          
                          <button
                            className="action-btn delete-btn"
                            onClick={() => deleteDoctor(doctor.id)}
                          >
                            <i className="bi bi-trash3-fill me-1"></i>Delete
                          </button>
                        </div>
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

export default AdminDoctors;