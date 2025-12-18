// src/App.jsx
import React from "react";
import AppRoutes from "./router/index.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import { useScrollToTop } from "./hooks/useScrollToTop.js";

function App() {
  // Scroll to top whenever route changes
  useScrollToTop();

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}

export default App;
