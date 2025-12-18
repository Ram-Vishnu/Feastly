// src/api/restaurantApi.js
import { httpClient } from "./httpClient";

export const restaurantApi = {
  list(params = {}) {
    const query = new URLSearchParams(params).toString();
    const suffix = query ? `?${query}` : "";
    return httpClient.get(`/api/restaurants${suffix}`);
  },

  getById(id) {
    return httpClient.get(`/api/restaurants/${id}`);
  },

  getMenu(restaurantId) {
    return httpClient.get(`/api/restaurants/${restaurantId}/menu`);
  },
};
