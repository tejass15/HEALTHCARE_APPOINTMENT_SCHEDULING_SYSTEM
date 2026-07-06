import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import PatientLayout from "../components/PatientLayout";
import "../css/bookAppointment.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BookAppointment = () => {
  const { id } = useParams(); // Doctor ID from URL
  const location = useLocation();
  const navigate = useNavigate();

  // GET SLOT DATA
  const selectedDay = location.state?.selectedDay;
  const selectedTime = location.state?.selectedTime;

  // SPLIT TIME
  const startTime = selectedTime?.split(" - ")[0];
  const endTime = selectedTime?.split(" - ")[1];

  const [appointment, setAppointment] = useState({
    appointmentDate: "",
    appointmentTime: "",
    symptoms: ""
  });

  const [timeSlots, setTimeSlots] = useState([]);

  // GENERATE TIME SLOTS
  useEffect(() => {
    if (startTime && endTime) {
      // eslint-disable-next-line react-hooks/immutability
      generateTimeSlots(startTime, endTime);
    }
  }, [startTime, endTime]);
  
  // GENERATE 30 MIN SLOTS
  const generateTimeSlots = (start, end) => {
    const slots = [];
    let current = new Date(`1970-01-01T${start}`);
    const finish = new Date(`1970-01-01T${end}`);

    while (current < finish) {
      const hours = current.getHours().toString().padStart(2, "0");
      const minutes = current.getMinutes().toString().padStart(2, "0");

      slots.push(`${hours}:${minutes}`);
      current.setMinutes(current.getMinutes() + 30);
    }
    setTimeSlots(slots);
  };

  // DATE VALIDATION
  const getNextAvailableDates = () => {
    const dates = [];
    const today = new Date();
    const targetDay = selectedDay?.toLowerCase();

    for (let i = 0; i < 30; i++) {
      const nextDate = new Date();
      nextDate.setDate(today.getDate() + i);

      const dayName = nextDate
        .toLocaleDateString("en-US", { weekday: "long" })
        .toLowerCase();

      if (dayName === targetDay) {
        dates.push(nextDate.toISOString().split("T")[0]);
      }
    }
    return dates;
  };

  const availableDates = getNextAvailableDates();

  const handleChange = (e) => {
    setAppointment({
      ...appointment,
      [e.target.name]: e.target.value
    });
  };

  // Inside BookAppointment.jsx - Update ONLY this method:

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const token = sessionStorage.getItem("token");
    const patientId = sessionStorage.getItem("userId");

    if (!patientId) {
      toast.error("Patient session not found. Please log in again.");
      return;
    }

    // MATCHES YOUR DTO (AppointmentRequest) PERFECTLY NOW
    const payload = {
      patientId: Number(patientId),
      doctorId: Number(id),
      appointmentDate: appointment.appointmentDate, // "2026-06-01"
      
      // ✅ CRITICAL FIX: Send raw state ("19:19") instead of appending extra strings or seconds
      appointmentTime: appointment.appointmentTime, 
      
      symptoms: appointment.symptoms,
      status: "PENDING"
    };

    console.log("🚀 Outbound Flattened Payload Structure:", payload);

    await axios.post(
      "http://localhost:8080/api/appointments/book",
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    toast.success("Appointment Booked Successfully!");
    
    // Smooth navigation delay to let the user read the success message
    setTimeout(() => {
      navigate("/my-appointments");
    }, 1500);

  } catch (error) {
    console.error("Booking verification crash mapping:", error.response?.data || error);
    toast.error(error.response?.data?.message || "Booking rejected by server constraints.");
  }
};
  return (
    <div className="patient-portal-container">
      {/* SIDEBAR NAVIGATION PANEL */}
      <PatientLayout />

      {/* COMPONENT CONTENT STAGE */}
      <div className="doctor-page-content">
        <div className="booking-form-card shadow-sm animate__animated animate__fadeIn ms-auto me-auto" style={{maxWidth: "600px", marginTop: "20px"}}>
          
          <div className="booking-card-header text-white p-4" style={{background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)", borderRadius: "16px 16px 0 0"}}>
            <h2 className="fw-bold m-0"><i className="bi bi-calendar-check me-2"></i>Book Appointment</h2>
            <p className="m-0 mt-1 small opacity-75">Select date/time variations matching the doctor's weekly calendar.</p>
          </div>

          <div className="p-4 bg-white border border-top-0 rounded-bottom-4">
            {/* SLOT INFO CONTAINER */}
            <div className="p-3 rounded-3 mb-4 border" style={{backgroundColor: "#f8fafc"}}>
              <h5 className="fw-bold text-dark small text-uppercase letter-spacing-1 mb-2">Selected Schedule Target</h5>
              <div className="d-flex gap-4 text-muted small">
                <span><strong>Day:</strong> {selectedDay || "N/A"}</span>
                <span><strong>Window Block:</strong> {selectedTime || "N/A"}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {/* DATE SELECTION DROPDOWN */}
              <div className="mb-3 d-flex flex-column">
                <label className="form-label-custom fw-semibold small mb-1 text-secondary">Select Available Date</label>
                <select
                  className="form-select form-input-custom"
                  name="appointmentDate"
                  value={appointment.appointmentDate}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose Date</option>
                  {availableDates.map((date, index) => (
                    <option key={index} value={date}>
                      {date}
                    </option>
                  ))}
                </select>
              </div>

              {/* TIME SELECTION DROPDOWN */}
              <div className="mb-3 d-flex flex-column">
                <label className="form-label-custom fw-semibold small mb-1 text-secondary">Select Time Slot (30m Interval)</label>
                <select
                  className="form-select form-input-custom"
                  name="appointmentTime"
                  value={appointment.appointmentTime}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose Time</option>
                  {timeSlots.map((time, index) => (
                    <option key={index} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>

              {/* SYMPTOMS INPUT */}
              <div className="mb-4 d-flex flex-column">
                <label className="form-label-custom fw-semibold small mb-1 text-secondary">Describe Health Complications</label>
                <textarea
                  className="form-control form-input-custom"
                  name="symptoms"
                  rows="3"
                  placeholder="State your reasons for scheduling an appointment..."
                  value={appointment.symptoms}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="book-submit-btn">
                Confirm & Schedule Appointment
              </button>
            </form>
          </div>

        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
    
  );
};

export default BookAppointment;