// src/pages/OrdersPage/OrdersPage.jsx
import React, { useEffect, useState } from "react";
import "./OrdersPage.css";

import Badge from "../../components/common/Badge.jsx";
import Loader from "../../components/common/Loader.jsx";
import { formatPrice } from "../../utils/formatPrice.js";
import { orderApi } from "../../api/orderApi.js";
import { useAuth } from "../../hooks/useAuth.js";
import { useNavigate } from "react-router-dom";

function OrdersPage() {
  const { isAuthenticated, token } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }

    async function fetchOrders() {
      try {
        setLoading(true);
        const data = await orderApi.listMy(token);
        setOrders(data);
      } catch (err) {
        console.error("Error loading orders:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [isAuthenticated, token, navigate]);

  const getStatusTone = (status) => {
    if (status === "DELIVERED") return "success";
    if (status === "CANCELLED") return "error";
    return "info";
  };

  const getPaymentIcon = (method) => {
    if (method === "CARD") return "💳";
    if (method === "UPI") return "📱";
    return "💵";
  };

  const getPaymentLabel = (method) => {
    if (method === "CARD") return "Card";
    if (method === "UPI") return "UPI";
    return "COD";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} mins ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays === 1) return "Yesterday";
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="orders-page">
        <Loader />
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1>Your orders</h1>
      <p className="orders-subtitle">
        Track your current orders and quickly reorder your favourites.
      </p>

      {orders.length === 0 ? (
        <div className="orders-empty card">
          <p>No orders yet. Start ordering delicious food!</p>
          <button
            className="btn-primary"
            onClick={() => navigate("/restaurants")}
          >
            Browse restaurants
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card card">
              <div className="order-main">
                <h3>{order.restaurantId?.name || "Restaurant"}</h3>
                <p className="order-items">
                  {order.items.map((item) => `${item.name} × ${item.qty}`).join(", ")}
                </p>
                <p className="order-meta">
                  {formatDate(order.createdAt)} • {getPaymentIcon(order.paymentMethod)}{" "}
                  {getPaymentLabel(order.paymentMethod)}
                </p>
              </div>
              <div className="order-side">
                <p className="order-amount">
                  {formatPrice(order.totals.total)}
                </p>
                <Badge tone={getStatusTone(order.status)}>
                  {order.status}
                </Badge>
                <button
                  className="btn-primary order-reorder-btn"
                  onClick={() =>
                    navigate(`/restaurants/${order.restaurantId?._id}`)
                  }
                >
                  Reorder
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
