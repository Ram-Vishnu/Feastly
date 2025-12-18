import React from "react";
import { Link } from "react-router-dom";
import "./RestaurantCard.css";

function RestaurantCard({ restaurant }) {
  const {
    id,
    name,
    cuisines,
    rating,
    eta,
    costForTwo,
    isVeg,
    imageUrl,
    offer,
  } = restaurant;

  return (
    <Link to={`/restaurants/${id}`} className="restaurant-card card">
      <div className="restaurant-card-image-wrapper">
        <img
          src={imageUrl}
          alt={name}
          className="restaurant-card-image"
          loading="lazy"
        />
        {offer && <span className="restaurant-card-offer">{offer}</span>}
      </div>

      <div className="restaurant-card-body">
        <h3>{name}</h3>
        <p className="restaurant-card-cuisines">{cuisines}</p>

        <div className="restaurant-card-meta">
          <span className="meta-pill meta-pill--rating">
            ★ {rating.toFixed(1)}
          </span>
          <span className="meta-dot">•</span>
          <span>{eta} mins</span>
          <span className="meta-dot">•</span>
          <span>₹{costForTwo} for two</span>
        </div>

        {isVeg && <span className="restaurant-card-veg">Pure Veg</span>}
      </div>
    </Link>
  );
}

export default RestaurantCard;
