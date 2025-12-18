// src/pages/RestaurantDetailPage/RestaurantDetailPage.jsx
import React, { useEffect, useState } from "react";
import "./RestaurantDetailPage.css";

import MenuItemCard from "../../components/menu/MenuItemCard.jsx";
import { useParams } from "react-router-dom";
import { useRestaurants } from "../../hooks/useRestaurants.js";
import { useCart } from "../../hooks/useCart.js";
import Loader from "../../components/common/Loader.jsx";
import { restaurantApi } from "../../api/restaurantApi.js";

function RestaurantDetailPage() {
  const { id } = useParams();
  const { getRestaurantById, loading: restaurantLoading } = useRestaurants();
  const { addItem } = useCart();
  
  const [menuItems, setMenuItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(true);

  const restaurant = getRestaurantById(id);

  // Fetch menu items
  useEffect(() => {
    async function fetchMenu() {
      try {
        setMenuLoading(true);
        const data = await restaurantApi.getMenu(id);
        setMenuItems(data.map(item => ({ ...item, id: item._id })));
      } catch (err) {
        console.error("Error loading menu:", err);
      } finally {
        setMenuLoading(false);
      }
    }
    if (id) {
      fetchMenu();
    }
  }, [id]);

  if (restaurantLoading || !restaurant) {
    return (
      <div className="restaurant-detail-page">
        <Loader />
      </div>
    );
  }

  return (
    <div className="restaurant-detail-page">
      <section className="restaurant-header card">
        <div>
          <h1>{restaurant.name}</h1>
          <p className="restaurant-subtitle">
            {restaurant.cuisines} • ₹₹ • {restaurant.eta} mins
          </p>
          <p className="restaurant-location">{restaurant.location}</p>
        </div>
        <div className="restaurant-rating">
          <div className="rating-score">{restaurant.rating.toFixed(1)}★</div>
          <div className="rating-meta">
            <span>1,240 ratings</span>
            <span>On-time delivery</span>
          </div>
        </div>
      </section>

      {restaurant.offer && (
        <section className="restaurant-offers card">
          <h3>Offers for you</h3>
          <div className="offer-pill offer-pill--yellow">
            {restaurant.offer}
          </div>
          <div className="offer-pill">Free delivery above ₹299</div>
        </section>
      )}

      <section className="restaurant-menu">
        <h2>Menu</h2>
        {menuLoading ? (
          <Loader />
        ) : menuItems.length === 0 ? (
          <p>No menu items available</p>
        ) : (
          <div className="menu-grid">
            {menuItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAdd={() =>
                  addItem({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    restaurantId: restaurant.id,
                  })
                }
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default RestaurantDetailPage;
