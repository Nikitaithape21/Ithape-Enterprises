
import axios from "axios";

// Backend API configuration
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach JWT token to requests automatically
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle API responses and errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            console.error(
                "API Error:",
                error.response.status,
                error.response.data
            );
        } else {
            console.error("Network Error:", error.message);
        }

        return Promise.reject(error);
    }
);

// Authentication APIs
export const authService = {
    register: async (userData) => {
        const response = await api.post("/auth/register", userData);
        return response.data;
    },

    login: async (loginData) => {
        const response = await api.post("/auth/login", loginData);

        // Save JWT token after successful login
        if (response.data.token) {
            localStorage.setItem("token", response.data.token);
        }

        return response.data;
    },

    logout: () => {
        localStorage.removeItem("token");
    },
};

// Export reusable Axios instance
export default api;
