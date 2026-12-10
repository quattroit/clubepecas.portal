"use client";

import { useEffect, useState } from "react";

import type { BuyerLocation, BuyerLocationStatus } from "@/lib/buyer-location";
import { buyerLocationKey } from "@/lib/buyer-location";
import { shouldResetListingPage } from "@/lib/reset-listing-page";

type UseResetListingPageOnBuyerLocationChangeOptions = {
  status: BuyerLocationStatus;
  location: BuyerLocation | null;
  page: number;
  resetToFirstPage: () => void;
};

type TrackedLocation = {
  key: string | null;
  resetForKey: string | null;
};

/**
 * Quando a preferência de CEP muda e a URL está em página > 1,
 * volta à página 1 preservando os demais filtros.
 * Enquanto a URL ainda não refletiu a página 1, a listagem fica pausada
 * para não disparar a consulta da página antiga com a nova prioridade.
 */
export function useResetListingPageOnBuyerLocationChange({
  status,
  location,
  page,
  resetToFirstPage,
}: UseResetListingPageOnBuyerLocationChangeOptions): {
  awaitingPageReset: boolean;
} {
  const locationKey = buyerLocationKey(location);
  const [tracked, setTracked] = useState<TrackedLocation>({
    key: null,
    resetForKey: null,
  });

  if (status === "ready") {
    if (tracked.key === null) {
      setTracked({ key: locationKey, resetForKey: null });
    } else if (tracked.key !== locationKey) {
      setTracked({
        key: locationKey,
        resetForKey: shouldResetListingPage(tracked.key, locationKey, page)
          ? locationKey
          : null,
      });
    } else if (tracked.resetForKey === locationKey && page <= 1) {
      setTracked({ key: locationKey, resetForKey: null });
    }
  }

  const awaitingPageReset =
    tracked.resetForKey === locationKey && page > 1;

  useEffect(() => {
    if (!awaitingPageReset) {
      return;
    }

    resetToFirstPage();
  }, [awaitingPageReset, resetToFirstPage]);

  return { awaitingPageReset };
}
