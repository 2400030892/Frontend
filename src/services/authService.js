import axios from "axios";

// Base API URL
const API_URL = "http://localhost:8080/api/auth";

// Axios instance (clean & scalable)
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// REGISTER USER
export const registerUser = async (userData) => {
  try {
    const response = await api.post("/register", userData);
    return response.data;
  } catch (error) {
    console.error("Register Error:", error);
    throw error.response?.data || "Network Error - Is your backend running?";
  }
};

// LOGIN USER (TEMP MOCK — until backend is ready)
export const loginUser = async (credentials) => {
  try {
    // 🔴 TEMP FAKE LOGIN (so frontend works)
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            username: credentials.username,
            role: "STUDENT",
          },
        });
      }, 500);
    });

    // ✅ FUTURE (when backend ready)
    // const response = await api.post("/login", credentials);
    // return response.data;

  } catch (error) {
    console.error("Login Error:", error);
    throw error.response?.data || "Login failed";
  }
};