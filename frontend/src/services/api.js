import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

const api = axios.create({
    baseURL: API_BASE,
    withCredentials: true, // set true only if backend uses cookies + credentials
});

api.interceptors.response.use(
    res => res,
    err => {
        // return standardized error: err.response?.data?.message or fallback
        const message = err?.response?.data?.message || err.message || "Unknown error";
        return Promise.reject({ message, details: err?.response?.data });
    }
);

export default api;