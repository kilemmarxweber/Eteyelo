/**
 * Compatibilité anciens navigateurs (Chrome/Edge < 111 — dont Windows 7/8 —,
 * Safari < 16.2, vieux Android) pour le CSS généré par Tailwind v4.
 *
 * Passe après `@tailwindcss/postcss`, `@csstools/postcss-cascade-layers`
 * (aplatit les @layer) et `@csstools/postcss-oklab-function` (rgb() de secours
 * pour oklch). Ce plugin ajoute uniquement des règles de secours : les
 * navigateurs récents gardent exactement le même rendu.
 *
 *  1. Couleurs avec opacité (`bg-primary/10`) : Tailwind retombe sur la couleur
 *     PLEINE sans color-mix() → on fournit rgb(var(--x-rgb) / 10%).
 *  2. Dégradés `in oklab` → dégradé classique.
 *  3. Unités dvh/svh/lvh → vh avant.
 *  4. Propriétés logiques (padding-inline, inset…) → left/right/top/bottom.
 *  5. translate / scale / rotate (propriétés individuelles) → transform.
 *  6. CSS des paquets (node_modules) : même priorité qu'avant l'aplatissement
 *     des @layer (non-layer = prioritaire sur les utilitaires Tailwind).
 *  7. aspect-ratio → hauteur par padding-top (cadres d'images).
 *  8. Valeurs initiales des variables Tailwind sans @property.
 */

const COLOR_MIX_SUPPORTS = "(color: color-mix(in lab, red, red))";
const GRADIENT_SUPPORTS = "(background-image: linear-gradient(in lab, red, red))";
const TRANSFORM_SUPPORTS = "(translate: 0)";
/** Nombre de couches Tailwind (properties, theme, base, components, utilities). */
const UNLAYERED_BOOST = 5;
const BOOST = ":not(#\\#)";

/* ---------------------------------------------------------------- helpers */

function insideSupports(node, needle) {
  let parent = node.parent;
  while (parent && parent.type !== "root") {
    if (parent.type === "atrule" && parent.name === "supports" && parent.params.includes(needle)) {
      return parent;
    }
    parent = parent.parent;
  }
  return null;
}

function insideKeyframes(node) {
  let parent = node.parent;
  while (parent && parent.type !== "root") {
    if (parent.type === "atrule" && /keyframes$/i.test(parent.name)) return true;
    parent = parent.parent;
  }
  return false;
}

/** Découpe une valeur CSS sur les espaces/virgules de premier niveau. */
function splitTopLevel(value, separator = " ") {
  const parts = [];
  let depth = 0;
  let current = "";
  for (const ch of value) {
    if (ch === "(") depth += 1;
    if (ch === ")") depth -= 1;
    const isSep = separator === " " ? /\s/.test(ch) : ch === separator;
    if (isSep && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

/** Canaux "r g b" d'une couleur rgb()/hex opaque, sinon null. */
function rgbChannels(value) {
  const v = value.trim().toLowerCase();
  let m = v.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let hex = m[1];
    if (hex.length === 3 || hex.length === 4) hex = [...hex].map((c) => c + c).join("");
    if (hex.length === 8 && hex.slice(6) !== "ff") return null;
    if (hex.length !== 6 && hex.length !== 8) return null;
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");
  }
  m = v.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+%?))?\s*\)$/);
  if (m) {
    if (m[4] !== undefined && !["1", "100%"].includes(m[4])) return null;
    return `${Math.round(+m[1])} ${Math.round(+m[2])} ${Math.round(+m[3])}`;
  }
  if (v === "white") return "255 255 255";
  if (v === "black") return "0 0 0";
  return null;
}

