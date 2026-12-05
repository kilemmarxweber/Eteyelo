import * as React from "react";

/** Même seuil que Tailwind `md` : en dessous, les tableaux passent en cartes. */
export const MOBILE_LAYOUT_QUERY = "(max-width: 767px)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(MOBILE_LAYOUT_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(MOBILE_LAYOUT_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Vue cartes (téléphone) ou tableau (tablette / ordinateur).
 *
 * Lu de façon synchrone au montage côté client : en navigation interne, le
 * tableau ne s'affiche plus une frame en version bureau avant de basculer en
 * cartes (saut visible sur Android / iOS). Suit aussi la rotation de l'écran.
 */
export function useIsMobileLayout(): boolean {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
