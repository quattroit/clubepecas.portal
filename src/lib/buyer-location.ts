/** Preferência de navegação do visitante. Independente do CEP de frete. */
export const BUYER_LOCATION_STORAGE_KEY = "clubepecas_buyer_location";

export type BuyerLocation = {
  cep: string;
  cityId: number;
  city: string;
  citySlug: string;
  state: string;
};

export type BuyerLocationStatus = "pending" | "ready";

export type KeyValueStorage = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const STATE_PATTERN = /^[A-Z]{2}$/;

function postalDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function shouldFetchPersonalizedListings(
  status: BuyerLocationStatus,
): boolean {
  return status === "ready";
}

/** Chave estável da preferência, usada para detectar alteração sem comparar CEP. */
export function buyerLocationKey(location: BuyerLocation | null): string {
  if (!location) {
    return "";
  }

  return `${location.cityId}:${location.citySlug}:${location.state}`;
}

/**
 * Preferência ainda válida diante do catálogo ativo.
 * Usado após a checagem pontual GET /cities?name=&state=.
 */
export function isBuyerLocationStillValid(
  location: BuyerLocation,
  catalogCity: {
    id: number;
    slug: string;
    state: string;
    isActive?: boolean;
  } | null,
): boolean {
  if (!catalogCity) {
    return false;
  }

  if (catalogCity.isActive === false) {
    return false;
  }

  return (
    catalogCity.id === location.cityId
    && catalogCity.slug === location.citySlug
    && catalogCity.state.toUpperCase() === location.state
  );
}

/** Parâmetros de ordenação. Vazio quando não há preferência, para não mudar a query key. */
export function toListingPriority(
  location: BuyerLocation | null,
): { priorityCity: string; priorityState: string } | undefined {
  if (!location) {
    return undefined;
  }

  return {
    priorityCity: location.citySlug,
    priorityState: location.state,
  };
}

export function loadBuyerLocation(
  storage?: KeyValueStorage | null,
): BuyerLocation | null {
  const target = resolveStorage(storage);
  if (!target) {
    return null;
  }

  try {
    const raw = target.getItem(BUYER_LOCATION_STORAGE_KEY);
    if (!raw) {
      return null;
    }

    return parseBuyerLocation(raw);
  } catch {
    return null;
  }
}

export function saveBuyerLocation(
  location: BuyerLocation,
  storage?: KeyValueStorage | null,
): boolean {
  const target = resolveStorage(storage);
  const parsed = parseBuyerLocation(JSON.stringify(location));
  if (!target || !parsed) {
    return false;
  }

  try {
    target.setItem(BUYER_LOCATION_STORAGE_KEY, JSON.stringify(parsed));
    return true;
  } catch {
    return false;
  }
}

export function clearBuyerLocation(storage?: KeyValueStorage | null): void {
  const target = resolveStorage(storage);
  if (!target) {
    return;
  }

  try {
    target.removeItem(BUYER_LOCATION_STORAGE_KEY);
  } catch {
    // navegador sem localStorage ou modo privado
  }
}

export function parseBuyerLocation(raw: string): BuyerLocation | null {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }

  if (!value || typeof value !== "object") {
    return null;
  }

  const record = value as Record<string, unknown>;
  const cep = typeof record.cep === "string" ? postalDigits(record.cep) : "";
  const city = typeof record.city === "string" ? record.city.trim() : "";
  const citySlug =
    typeof record.citySlug === "string"
      ? record.citySlug.trim().toLowerCase()
      : "";
  const state =
    typeof record.state === "string" ? record.state.trim().toUpperCase() : "";
  const cityId = record.cityId;

  if (cep.length !== 8) {
    return null;
  }

  if (typeof cityId !== "number" || !Number.isInteger(cityId) || cityId <= 0) {
    return null;
  }

  if (!city || city.length > 120) {
    return null;
  }

  if (!citySlug || citySlug.length > 160 || !SLUG_PATTERN.test(citySlug)) {
    return null;
  }

  if (!STATE_PATTERN.test(state)) {
    return null;
  }

  return { cep, cityId, city, citySlug, state };
}

function resolveStorage(
  storage?: KeyValueStorage | null,
): KeyValueStorage | null {
  if (storage === null) {
    return null;
  }

  if (storage) {
    return storage;
  }

  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
