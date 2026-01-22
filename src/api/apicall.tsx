import axios from "axios";


const baseURL = import.meta.env.VITE_API_BASE_URL;

console.log("API Base URL:", baseURL);
if (!baseURL) {
  throw new Error("VITE_API_BASE_URL is not defined");
}

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (user?.token) {
    // ✅ Simple and TS-safe: cast headers to any
    (config.headers as any).Authorization = `Bearer ${user.token}`;
  }

  return config;
});

export default api;