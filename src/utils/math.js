// src/utils/math.js

/**
 * Round a number to 2 decimal places.
 */
export function round2(value) {
  if (value == null || isNaN(value)) return 0;
  return Math.round(value * 100) / 100;
}
