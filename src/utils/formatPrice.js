// src/utils/formatPrice.js

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/**
 * Format a numeric amount as Indian Rupee string.
 * Example: formatPrice(249) -> "₹249"
 */
export function formatPrice(amount) {
  if (amount == null || isNaN(amount)) return "₹0";
  return inrFormatter.format(amount);
}
