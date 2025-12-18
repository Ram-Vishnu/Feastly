// src/pages/RestaurantListPage/RestaurantListPage.jsx
import React from "react";
import "./RestaurantListPage.css";

import RestaurantCard from "../../components/restaurant/RestaurantCard.jsx";
import FilterBar from "../../components/restaurant/FilterBar.jsx";
import { useRestaurants } from "../../hooks/useRestaurants.js";
import Loader from "../../components/common/Loader.jsx";

function RestaurantListPage() {
  const { restaurants, loading, filters, updateFilters, clearFilters } =
    useRestaurants();

  return (
    <div className="restaurant-list-page">
      <header className="restaurant-list-header">
        <h1>
          {filters.search
            ? `Results for "${filters.search}"`
            : "Restaurants near you"}
        </h1>
        <p>Use filters to quickly find what you are craving today.</p>
        {filters.search && (
          <button className="clear-search-btn" onClick={clearFilters}>
            Clear search
          </button>
        )}
      </header>

      <FilterBar />

      <div className="restaurant-list-layout">
        <aside className="restaurant-filters card">
          <h3>Filters</h3>
          <label>
            <input
              type="checkbox"
              checked={filters.minRating === 4}
              onChange={(e) =>
                updateFilters({ minRating: e.target.checked ? 4 : null })
              }
            />{" "}
            Rating 4.0+
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.isVeg}
              onChange={(e) => updateFilters({ isVeg: e.target.checked })}
            />{" "}
            Pure Veg
          </label>
        </aside>

        <section className="restaurant-results">
          <div className="restaurant-results-info">
            <span>
              {loading
                ? "Loading restaurants..."
                : `${restaurants.length} restaurants`}
            </span>
          </div>

          <div className="restaurant-results-grid">
            {loading ? (
              <Loader />
            ) : restaurants.length === 0 ? (
              <p className="no-results">
                No restaurants found. Try different filters.
              </p>
            ) : (
              restaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default RestaurantListPage;
