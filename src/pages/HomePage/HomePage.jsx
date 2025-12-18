// src/pages/HomePage/HomePage.jsx
import React, { useState } from "react";
import "./HomePage.css";

import RestaurantCard from "../../components/restaurant/RestaurantCard.jsx";
import Loader from "../../components/common/Loader.jsx";
import Button from "../../components/common/Button.jsx";
import { useRestaurants } from "../../hooks/useRestaurants.js";
import { ROUTES } from "../../constants/routes.js";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const { restaurants, loading, updateFilters } = useRestaurants();
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();
  const topRestaurants = restaurants.slice(0, 3);

  const handleSearch = () => {
    updateFilters({ search: searchText });
    navigate(ROUTES.RESTAURANTS);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="home-page">
      <section className="home-hero card">
        <div className="home-hero-text">
          <h1>Hungry? Order in minutes.</h1>
          <p>
            Discover top-rated restaurants, hot offers, and fresh food delivered
            fast to your doorstep.
          </p>
          <div className="home-hero-actions">
            <input
              className="home-search-input"
              type="text"
              placeholder="Search for restaurant, cuisine or dish"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <Button onClick={handleSearch}>Find food</Button>
          </div>
          <p className="home-hero-subtext">
            Popular: Biryani, Pizza, Burger, Ice Cream
          </p>
        </div>
        <div className="home-hero-image" />
      </section>

      <section className="home-section">
        <h2>Top picks near you</h2>
        {loading ? (
          <Loader />
        ) : (
          <div className="home-grid">
            {topRestaurants.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </section>

      <section className="home-section">
        <h2>Explore by cuisine</h2>
        <div className="home-chip-row">
          <button
            className="home-chip"
            onClick={() => {
              updateFilters({ search: "North Indian" });
              navigate(ROUTES.RESTAURANTS);
            }}
          >
            North Indian
          </button>
          <button
            className="home-chip"
            onClick={() => {
              updateFilters({ search: "Chinese" });
              navigate(ROUTES.RESTAURANTS);
            }}
          >
            Chinese
          </button>
          <button
            className="home-chip"
            onClick={() => {
              updateFilters({ search: "Pizza" });
              navigate(ROUTES.RESTAURANTS);
            }}
          >
            Pizza
          </button>
          <button
            className="home-chip"
            onClick={() => {
              updateFilters({ search: "Desserts" });
              navigate(ROUTES.RESTAURANTS);
            }}
          >
            Desserts
          </button>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
