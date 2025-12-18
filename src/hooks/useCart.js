// src/hooks/useCart.js
import { useCart as useCartContext } from "../context/CartContext.jsx";

export function useCart() {
  return useCartContext();
}
