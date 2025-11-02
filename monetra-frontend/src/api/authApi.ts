import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add JWT token automatically if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---- AUTH ENDPOINTS ----

export const registerUser = async (userData: {
  name: string;
  email: string;
  password: string;
  businessName?: string;
}) => {
  const { data } = await api.post("/auth/register", userData);
  return data;
};

export const loginUser = async (credentials: {
  email: string;
  password: string;
}) => {
  const { data } = await api.post("/auth/login", credentials);
  return data; // { token, user }
};

export const getProfile = async (token?: string) => {
  const { data } = await api.get("/auth/me", {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return data; // { user }
};
