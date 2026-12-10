/**
 * Regras puras do reset de página ao mudar a localização do visitante.
 * Sem React e sem imports de rotas, para permitir testes em node:test.
 */

export function shouldResetListingPage(
  previousLocationKey: string | null,
  nextLocationKey: string,
  page: number,
): boolean {
  if (previousLocationKey === null) {
    return false;
  }

  return previousLocationKey !== nextLocationKey && page > 1;
}

export function listingQueryEnabledAfterLocationChange(
  preferenceReady: boolean,
  awaitingPageReset: boolean,
): boolean {
  return preferenceReady && !awaitingPageReset;
}
