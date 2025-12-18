// src/hooks/useRestaurants.js
import { useRestaurants as useRestaurantsContext } from "../context/RestaurantContext.jsx";

export function useRestaurants() {
  return useRestaurantsContext();
}
