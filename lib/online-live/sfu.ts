import "server-only";

import {
  AccessToken,
  RoomServiceClient,
  TrackSource,
  type VideoGrant,
} from "livekit-server-sdk";

/**
 * SFU LiveKit (même approche que le live ShipShop) : l'enseignant publie une
 * fois, les élèves s'abonnent. Room = `ol_<liveId>`, identity = userId.
 */
export function isOnlineLiveSfuConfigured(): boolean {
  return Boolean(
    process.env.LIVEKIT_URL?.trim() &&
      process.env.LIVEKIT_API_KEY?.trim() &&
      process.env.LIVEKIT_API_SECRET?.trim(),
  );
}

export function onlineLiveRoomName(liveId: string) {
  return `ol_${liveId}`;
}

function credentials() {
  const url = process.env.LIVEKIT_URL?.trim() ?? "";
  const apiKey = process.env.LIVEKIT_API_KEY?.trim() ?? "";
  const apiSecret = process.env.LIVEKIT_API_SECRET?.trim() ?? "";
  if (!url || !apiKey || !apiSecret) {
    throw new Error("Live non configuré (LIVEKIT_URL / API_KEY / API_SECRET).");
  }
  return { url, apiKey, apiSecret };
}

/** Sources publiables : l'hôte a tout ; un élève avec la parole a micro + caméra. */
function publishSources(role: "host" | "speaker" | "viewer") {
  if (role === "host") {
    return [
      TrackSource.CAMERA,
      TrackSource.MICROPHONE,
      TrackSource.SCREEN_SHARE,
      TrackSource.SCREEN_SHARE_AUDIO,
    ];
  }
  // Élève sur scène : peut aussi partager son écran pour présenter sa réponse.
  if (role === "speaker") {
    return [TrackSource.CAMERA, TrackSource.MICROPHONE, TrackSource.SCREEN_SHARE];
  }
  return [];
}

export async function mintOnlineLiveToken(input: {
  liveId: string;
  identity: string;
  name: string;
  role: "host" | "speaker" | "viewer";
  /** Invité : durée courte, son accès peut être retiré (connecté, il reste). */
  guest?: boolean;
}) {
  const { url, apiKey, apiSecret } = credentials();
  const room = onlineLiveRoomName(input.liveId);
  const at = new AccessToken(apiKey, apiSecret, {
    identity: input.identity,
    name: input.name.trim() || input.identity,
    ttl: input.guest ? "15m" : "6h",
    metadata: JSON.stringify({ role: input.role }),
  });
  const grant: VideoGrant = {
    room,
    roomJoin: true,
    canSubscribe: true,
    // Tout le monde peut envoyer des réactions (data channel).
    canPublishData: true,
    canPublish: input.role !== "viewer",
    canPublishSources: publishSources(input.role),
    roomAdmin: input.role === "host",
  };
  at.addGrant(grant);
  return { token: await at.toJwt(), url, room, identity: input.identity };
}

function roomService() {
  const { url, apiKey, apiSecret } = credentials();
  return new RoomServiceClient(url.replace(/^wss:/, "https:"), apiKey, apiSecret);
}

/** Donne / retire la parole à un élève sans reconnexion (best-effort). */
export async function setOnlineLiveSpeaker(params: {
  liveId: string;
  identity: string;
  canSpeak: boolean;
}) {
  if (!isOnlineLiveSfuConfigured()) return;
  try {
    await roomService().updateParticipant(
      onlineLiveRoomName(params.liveId),
      params.identity,
      {
        permission: {
          canSubscribe: true,
          canPublishData: true,
          canPublish: params.canSpeak,
          canPublishSources: publishSources(
            params.canSpeak ? "speaker" : "viewer",
          ),
        },
      },
    );
  } catch (error) {
    // Élève pas (encore) connecté : son prochain token portera le bon droit.
    console.warn("[online-live] updateParticipant", error);
  }
}

/** Sort un invité retiré et annule son accès vidéo en cours (best-effort). */
export async function removeOnlineLiveParticipant(params: {
  liveId: string;
  identity: string;
}) {
  if (!isOnlineLiveSfuConfigured()) return;
  try {
    await roomService().removeParticipant(
      onlineLiveRoomName(params.liveId),
      params.identity,
      // Sans cela, son jeton encore valide lui permettrait de revenir.
      { revokeTokenTs: BigInt(Math.floor(Date.now() / 1000)) },
    );
  } catch {
    /* pas connecté : aucun nouveau jeton ne lui sera délivré */
  }
}

/** Ferme la room à la fin du cours (tout le monde est déconnecté). */
export async function closeOnlineLiveRoom(liveId: string) {
  if (!isOnlineLiveSfuConfigured()) return;
  try {
    await roomService().deleteRoom(onlineLiveRoomName(liveId));
  } catch {
    /* room déjà fermée */
  }
}
