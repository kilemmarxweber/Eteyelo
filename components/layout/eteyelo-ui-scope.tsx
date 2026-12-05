"use client";

import { useEffect, type ReactNode } from "react";

/**
 * Active le design Eteyelo (jetons `.eteyelo-ui` de globals.css) pour une zone :
 * espace organisation et pages de connexion. Le site public garde le thème
 * d'origine.
 *
 * - Le `div` (display: contents) applique les jetons dès le rendu serveur.
 * - La classe posée sur <html> couvre aussi le body et les fenêtres
 *   (dialogues, menus) rendues en portail hors de cette zone.
 */
export function EteyeloUiScope({ children }: { children: ReactNode }) {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("eteyelo-ui");
    return () => html.classList.remove("eteyelo-ui");
  }, []);

  return <div className="eteyelo-ui contents font-sans">{children}</div>;
}
