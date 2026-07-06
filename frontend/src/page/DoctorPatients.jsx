import { useEffect, useState } from "react";
import axios from "axios";
import DoctorLayout from "../components/DoctorLayout";
import "../css/doctorPatients.css";

const DoctorPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = sessionStorage.getItem("token");
  const user = JSON.parse(sessionStorage.getItem("user"));

  // ✅ FIXED: Safely maps out the user context ID property
  const doctorId = user?.id || user?.userId;

  const fetchPatients = async () => {
    if (!doctorId || !token) {
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:8080/api/appointments/doctor/${doctorId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // REMOVE DUPLICATE PATIENTS
      const uniquePatients = [];
      const patientIds = new Set();

      if (Array.isArray(response.data)) {
        response.data.forEach((appointment) => {
          const patient = appointment.patient;

          if (patient && !patientIds.has(patient.id)) {
            patientIds.add(patient.id);
            uniquePatients.push(patient);
          }
        });
      }

      setPatients(uniquePatients);
    } catch (error) {
      console.error("Error retrieving unique patient ledger data:", error);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ FIXED: Added doctorId dependency array track to trigger state securely
  useEffect(() => {
    if (doctorId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchPatients();
    }
  }, [doctorId]);

  return (
    <DoctorLayout>
    <div className="doctor-page">

      <div className="doctor-content">
        <h1 className="page-title">My Patients</h1>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
            <h5 className="mt-2 text-muted">Compiling active patient rosters...</h5>
          </div>
        ) : patients.length === 0 ? (
          <div className="empty-box text-center py-5 bg-white border rounded-4 shadow-sm">
            <i className="bi bi-people-role text-muted display-4"></i>
            <h3 className="mt-3 text-secondary fw-semibold">No Patients Found</h3>
            <p className="text-muted small">You haven't interacted with or scheduled any patients yet.</p>
          </div>
        ) : (
          <div className="patients-grid">
            {patients.map((patient) => (
              <div className="patient-card" key={patient.id}>
                <div className="patient-image">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt="Patient Profile Character Avatar"
                  />
                </div>

                <h2>{patient.fullName || "Anonymous Patient"}</h2>

                <div className="patient-details-box mt-3">
                  <p>
                    <strong>Email:</strong> {patient.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {patient.phone || "N/A"}
                  </p>
                  <p>
                    <strong>Gender:</strong> {patient.gender || "Not Specified"}
                  </p>
                  <p>
                    <strong>Age:</strong> {patient.age ? `${patient.age} Yrs` : "N/A"}
                  </p>
                  <p>
                    <strong>Address:</strong> {patient.address || "No address context added"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </DoctorLayout>
  );
};

export default DoctorPatients;