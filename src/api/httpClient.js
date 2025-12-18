// src/api/httpClient.js
import { API_BASE_URL } from "../constants/config";

async function request(path, { method = "GET", body, token } = {}) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    const error = new Error(errorBody.message || "Request failed");
    error.status = res.status;
    throw error;
  }

  // If response has no body (204), just return null
  if (res.status === 204) return null;

  return res.json();
}

export const httpClient = {
  get: (path, options = {}) => request(path, { ...options, method: "GET" }),
  post: (path, body, options = {}) =>
    request(path, { ...options, method: "POST", body }),
  put: (path, body, options = {}) =>
    request(path, { ...options, method: "PUT", body }),
  del: (path, options = {}) =>
    request(path, { ...options, method: "DELETE" }),
};
