// src/pages/CartPage/CartPage.jsx
import React, { useState } from "react";
import "./CartPage.css";

import CartItem from "../../components/cart/CartItem.jsx";
import PaymentModal from "../../components/cart/PaymentModal.jsx";
import { useCart } from "../../hooks/useCart.js";
import { useAuth } from "../../hooks/useAuth.js";
import { formatPrice } from "../../utils/formatPrice.js";
import { orderApi } from "../../api/orderApi.js";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/common/Loader.jsx";

function CartPage() {
  const { items, increaseQty, decreaseQty, subtotal, clearCart } = useCart();
  const { isAuthenticated, token } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const deliveryFee = items.length ? 35 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + tax;

  const handlePlaceOrderClick = () => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }

    if (items.length === 0) {
      setError("Your cart is empty");
      return;
    }

    // Open payment modal
    setShowPaymentModal(true);
  };

  const handleConfirmOrder = async (paymentMethod) => {
    try {
      setLoading(true);
      setError("");
      setShowPaymentModal(false);

      // Get restaurantId from first item (assuming single restaurant per order)
      const restaurantId = items[0].restaurantId;

      const orderData = {
        restaurantId,
        items: items.map((item) => ({
          menuItemId: item.id,
          name: item.name,
          price: item.price,
          qty: item.qty,
        })),
        totals: {
          subtotal,
          deliveryFee,
          tax,
          total,
        },
        address: {
          street: "123 Main St",
          city: "Chennai",
          pincode: "600001",
        },
        paymentMethod,
      };

      await orderApi.create(orderData, token);

      // Clear cart and redirect to orders
      clearCart();
      navigate("/orders");
    } catch (err) {
      setError(err.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-page">
      <h1>Your Order</h1>

      {error && <div className="cart-error">{error}</div>}

      <div className="cart-layout">
        <section className="cart-items card">
          {items.length === 0 ? (
            <p>Your cart is empty. Add something tasty!</p>
          ) : (
            items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={() => increaseQty(item.id)}
                onDecrease={() => decreaseQty(item.id)}
              />
            ))
          )}
        </section>

        <aside className="cart-summary card">
          <h3>Bill summary</h3>
          <div className="summary-row">
            <span>Items total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery fee</span>
            <span>{formatPrice(deliveryFee)}</span>
          </div>
          <div className="summary-row">
            <span>Taxes and charges</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <hr />
          <div className="summary-row summary-row--bold">
            <span>To pay</span>
            <span>{formatPrice(total)}</span>
          </div>
          <button
            className="btn-primary cart-place-order-btn"
            disabled={items.length === 0 || loading}
            onClick={handlePlaceOrderClick}
          >
            {loading ? <Loader /> : "Proceed to Payment"}
          </button>
          {!isAuthenticated && items.length > 0 && (
            <p className="cart-login-hint">Login to place order</p>
          )}
        </aside>
      </div>

      <PaymentModal
        open={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onConfirm={handleConfirmOrder}
        total={total}
      />
    </div>
  );
}

export default CartPage;
