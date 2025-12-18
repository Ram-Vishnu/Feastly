// src/router/index.jsx
import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage/HomePage.jsx";
import RestaurantListPage from "../pages/RestaurantListPage/RestaurantListPage.jsx";
import RestaurantDetailPage from "../pages/RestaurantDetailPage/RestaurantDetailPage.jsx";
import CartPage from "../pages/CartPage/CartPage.jsx";
import AuthPage from "../pages/AuthPage/AuthPage.jsx";
import OrdersPage from "../pages/OrdersPage/OrdersPage.jsx";
// src/pages/RestaurantListPage/RestaurantListPage.jsx
// import RestaurantCard from "../../components/restaurant/RestaurantCard.jsx";
// import FilterBar from "../../components/restaurant/FilterBar.jsx";


function AppRoutes() {
  return (
    <Routes>
      {/* Home / discovery */}
      <Route path="/" element={<HomePage />} />

      {/* All restaurants with filters */}
      <Route path="/restaurants" element={<RestaurantListPage />} />

      {/* Single restaurant + menu */}
      <Route
        path="/restaurants/:id"
        element={<RestaurantDetailPage />}
      />

      {/* Cart */}
      <Route path="/cart" element={<CartPage />} />

      {/* Auth */}
      <Route path="/auth" element={<AuthPage />} />

      {/* Orders history */}
      <Route path="/orders" element={<OrdersPage />} />
    </Routes>
  );
}

export default AppRoutes;
