import type { OnlineLiveKindValue } from "@/lib/online-live/types";

/**
 * Lien court d'un live : `/live/<id>` connecte la personne si besoin puis
 * l'envoie dans la salle. Le lien ne donne aucun droit : la salle n'admet
 * que les élèves des classes et les invités.
 */
export function onlineLiveSharePath(liveId: string): string {
  return `/live/${encodeURIComponent(liveId)}`;
}

export function onlineLiveKindLabel(kind: OnlineLiveKindValue): string {
  return kind === "MEETING" ? "Réunion en ligne" : "Cours en ligne";
}

/** Texte prêt à envoyer (WhatsApp, SMS, email…). */
export function onlineLiveShareMessage(input: {
  kind: OnlineLiveKindValue;
  title: string;
  when: string;
  url: string;
}): string {
  return [
    `${onlineLiveKindLabel(input.kind)} « ${input.title} »`,
    `Début : ${input.when}`,
    `Rejoindre (connexion Klambocore requise) : ${input.url}`,
  ].join("\n");
}
