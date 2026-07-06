import { useEffect, useState } from "react";
import axios from "axios";
import DoctorLayout from "../components/DoctorLayout";
import "../css/doctorAvailability.css";

const DoctorAvailability = () => {
  // 1. Matches your backend DoctorAvailability entity property definitions exactly
  const [newSlot, setNewSlot] = useState({
    day: "",
    startTime: "",
    endTime: ""
  });
  const [availabilities, setAvailabilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const doctorId = sessionStorage.getItem("userId");
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    if (doctorId) {
      // eslint-disable-next-line react-hooks/immutability
      loadDoctorSchedule();
    }
  }, [doctorId]);

  // GET: Load slots from your controller
  const loadDoctorSchedule = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/doctor-availability/${doctorId}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setAvailabilities(Array.isArray(response.data) ? response.data : []);
      setLoading(false);
    } catch (error) {
      console.error("Error loading availability data streams:", error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setNewSlot({ ...newSlot, [e.target.name]: e.target.value });
  };

  // POST: Commit fresh object payload mapping to the backend database
  const handleSaveSlot = async (e) => {
    e.preventDefault();
    
    // Safety Validation check: Ensure start time comes before end time
    if (newSlot.startTime >= newSlot.endTime) {
      alert("Validation Error: Shift End Time must occur after the Start Time.");
      return;
    }

    setIsSaving(true);
    try {
      // Sends payload containing keys: day, startTime, endTime
      await axios.post(
        `http://localhost:8080/api/doctor-availability/${doctorId}`,
        newSlot,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      
      setNewSlot({ day: "", startTime: "", endTime: "" });
      alert("🎉 Availability block published successfully!");
      loadDoctorSchedule();
    } catch (error) {
      console.error("Error saving operational parameters:", error);
      alert("Failed to commit slot. Check if your backend supports direct LocalTime formats.");
    } finally {
      setIsSaving(false);
    }
  };

  // DELETE: Drop slot reference index from database tables
  const handleDeleteSlot = async (id) => {
    if (!window.confirm("Are you sure you want to delete this schedule slot?")) return;
    try {
      await axios.delete(
        `http://localhost:8080/api/doctor-availability/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      alert("Slot deleted successfully.");
      setAvailabilities(prev => prev.filter(slot => slot.id !== id));
    } catch (error) {
      console.error("Error handling record removal sequence:", error);
      alert("Could not complete delete operational action.");
    }
  };

  // Helper formatting utility to present 24h LocalTime strings into elegant 12h formats on UI
  const formatTime12h = (timeStr) => {
    if (!timeStr) return "";
    const [hours, minutes] = timeStr.split(":");
    let h = parseInt(hours, 10);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${minutes} ${ampm}`;
  };

  return (
  
    <DoctorLayout>
     <h1 className="page-title">
          Doctor Appointments
        </h1>
      <div className="availability-page-container">
        
        <div className="row w-100 max-width-layout g-4">
          
          {/* LEFT PANEL FORM CONTROLS */}
          <div className="col-lg-5">
            <div className="availability-card shadow-sm animate__animated animate__fadeInLeft">
              <div className="availability-header p-4 text-white">
                <h4 className="fw-bold m-0"><i className="bi bi-calendar-plus me-2"></i>Add Clinic Hours</h4>
                <p className="m-0 mt-1 small opacity-75">Publish an isolated day-and-time block matching your entity model fields.</p>
              </div>
              
              <div className="p-4 bg-white">
                <form onSubmit={handleSaveSlot}>
                  
                  <div className="form-section-block mb-3">
                    <label className="fw-semibold text-dark small mb-1">Select Consultation Day</label>
                    <select
                      className="form-select"
                      name="day"
                      value={newSlot.day}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">-- Pick Active Day --</option>
                      <option value="Monday">Monday</option>
                      <option value="Tuesday">Tuesday</option>
                      <option value="Wednesday">Wednesday</option>
                      <option value="Thursday">Thursday</option>
                      <option value="Friday">Friday</option>
                      <option value="Saturday">Saturday</option>
                      <option value="Sunday">Sunday</option>
                    </select>
                  </div>

                  <div className="row g-2 mb-4">
                    <div className="col-6">
                      <label className="fw-semibold text-dark small mb-1">Start Time</label>
                      <input
                        type="time"
                        className="form-control"
                        name="startTime"
                        value={newSlot.startTime}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-6">
                      <label className="fw-semibold text-dark small mb-1">End Time</label>
                      <input
                        type="time"
                        className="form-control"
                        name="endTime"
                        value={newSlot.endTime}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary w-100 rounded-pill py-2 fw-bold" disabled={isSaving}>
                    {isSaving ? "Publishing Grid Slot..." : "Publish Availability Block"}
                  </button>

                </form>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL REGISTRY TRACKING TABLE */}
          <div className="col-lg-7">
            <div className="availability-card shadow-sm h-100 bg-white animate__animated animate__fadeInRight">
              <div className="availability-header p-4 text-white">
                <h4 className="fw-bold m-0"><i className="bi bi-clock-history me-2"></i>Active Practice Registry</h4>
                <p className="m-0 mt-1 small opacity-75">Live schedule metrics visible to incoming patient reservation filters.</p>
              </div>

              <div className="p-4">
                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status"></div>
                    <p className="text-muted small mt-2">Syncing database calendar models...</p>
                  </div>
                ) : availabilities.length === 0 ? (
                  <div className="text-center py-5 text-muted">
                    <i className="bi bi-calendar-x display-4"></i>
                    <h5 className="mt-2 fw-bold">No Availability Documented</h5>
                    <p className="small">Please construct an appointment target slot using the left configuration tool panel.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table align-middle table-hover border-0">
                      <thead className="table-light">
                        <tr>
                          <th>Day Vector</th>
                          <th>Shift Window Brackets</th>
                          <th className="text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {availabilities.map((item) => (
                          <tr key={item.id}>
                            <td className="fw-bold text-dark">{item.day}</td>
                            <td className="text-muted text-nowrap">
                              {formatTime12h(item.startTime)} - {formatTime12h(item.endTime)}
                            </td>
                            <td className="text-center">
                              <button
                                onClick={() => handleDeleteSlot(item.id)}
                                className="btn btn-outline-danger btn-sm border-0 rounded-circle p-2"
                                title="Scrub out record"
                              >
                                <i className="bi bi-trash3-fill"></i>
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

        </div>
      </div></DoctorLayout>
  );
};

export default DoctorAvailability;