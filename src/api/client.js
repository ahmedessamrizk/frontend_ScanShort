import axios from "axios";
import { getToken, removeToken } from "@/utils/token";

//Every request made with this client will automatically include baseUrl
// ── Axios instance ────────────────────────────────────────────────────────────
const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// ── Request interceptor — attach JWT if present ───────────────────────────────
client.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Response interceptor — global error handling ──────────────────────────────
client.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    // 401 → clear session and redirect to login
    if (status === 401) {
      removeToken();
      // Dispatch a custom event so AuthContext can react without a hard import cycle
      window.dispatchEvent(new CustomEvent("auth:unauthorized"));
    }

    // 429 → dispatch event so the toast system can pick it up globally
    if (status === 429) {
      window.dispatchEvent(new CustomEvent("api:rate-limited"));
    }

    // Always reject so call-site catch blocks receive the error
    return Promise.reject(error);
  },
);

export default client;
