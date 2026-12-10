"use client";

import { useEffect, useSyncExternalStore } from "react";

import {
  clearBuyerLocation,
  isBuyerLocationStillValid,
  loadBuyerLocation,
  saveBuyerLocation,
  type BuyerLocation,
  type BuyerLocationStatus,
} from "@/lib/buyer-location";
import { cityService } from "@/services/city.service";

const PROMPT_DISMISS_KEY = "clubepecas_buyer_location_prompt_dismissed";

type Snapshot = {
  status: BuyerLocationStatus;
  location: BuyerLocation | null;
  promptOpen: boolean;
};

const PENDING_SNAPSHOT: Snapshot = {
  status: "pending",
  location: null,
  promptOpen: false,
};

let current: Snapshot = PENDING_SNAPSHOT;
let hydrated = false;
let catalogValidationStarted = false;
const listeners = new Set<() => void>();

function emit(next: Snapshot) {
  current = next;
  for (const listener of listeners) {
    listener();
  }
}

function wasPromptDismissed() {
  try {
    return window.sessionStorage.getItem(PROMPT_DISMISS_KEY) === "1";
  } catch {
    return true;
  }
}

function hydrateFromStorage() {
  if (hydrated || typeof window === "undefined") {
    return;
  }

  hydrated = true;
  const location = loadBuyerLocation();
  emit({
    status: "ready",
    location,
    promptOpen: location === null && !wasPromptDismissed(),
  });
  void validateStoredLocationAgainstCatalog(location);
}

/**
 * Uma única consulta leve por sessão quando há preferência salva.
 * Não usa a lista completa de cidades. Se a cidade sumiu ou ficou
 * inativa, remove a preferência e o cabeçalho volta ao estado nacional.
 */
async function validateStoredLocationAgainstCatalog(
  location: BuyerLocation | null,
) {
  if (!location || catalogValidationStarted) {
    return;
  }

  catalogValidationStarted = true;

  try {
    const city = await cityService.findByNameAndState(
      location.city,
      location.state,
    );
    if (isBuyerLocationStillValid(location, city)) {
      return;
    }

    clearBuyerLocation();
    if (current.location !== null) {
      commit(null);
    }
  } catch {
    // Falha de rede: mantém a preferência local; o backend ignora slug inativo/inexistente.
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return current;
}

function getServerSnapshot() {
  return PENDING_SNAPSHOT;
}

function commit(location: BuyerLocation | null) {
  hydrated = true;
  emit({ status: "ready", location, promptOpen: false });
}

function dismissPrompt() {
  hydrated = true;
  try {
    window.sessionStorage.setItem(PROMPT_DISMISS_KEY, "1");
  } catch {
    // sessão indisponível
  }

  emit({ ...current, status: "ready", promptOpen: false });
}

/**
 * Preferência de CEP compartilhada pelos componentes públicos.
 * A leitura do localStorage acontece depois da hidratação, para o HTML
 * do servidor e o primeiro render do cliente permanecerem iguais.
 */
export function useBuyerLocation() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    hydrateFromStorage();
  }, []);

  return {
    status: snapshot.status,
    location: snapshot.location,
    promptOpen: snapshot.promptOpen,
    dismissPrompt,
    setLocation: (location: BuyerLocation) => {
      const saved = saveBuyerLocation(location);
      if (!saved) {
        return false;
      }

      catalogValidationStarted = true;
      commit(loadBuyerLocation());
      return true;
    },
    clearLocation: () => {
      clearBuyerLocation();
      catalogValidationStarted = true;
      commit(null);
    },
  };
}
