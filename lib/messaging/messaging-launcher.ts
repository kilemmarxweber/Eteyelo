import { useSyncExternalStore } from "react";

/**
 * État partagé entre le panneau de messagerie (MessagingDrawer, seul
 * propriétaire) et ses boutons d'ouverture dans les en-têtes.
 */
export type MessagingLauncherState = {
  /** Panneau monté et messagerie autorisée pour ce compte. */
  available: boolean;
  open: boolean;
  unread: number;
};

const CLOSED: MessagingLauncherState = {
  available: false,
  open: false,
  unread: 0,
};

let state = CLOSED;
const listeners = new Set<() => void>();

export const MESSAGING_DRAWER_TOGGLE_EVENT = "eteyelo-messaging-drawer-toggle";

/** Réservé au panneau : publie son état aux boutons. */
export function publishMessagingLauncher(next: MessagingLauncherState) {
  if (
    next.available === state.available &&
    next.open === state.open &&
    next.unread === state.unread
  ) {
    return;
  }
  state = next;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useMessagingLauncher(): MessagingLauncherState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => CLOSED,
  );
}

export function toggleMessagingDrawer() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(MESSAGING_DRAWER_TOGGLE_EVENT));
}
