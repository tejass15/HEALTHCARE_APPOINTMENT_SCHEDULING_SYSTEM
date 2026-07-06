import { useEffect, useState } from "react";
import { getAllDoctors, searchDoctors } from "../services/doctorService";
import { Link } from "react-router-dom";
import "../css/doctors.css";
import PatientLayout from "../components/PatientLayout";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // LOAD ALL DOCTORS
  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchDoctors();
  }, []);

  // GET ALL DOCTORS
  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await getAllDoctors();
      if (Array.isArray(response.data)) {
        setDoctors(response.data);
      } else {
        setDoctors([]);
      }
    } catch (error) {
      console.error(error);
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  // SEARCH DOCTORS
  const handleSearch = async () => {
    try {
      if (search.trim() === "") {
        fetchDoctors();
        return;
      }
      setLoading(true);
      const response = await searchDoctors(search);
      if (Array.isArray(response.data)) {
        setDoctors(response.data);
      } else {
        setDoctors([]);
      }
    } catch (error) {
      console.error(error);
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="patient-portal-container">
      {/* FIXED SIDEBAR COMPONENT */}
      <PatientLayout />

      {/* RIGHT SIDE MAIN SCROLLABLE CONTENT WORKSPACE */}
      <div className="doctor-page-content">
        <div className="doctor-page-inner">
          
          {/* HEADER BANNER */}
          <div className="doctor-header shadow-sm animate__animated animate__fadeIn">
            <h1>Find Best Doctors</h1>
            <p>Book appointments with experienced specialists across our active clinic network.</p>
          </div>

          {/* SEARCH BAR ELEMENT */}
          <div className="search-box shadow-sm">
            <input
              type="text"
              placeholder="Search by specialization (e.g., Cardiology, Dermatology)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button onClick={handleSearch}>
              <i className="bi bi-search me-2"></i>Search
            </button>
          </div>

          {/* INTERACTIVE COMPONENT STATES */}
          {loading ? (
            <div className="state-message-box">
              <div className="spinner-border text-primary" role="status"></div>
              <h2 className="loading-text mt-2">Loading verified doctors...</h2>
            </div>
          ) : (
            <>
              {doctors.length === 0 ? (
                <div className="state-message-box no-data shadow-sm">
                  <i className="bi bi-person-exclamation display-4 text-warning"></i>
                  <h2>No Doctors Found</h2>
                  <p className="text-muted small">We couldn't find matching specialists for your search metrics.</p>
                </div>
              ) : (
                <div className="doctor-grid">
                  {doctors.map((doctor) => (
                    <div className="doctor-card shadow-sm" key={doctor.id}>
                      <div className="card-image-wrapper">
                        <img
                          src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg"
                          alt="Doctor Professional Portrait"
                        />
                        <span className="specialization-badge">{doctor.specialization || "General Medicine"}</span>
                      </div>

                      <div className="card-details">
                        <h2>Dr. {doctor.fullName}</h2>
                        
                        <div className="meta-lines">
                          <p title={doctor.email}>
                            <i className="bi bi-envelope-fill text-muted"></i> {doctor.email}
                          </p>
                          <p>
                            <i className="bi bi-telephone-fill text-muted"></i> {doctor.phone || "No Number Provided"}
                          </p>
                        </div>

                        <Link to={`/doctor/${doctor.id}`} className="view-details-link">
                          <button className="view-details-btn">
                            View Profile Details <i className="bi bi-arrow-right-short"></i>
                          </button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default Doctors;