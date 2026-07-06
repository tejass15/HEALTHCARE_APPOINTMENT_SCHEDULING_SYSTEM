import { useState, useEffect } from "react";
import axios from "axios";
import DoctorSidebar from "../components/DoctorLayout";
import "../css/doctorCreateReport.css";

const DoctorCreateReport = () => {

  // =========================
  // STATE
  // =========================
  const [patients, setPatients] = useState([]);

  const [report, setReport] = useState({
    patient: { id: "" },
    doctor: { id: sessionStorage.getItem("userId") },
    disease: "",
    symptoms: "",
    medicines: "",
    tests: "",
    advice: "",
    nextVisitDate: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const token = sessionStorage.getItem("token");
  const doctorId = sessionStorage.getItem("userId");

  // =========================
  // FETCH PATIENTS (BOOKED WITH DOCTOR)
  // =========================
  useEffect(() => {
  const fetchPatients = async () => {
    try {
      const doctorId = sessionStorage.getItem("userId");
      const token = sessionStorage.getItem("token");

      console.log("Doctor ID:", doctorId);

      const res = await axios.get(
        `http://localhost:8080/api/doctors/patients/${doctorId}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      console.log("PATIENT API RESPONSE:", res.data);

      setPatients(res.data);

    } catch (error) {
      console.error("API ERROR:", error.response?.data || error);
    }
  };

  fetchPatients();
}, []);

  // =========================
  // INPUT CHANGE HANDLER
  // =========================
  const handleChange = (e) => {
    setReport({
      ...report,
      [e.target.name]: e.target.value
    });
  };

  // =========================
  // SUBMIT REPORT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post(
        "http://localhost:8080/api/reports",
        report,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("🎉 Medical Prescription Saved Successfully");

      // RESET FORM
      setReport({
        patient: { id: "" },
        doctor: { id: doctorId },
        disease: "",
        symptoms: "",
        medicines: "",
        tests: "",
        advice: "",
        nextVisitDate: ""
      });

    } catch (error) {
      console.error("Prescription generation crash:", error);
      alert("Failed to save prescription.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================
  // UI
  // =========================
  return (
          <DoctorSidebar >

    <div className="doctor-portal-container">

      <div className="report-workspace">
        <div className="report-card shadow-sm animate__animated animate__fadeIn">

          <div className="report-card-header text-white p-4">
            <h2 className="fw-bold m-0">
              <i className="bi bi-file-earmark-medical me-2"></i>
              Create Medical Prescription
            </h2>
            <p className="m-0 opacity-75 small">
              Compile diagnosis logs, recommended therapies, and follow-ups.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-4 bg-white">

            {/* =========================
                PATIENT DROPDOWN (UPDATED)
            ========================= */}
            <h5 className="form-section-title">
              <i className="bi bi-person-badge me-2"></i>
              Select Patient
            </h5>

            <div className="form-grid mb-4">
              <div className="input-group-wrapper">

                <label className="form-label-custom">
                  Patient List <span className="text-danger">*</span>
                </label>

                <select
                  value={report.patient.id}
                  required
                  onChange={(e) =>
                    setReport({
                      ...report,
                      patient: { id: Number(e.target.value) }
                    })
                  }
                >
                  <option value="">-- Select Patient --</option>

                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName} (ID: {p.id})
                    </option>
                  ))}
                </select>

              </div>

              {/* DISEASE */}
              <div className="input-group-wrapper">
                <label className="form-label-custom">
                  Diagnosed Disease <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  name="disease"
                  value={report.disease}
                  required
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* SYMPTOMS */}
            <textarea
              name="symptoms"
              value={report.symptoms}
              placeholder="Symptoms"
              onChange={handleChange}
            />

            {/* MEDICINES */}
            <textarea
              name="medicines"
              value={report.medicines}
              placeholder="Medicines"
              onChange={handleChange}
            />

            {/* TESTS */}
            <textarea
              name="tests"
              value={report.tests}
              placeholder="Tests"
              onChange={handleChange}
            />

            {/* ADVICE */}
            <textarea
              name="advice"
              value={report.advice}
              placeholder="Advice"
              onChange={handleChange}
            />

            {/* FOLLOW UP */}
            <input
              type="date"
              name="nextVisitDate"
              value={report.nextVisitDate}
              onChange={handleChange}
            />

            {/* SUBMIT */}
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Saving..."
                : "Commit & Save Prescription"}
            </button>

          </form>

        </div>
      </div>
    </div>
    </DoctorSidebar>
  );
};

export default DoctorCreateReport;