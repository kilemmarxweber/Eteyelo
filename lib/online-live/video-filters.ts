/**
 * Filtres vidéo du live (repris du live ShipShop) : appliqués en CSS sur la
 * caméra de l'hôte, synchronisés vers tous les élèves via l'état du live.
 * Le partage d'écran n'est jamais filtré (lisibilité du support de cours).
 */

export type OnlineLiveVideoFilter = {
  id: string;
  label: string;
  hint: string;
  filter: string;
  /** Voile de couleur posé sur la vidéo (null = aucun). */
  grade: string | null;
  swatch: string;
  emoji: string;
};

export const ONLINE_LIVE_VIDEO_FILTERS: readonly OnlineLiveVideoFilter[] = [
  {
    id: "natural",
    label: "Aucun",
    hint: "Sans filtre",
    filter: "none",
    grade: null,
    swatch: "linear-gradient(135deg, #c4b5a5 0%, #8a7a6a 100%)",
    emoji: "🚫",
  },
  {
    id: "hd",
    label: "HD",
    hint: "Net · clair",
    filter: "brightness(1.08) contrast(1.14) saturate(1.08)",
    grade: "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 40%)",
    swatch: "linear-gradient(135deg, #e8eef5 0%, #6a8ab0 100%)",
    emoji: "✨",
  },
  {
    id: "board",
    label: "Tableau",
    hint: "Tableau / cahier lisible",
    filter: "brightness(1.12) contrast(1.35) saturate(0.9)",
    grade: null,
    swatch: "linear-gradient(135deg, #ffffff 0%, #1f2937 100%)",
    emoji: "📝",
  },
  {
    id: "studio",
    label: "Studio",
    hint: "Teint chaud",
    filter:
      "brightness(1.06) contrast(1.08) saturate(1.12) sepia(0.12) hue-rotate(-6deg)",
    grade:
      "linear-gradient(180deg, rgba(255,210,185,0.16) 0%, transparent 42%, rgba(255,150,120,0.08) 100%)",
    swatch: "linear-gradient(135deg, #ffd4b8 0%, #c4785a 100%)",
    emoji: "🤍",
  },
  {
    id: "soft",
    label: "Doux",
    hint: "Peau douce",
    filter: "brightness(1.05) contrast(0.96) saturate(1.05) blur(0.15px)",
    grade: "linear-gradient(180deg, rgba(255,220,210,0.14) 0%, transparent 50%)",
    swatch: "linear-gradient(135deg, #ffe4dc 0%, #e0a090 100%)",
    emoji: "🌸",
  },
  {
    id: "lowlight",
    label: "Salle sombre",
    hint: "Éclaircit une pièce peu éclairée",
    filter: "brightness(1.3) contrast(1.05) saturate(1.1)",
    grade: null,
    swatch: "linear-gradient(135deg, #fde68a 0%, #78350f 100%)",
    emoji: "💡",
  },
  {
    id: "warm",
    label: "Chaud",
    hint: "Golden hour",
    filter:
      "brightness(1.04) contrast(1.06) saturate(1.2) sepia(0.18) hue-rotate(-12deg)",
    grade: "linear-gradient(180deg, rgba(255,190,120,0.18) 0%, transparent 45%)",
    swatch: "linear-gradient(135deg, #ffc078 0%, #c45c2a 100%)",
    emoji: "🌅",
  },
  {
    id: "cool",
    label: "Froid",
    hint: "Ciné bleu",
    filter: "brightness(1.02) contrast(1.1) saturate(0.95) hue-rotate(12deg)",
    grade: "linear-gradient(180deg, rgba(140,180,255,0.12) 0%, transparent 45%)",
    swatch: "linear-gradient(135deg, #a8c8f0 0%, #3a5a8a 100%)",
    emoji: "🧊",
  },
  {
    id: "cinema",
    label: "Ciné",
    hint: "Contraste film",
    filter: "brightness(0.98) contrast(1.22) saturate(0.92) sepia(0.08)",
    grade:
      "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, transparent 30%, rgba(40,20,10,0.2) 100%)",
    swatch: "linear-gradient(135deg, #2a2418 0%, #8a6a40 55%, #1a1210 100%)",
    emoji: "🎬",
  },
  {
    id: "vivid",
    label: "Vif",
    hint: "Couleurs pop",
    filter: "brightness(1.05) contrast(1.16) saturate(1.35)",
    grade:
      "linear-gradient(180deg, rgba(255,120,180,0.08) 0%, transparent 40%, rgba(80,200,255,0.08) 100%)",
    swatch: "linear-gradient(135deg, #ff6b9d 0%, #4ecdc4 50%, #ffe66d 100%)",
    emoji: "🌈",
  },
  {
    id: "mono",
    label: "N&B",
    hint: "Noir et blanc",
    filter: "grayscale(1) contrast(1.12)",
    grade: null,
    swatch: "linear-gradient(135deg, #f5f5f5 0%, #171717 100%)",
    emoji: "🖤",
  },
];

export function findOnlineLiveVideoFilter(id: string | null | undefined) {
  return (
    ONLINE_LIVE_VIDEO_FILTERS.find((f) => f.id === id) ??
    ONLINE_LIVE_VIDEO_FILTERS[0]!
  );
}

export function isOnlineLiveVideoFilterId(id: string) {
  return ONLINE_LIVE_VIDEO_FILTERS.some((f) => f.id === id);
}
