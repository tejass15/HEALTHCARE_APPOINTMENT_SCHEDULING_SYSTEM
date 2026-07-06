import axios from "axios";

const API = "http://localhost:8080/api/appointments";

// Helper function to dynamically construct headers on demand
const getAuthHeader = () => {
  const token = sessionStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const bookAppointment = async (appointmentData) => {
  return await axios.post(`${API}/book`, appointmentData, getAuthHeader());
};

export const getPatientAppointments = async (patientId) => {
  return await axios.get(`${API}/patient/${patientId}`, getAuthHeader());
};

export const cancelAppointment = async (id) => {
  return await axios.put(`${API}/cancel/${id}`, {}, getAuthHeader());
};