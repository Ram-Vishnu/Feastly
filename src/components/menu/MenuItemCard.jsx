// src/components/menu/MenuItemCard.jsx
import React from "react";
import "./MenuItemCard.css";
import { useCart } from "../../hooks/useCart.js";

function MenuItemCard({ item, onAdd }) {
  const { name, price, description, isVeg } = item;
  const { items, increaseQty, decreaseQty } = useCart();

  // Check if item is already in cart
  const cartItem = items.find((i) => i.id === item.id);
  const quantity = cartItem ? cartItem.qty : 0;

  return (
    <div className="menu-card card">
      <div className="menu-card-main">
        <div className="menu-card-top">
          <span
            className={
              "menu-veg-indicator " +
              (isVeg ? "menu-veg--green" : "menu-veg--red")
            }
          />
          <h3>{name}</h3>
        </div>
        <p className="menu-card-price">₹{price}</p>
        {description && <p className="menu-card-desc">{description}</p>}
      </div>

      {quantity === 0 ? (
        <button className="btn-primary menu-card-btn" onClick={onAdd}>
          Add
        </button>
      ) : (
        <div className="menu-card-qty-controls">
          <button
            className="menu-qty-btn"
            onClick={() => decreaseQty(item.id)}
          >
            -
          </button>
          <span className="menu-qty-display">{quantity}</span>
          <button
            className="menu-qty-btn"
            onClick={() => increaseQty(item.id)}
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}

export default MenuItemCard;
