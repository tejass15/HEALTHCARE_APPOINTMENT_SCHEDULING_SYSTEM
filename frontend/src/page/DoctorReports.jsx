import { useEffect, useState } from "react";
import axios from "axios";
import DoctorLayout from "../components/DoctorLayout";
import "../css/doctorReports.css";

const DoctorReports = () => {
  const [reports, setReports] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    disease: "",
    symptoms: "",
    medicines: "",
    tests: "",
    advice: "",
    nextVisitDate: ""
  });

  // ✅ FIXED: Safe verification lookup parameters
  const doctorId = sessionStorage.getItem("userId");
  const token = sessionStorage.getItem("token");

  const loadReports = async () => {
    if (!doctorId || !token) return;
    try {
      const res = await axios.get(
        `http://localhost:8080/api/reports/doctor/${doctorId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReports(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error fetching doctor records:", error);
    }
  };

  useEffect(() => {
    if (doctorId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadReports();
    }
  }, [doctorId]);

  const startEdit = (report) => {
    setEditingId(report.id);
    setForm({
      disease: report.disease || "",
      symptoms: report.symptoms || "",
      medicines: report.medicines || "",
      tests: report.tests || "",
      advice: report.advice || "",
      nextVisitDate: report.nextVisitDate || ""
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const updateReport = async (id) => {
    try {
      await axios.put(
        `http://localhost:8080/api/reports/${id}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("🎉 Medical Prescription Updated Successfully!");
      setEditingId(null);
      loadReports();
    } catch (error) {
      console.error("Update request failed:", error);
      alert("Failed to modify medical records.");
    }
  };

  return (
    <DoctorLayout>
      <div className="report-container">
        
        {/* HEADER SUMMARY SECTION */}
        <div className="reports-header mb-4">
          <h2 className="page-title m-0">
            <i className="bi bi-journal-medical me-2 text-primary"></i>Medical Reports Log
          </h2>
          <p className="text-muted small m-0 mt-1">Review historical diagnoses, update prescription metrics, and manage patient care records.</p>
        </div>

        {reports.length === 0 ? (
          <div className="text-center py-5 bg-white border rounded-4 shadow-sm">
            <i className="bi bi-folder-x display-3 text-muted"></i>
            <h3 className="mt-3 text-secondary fw-semibold">No Reports Published</h3>
            <p className="text-muted small mb-0">Prescription records created for patients will appear here in chronological order.</p>
          </div>
        ) : (
          /* ✅ GRID WRAPPER APPLIED COLLIERS */
          <div className="reports-grid-matrix">
            {reports.map((r) => (
              <div key={r.id} className={`report-card-item ${editingId === r.id ? "card-on-edit" : ""}`}>
                
                {/* VIEW MODE */}
                {editingId !== r.id ? (
                  <div className="report-view-wrapper">
                    <div className="card-top-accent">
                      <span className="badge-id">Report #{r.id}</span>
                      <span className="badge-patient-name">
                        <i className="bi bi-person-fill me-1"></i>Patient ID: {r.patient?.id || "N/A"}
                      </span>
                    </div>

                    <h4 className="disease-title mt-3">
                      <i className="bi bi-heart-pulse-fill text-danger me-2"></i>
                      {r.disease || "Unspecified Diagnosis"}
                    </h4>

                    <div className="report-details-stack mt-3">
                      <div className="detail-row">
                        <strong>Symptoms:</strong>
                        <p>{r.symptoms || "None declared"}</p>
                      </div>
                      <div className="detail-row">
                        <strong>Prescribed Medicines:</strong>
                        <p className="text-success-emphasis bg-success-subtle p-2 rounded-2 fw-medium">{r.medicines || "None"}</p>
                      </div>
                      <div className="detail-row">
                        <strong>Lab Tests:</strong>
                        <p className="text-info-emphasis bg-info-subtle p-2 rounded-2">{r.tests || "None requested"}</p>
                      </div>
                      <div className="detail-row">
                        <strong>Clinical Advice:</strong>
                        <p className="fst-italic text-secondary">{r.advice || "No specific guidance logged"}</p>
                      </div>
                    </div>

                    {r.nextVisitDate && (
                      <div className="follow-up-pill mt-3 small">
                        <i className="bi bi-calendar-event me-2 text-primary"></i>
                        Next Follow-Up: <strong>{r.nextVisitDate}</strong>
                      </div>
                    )}

                    <div className="card-action-bar border-top mt-4 pt-3 text-end">
                      <button className="btn-edit-trigger" onClick={() => startEdit(r)}>
                        <i className="bi bi-pencil-square me-1"></i> Edit Case
                      </button>
                    </div>
                  </div>
                ) : (
                  /* EDIT FORM MODE */
                  <div className="report-edit-wrapper p-4">
                    <h5 className="edit-title mb-3"><i className="bi bi-sliders me-2 text-warning"></i>Modify Prescription</h5>
                    
                    <div className="form-group-stack">
                      <div className="mb-2">
                        <label className="extra-small-label">Disease Target</label>
                        <input
                          type="text"
                          name="disease"
                          className="form-control"
                          value={form.disease}
                          onChange={handleChange}
                          placeholder="Disease"
                        />
                      </div>

                      <div className="mb-2">
                        <label className="extra-small-label">Observed Symptoms</label>
                        <textarea
                          name="symptoms"
                          className="form-control"
                          value={form.symptoms}
                          onChange={handleChange}
                          placeholder="Symptoms"
                          rows="2"
                        />
                      </div>

                      <div className="mb-2">
                        <label className="extra-small-label">Medicines</label>
                        <textarea
                          name="medicines"
                          className="form-control text-success-emphasis"
                          value={form.medicines}
                          onChange={handleChange}
                          placeholder="Medicines"
                          rows="2"
                        />
                      </div>

                      <div className="mb-2">
                        <label className="extra-small-label">Tests Required</label>
                        <textarea
                          name="tests"
                          className="form-control"
                          value={form.tests}
                          onChange={handleChange}
                          placeholder="Tests"
                          rows="2"
                        />
                      </div>

                      <div className="mb-2">
                        <label className="extra-small-label">Doctor's Advice</label>
                        <textarea
                          name="advice"
                          className="form-control"
                          value={form.advice}
                          onChange={handleChange}
                          placeholder="Advice"
                          rows="2"
                        />
                      </div>

                      <div className="mb-3">
                        <label className="extra-small-label">Next Visit Window</label>
                        <input
                          type="date"
                          name="nextVisitDate"
                          className="form-control"
                          value={form.nextVisitDate || ""}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="d-flex gap-2 justify-content-end border-top pt-3">
                      <button className="btn btn-sm btn-outline-secondary px-3 rounded-pill" onClick={() => setEditingId(null)}>
                        Cancel
                      </button>
                      <button className="btn btn-sm btn-success px-4 rounded-pill text-white shadow-sm" onClick={() => updateReport(r.id)}>
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}

              </div>
            ))}
          </div>
        )}
      </div>
    </DoctorLayout>
  );
};

export default DoctorReports;