import React from "react";
import "./Layout.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Foodly. Made for hungry people.</p>
      <p className="footer-sub">
        Fast delivery • Trusted restaurants • Secure checkout
      </p>
    </footer>
  );
}

export default Footer;