/** color-mix(in x, A P%, transparent) → rgb(... / P%) ; null si impossible. */
function legacyColorMix(value) {
  let failed = false;
  const out = value.replace(
    /color-mix\(\s*in\s+[a-z-]+\s*,\s*(var\(\s*(--[\w-]+)\s*\)|#[0-9a-fA-F]{3,8}|rgba?\([^)]*\)|white|black)\s+([\d.]+)%\s*,\s*transparent\s*\)/g,
    (_all, color, varName, pct) => {
      const alpha = `${+pct}%`;
      if (varName) return `rgb(var(${varName}-rgb) / ${alpha})`;
      const channels = rgbChannels(color);
      if (!channels) {
        failed = true;
        return _all;
      }
      return `rgb(${channels} / ${alpha})`;
    },
  );
  if (failed || out.includes("color-mix(")) return null;
  return out;
}

/* Propriétés logiques → physiques (écriture de gauche à droite). */
const LOGICAL = {
  "padding-inline": ["padding-left", "padding-right"],
  "padding-block": ["padding-top", "padding-bottom"],
  "margin-inline": ["margin-left", "margin-right"],
  "margin-block": ["margin-top", "margin-bottom"],
  "inset-inline": ["left", "right"],
  "inset-block": ["top", "bottom"],
  "padding-inline-start": ["padding-left"],
  "padding-inline-end": ["padding-right"],
  "padding-block-start": ["padding-top"],
  "padding-block-end": ["padding-bottom"],
  "margin-inline-start": ["margin-left"],
  "margin-inline-end": ["margin-right"],
  "margin-block-start": ["margin-top"],
  "margin-block-end": ["margin-bottom"],
  "inset-inline-start": ["left"],
  "inset-inline-end": ["right"],
  "border-inline-start-width": ["border-left-width"],
  "border-inline-end-width": ["border-right-width"],
  "border-inline-width": ["border-left-width", "border-right-width"],
  "border-block-width": ["border-top-width", "border-bottom-width"],
};

function physicalFor(prop, value) {
  if (prop === "inset") {
    const v = splitTopLevel(value);
    const [t, r = t, b = t, l = r] = v;
    return [["top", t], ["right", r], ["bottom", b], ["left", l]];
  }
  const targets = LOGICAL[prop];
  if (!targets) return null;
  if (targets.length === 1) return [[targets[0], value]];
  const v = splitTopLevel(value);
  if (v.length > 2) return null;
  const [start, end = start] = v;
  return [[targets[0], start], [targets[1], end]];
}

/** Sélecteur + pseudo-élément final : la priorité se place avant `::before`. */
function boostSelector(selector) {
  return selector
    .split(/,(?![^(]*\))/)
    .map((part) => {
      const s = part.trim();
      if (!s) return s;
      const m = s.match(/(::?(?:before|after|first-line|first-letter|placeholder|selection|marker|backdrop|file-selector-button|-webkit-[\w-]+|-moz-[\w-]+|-ms-[\w-]+)(?:\([^)]*\))?)$/);
      const boost = BOOST.repeat(UNLAYERED_BOOST);
      if (m && m.index > 0) return s.slice(0, m.index) + boost + m[1];
      if (m) return `*${boost}${s}`;
      return s + boost;
    })
    .join(",");
}

/* ------------------------------------------------------------------ plugin */

module.exports = () => ({
  postcssPlugin: "eteyelo-legacy-browsers",
  OnceExit(root, { result, postcss }) {
    const from = (result.opts.from || "").replace(/\\/g, "/");

    /* 6. CSS des paquets : garder leur priorité "non-layer". */
    if (from.includes("/node_modules/")) {
      root.walkRules((rule) => {
        if (insideKeyframes(rule)) return;
        rule.selector = boostSelector(rule.selector);
      });
    }

    const after = new Map(); // rule -> [atrule à insérer après]
    const queueAfter = (anchor, atrule) => {
      if (!after.has(anchor)) after.set(anchor, []);
      after.get(anchor).push(atrule);
    };
    const legacyRule = (supportsParams, selector, decls) => {
      const at = postcss.atRule({ name: "supports", params: `not ${supportsParams}` });
      const rule = postcss.rule({ selector });
      for (const [prop, value, important] of decls) {
        rule.append(postcss.decl({ prop, value, important: Boolean(important) }));
      }
      at.append(rule);
      return at;
    };

    let usesTransforms = false;

    // Ratios nommés (--aspect-video: 16 / 9) pour résoudre aspect-ratio: var(...).
    const namedRatios = new Map();
    root.walkDecls(/^--aspect-/, (decl) => namedRatios.set(decl.prop, decl.value));
    const ratioPercent = (value) => {
      let v = value.trim();
      const ref = v.match(/^var\(\s*(--[\w-]+)\s*(?:,\s*([^)]+))?\)$/);
      if (ref) v = namedRatios.get(ref[1]) || ref[2] || "";
      const m = v.match(/^([\d.]+)\s*(?:\/\s*([\d.]+))?$/);
      if (!m) return null;
      const w = parseFloat(m[1]);
      const h = m[2] ? parseFloat(m[2]) : 1;
      if (!w || !h) return null;
      return `${+((h / w) * 100).toFixed(4)}%`;
    };

    root.walkRules((rule) => {
      if (insideKeyframes(rule)) return;

      const colorMixDecls = [];
      const gradientDecls = [];
      const transformInfo = { translate: null, scale: null, rotate: null, vars: [] };

      rule.each((decl) => {
        if (decl.type !== "decl") return;
        const { prop, value } = decl;

        /* 1a. Canaux RGB pour chaque variable couleur. */
        if (prop.startsWith("--") && !prop.endsWith("-rgb")) {
          const channels = rgbChannels(value);
          const varRef = value.trim().match(/^var\(\s*(--[\w-]+)\s*\)$/);
          if (channels) {
            decl.cloneAfter({ prop: `${prop}-rgb`, value: channels });
          } else if (varRef && !prop.startsWith("--tw-")) {
            decl.cloneAfter({ prop: `${prop}-rgb`, value: `var(${varRef[1]}-rgb)` });
          }
        }

        /* 1b. color-mix(...) */
        if (value.includes("color-mix(")) {
          const legacy = legacyColorMix(value);
          if (legacy) colorMixDecls.push([prop, legacy, decl.important]);
        }

        /* 2. Dégradés interpolés en oklab. */
        if (prop === "--tw-gradient-position" && /\bin\s+(oklab|oklch|lab|lch|srgb|hsl)/.test(value)) {
          const legacy = value.replace(/\s*\bin\s+[a-z-]+(\s+(shorter|longer|increasing|decreasing)\s+hue)?/g, "").trim();
          gradientDecls.push([prop, legacy || "to bottom"]);
        }

        /* 3. Unités de viewport dynamiques. */
        if (/\d(dvh|svh|lvh|dvw|svw|lvw)\b/.test(value)) {
          const prev = decl.prev();
          if (!(prev && prev.type === "decl" && prev.prop === prop)) {
            decl.cloneBefore({ value: value.replace(/(\d)(d|s|l)v(h|w)\b/g, "$1v$3") });
          }
        }

        /* 4. Propriétés logiques. */
        if (prop === "inset" || LOGICAL[prop]) {
          const physical = physicalFor(prop, value);
          if (physical) {
            for (const [p, v] of physical) decl.cloneBefore({ prop: p, value: v });
          }
        }

        /* 7. aspect-ratio (Safari < 15, Chrome < 88) : cadre d'image proportionné. */
        if (prop === "aspect-ratio" && !rule.selector.includes("::")) {
          const percent = ratioPercent(value);
          if (percent) {
            const selectors = rule.selector.split(/,(?![^(]*\))/).map((s) => s.trim());
            const at = postcss.atRule({ name: "supports", params: "not (aspect-ratio: 1)" });
            at.append(
              postcss.rule({ selector: selectors.map((s) => `${s}::before`).join(",") }).append(
                { prop: "content", value: '""' },
                { prop: "float", value: "left" },
                { prop: "padding-top", value: percent },
              ),
              postcss.rule({ selector: selectors.map((s) => `${s}::after`).join(",") }).append(
                { prop: "content", value: '""' },
                { prop: "display", value: "block" },
                { prop: "clear", value: "both" },
              ),
            );
            queueAfter(rule, at);
          }
        }

        /* 5. Transformations individuelles. */
        if (prop === "translate" || prop === "scale" || prop === "rotate") {
          transformInfo[prop] = value.trim();
        }
        if (/^--tw-scale-[xyz]$/.test(prop) && /%$/.test(value.trim())) {
          const n = parseFloat(value);
          if (!Number.isNaN(n)) transformInfo.vars.push([prop, String(n / 100)]);
        }
      });

      const colorMixSupports = insideSupports(rule, "color-mix(");
      if (colorMixDecls.length && colorMixSupports) {
        // Tailwind : règle de secours + @supports color-mix. Si le secours est
        // déjà une couleur fixe (#ffffff26), il est exact : rien à ajouter.
        const prev = colorMixSupports.prev();
        const staticFallback =
          prev &&
          prev.type === "rule" &&
          prev.selector === rule.selector &&
          colorMixDecls.every(([prop]) => {
            let ok = false;
            prev.walkDecls(prop, (d) => {
              ok = !d.value.includes("var(");
            });
            return ok;
          });
        if (!staticFallback) {
          queueAfter(colorMixSupports, legacyRule(COLOR_MIX_SUPPORTS, rule.selector, colorMixDecls));
        }
      } else if (colorMixDecls.length) {
        queueAfter(rule, legacyRule(COLOR_MIX_SUPPORTS, rule.selector, colorMixDecls));
      }

      if (gradientDecls.length && !insideSupports(rule, "linear-gradient(in")) {
        queueAfter(rule, legacyRule(GRADIENT_SUPPORTS, rule.selector, gradientDecls));
      }

      if (transformInfo.translate || transformInfo.scale || transformInfo.rotate) {
        usesTransforms = true;
        const decls = [...transformInfo.vars];
        const { translate, scale, rotate } = transformInfo;
        if (translate && !/^var\(--tw-translate-x\)\s+var\(--tw-translate-y\)$/.test(translate)) {
          const [x = "0", y = "0"] = translate === "none" ? [] : splitTopLevel(translate);
          decls.push(["--tw-translate-x", x], ["--tw-translate-y", y]);
        }
        if (scale) {
          const parts = scale === "none" ? ["1"] : splitTopLevel(scale);
          const toNum = (v) => (/%$/.test(v) && !v.includes("(") ? String(parseFloat(v) / 100) : v);
          const sx = parts[0].startsWith("var(--tw-scale-x") ? "var(--tw-scale-x)" : toNum(parts[0]);
          const sy = parts[1] ? (parts[1].startsWith("var(--tw-scale-y") ? "var(--tw-scale-y)" : toNum(parts[1])) : sx;
          decls.push(["--tw-legacy-scale-x", sx], ["--tw-legacy-scale-y", sy]);
        }
        if (rotate) {
          decls.push(["--tw-legacy-rotate", rotate === "none" ? "0deg" : rotate]);
        }
        decls.push([
          "transform",
          "translate(var(--tw-translate-x, 0), var(--tw-translate-y, 0)) rotate(var(--tw-legacy-rotate, 0deg)) scale(var(--tw-legacy-scale-x, 1), var(--tw-legacy-scale-y, 1))",
        ]);
        queueAfter(rule, legacyRule(TRANSFORM_SUPPORTS, rule.selector, decls));
      }
    });

    for (const [anchor, nodes] of after) {
      let ref = anchor;
      for (const node of nodes) {
        ref.after(node);
        ref = node;
      }
    }

    /*
     * Valeurs initiales des variables Tailwind (@property). Tailwind fournit un
     * secours pour Safari/Firefox, mais son sélecteur contient `::backdrop`
     * (inconnu avant Safari 15.4 → règle entière ignorée) et rien n'est prévu
     * pour Chrome < 85. Sans ces valeurs, dégradés, ombres et anneaux tombent.
     */
    root.walkAtRules("supports", (at) => {
      if (!at.params.includes("-webkit-hyphens")) return;
      at.walkRules((rule) => {
        if (!rule.selector.includes("::backdrop")) return;
        const selector = "*, ::before, ::after";
        const safe = rule.clone({ selector });
        rule.after(safe);
        const legacy = postcss.atRule({ name: "supports", params: `not ${TRANSFORM_SUPPORTS}` });
        legacy.append(rule.clone({ selector }));
        at.after(legacy);
      });
    });

    if (usesTransforms) {
      // Sans @property, les variables héritent : on les remet à zéro partout.
      root.prepend(
        legacyRule(TRANSFORM_SUPPORTS, "*, ::before, ::after", [
          ["--tw-translate-x", "0"],
          ["--tw-translate-y", "0"],
          ["--tw-legacy-rotate", "0deg"],
          ["--tw-legacy-scale-x", "1"],
          ["--tw-legacy-scale-y", "1"],
        ]),
      );
    }
  },
});
module.exports.postcss = true;
