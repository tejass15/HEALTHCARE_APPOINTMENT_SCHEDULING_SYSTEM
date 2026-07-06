import axios from "axios";

const BASE_URL = "http://localhost:8080/api";

export const getAllDoctors = async () => {
  return await axios.get(`${BASE_URL}/doctors`);
};

export const searchDoctors = async (specialization) => {
  return await axios.get(
    `${BASE_URL}/doctors/specialization?specialization=${specialization}`
  );
};

export const getDoctorById = async (id) => {
  return await axios.get(`${BASE_URL}/doctors/${id}`);
};

export const getDoctorAvailability =
  (doctorId) => {

    return axios.get(
      `http://localhost:8080/api/doctor-availability/${doctorId}`
    );
};