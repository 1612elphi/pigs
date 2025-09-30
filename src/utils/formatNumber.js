/**
 * Format a number to a maximum of 9 significant digits
 * Handles both very large and very small numbers appropriately
 */
export function formatToMaxDigits(value, maxDigits = 9) {
  if (typeof value === "string") {
    const num = parseFloat(value);
    if (!Number.isFinite(num)) return value;
    value = num;
  }

  if (!Number.isFinite(value)) return String(value);

  // Handle zero
  if (value === 0) return "0";

  const absValue = Math.abs(value);
  const sign = value < 0 ? "-" : "";

  // For very large or very small numbers, use scientific notation
  if (absValue >= 1e10 || (absValue < 1e-6 && absValue > 0)) {
    return value.toExponential(maxDigits - 1);
  }

  // For normal range numbers, use toPrecision
  const formatted = value.toPrecision(maxDigits);

  // Remove trailing zeros after decimal point
  let cleaned = formatted.replace(/\.?0+$/, "");

  // Handle scientific notation in toPrecision output
  if (cleaned.includes("e")) {
    return cleaned;
  }

  return cleaned;
}