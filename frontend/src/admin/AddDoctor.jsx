import { useState } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminLayout";
import "../css/addDoctor.css";

const AddDoctor = () => {
  const [doctor, setDoctor] = useState({
    fullName: "",
    phone: "",
    age: "",
    gender: "",
    address: "",
    specialization: "",
    experience: "",
    qualification: "",
    hospitalName: "",
    consultationFee: ""
  });

  const [credentials, setCredentials] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const token = sessionStorage.getItem("token");

      // FIX: Changed from doctorData to doctor to send the raw form data to the backend.
      // Your Spring Boot AdminService handles credential generation securely.
      const response = await axios.post(
        "http://localhost:8080/api/admin/doctor",
        doctor, 
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      // Extract the single source of truth coordinates directly from the server response
      setCredentials({
        email: response.data.email,
        password: response.data.password
      });

      alert("🎉 Doctor Profile Created Successfully");

      // Reset state form inputs cleanly
      setDoctor({
        fullName: "",
        phone: "",
        age: "",
        gender: "",
        address: "",
        specialization: "",
        experience: "",
        qualification: "",
        hospitalName: "",
        consultationFee: ""
      });

    } catch (error) {
      console.error("Registration error:", error);
      alert("Failed to create doctor account profile. Check your network or DTO mapping.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="admin-layout-container">
      <AdminSidebar />

      <div className="add-doctor-page">
        <div className="add-doctor-card shadow-sm animate__animated animate__fadeIn">
          
          <div className="form-card-header text-white p-4">
            <h2 className="fw-bold m-0"><i className="bi bi-person-plus-fill me-2"></i>Register System Doctor</h2>
            <p className="m-0 opacity-75 small">Initialize practitioner accounts with credentials generated on demand.</p>
          </div>

          <form onSubmit={handleSubmit} className="p-4 bg-white">
            
            {/* SECTION 1: ACCOUNT & DEMOGRAPHICS */}
            <h5 className="form-section-title"><i className="bi bi-person-vcard me-2"></i>Identity & Demographics</h5>
            <div className="form-grid">
              <div className="input-group-wrapper">
                <label className="form-label-custom">Full Name <span className="text-danger">*</span></label>
                <input type="text" name="fullName" value={doctor.fullName} onChange={handleChange} placeholder="e.g. John Doe" required />
              </div>

              <div className="input-group-wrapper">
                <label className="form-label-custom">Phone Number</label>
                <input type="text" name="phone" value={doctor.phone} onChange={handleChange} placeholder="e.g. 9876543210" />
              </div>

              <div className="input-group-wrapper">
                <label className="form-label-custom">Age</label>
                <input type="number" name="age" value={doctor.age} onChange={handleChange} placeholder="e.g. 38" min="22" max="85" />
              </div>

              <div className="input-group-wrapper">
                <label className="form-label-custom">Gender Specification</label>
                <select name="gender" value={doctor.gender} onChange={handleChange} className="form-select-custom">
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="input-group-wrapper full-width">
                <label className="form-label-custom">Clinic / Hospital Address</label>
                <input type="text" name="address" value={doctor.address} onChange={handleChange} placeholder="e.g. Suite 402, Health Avenue" />
              </div>
            </div>

            {/* SECTION 2: PROFESSIONAL BACKGROUND */}
            <h5 className="form-section-title mt-4"><i className="bi bi-heart-pulse me-2"></i>Clinical Background Profiles</h5>
            <div className="form-grid">
              <div className="input-group-wrapper">
                <label className="form-label-custom">Medical Specialization</label>
                <input type="text" name="specialization" value={doctor.specialization} onChange={handleChange} placeholder="e.g. Cardiology" />
              </div>

              <div className="input-group-wrapper">
                <label className="form-label-custom">Earned Qualifications</label>
                <input type="text" name="qualification" value={doctor.qualification} onChange={handleChange} placeholder="e.g. MBBS, MD" />
              </div>

              <div className="input-group-wrapper">
                <label className="form-label-custom">Active Experience (Years)</label>
                <input type="text" name="experience" value={doctor.experience} onChange={handleChange} placeholder="e.g. 12" />
              </div>

              <div className="input-group-wrapper">
                <label className="form-label-custom">Affiliated Hospital Name</label>
                <input type="text" name="hospitalName" value={doctor.hospitalName} onChange={handleChange} placeholder="e.g. City Care Center" />
              </div>

              <div className="input-group-wrapper full-width">
                <label className="form-label-custom">Standard Consultation Fee (₹)</label>
                <input type="number" name="consultationFee" value={doctor.consultationFee} onChange={handleChange} placeholder="e.g. 500" />
              </div>
            </div>

            <button type="submit" className="add-btn mt-4" disabled={isSubmitting}>
              {isSubmitting ? "Processing Registry Payload..." : "Add Doctor Profile"}
            </button>

          </form>
        </div>

        {/* MODAL POPUP FOR AUTOGENERATED PASSWORDS */}
        {credentials && (
          <div className="popup-overlay animate__animated animate__fadeIn">
            <div className="popup-card">
              <div className="popup-icon-header">
                <i className="bi bi-shield-check display-4 text-success"></i>
              </div>
              <h3>Account Credentials Active</h3>
              <p className="text-muted small mb-3">Copy and deliver these records safely to the onboarding medical practitioner.</p>
              
              <div className="credential-data-field">
                <strong>System Email</strong>
                <span>{credentials.email}</span>
              </div>

              <div className="credential-data-field mb-4">
                <strong>Temporary Access Key</strong>
                <span className="text-primary font-monospace fw-bold">{credentials.password}</span>
              </div>

              <button className="btn btn-secondary w-100 rounded-pill" onClick={() => setCredentials(null)}>
                Acknowledge & Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AddDoctor;