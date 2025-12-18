// src/api/authApi.js
import { httpClient } from "./httpClient";

export const authApi = {
  register(data) {
    // data: { name, email, password }
    return httpClient.post("/api/auth/register", data);
  },

  login(data) {
    // data: { email, password }
    return httpClient.post("/api/auth/login", data);
  },

  me(token) {
    return httpClient.get("/api/auth/me", { token });
  },
};
