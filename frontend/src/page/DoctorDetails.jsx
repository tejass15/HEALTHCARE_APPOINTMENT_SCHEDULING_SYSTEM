import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDoctorById, getDoctorAvailability } from "../services/doctorService";
import PatientLayout from "../components/PatientLayout";
import "../css/doctorDetails.css";

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [availability, setAvailability] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const docResponse = await getDoctorById(id);
        setDoctor(docResponse.data);
        
        const availResponse = await getDoctorAvailability(id);
        setAvailability(availResponse.data);
      } catch (error) {
        console.error("Error retrieving profile datasets:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  const handleSelectSlot = (day, startTime, endTime) => {
    // Navigate straight to booking form while pushing specific day/time context via state metadata
    navigate(`/book-appointment/${id}`, {
      state: { selectedDay: day, selectedTime: `${startTime} - ${endTime}` }
    });
  };

  if (loading) {
    return (
      <div className="patient-dashboard-container">
        <PatientLayout />
        <div className="details-page-content text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="text-muted mt-2">Loading clinical practitioner matrix data...</p>
        </div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="patient-dashboard-container">
        <PatientLayout />
        <div className="details-page-content text-center py-5">
          <h3 className="text-danger">Doctor Profile Not Found</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="patient-dashboard-container">
      {/* FIXED PORTAL SIDEBAR */}
      <PatientLayout />

      {/* CORE DISPLAY STAGE */}
      <div className="details-page-content animate__animated animate__fadeIn">
        <div className="details-page-inner">
          
          {/* PROFILE CARD */}
          <div className="details-card shadow-sm mb-4">
            <div className="avatar-side">
              <img
                src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg"
                alt="Doctor Profile Graphic"
              />
              <span className="experience-tag">{doctor.experience || "5+"} Yrs Experience</span>
            </div>

            <div className="details-content">
              <div className="title-block">
                <h1>Dr. {doctor.fullName}</h1>
                <span className="specialty-pill">{doctor.specialization || "Medical Specialist"}</span>
              </div>
              
              <hr className="divider" />

              <div className="info-grid">
                <div className="info-item">
                  <i className="bi bi-envelope-fill"></i>
                  <div>
                    <strong>Email Address</strong>
                    <p>{doctor.email}</p>
                  </div>
                </div>
                <div className="info-item">
                  <i className="bi bi-telephone-fill"></i>
                  <div>
                    <strong>Phone Connection</strong>
                    <p>{doctor.phone || "Not Provided"}</p>
                  </div>
                </div>
                <div className="info-item">
                  <i className="bi bi-gender-ambiguous"></i>
                  <div>
                    <strong>Gender Group</strong>
                    <p>{doctor.gender || "Not Specified"}</p>
                  </div>
                </div>
                <div className="info-item">
                  <i className="bi bi-building-fill"></i>
                  <div>
                    <strong>Hospital Location</strong>
                    <p>{doctor.hospitalName || "General Clinic"}</p>
                  </div>
                </div>
                <div className="info-item full-width">
                  <i className="bi bi-geo-alt-fill"></i>
                  <div>
                    <strong>Practice Address</strong>
                    <p>{doctor.address || "Consultation wing layout floor space"}</p>
                  </div>
                </div>
              </div>

              <div className="fee-footer mt-4">
                <div className="fee-badge">
                  Consultation Fee: <strong>₹{doctor.consultationFee || "500"}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* INTERACTIVE CLICKABLE AVAILABILITY GRID */}
          <div className="availability-section shadow-sm">
            <div className="section-header-block mb-3">
              <h2><i className="bi bi-calendar3 me-2 text-primary"></i>Available Consultation Windows</h2>
              <p className="text-muted small">Select your preferred schedule window below to start your booking profile reservation.</p>
            </div>

            {!Array.isArray(availability) || availability.length === 0 ? (
              <div className="text-center p-4 bg-light rounded-3 text-muted">
                <i className="bi bi-calendar-x display-6"></i>
                <p className="mt-2 mb-0">No open scheduler time frames documented for this cycle.</p>
              </div>
            ) : (
              <div className="availability-grid">
                {availability.map((item) => (
                  <div
                    className="availability-card"
                    key={item.id}
                    onClick={() => handleSelectSlot(item.day, item.startTime, item.endTime)}
                    role="button"
                    title="Click to reserve this session slot"
                  >
                    <div className="day-header">
                      <i className="bi bi-clock-history small me-1"></i>
                      {item.day}
                    </div>
                    <div className="time-range">
                      {item.startTime} - {item.endTime}
                    </div>
                    <div className="action-hover-hint">
                      <span>Book Slot <i className="bi bi-arrow-right-short"></i></span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;