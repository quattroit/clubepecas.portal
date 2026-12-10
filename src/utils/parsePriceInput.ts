/**
 * Converte preço digitado em number.
 * Aceita vírgula decimal (ex.: "1.234,56" ou "12,5") ou ponto decimal (ex.: "12.5").
 */
export function parsePriceInput(value: string): number {
  const trimmed = value.trim();

  if (trimmed.includes(",")) {
    return Number(trimmed.replace(/\./g, "").replace(",", "."));
  }

  return Number(trimmed);
}
