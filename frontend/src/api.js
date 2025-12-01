import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:8080", // backend running on 8080
});

// Automatically include token if present
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

export default instance;
