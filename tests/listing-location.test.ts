import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  buyerLocationKey,
  isBuyerLocationStillValid,
  type BuyerLocation,
} from "../src/lib/buyer-location.ts";
import {
  listingQueryEnabledAfterLocationChange,
  shouldResetListingPage,
} from "../src/lib/reset-listing-page.ts";

const location: BuyerLocation = {
  cep: "80010000",
  cityId: 10,
  city: "Curitiba",
  citySlug: "curitiba-pr",
  state: "PR",
};

describe("listing location preference helpers", () => {
  it("builds a stable key for location changes", () => {
    assert.equal(buyerLocationKey(null), "");
    assert.equal(buyerLocationKey(location), "10:curitiba-pr:PR");
    assert.notEqual(
      buyerLocationKey(location),
      buyerLocationKey({ ...location, citySlug: "londrina-pr", cityId: 11 }),
    );
  });

  it("rejects a saved preference when the catalog city is missing or inactive", () => {
    assert.equal(isBuyerLocationStillValid(location, null), false);
    assert.equal(
      isBuyerLocationStillValid(location, {
        id: 10,
        slug: "curitiba-pr",
        state: "PR",
        isActive: false,
      }),
      false,
    );
    assert.equal(
      isBuyerLocationStillValid(location, {
        id: 99,
        slug: "curitiba-pr",
        state: "PR",
        isActive: true,
      }),
      false,
    );
    assert.equal(
      isBuyerLocationStillValid(location, {
        id: 10,
        slug: "londrina-pr",
        state: "PR",
      }),
      false,
    );
  });

  it("accepts a saved preference that still matches an active catalog city", () => {
    assert.equal(
      isBuyerLocationStillValid(location, {
        id: 10,
        slug: "curitiba-pr",
        state: "pr",
        isActive: true,
      }),
      true,
    );
  });

  it("resets to page 1 when the location changes on page 2 or higher", () => {
    assert.equal(shouldResetListingPage(null, "10:curitiba-pr:PR", 3), false);
    assert.equal(
      shouldResetListingPage("10:curitiba-pr:PR", "10:curitiba-pr:PR", 3),
      false,
    );
    assert.equal(
      shouldResetListingPage("10:curitiba-pr:PR", "11:londrina-pr:PR", 1),
      false,
    );
    assert.equal(
      shouldResetListingPage("10:curitiba-pr:PR", "11:londrina-pr:PR", 2),
      true,
    );
    assert.equal(
      shouldResetListingPage("10:curitiba-pr:PR", "", 4),
      true,
    );
  });

  it("keeps the listing query disabled while the page reset is pending", () => {
    assert.equal(listingQueryEnabledAfterLocationChange(false, false), false);
    assert.equal(listingQueryEnabledAfterLocationChange(true, true), false);
    assert.equal(listingQueryEnabledAfterLocationChange(true, false), true);
  });
});
