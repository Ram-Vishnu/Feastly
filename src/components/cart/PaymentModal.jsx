// src/components/cart/PaymentModal.jsx
import React, { useState } from "react";
import "./PaymentModal.css";

function PaymentModal({ open, onClose, onConfirm, total }) {
  const [selectedMethod, setSelectedMethod] = useState("COD");

  const handleConfirm = () => {
    onConfirm(selectedMethod);
  };

  if (!open) return null;

  return (
    <div className="payment-modal-backdrop" onClick={onClose}>
      <div className="payment-modal card" onClick={(e) => e.stopPropagation()}>
        <div className="payment-modal-header">
          <h2>Choose payment method</h2>
          <button className="payment-modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="payment-modal-body">
          <div className="payment-amount-display">
            <span>Total amount</span>
            <strong>₹{total}</strong>
          </div>

          <div className="payment-methods">
            <label className="payment-method-option">
              <input
                type="radio"
                name="payment"
                value="CARD"
                checked={selectedMethod === "CARD"}
                onChange={(e) => setSelectedMethod(e.target.value)}
              />
              <div className="payment-method-content">
                <span className="payment-method-icon">💳</span>
                <div>
                  <strong>Credit / Debit Card</strong>
                  <p>Visa, Mastercard, RuPay</p>
                </div>
              </div>
            </label>

            <label className="payment-method-option">
              <input
                type="radio"
                name="payment"
                value="UPI"
                checked={selectedMethod === "UPI"}
                onChange={(e) => setSelectedMethod(e.target.value)}
              />
              <div className="payment-method-content">
                <span className="payment-method-icon">📱</span>
                <div>
                  <strong>UPI Payment</strong>
                  <p>Google Pay, PhonePe, Paytm</p>
                </div>
              </div>
            </label>

            <label className="payment-method-option">
              <input
                type="radio"
                name="payment"
                value="COD"
                checked={selectedMethod === "COD"}
                onChange={(e) => setSelectedMethod(e.target.value)}
              />
              <div className="payment-method-content">
                <span className="payment-method-icon">💵</span>
                <div>
                  <strong>Cash on Delivery</strong>
                  <p>Pay when you receive</p>
                </div>
              </div>
            </label>
          </div>
        </div>

        <div className="payment-modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleConfirm}>
            Confirm & Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentModal;
