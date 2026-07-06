import { useEffect, useState } from "react";
import axios from "axios";
import DoctorLayout from "../components/DoctorLayout";
import "../css/doctorProfile.css";

const DoctorProfile = () => {
  const [doctor, setDoctor] = useState({});
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);

  // ✅ FIXED: Standardized credentials lookup from active sessionStorage tokens
  const doctorId = sessionStorage.getItem("userId");
  const token = sessionStorage.getItem("token");

  // FETCH PROFILE
  const fetchDoctorProfile = async () => {
    if (!doctorId || !token) {
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:8080/api/doctors/${doctorId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setDoctor(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error loading user-mapped doctor data: ", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (doctorId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchDoctorProfile();
    }
  }, [doctorId]);

  // HANDLE CHANGE
  const handleChange = (e) => {
    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value,
    });
  };

  // UPDATE PROFILE
  const updateProfile = async () => {
    try {
      await axios.put(
        `http://localhost:8080/api/doctors/update/${doctorId}`,
        doctor,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("🎉 Profile Updated Successfully");
      setEditMode(false);
      fetchDoctorProfile(); // Sync local state properties cleanly
    } catch (error) {
      console.error("Profile update error execution:", error);
      alert("Profile Update Failed");
    }
  };

  if (loading) {
    return (
      <div className="doctor-portal-container">
        <DoctorLayout />
        <div className="notifications-workspace d-flex align-items-center justify-content-center">
          <div className="text-center">
            <div className="spinner-border text-primary" role="status"></div>
            <h2 className="mt-3 text-secondary h5">Loading profile metrics...</h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <DoctorLayout>
    <div className="doctor-portal-container">
      {/* FIXED SIDEBAR CANVAS POSITION */}

      {/* RIGHT SCROLLABLE WORKING MODULE CANOPY */}
      <div className="notifications-workspace">
        <div className="notifications-inner">
          
          <div className="doctor-profile-card bg-white rounded-4 shadow-sm border overflow-hidden">
            
            {/* CARD PROFILE SUB-HEADER BANNER */}
            <div className="profile-header d-flex align-items-center gap-4 p-4 text-white" style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)" }}>
              <div className="doctor-image bg-white rounded-circle p-2" style={{ width: "90px", height: "90px" }}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png"
                  alt="Doctor avatar profile indicator node"
                  className="w-100 h-100 object-fit-contain"
                />
              </div>
              <div>
                <h2 className="fw-bold m-0 text-white">Dr. {doctor.fullName || "Specialist"}</h2>
                <p className="m-0 mt-1 opacity-75 small text-white-50">{doctor.specialization || "General Practitioner"}</p>
              </div>
            </div>

            {/* FORM INPUT FIELDS FRAMEWORK */}
            <div className="profile-body p-4">
              <div className="row g-3">
                
                <div className="col-md-6 d-flex flex-column">
                  <label className="form-label-custom fw-semibold small text-secondary mb-1">Doctor Name</label>
                  <input
                    type="text"
                    className="form-control form-input-custom"
                    name="fullName"
                    value={doctor.fullName || ""}
                    onChange={handleChange}
                    disabled={!editMode}
                    required
                  />
                </div>

                <div className="col-md-6 d-flex flex-column">
                  <label className="form-label-custom fw-semibold small text-secondary mb-1">Contact Phone</label>
                  <input
                    type="text"
                    className="form-control form-input-custom"
                    name="phone"
                    value={doctor.phone || ""}
                    onChange={handleChange}
                    disabled={!editMode}
                    placeholder="Enter phone number"
                  />
                </div>

                <div className="col-md-6 d-flex flex-column">
                  <label className="form-label-custom fw-semibold small text-secondary mb-1">Age</label>
                  <input
                    type="number"
                    className="form-control form-input-custom"
                    name="age"
                    value={doctor.age || ""}
                    onChange={handleChange}
                    disabled={!editMode}
                  />
                </div>

                <div className="col-md-6 d-flex flex-column">
                  <label className="form-label-custom fw-semibold small text-secondary mb-1">Gender</label>
                  <select
                    name="gender"
                    className="form-select form-input-custom"
                    value={doctor.gender || ""}
                    onChange={handleChange}
                    disabled={!editMode}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="col-md-6 d-flex flex-column">
                  <label className="form-label-custom fw-semibold small text-secondary mb-1">Specialization</label>
                  <input
                    type="text"
                    className="form-control form-input-custom"
                    name="specialization"
                    value={doctor.specialization || ""}
                    onChange={handleChange}
                    disabled={!editMode}
                  />
                </div>

                <div className="col-md-6 d-flex flex-column">
                  <label className="form-label-custom fw-semibold small text-secondary mb-1">Experience (Years)</label>
                  <input
                    type="text"
                    className="form-control form-input-custom"
                    name="experience"
                    value={doctor.experience || ""}
                    onChange={handleChange}
                    disabled={!editMode}
                  />
                </div>

                <div className="col-md-6 d-flex flex-column">
                  <label className="form-label-custom fw-semibold small text-secondary mb-1">Qualification</label>
                  <input
                    type="text"
                    className="form-control form-input-custom"
                    name="qualification"
                    value={doctor.qualification || ""}
                    onChange={handleChange}
                    disabled={!editMode}
                  />
                </div>

                <div className="col-md-6 d-flex flex-column">
                  <label className="form-label-custom fw-semibold small text-secondary mb-1">Hospital Name</label>
                  <input
                    type="text"
                    className="form-control form-input-custom"
                    name="hospitalName"
                    value={doctor.hospitalName || ""}
                    onChange={handleChange}
                    disabled={!editMode}
                  />
                </div>

                <div className="col-md-12 d-flex flex-column">
                  <label className="form-label-custom fw-semibold small text-secondary mb-1">Consultation Fee (₹)</label>
                  <input
                    type="number"
                    className="form-control form-input-custom"
                    name="consultationFee"
                    value={doctor.consultationFee || ""}
                    onChange={handleChange}
                    disabled={!editMode}
                  />
                </div>

                <div className="col-md-12 d-flex flex-column">
                  <label className="form-label-custom fw-semibold small text-secondary mb-1">Clinic Address</label>
                  <textarea
                    className="form-control form-input-custom"
                    name="address"
                    value={doctor.address || ""}
                    onChange={handleChange}
                    disabled={!editMode}
                    rows="3"
                    placeholder="Enter clinic address details..."
                  ></textarea>
                </div>

              </div>

              {/* ACTION TOGGLE BUTTON FOOTER STRIP */}
              <div className="profile-buttons card-action-footer-bar mt-4 pt-3 border-top d-flex justify-content-end">
                {!editMode ? (
                  <button
                    className="btn btn-primary px-4 rounded-pill fw-semibold text-white shadow-sm"
                    onClick={() => setEditMode(true)}
                  >
                    <i className="bi bi-pencil-square me-2"></i>Edit Profile
                  </button>
                ) : (
                  <div className="action-button-group d-flex gap-2">
                    <button
                      className="btn btn-reject-action px-4 rounded-pill fw-semibold"
                      onClick={() => {
                        setEditMode(false);
                        fetchDoctorProfile(); // Resets local updates back to pristine database fields
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      className="btn btn-approve-action px-4 rounded-pill fw-semibold text-white shadow-sm"
                      onClick={updateProfile}
                    >
                      <i className="bi bi-check-circle me-1"></i>Save Changes
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>
          
        </div>
      </div>
    </div>
    </DoctorLayout>
  );
};

export default DoctorProfile;