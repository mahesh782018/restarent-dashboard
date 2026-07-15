import axios from "axios";

// Backend API Base URL
const API = axios.create({
    baseURL: "http://127.0.0.1:5000/api", // Change if your backend runs on another port
    headers: {
        "Content-Type": "application/json",
    },
});

// Add JWT token automatically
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

// =======================
// Authentication
// =======================

export const login = (data) =>
    API.post("/login", data);

export const logout = () => {
    localStorage.removeItem("token");
};

// =======================
// Dashboard
// =======================

export const getDashboard = () =>
    API.get("/dashboard");

// =======================
// Orders
// =======================

export const getOrders = () =>
    API.get("/orders");

export const getOrderById = (id) =>
    API.get(`/orders/${id}`);

// =======================
// Payments
// =======================

export const getPayments = () =>
    API.get("/payments");

// =======================
// Menu
// =======================

export const getMenu = () =>
    API.get("/menu");

// =======================
// Analytics
// =======================

export const getAnalytics = () =>
    API.get("/analytics");

export default API;