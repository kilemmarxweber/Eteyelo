import { Fragment, type CSSProperties } from "react";

/**
 * Texte révélé mot par mot au défilement (classe `.sm-word`, voir site-motion.css).
 * Composant serveur : aucun JavaScript côté client. Le texte complet reste
 * lisible par les lecteurs d'écran et les moteurs de recherche.
 */
export function RevealWords({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="sm-word" style={{ "--sm-i": i } as CSSProperties}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
