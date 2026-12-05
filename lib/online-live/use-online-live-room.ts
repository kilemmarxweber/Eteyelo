"use client";

import {
  ConnectionQuality,
  ConnectionState,
  Room,
  RoomEvent,
  Track,
  VideoPresets,
  type Participant,
  type RemoteTrack,
} from "livekit-client";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Salle LiveKit du cours en ligne (repris du live ShipShop) :
 * - l'enseignant publie caméra / micro / écran une fois (SFU) ;
 * - les élèves s'abonnent, et publient seulement si on leur donne la parole ;
 * - canal de données : réactions (cœurs, 👏…) et « sync » (re-poll immédiat).
 */

export type LiveTile = {
  identity: string;
  name: string;
  isLocal: boolean;
  isHost: boolean;
  camera: MediaStream | null;
  screen: MediaStream | null;
  micOn: boolean;
  speaking: boolean;
};

type TokenPayload = {
  token?: string;
  url?: string;
  role?: "host" | "speaker" | "viewer";
  error?: string;
};

const REACTION_TOPIC = "ol-react";
const SYNC_TOPIC = "ol-sync";

function participantRole(p: Participant): string | null {
  try {
    return (JSON.parse(p.metadata || "{}") as { role?: string }).role ?? null;
  } catch {
    return null;
  }
}

