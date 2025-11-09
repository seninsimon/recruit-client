import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,
});

// Request Interceptor (attach token)
api.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response Interceptor (refresh token logic placeholder)
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    // If token expired
    if (err.response?.status === 401) {
      console.log("Token expired. Redirect to login or refresh here.");
    }
    return Promise.reject(err);
  }
);
