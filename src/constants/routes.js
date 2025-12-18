// src/constants/routes.js

export const ROUTES = {
  HOME: "/",
  RESTAURANTS: "/restaurants",
  RESTAURANT_DETAIL: (id = ":id") => `/restaurants/${id}`,
  CART: "/cart",
  AUTH: "/auth",
  ORDERS: "/orders",
};
