import React from "react";
import "./AuthModal.css";

function AuthModal({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="auth-modal-backdrop" onClick={onClose}>
      <div
        className="auth-modal card"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="auth-modal-close" onClick={onClose}>
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

export default AuthModal;
