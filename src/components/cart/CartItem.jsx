import React from "react";
import "./CartItem.css";

function CartItem({ item, onIncrease, onDecrease }) {
  return (
    <div className="cart-item-row">
      <div>
        <p className="cart-item-name">{item.name}</p>
        <p className="cart-item-price">₹{item.price}</p>
      </div>
      <div className="cart-item-right">
        <div className="cart-qty-pill">
          <button className="cart-qty-btn" onClick={onDecrease}>
            -
          </button>
          <span>{item.qty}</span>
          <button className="cart-qty-btn" onClick={onIncrease}>
            +
          </button>
        </div>
        <span className="cart-item-total">₹{item.price * item.qty}</span>
      </div>
    </div>
  );
}

export default CartItem;
