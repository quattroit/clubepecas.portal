import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  BUYER_LOCATION_STORAGE_KEY,
  clearBuyerLocation,
  loadBuyerLocation,
  parseBuyerLocation,
  saveBuyerLocation,
  shouldFetchPersonalizedListings,
  toListingPriority,
  type BuyerLocation,
  type KeyValueStorage,
} from "../src/lib/buyer-location.ts";

const location: BuyerLocation = {
  cep: "80010000",
  cityId: 10,
  city: "Curitiba",
  citySlug: "curitiba-pr",
  state: "PR",
};

function memoryStorage(initial?: Record<string, string>): KeyValueStorage & {
  data: Map<string, string>;
} {
  const data = new Map(Object.entries(initial ?? {}));
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
  };
}

describe("buyer location storage", () => {
  it("returns null when storage is missing", () => {
    assert.equal(loadBuyerLocation(null), null);
    assert.equal(saveBuyerLocation(location, null), false);
    clearBuyerLocation(null);
  });

  it("saves, reloads and clears a valid location", () => {
    const storage = memoryStorage();
    assert.equal(loadBuyerLocation(storage), null);
    assert.equal(saveBuyerLocation(location, storage), true);

    const stored = loadBuyerLocation(storage);
    assert.deepEqual(stored, location);
    assert.equal(storage.data.has(BUYER_LOCATION_STORAGE_KEY), true);
    assert.equal(JSON.parse(storage.data.get(BUYER_LOCATION_STORAGE_KEY)!).cep, "80010000");

    clearBuyerLocation(storage);
    assert.equal(loadBuyerLocation(storage), null);
  });

  it("normalizes cep, slug and state before persisting", () => {
    const storage = memoryStorage();
    assert.equal(
      saveBuyerLocation(
        {
          ...location,
          cep: "80010-000",
          citySlug: "Curitiba-PR",
          state: "pr",
        },
        storage,
      ),
      true,
    );
    assert.deepEqual(loadBuyerLocation(storage), location);
  });

  it("rejects invalid json, incomplete data and a location that does not match the catalog shape", () => {
    const storage = memoryStorage({
      [BUYER_LOCATION_STORAGE_KEY]: "{not-json",
    });
    assert.equal(loadBuyerLocation(storage), null);
    assert.equal(parseBuyerLocation("{not-json"), null);
    assert.equal(parseBuyerLocation(JSON.stringify({ cep: "80010000" })), null);
    assert.equal(
      parseBuyerLocation(JSON.stringify({ ...location, cityId: 1.5 })),
      null,
    );
    assert.equal(
      parseBuyerLocation(JSON.stringify({ ...location, cep: "123" })),
      null,
    );
    assert.equal(
      parseBuyerLocation(JSON.stringify({ ...location, state: "PRX" })),
      null,
    );
    assert.equal(
      saveBuyerLocation({ ...location, citySlug: "cidade invalida" }, storage),
      false,
    );
  });

  it("ignores a storage that throws", () => {
    const broken: KeyValueStorage = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
      removeItem: () => {
        throw new Error("blocked");
      },
    };

    assert.equal(loadBuyerLocation(broken), null);
    assert.equal(saveBuyerLocation(location, broken), false);
    clearBuyerLocation(broken);
  });

  it("keeps the listing query disabled until the preference has been read", () => {
    assert.equal(shouldFetchPersonalizedListings("pending"), false);
    assert.equal(shouldFetchPersonalizedListings("ready"), true);
  });

  it("does not send the cep and does not add priority params without a location", () => {
    assert.equal(toListingPriority(null), undefined);
    const params = toListingPriority(location);
    assert.deepEqual(params, {
      priorityCity: "curitiba-pr",
      priorityState: "PR",
    });
    assert.equal(params && "cep" in params, false);
  });
});
