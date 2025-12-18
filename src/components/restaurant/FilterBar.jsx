// src/components/restaurant/FilterBar.jsx
import React from "react";
import "./FilterBar.css";
import { useRestaurants } from "../../hooks/useRestaurants.js";

function FilterBar() {
  const { filters, updateFilters } = useRestaurants();

  return (
    <div className="filter-bar card">
      <button
        className={`filter-chip ${!filters.sortBy ? "filter-chip--active" : ""}`}
        onClick={() => updateFilters({ sortBy: null })}
      >
        Relevance
      </button>

      <button
        className={`filter-chip ${filters.sortBy === "eta" ? "filter-chip--active" : ""}`}
        onClick={() =>
          updateFilters({ sortBy: filters.sortBy === "eta" ? null : "eta" })
        }
      >
        Delivery time
      </button>

      <button
        className={`filter-chip ${filters.minRating === 4 ? "filter-chip--active" : ""}`}
        onClick={() =>
          updateFilters({ minRating: filters.minRating === 4 ? null : 4 })
        }
      >
        Rating 4.0+
      </button>

      <button
        className={`filter-chip ${filters.isVeg ? "filter-chip--active" : ""}`}
        onClick={() => updateFilters({ isVeg: !filters.isVeg })}
      >
        Pure veg
      </button>

      <button
        className={`filter-chip ${filters.hasOffer ? "filter-chip--active" : ""}`}
        onClick={() => updateFilters({ hasOffer: !filters.hasOffer })}
      >
        Offers
      </button>

      <button
        className={`filter-chip ${filters.costRange ? "filter-chip--active" : ""}`}
        onClick={() =>
          updateFilters({
            costRange: filters.costRange ? null : "under300",
          })
        }
      >
        Under ₹300
      </button>
    </div>
  );
}

export default FilterBar;
