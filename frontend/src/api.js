import { demoRequest } from "./demoApi";

const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";
const API_BASE_URL = DEMO_MODE
  ? "Browser Demo Mode (localStorage)"
  : import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function apiRequest(path, options = {}) {
  if (DEMO_MODE) {
    return demoRequest(path, options);
  }

  const { method = "GET", token, body } = options;
  const headers = {
    "Content-Type": "application/json"
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed.");
  }

  return data;
}

export { API_BASE_URL, DEMO_MODE };
