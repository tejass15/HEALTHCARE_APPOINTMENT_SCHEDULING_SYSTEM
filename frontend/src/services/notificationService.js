import axios from "axios";

const API = "http://localhost:8080/api/notifications";

const token = () => ({
  headers: { Authorization: `Bearer ${sessionStorage.getItem("token")}` }
});

export const getNotifications = (userId) =>
  axios.get(`${API}/${userId}`, token());

export const markAsRead = (id) =>
  axios.put(`${API}/read/${id}`, {}, token());

export const getUnreadCount = (userId) =>
  axios.get(`${API}/count/${userId}`, token());