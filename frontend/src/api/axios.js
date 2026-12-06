
import axios from "axios";

const API = axios.create({
  baseURL: "/api",
  timeout: 90000,
  headers: {
    "Content-Type": "application/json"
  }
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      "SmartKrishi API Error:",
      error.response?.data || error.message
    );

    return Promise.reject(error);
  }
);

export default API;
