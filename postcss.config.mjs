/**
 * Tailwind v4 cible les navigateurs récents (Chrome 111+, Safari 16.4+).
 * Les plugins suivants ajoutent des règles de secours pour les anciens
 * navigateurs / systèmes (Windows 7-8, vieux iPhone/Android) sans changer
 * le rendu des navigateurs récents :
 *  - cascade-layers : aplatit les @layer (sinon tout le CSS est ignoré) ;
 *  - oklab-function : rgb() de secours pour les couleurs oklch() ;
 *  - legacy-browsers : opacités, dégradés, dvh, propriétés logiques,
 *    translate/scale/rotate (voir postcss/legacy-browsers.cjs) ;
 *  - autoprefixer : préfixes -webkit- selon "browserslist" (package.json).
 */
import path from "node:path";

// Chemin absolu : Turbopack résout les plugins depuis .next/build.
const legacyBrowsersPlugin = path.join(
  process.cwd(),
  "postcss",
  "legacy-browsers.cjs",
);

const config = {
  plugins: {
    // optimize : Tailwind v4 émet des règles imbriquées (`.lg\:x { @media … }`)
    // que cascade-layers ne sait pas lire : sans aplatissement préalable, il
    // supprime toutes les classes sm:/md:/lg: et la mise en page ordinateur
    // disparaît. Lightning CSS (via optimize) aplatit d'abord.
    "@tailwindcss/postcss": { optimize: { minify: false } },
    "@csstools/postcss-cascade-layers": {},
    "@csstools/postcss-oklab-function": { preserve: true },
    [legacyBrowsersPlugin]: {},
    autoprefixer: {},
  },
};
export default config;
