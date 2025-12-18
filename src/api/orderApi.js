// src/api/orderApi.js
import { httpClient } from "./httpClient";

export const orderApi = {
  create(orderData, token) {
    // orderData: { items, restaurantId, address, paymentMethod, totals }
    return httpClient.post("/api/orders", orderData, { token });
  },

  listMy(token) {
    return httpClient.get("/api/orders/my", { token });
  },
};
