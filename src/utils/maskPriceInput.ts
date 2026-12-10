/**
 * Máscara de preço em reais enquanto o usuário digita.
 * Considera apenas dígitos como centavos: "1234" -> "12,34", "123456" -> "1.234,56".
 */
export function maskPriceInput(value: string): string {
  const digits = value.replace(/\D/g, "").replace(/^0+(?=\d)/, "");

  if (!digits) return "";

  const padded = digits.padStart(3, "0");
  const cents = padded.slice(-2);
  const integer = padded.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return `${integer},${cents}`;
}
