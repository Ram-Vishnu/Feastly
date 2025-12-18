// src/context/RestaurantContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { restaurantApi } from "../api/restaurantApi.js";

const RestaurantContext = createContext(null);

export function RestaurantProvider({ children }) {
  const [restaurants, setRestaurants] = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: "",
    isVeg: false,
    minRating: null,
    sortBy: null,
    hasOffer: false,
    costRange: null,
  });

  // Fetch all restaurants on mount
  useEffect(() => {
    async function fetchRestaurants() {
      try {
        setLoading(true);
        const data = await restaurantApi.list();
        const mapped = data.map((r) => ({ ...r, id: r._id }));
        setAllRestaurants(mapped);
        setRestaurants(mapped);
      } catch (err) {
        console.error("Error loading restaurants:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchRestaurants();
  }, []);

  // Apply filters whenever filters change
  useEffect(() => {
    async function applyFilters() {
      try {
        setLoading(true);
        const params = {};
        if (filters.search) params.search = filters.search;
        if (filters.isVeg) params.isVeg = "true";
        if (filters.minRating) params.minRating = filters.minRating;
        if (filters.sortBy) params.sortBy = filters.sortBy;
        if (filters.hasOffer) params.hasOffer = "true";
        if (filters.costRange) params.costRange = filters.costRange;

        const data = await restaurantApi.list(params);
        setRestaurants(data.map((r) => ({ ...r, id: r._id })));
      } catch (err) {
        console.error("Error filtering restaurants:", err);
      } finally {
        setLoading(false);
      }
    }

    applyFilters();
  }, [filters]);

  const getRestaurantById = (id) =>
    allRestaurants.find((r) => r.id === id) || null;

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      isVeg: false,
      minRating: null,
      sortBy: null,
      hasOffer: false,
      costRange: null,
    });
  };

  const value = {
    restaurants,
    allRestaurants,
    loading,
    filters,
    updateFilters,
    clearFilters,
    getRestaurantById,
  };

  return (
    <RestaurantContext.Provider value={value}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurants() {
  const ctx = useContext(RestaurantContext);
  if (!ctx) {
    throw new Error("useRestaurants must be used within a RestaurantProvider");
  }
  return ctx;
}
