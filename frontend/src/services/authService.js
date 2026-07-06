import axios from "axios";

const BASE_URL = "http://localhost:8080/api/auth";

export const loginUser = async (data) => {
    return axios.post(`${BASE_URL}/login`, data);
};

export const registerPatient = async (data) => {
    return axios.post(`${BASE_URL}/register/patient`, data);
};

export const registerDoctor = async (data) => {
    return axios.post(`${BASE_URL}/register/doctor`, data);
};

export const registerAdmin = async (data) => {
    return axios.post(`${BASE_URL}/register/admin`, data);
};