import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminLayout";
import "../css/adminPatients.css";

const AdminPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8080/api/admin/patients", {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Assuming your User schema has an 'active' boolean field. Fallback to true if missing.
      const sanitizedData = (Array.isArray(response.data) ? response.data : []).map(p => ({
        ...p,
        active: p.active !== undefined ? p.active : true
      }));
      setPatients(sanitizedData);
    } catch (error) {
      console.error("Error retrieving dashboard records:", error);
    } finally {
      setLoading(false);
    }
  };

  // TOGGLE ACTIVE / DEACTIVE STATUS
  const handleToggleStatus = async (patientId, currentStatus) => {
    try {
      const nextStatus = !currentStatus;
      
      // Optimistic UI state update to prevent lag during network requests
      setPatients(prev => prev.map(p => p.id === patientId ? { ...p, active: nextStatus } : p));

      await axios.put(
        `http://localhost:8080/api/admin/patients/${patientId}/status`,
        { active: nextStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (error) {
      console.error("Failed to alter patient account status:", error);
      alert("Could not update status context layer. Reverting...");
      // Revert if API fails
      setPatients(prev => prev.map(p => p.id === patientId ? { ...p, active: currentStatus } : p));
    }
  };

  // DELETE PATIENT ACCOUNT ENTITY ROW
  const handleDeletePatient = async (id) => {
    if (!window.confirm(`⚠️ CRITICAL WARNING: Are you sure you want to permanently delete the profile account for ${name || "this patient"}? This action clears all medical transaction rows!`)) {
      return;
    }
  try {

    const token = sessionStorage.getItem("token");

    await axios.delete(
      `http://localhost:8080/api/admin/patients/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Patient Deleted Successfully");

    loadPatients();

  } catch (error) {

    console.log(error);

    alert("Failed To Delete Patient");
  }
};
  return (
    <div className="admin-layout-container">
      {/* PERSISTENT FIXED LEFT SIDEBAR */}
      <AdminSidebar />

      {/* CORE CONTENT MAIN PANEL WORKSPACE */}
      <div className="admin-main-workspace animate__animated animate__fadeIn">
        
        <div className="admin-page-header mb-4">
          <div>
            <h1 className="page-title m-0">Patient Directory</h1>
            <p className="text-muted small m-0 mt-1">View personal profiles, toggle validation statuses, and manage registered database accounts.</p>
          </div>
          <div className="system-counter-badge">
            Total Patients: <strong>{patients.length}</strong>
          </div>
        </div>

        {/* DATA CONTAINER CARD */}
        <div className="admin-table-card shadow-sm">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
              <p className="text-muted mt-2 small">Compiling patient demographic data...</p>
            </div>
          ) : patients.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-people display-4"></i>
              <p className="mt-2">No registered patient metrics found in the current schema.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="admin-table align-middle">
                <thead>
                  <tr>
                    <th>Patient Demographic</th>
                    <th>Email Address</th>
                    <th>Phone Connection</th>
                    <th className="text-center">Account Status</th>
                    <th className="text-center">Actions Management</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((patient) => (
                    <tr key={patient.id} className={!patient.active ? "row-deactivated" : ""}>
                      <td>
                        <div className="patient-name">
                          <div className={`patient-avatar ${!patient.active ? "avatar-disabled" : ""}`}>
                            {patient.fullName?.charAt(0).toUpperCase() || "P"}
                          </div>
                          <div className="d-flex flex-column">
                            <span className="fw-semibold text-dark">
                              {patient.fullName || "Anonymous Account"}
                            </span>
                            <span className="text-muted extra-small-id">ID: #{patient.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="text-muted">{patient.email}</td>
                      <td>
                        {patient.phone ? (
                          <span className="text-dark-emphasis fw-medium">
                            <i className="bi bi-telephone text-muted me-2 small"></i>
                            {patient.phone}
                          </span>
                        ) : (
                          <span className="text-muted fst-italic small">Not provided</span>
                        )}
                      </td>
                      <td className="text-center">
                        <div className="d-flex align-items-center justify-content-center gap-2">
                          <span className={`status-indicator-pill ${patient.active ? "pill-active" : "pill-inactive"}`}>
                            {patient.active ? "Active" : "Suspended"}
                          </span>
                          
                          {/* TOGGLE SWITCH FORM CONTROLLER */}
                          <div className="form-check form-switch custom-switch-toggle m-0">
                            <input 
                              className="form-check-input" 
                              type="checkbox" 
                              role="switch"
                              checked={patient.active}
                              onChange={() => handleToggleStatus(patient.id, patient.active)}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="text-center">
                        <button 
                          className="btn btn-delete-action btn-sm"
                          onClick={() => handleDeletePatient(patient.id, patient.fullName)}
                          title="Purge user profile file from records"
                        >
                          <i className="bi bi-trash3-fill"></i> Delete User
                        </button>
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

export default AdminPatients;