// Money formatting helpers for Ghana Cedi inputs

/**
 * Formats a raw numeric string as a currency-like input while typing.
 * The function interprets the string as an amount in pesewas (cents).
 * Example: "1" -> "0.01", "12" -> "0.12", "1234" -> "12.34", "1234567" -> "12,345.67".
 */
export function formatCedisInput(raw: string): string {
  const digitsOnly = (raw || '').replace(/\D/g, '');
  if (digitsOnly.length === 0) return '';

  // Interpret as pesewas (cents)
  const integer = digitsOnly.slice(0, -2) || '0';
  const decimals = digitsOnly.slice(-2).padStart(2, '0');

  const grouped = Number(integer).toLocaleString('en-US');
  return `${grouped}.${decimals}`;
}

/** Removes formatting and returns numeric value in cedis. */
export function parseCedis(formatted: string): number {
  const normalized = (formatted || '').replace(/[^0-9.]/g, '');
  const value = Number(normalized);
  return isNaN(value) ? 0 : value;
}