export function useOnlineLiveRoom(opts: {
  liveId: string;
  enabled: boolean;
  /** Démarre caméra + micro automatiquement (hôte). */
  autoPublish: boolean;
  onReaction?: (emoji: string, fromIdentity: string) => void;
  onSync?: () => void;
}) {
  const { liveId, enabled, autoPublish } = opts;
  const [tiles, setTiles] = useState<LiveTile[]>([]);
  const [state, setState] = useState<
    "idle" | "connecting" | "connected" | "reconnecting" | "failed"
  >("idle");
  const [error, setError] = useState<string | null>(null);
  const [canPublish, setCanPublish] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [camOn, setCamOn] = useState(false);
  const [screenOn, setScreenOn] = useState(false);
  const [needsAudioUnlock, setNeedsAudioUnlock] = useState(false);
  const [quality, setQuality] = useState<ConnectionQuality>(
    ConnectionQuality.Unknown,
  );
  const [retryKey, setRetryKey] = useState(0);

  const roomRef = useRef<Room | null>(null);
  const streamCache = useRef(new Map<string, MediaStream>());
  const audioEls = useRef(new Map<string, HTMLMediaElement[]>());
  const onReactionRef = useRef(opts.onReaction);
  onReactionRef.current = opts.onReaction;
  const onSyncRef = useRef(opts.onSync);
  onSyncRef.current = opts.onSync;

  const streamFor = useCallback((track: Track | undefined | null) => {
    const media = track?.mediaStreamTrack;
    if (!media || media.readyState === "ended") return null;
    const key = media.id;
    let stream = streamCache.current.get(key);
    if (!stream) {
      stream = new MediaStream([media]);
      streamCache.current.set(key, stream);
    }
    return stream;
  }, []);

  const snapshot = useCallback(() => {
    const room = roomRef.current;
    if (!room) return;
    const active = new Set(room.activeSpeakers.map((p) => p.identity));
    const all: Participant[] = [
      room.localParticipant,
      ...room.remoteParticipants.values(),
    ];
    const next: LiveTile[] = [];
    for (const p of all) {
      const cam = p.getTrackPublication(Track.Source.Camera);
      const scr = p.getTrackPublication(Track.Source.ScreenShare);
      const mic = p.getTrackPublication(Track.Source.Microphone);
      const camera = cam && !cam.isMuted ? streamFor(cam.track) : null;
      const screen = scr && !scr.isMuted ? streamFor(scr.track) : null;
      const isHost = participantRole(p) === "host";
      // Les élèves sans média ne prennent pas de tuile.
      if (!p.isLocal && !camera && !screen && !(mic && !mic.isMuted) && !isHost) {
        continue;
      }
      if (p.isLocal && !camera && !screen && !isHost && !p.permissions?.canPublish) {
        continue;
      }
      next.push({
        identity: p.identity,
        name: p.name || p.identity,
        isLocal: p.isLocal,
        isHost,
        camera,
        screen,
        micOn: Boolean(mic && !mic.isMuted && mic.track),
        speaking: active.has(p.identity),
      });
    }
    setTiles(next);
    const lp = room.localParticipant;
    setCanPublish(Boolean(lp.permissions?.canPublish));
    setMicOn(lp.isMicrophoneEnabled);
    setCamOn(lp.isCameraEnabled);
    setScreenOn(lp.isScreenShareEnabled);
  }, [streamFor]);

  useEffect(() => {
    if (!enabled || !liveId) {
      setState("idle");
      return;
    }
    let cancelled = false;
    const room = new Room({
      adaptiveStream: true,
      dynacast: true,
      videoCaptureDefaults: { resolution: VideoPresets.h720.resolution },
      publishDefaults: { simulcast: true, videoCodec: "vp8" },
    });
    roomRef.current = room;
    setState("connecting");
    setError(null);

    const attachAudio = (track: RemoteTrack) => {
      if (track.kind !== Track.Kind.Audio) return;
      const sid = track.sid ?? track.mediaStreamTrack.id;
      if (audioEls.current.has(sid)) return;
      const el = track.attach();
      el.style.display = "none";
      document.body.appendChild(el);
      audioEls.current.set(sid, [el]);
    };
    const detachAudio = (track: RemoteTrack) => {
      const sid = track.sid ?? track.mediaStreamTrack.id;
      for (const el of track.detach()) el.remove();
      audioEls.current.get(sid)?.forEach((el) => el.remove());
      audioEls.current.delete(sid);
    };

    room
      .on(RoomEvent.TrackSubscribed, (track) => {
        attachAudio(track);
        snapshot();
      })
      .on(RoomEvent.TrackUnsubscribed, (track) => {
        detachAudio(track);
        snapshot();
      })
      .on(RoomEvent.ParticipantConnected, snapshot)
      .on(RoomEvent.ParticipantDisconnected, snapshot)
      .on(RoomEvent.TrackMuted, snapshot)
      .on(RoomEvent.TrackUnmuted, snapshot)
      .on(RoomEvent.LocalTrackPublished, snapshot)
      .on(RoomEvent.LocalTrackUnpublished, snapshot)
      .on(RoomEvent.ActiveSpeakersChanged, snapshot)
      .on(RoomEvent.ParticipantMetadataChanged, snapshot)
      .on(RoomEvent.ParticipantPermissionsChanged, (_prev, participant) => {
        if (participant.isLocal && !participant.permissions?.canPublish) {
          // Parole retirée : couper proprement.
          void room.localParticipant.setMicrophoneEnabled(false);
          void room.localParticipant.setCameraEnabled(false);
          void room.localParticipant.setScreenShareEnabled(false);
        }
        snapshot();
        onSyncRef.current?.();
      })
      .on(RoomEvent.AudioPlaybackStatusChanged, () => {
        setNeedsAudioUnlock(!room.canPlaybackAudio);
      })
      .on(RoomEvent.ConnectionQualityChanged, (q, participant) => {
        if (participant.isLocal) setQuality(q);
      })
      .on(RoomEvent.ConnectionStateChanged, (s) => {
        if (s === ConnectionState.Reconnecting) setState("reconnecting");
        if (s === ConnectionState.Connected) setState("connected");
      })
      .on(RoomEvent.Disconnected, () => {
        if (!cancelled) setState("failed");
      })
      .on(RoomEvent.DataReceived, (payload, participant, _kind, topic) => {
        if (topic === REACTION_TOPIC) {
          try {
            const { emoji } = JSON.parse(new TextDecoder().decode(payload)) as {
              emoji?: string;
            };
            if (emoji) onReactionRef.current?.(emoji, participant?.identity ?? "");
          } catch {
            /* ignore */
          }
        } else if (topic === SYNC_TOPIC) {
          onSyncRef.current?.();
        }
      });

    void (async () => {
      try {
        const res = await fetch(`/api/online-live/${liveId}`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ action: "token" }),
        });
        const data = (await res.json().catch(() => ({}))) as TokenPayload;
        if (cancelled) return;
        if (!res.ok || !data.token || !data.url) {
          setError(data.error ?? "Impossible de rejoindre la vidéo.");
          setState("failed");
          return;
        }
        await room.connect(data.url, data.token);
        if (cancelled) {
          await room.disconnect();
          return;
        }
        setState("connected");
        setNeedsAudioUnlock(!room.canPlaybackAudio);
        for (const p of room.remoteParticipants.values()) {
          for (const pub of p.trackPublications.values()) {
            if (pub.track) attachAudio(pub.track as RemoteTrack);
          }
        }
        if (autoPublish && data.role === "host") {
          try {
            await room.localParticipant.enableCameraAndMicrophone();
          } catch {
            setError(
              "Caméra ou micro indisponible : autorisez-les dans le navigateur.",
            );
          }
        }
        snapshot();
      } catch (e) {
        if (cancelled) return;
        setError(
          e instanceof Error ? e.message : "Connexion à la vidéo impossible.",
        );
        setState("failed");
      }
    })();

    return () => {
      cancelled = true;
      room.removeAllListeners();
      for (const els of audioEls.current.values()) els.forEach((el) => el.remove());
      audioEls.current.clear();
      streamCache.current.clear();
      void room.disconnect();
      if (roomRef.current === room) roomRef.current = null;
      setTiles([]);
    };
  }, [enabled, liveId, autoPublish, retryKey, snapshot]);

  const run = useCallback(
    async (fn: (room: Room) => Promise<unknown>) => {
      const room = roomRef.current;
      if (!room || room.state !== ConnectionState.Connected) return;
      try {
        await fn(room);
      } catch (e) {
        setError(
          e instanceof Error && e.name === "NotAllowedError"
            ? "Autorisez la caméra / le micro dans le navigateur."
            : e instanceof Error
              ? e.message
              : "Action impossible.",
        );
      }
      snapshot();
    },
    [snapshot],
  );

  const publishData = useCallback((topic: string, data: object) => {
    const room = roomRef.current;
    if (!room || room.state !== ConnectionState.Connected) return;
    void room.localParticipant
      .publishData(new TextEncoder().encode(JSON.stringify(data)), {
        reliable: topic === SYNC_TOPIC,
        topic,
      })
      .catch(() => {});
  }, []);

  return {
    tiles,
    state,
    error,
    quality,
    canPublish,
    micOn,
    camOn,
    screenOn,
    needsAudioUnlock,
    retry: () => setRetryKey((k) => k + 1),
    unlockAudio: () =>
      run(async (room) => {
        await room.startAudio();
        setNeedsAudioUnlock(false);
      }),
    toggleMic: () =>
      run((room) =>
        room.localParticipant.setMicrophoneEnabled(
          !room.localParticipant.isMicrophoneEnabled,
        ),
      ),
    toggleCam: () =>
      run((room) =>
        room.localParticipant.setCameraEnabled(
          !room.localParticipant.isCameraEnabled,
        ),
      ),
    screenShareSupported:
      typeof navigator !== "undefined" &&
      Boolean(navigator.mediaDevices?.getDisplayMedia),
    /**
     * Partage d'écran (support de cours, vidéo, réponse d'élève).
     * `withAudio` : son de l'onglet partagé (hôte uniquement).
     */
    toggleScreen: (withAudio = false) =>
      run(async (room) => {
        if (!navigator.mediaDevices?.getDisplayMedia) {
          throw new Error(
            "Partage d’écran non disponible sur ce navigateur : utilisez Chrome, Edge ou Firefox sur ordinateur.",
          );
        }
        const next = !room.localParticipant.isScreenShareEnabled;
        await room.localParticipant.setScreenShareEnabled(
          next,
          {
            audio: withAudio,
            // 1080p / 15 i/s : texte net, débit raisonnable.
            resolution: { width: 1920, height: 1080, frameRate: 15 },
            contentHint: "detail",
            selfBrowserSurface: "exclude",
            surfaceSwitching: "include",
          },
          { videoCodec: "vp9", simulcast: false },
        );
      }),
    /** Élève accepté sur scène : caméra + micro. */
    goOnStage: () =>
      run(async (room) => {
        await room.localParticipant.enableCameraAndMicrophone();
      }),
    /** Coupe tout le média local (descente de scène). */
    stopAllMedia: () =>
      run(async (room) => {
        await room.localParticipant.setScreenShareEnabled(false);
        await room.localParticipant.setCameraEnabled(false);
        await room.localParticipant.setMicrophoneEnabled(false);
      }),
    sendReaction: (emoji: string) => publishData(REACTION_TOPIC, { emoji }),
    /** Demande aux autres de re-poller l'état (chat, appel, main levée…). */
    broadcastSync: () => publishData(SYNC_TOPIC, { t: Date.now() }),
  };
}
