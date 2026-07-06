import { useEffect, useState } from "react";
import axios from "axios";
import PatientLayout from "../components/PatientLayout"; // Injected structural left sidebar
import "../css/patientReports.css";

const PatientReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const patientId = sessionStorage.getItem("userId");

  useEffect(() => {
    if (patientId) {
      // eslint-disable-next-line react-hooks/immutability
      loadReports();
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoading(false);
    }
  }, []);

  const loadReports = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem("token");
      const response = await axios.get(
        `http://localhost:8080/api/reports/patient/${patientId}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setReports(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error retrieving medical records:", error);
      setReports([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="patient-portal-container">
      <PatientLayout />

      <div className="records-workspace">
        <div className="records-inner">
          
          {/* HEADER SECTION */}
          <div className="records-header d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="page-title m-0">Medical Records & Prescriptions</h1>
              <p className="text-muted small m-0 mt-1">Review active pharmacy scripts, diagnostic summaries, and healthcare directives.</p>
            </div>
            {reports.length > 0 && (
              <div className="records-counter-badge">
                Total Files: <strong>{reports.length}</strong>
              </div>
            )}
          </div>

          {/* COMPONENT CONDITIONAL CONTROLS */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
              <p className="text-muted small mt-2">Retrieving clinical health transcripts...</p>
            </div>
          ) : reports.length === 0 ? (
            <div className="empty-records-card text-center p-5 bg-white rounded-4 border shadow-sm">
              <i className="bi bi-folder-x text-muted display-3"></i>
              <h3 className="mt-3 text-secondary fw-semibold">No Medical History Found</h3>
              <p className="text-muted small mb-0">Your medical practitioner records index is clear at this moment.</p>
            </div>
          ) : (
            <div className="records-list-stack">
              {reports.map((report) => (
                <div className="report-history-item bg-white shadow-sm rounded-4 border p-4 mb-3" key={report.id}>
                  
                  <div className="report-item-top d-flex justify-content-between align-items-start gap-3">
                    <div className="d-flex align-items-center gap-3">
                      <div className="medical-icon-box">
                        <i className="bi bi-file-earmark-medical-fill"></i>
                      </div>
                      <div>
                        <h3 className="condition-title m-0">Diagnosis: {report.disease || "General Review"}</h3>
                        <p className="doctor-author-line text-muted small m-0 mt-1">
                          <i className="bi bi-person-heart me-1"></i>
                          Issued By: {report.doctor?.fullName ? `Dr. ${report.doctor.fullName}` : "Assigned Practitioner"}
                        </p>
                      </div>
                    </div>
                    
                    <button className="print-report-btn" onClick={() => window.print()}>
                      <i className="bi bi-printer-fill me-2"></i>Print Transcript
                    </button>
                  </div>

                  <hr className="inner-divider my-3" />

                  {/* CLINICAL SUMMARY DATA MATRIX */}
                  <div className="report-details-grid">
                    <div className="detail-data-node">
                      <strong>Observed Symptoms</strong>
                      <p>{report.symptoms || "None Documented"}</p>
                    </div>

                    <div className="detail-data-node highlight-box">
                      <strong>Prescribed Pharmacy Medicines</strong>
                      <p className="font-monospace">{report.medicines || "No Medications Assigned"}</p>
                    </div>

                    <div className="detail-data-node">
                      <strong>Required Diagnostic Tests</strong>
                      <p>{report.tests || "None Advised"}</p>
                    </div>

                    <div className="detail-data-node">
                      <strong>Clinical Advisory Instructions</strong>
                      <p>{report.advice || "Maintain standard health routines."}</p>
                    </div>
                  </div>

                  {report.nextVisitDate && (
                    <div className="follow-up-banner mt-3">
                      <i className="bi bi-calendar-event me-2"></i>
                      Target Return Consultation Date: <strong>{report.nextVisitDate}</strong>
                    </div>
                  )}

                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default PatientReports;