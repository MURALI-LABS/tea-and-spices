import axios from "axios";

// Single source of truth for the backend origin, used by both the API
// client and the image-URL helper so they can never drift apart.
// Override for production via a VITE_API_URL env var (e.g. VITE_API_URL=https://api.example.com).
export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
});

export const TOKEN_KEY = "leafy_token";
export const ROLE_KEY = "leafy_role";

// Attach the JWT from login to every request so protected admin routes
// (customers, orders, dashboard, product writes) stay authorized.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Resolve a product image path to an absolute URL.
 *
 * The backend stores product images as root-relative paths like
 * "/images/products/assam-tea.jpg" and serves those files itself via
 * express.static (backend/public), so they are rewritten to the backend
 * origin. Everything else passes through untouched: bundled asset URLs
 * (e.g. "/assets/assam-tea-abc123.jpg" or "/src/assets/..." in dev),
 * absolute URLs, and data URIs are all served by the frontend already.
 */
export const resolveImageUrl = (imagePath) => {
  if (!imagePath) return "";
  // Backend-served product images live under /images/...
  if (imagePath.startsWith("/images/")) {
    return `${API_BASE_URL}${imagePath}`;
  }
  // Already absolute, a frontend asset URL, or a data URI — use as-is.
  return imagePath;
};

export default api;
