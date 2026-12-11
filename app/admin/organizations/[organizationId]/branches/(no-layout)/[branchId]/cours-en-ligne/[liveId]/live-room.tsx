"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  IconArrowLeft,
  IconArrowDown,
  IconBell,
  IconBroadcast,
  IconCheck,
  IconClipboardCheck,
  IconClock,
  IconColorFilter,
  IconDoorExit,
  IconEye,
  IconHandStop,
  IconMaximize,
  IconMessageCircle,
  IconMessageCircleOff,
  IconMicrophone,
  IconMicrophoneOff,
  IconMinimize,
  IconPlayerStopFilled,
  IconRefresh,
  IconScreenShare,
  IconScreenShareOff,
  IconSend,
  IconStairsUp,
  IconUser,
  IconUserCheck,
  IconUsers,
  IconUsersGroup,
  IconVideo,
  IconVideoOff,
  IconVolume,
  IconWifiOff,
  IconX,
} from "@tabler/icons-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import {
  ONLINE_LIVE_MAX_ON_STAGE,
  ONLINE_LIVE_PING_MS,
  ONLINE_LIVE_POLL_MS,
  ONLINE_LIVE_STUDENT_POLL_MS,
  type OnlineLiveAttendanceValue,
  type OnlineLiveChatRow,
  type OnlineLiveGuestRow,
  type OnlineLiveInvitee,
  type OnlineLiveRosterRow,
  type OnlineLiveState,
  ONLINE_LIVE_GUEST_ROLE_LABEL,
} from "@/lib/online-live/types";
import {
  useOnlineLiveRoom,
  type LiveTile,
} from "@/lib/online-live/use-online-live-room";
import {
  findOnlineLiveVideoFilter,
  ONLINE_LIVE_VIDEO_FILTERS,
  type OnlineLiveVideoFilter,
} from "@/lib/online-live/video-filters";

import { GuestsPanel } from "./guests-panel";
import { Avatar, nameColor } from "./live-avatar";

/* ------------------------------------------------------------------ */

const REACTIONS = ["❤️", "👏", "👍", "😂", "🤔", "🎉"];

const STATUS_META: Record<
  OnlineLiveAttendanceValue,
  { short: string; label: string; className: string }
> = {
  PRESENT: { short: "P", label: "Présent", className: "bg-emerald-500 text-white" },
  LATE: { short: "R", label: "Retard", className: "bg-amber-500 text-black" },
  ABSENT: { short: "A", label: "Absent", className: "bg-rose-600 text-white" },
  EXCUSED: { short: "E", label: "Excusé", className: "bg-sky-500 text-white" },
};

/** Demande de parole : élève de la classe ou invité. */
type StageRequest = {
  key: string;
  name: string;
  image: string | null;
  detail: string | null;
  handRaisedAt: string;
  /** Sans compte, la personne ne peut pas monter sur scène. */
  canJoin: boolean;
  action:
    | { action: "speak"; studentId: string }
    | { action: "speak_guest"; userId: string };
};

function stageRequests(live: OnlineLiveState): StageRequest[] {
  const students = (live.roster ?? []).flatMap((r) =>
    r.handRaisedAt && !r.canSpeak
      ? [
          {
            key: r.studentId,
            name: r.name,
            image: r.image,
            detail: r.className,
            handRaisedAt: r.handRaisedAt,
            canJoin: Boolean(r.userId),
            action: { action: "speak" as const, studentId: r.studentId },
          },
        ]
      : [],
  );
  const guests = (live.guests ?? []).flatMap((g) =>
    g.handRaisedAt && !g.canSpeak
      ? [
          {
            key: g.userId,
            name: g.name,
            image: g.image,
            detail: `${ONLINE_LIVE_GUEST_ROLE_LABEL[g.role].one} invité(e)`,
            handRaisedAt: g.handRaisedAt,
            canJoin: true,
            action: { action: "speak_guest" as const, userId: g.userId },
          },
        ]
      : [],
  );
  return [...students, ...guests].sort((a, b) =>
    a.handRaisedAt.localeCompare(b.handRaisedAt),
  );
}

/** « 12/30 élèves présents · 3/5 invités », selon le public du live. */
function attendanceSummary(live: OnlineLiveState) {
  return [
    live.studentCount > 0 || live.guestCount === 0
      ? `${live.presentCount}/${live.studentCount} élèves présents`
      : null,
    live.guestCount > 0
      ? `${live.guestJoinedCount}/${live.guestCount} invités ont rejoint`
      : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

function formatClock(totalSec: number) {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

async function postAction<T = { ok?: boolean; error?: string }>(
  liveId: string,
  body: object,
): Promise<{ ok: boolean; data: T & { error?: string } }> {
  const res = await fetch(`/api/online-live/${liveId}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  return { ok: res.ok, data };
}

type FloatingReaction = { id: string; emoji: string; left: number };

/** Chrono du live : seul ce petit composant se re-rend chaque seconde. */
function LiveClock({ startedAt }: { startedAt: string | null }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const tick = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(tick);
  }, []);
  const elapsed = startedAt ? (now - new Date(startedAt).getTime()) / 1000 : 0;
  return <>{formatClock(elapsed)}</>;
}

/* ------------------------------------------------------------------ */

export function LiveRoom({
  liveId,
  myUserId,
  backHref,
  initial,
  autoStart,
}: {
  liveId: string;
  myUserId: string;
  backHref: string;
  initial: OnlineLiveState;
  autoStart: boolean;
}) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(initial);
  const [chat, setChat] = useState("");
  const [chatVisible, setChatVisible] = useState(true);
  const [rosterOpen, setRosterOpen] = useState(false);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [endOpen, setEndOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [floating, setFloating] = useState<FloatingReaction[]>([]);
  const [notifyOnStart, setNotifyOnStart] = useState(true);
  // Calculé après hydratation (navigator absent côté serveur).
  const [canShareScreen, setCanShareScreen] = useState(false);
  const autoStartDone = useRef(false);
  const prevCanSpeak = useRef(initial.me?.canSpeak ?? false);
  const wasOnStage = useRef(false);

  const isManage = live.canManage;
  const isLive = live.status === "LIVE";
  const ended = live.status === "ENDED" || live.status === "CANCELLED";
  const endLabel = live.kind === "COURSE" ? "Terminer le cours" : "Terminer la réunion";
  const hostLabel = live.kind === "COURSE" ? "l’enseignant" : "l’animateur";
  const audienceLabel = live.classes.map((c) => c.name).join(", ") || "Sur invitation";
  const isGuest = live.me?.as === "guest";

  /* ---------- état serveur (polling + sync LiveKit) ---------- */
  // ETag : le serveur répond 304 si rien n'a changé (ni corps, ni re-rendu).
  const etagRef = useRef<string | null>(null);
  const refreshing = useRef<Promise<void> | null>(null);
  const refresh = useCallback(() => {
    // Appels rapprochés (polling + signal de l'enseignant) : un seul à la fois.
    if (refreshing.current) return refreshing.current;
    const run = (async () => {
      try {
        const res = await fetch(`/api/online-live/${liveId}`, {
          cache: "no-store",
          headers: etagRef.current ? { "if-none-match": etagRef.current } : undefined,
        });
        if (res.status === 403) {
          // Invitation retirée pendant le live.
          const data = (await res.json().catch(() => ({}))) as { error?: string };
          toast.error(data.error ?? "Vous n’avez plus accès à ce live.", {
            id: "online-live-access",
          });
          router.replace(backHref);
          return;
        }
        if (res.status === 304 || !res.ok) return;
        const next = (await res.json()) as OnlineLiveState;
        etagRef.current = res.headers.get("etag");
        setLive(next);
      } catch {
        /* réseau : prochain tour */
      } finally {
        refreshing.current = null;
      }
    })();
    refreshing.current = run;
    return run;
  }, [liveId, router, backHref]);

  // Élèves : 5 s (les changements de l'enseignant arrivent tout de suite par
  // le signal LiveKit) ; enseignant : 3 s. Départ décalé au hasard pour que
  // les élèves d'une classe n'interrogent pas le serveur au même instant.
  const pollMs = live.canManage ? ONLINE_LIVE_POLL_MS : ONLINE_LIVE_STUDENT_POLL_MS;
  useEffect(() => {
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        if (!document.hidden) void refresh();
      }, pollMs);
    }, Math.random() * pollMs);
    const onVisible = () => {
      if (!document.hidden) void refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(start);
      if (interval) window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [refresh, pollMs]);

  // Signal « l'état a changé » envoyé à toute la salle : chaque élève relit
  // après un petit délai aléatoire, pour étaler les appels au serveur.
  const syncTimer = useRef<number | null>(null);
  const scheduleSyncRefresh = useCallback(() => {
    if (syncTimer.current != null) return;
    syncTimer.current = window.setTimeout(
      () => {
        syncTimer.current = null;
        void refresh();
      },
      live.canManage ? 0 : 150 + Math.random() * 1_350,
    );
  }, [refresh, live.canManage]);
  useEffect(
    () => () => {
      if (syncTimer.current != null) window.clearTimeout(syncTimer.current);
    },
    [],
  );

  /* ---------- réactions flottantes ---------- */
  const spawnReaction = useCallback((emoji: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setFloating((cur) => [
      ...cur.slice(-24),
      { id, emoji, left: 8 + Math.random() * 30 },
    ]);
    window.setTimeout(
      () => setFloating((cur) => cur.filter((r) => r.id !== id)),
      2600,
    );
  }, []);

  /* ---------- LiveKit ---------- */
  const room = useOnlineLiveRoom({
    liveId,
    enabled: isLive,
    autoPublish: isManage && live.host.userId === myUserId,
    onReaction: (emoji) => spawnReaction(emoji),
    onSync: scheduleSyncRefresh,
  });

  useEffect(() => {
    setCanShareScreen(room.screenShareSupported);
  }, [room.screenShareSupported]);

  /* ---------- présence (élève, invité) : ping + départ ---------- */
  // Un administrateur invité gère le live, mais sa venue est aussi relevée.
  const tracksPresence = !isManage || isGuest;
  useEffect(() => {
    if (!tracksPresence || !isLive) return;
    const ping = () => void postAction(liveId, { action: "ping" });
    ping();
    const timer = window.setInterval(ping, ONLINE_LIVE_PING_MS);
    const leave = () => {
      navigator.sendBeacon?.(
        `/api/online-live/${liveId}`,
        new Blob([JSON.stringify({ action: "leave" })], {
          type: "application/json",
        }),
      );
    };
    window.addEventListener("pagehide", leave);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [tracksPresence, isLive, liveId]);

  /* ---------- le participant monte / descend de scène ---------- */
  useEffect(() => {
    const can = live.me?.canSpeak ?? false;
    if (can && !prevCanSpeak.current) {
      toast.success("Vous êtes sur scène : tout le monde vous voit et vous entend.");
    } else if (!can && prevCanSpeak.current) {
      toast.message("Vous êtes redescendu de scène.");
    }
    prevCanSpeak.current = can;
  }, [live.me?.canSpeak]);

  const amSpeaker = !isManage && Boolean(live.me?.canSpeak) && room.canPublish;
  // Droit LiveKit reçu → caméra + micro automatiquement (comme une montée ShipShop).
  useEffect(() => {
    if (amSpeaker && !wasOnStage.current) void room.goOnStage();
    wasOnStage.current = amSpeaker;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amSpeaker]);

  /* ---------- plein écran ---------- */
  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await containerRef.current?.requestFullscreen();
    } catch {
      toast.message("Plein écran indisponible sur cet appareil.");
    }
  }, []);
  const enterFullscreen = useCallback(() => {
    if (document.fullscreenElement) return;
    containerRef.current?.requestFullscreen?.().catch(() => {});
  }, []);

  /* ---------- actions ---------- */
  const act = useCallback(
    async (body: object, okMessage?: string) => {
      setBusy(true);
      try {
        const { ok, data } = await postAction(liveId, body);
        if (!ok) {
          toast.error(data.error ?? "Action impossible.");
          return false;
        }
        if (okMessage) toast.success(okMessage);
        await refresh();
        room.broadcastSync();
        return true;
      } finally {
        setBusy(false);
      }
    },
    [liveId, refresh, room],
  );

  const startLive = useCallback(
    () =>
      act(
        { action: "start", notify: notifyOnStart },
        notifyOnStart
          ? "Live démarré — participants alertés."
          : "Live démarré.",
      ),
    [act, notifyOnStart],
  );

  useEffect(() => {
    if (autoStart && isManage && live.status === "SCHEDULED" && !autoStartDone.current) {
      autoStartDone.current = true;
      void startLive();
      router.replace(window.location.pathname);
    }
  }, [autoStart, isManage, live.status, router, startLive]);

  const sendChat = async () => {
    const body = chat.trim();
    if (!body) return;
    setChat("");
    const ok = await act({ action: "chat", body });
    if (!ok) setChat(body);
  };

  /** Reporte la présence du live dans le registre officiel de la classe. */
  const validateRegister = async () => {
    const absents = (live.roster ?? []).filter((r) => r.status === "ABSENT").length;
    const message = [
      live.registerSyncedAt
        ? "Revalider la présence dans le registre ? (les lignes déjà enregistrées seront mises à jour)"
        : "Enregistrer la présence de ce live dans le registre de la classe ?",
      absents > 0
        ? `
${absents} élève(s) seront enregistrés ABSENTS : un dossier d’absence sera ouvert et leurs parents notifiés.`
        : "",
    ].join("");
    if (!window.confirm(message)) return;
    setBusy(true);
    try {
      const { ok, data } = await postAction<{
        sessions?: number;
        students?: number;
        absents?: number;
        skippedClasses?: string[];
      }>(liveId, { action: "register" });
      if (!ok) {
        toast.error(data.error ?? "Validation impossible.");
        return;
      }
      toast.success(
        `Registre validé : ${data.students ?? 0} élève(s), ${data.absents ?? 0} absent(s).`,
      );
      if (data.skippedClasses?.length) {
        toast.warning(
          `Sans affectation pour ce cours, ignorée(s) : ${data.skippedClasses.join(", ")}`,
        );
      }
      await refresh();
    } finally {
      setBusy(false);
    }
  };

  const sendReaction = (emoji: string) => {
    spawnReaction(emoji);
    room.sendReaction(emoji);
  };

  const shareScreen = () => {
    if (!canShareScreen) {
      toast.message(
        "Partage d’écran indisponible ici : utilisez Chrome, Edge ou Firefox sur ordinateur.",
      );
      return;
    }
    // L'hôte partage aussi le son de l'onglet (vidéo, audio de cours).
    void room.toggleScreen(isManage);
  };

  const pickFilter = (filter: OnlineLiveVideoFilter) => {
    setLive((cur) => ({ ...cur, videoFilter: filter.id }));
    void act({ action: "settings", videoFilter: filter.id });
  };

  const toggleStageRequests = () =>
    void act(
      { action: "settings", stageRequestsEnabled: !live.stageRequestsEnabled },
      live.stageRequestsEnabled
        ? "Demandes de montée fermées."
        : "Les participants peuvent demander à monter.",
    );

  const inviteGuests = (guests: OnlineLiveInvitee[], notify: boolean) =>
    act(
      {
        action: "invite",
        guests: guests.map((g) => ({ userId: g.userId, role: g.role })),
        notify,
      },
      notify ? "Invitations envoyées." : "Invités ajoutés.",
    );

  const removeGuest = (guest: OnlineLiveGuestRow) => {
    if (!window.confirm(`Retirer ${guest.name} de la liste des invités ?`)) return;
    void act({ action: "uninvite", userId: guest.userId }, "Invitation retirée.");
  };

  const leaveStageNow = async () => {
    await room.stopAllMedia();
    await act({ action: "leave_stage" });
  };

  const endForEveryone = async () => {
    const ok = await act(
      { action: "end" },
      live.kind === "COURSE" ? "Cours terminé pour tous." : "Réunion terminée pour tous.",
    );
    if (ok) {
      setEndOpen(false);
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    }
  };

  /* ---------- rendu ---------- */
  const tiles = room.tiles;
  const hostTile =
    tiles.find((t) => t.identity === live.host.userId) ??
    tiles.find((t) => t.isHost);
  // Partage d'écran : celui de l'hôte d'abord, sinon celui d'un élève sur scène.
  const screenTile =
    (hostTile?.screen ? hostTile : undefined) ?? tiles.find((t) => t.screen);
  const mainTile = screenTile ?? hostTile ?? null;
  const mainIsScreen = Boolean(screenTile);
  const sideTiles = tiles.filter(
    (t) => t !== mainTile || Boolean(mainIsScreen && t.camera),
  );
  const videoFilter = findOnlineLiveVideoFilter(live.videoFilter);
  const canUseMedia = isManage || amSpeaker;
  const notReported =
    !isManage && isLive && live.me?.as === "student" && !live.me.selfReportedAt;
  const myHand = Boolean(live.me?.handRaisedAt);
  const requests = stageRequests(live);
  const hasBar = isLive && canUseMedia;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] overflow-hidden bg-black text-white select-none"
    >
      <style>{`
        @keyframes ol-float {
          0% { transform: translateY(0) scale(.6); opacity: 0 }
          12% { opacity: 1; transform: translateY(-20px) scale(1.15) }
          100% { transform: translateY(-62vh) scale(1); opacity: 0 }
        }
        .ol-float { animation: ol-float 2.5s ease-out forwards }
      `}</style>

      {/* ---------------- Scène ---------------- */}
      <div className="absolute inset-0">
        {isLive && mainTile ? (
          mainIsScreen ? (
            <StreamVideo stream={mainTile.screen} contain />
          ) : (
            <StreamVideo
              stream={mainTile.camera}
              mirror={mainTile.isLocal}
              filter={mainTile.isHost || mainTile === hostTile ? videoFilter : null}
            />
          )
        ) : null}

        {isLive && mainTile && !mainIsScreen && !mainTile.camera ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-slate-900 to-black">
            <Avatar name={live.host.name} image={live.host.image} size="size-20" />
            <p className="text-sm font-semibold">
              {mainTile.isLocal
                ? "Votre caméra est coupée"
                : `Caméra de ${hostLabel} coupée`}
            </p>
            <p className="text-xs text-white/60">
              {mainTile.micOn ? "Le son reste actif" : "Micro coupé"}
            </p>
          </div>
        ) : null}

        {isLive && mainIsScreen && screenTile ? (
          <span className="absolute left-1/2 top-[4.2rem] z-[16] hidden -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold sm:inline-flex">
            <IconScreenShare className="size-3.5" />
            Écran de {screenTile.isLocal ? "vous" : screenTile.name}
          </span>
        ) : null}

        {isLive && !mainTile ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            {room.state === "failed" ? (
              <>
                <IconWifiOff className="size-10 text-white/70" />
                <p className="text-sm font-semibold">
                  {room.error ?? "Connexion vidéo perdue."}
                </p>
                <button
                  type="button"
                  onClick={room.retry}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold"
                >
                  <IconRefresh className="size-4" /> Réessayer
                </button>
              </>
            ) : (
              <>
                <IconBroadcast className="size-10 animate-pulse text-white/70" />
                <p className="text-sm font-semibold">
                  {room.state === "connecting" || room.state === "idle"
                    ? "Connexion au live…"
                    : isManage
                      ? "Activez votre caméra ou partagez votre écran pour diffuser."
                      : `En attente de ${hostLabel}…`}
                </p>
              </>
            )}
          </div>
        ) : null}

        {/* Vignettes : élèves sur scène, caméra de l'hôte pendant le partage */}
        {isLive && sideTiles.length > 0 ? (
          <div className="absolute right-3 top-[4.5rem] z-[15] flex max-h-[50%] flex-col gap-2 overflow-y-auto [scrollbar-width:none]">
            {sideTiles.map((t) => (
              <SideTile
                key={t.identity}
                tile={t}
                filter={t === hostTile ? videoFilter : null}
              />
            ))}
          </div>
        ) : null}
      </div>

      {/* ---------------- Avant le live ---------------- */}
      {live.status === "SCHEDULED" ? (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-slate-900 to-black px-6 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-white/10">
            <IconBroadcast className="size-8" />
          </span>
          <div>
            <p className="text-xl font-extrabold">{live.title}</p>
            <p className="mt-1 text-sm text-white/65">
              {live.courseName ? `${live.courseName} · ` : ""}
              {audienceLabel}
            </p>
            <p className="mt-2 text-sm text-white/80">
              Prévu le{" "}
              {new Intl.DateTimeFormat("fr-FR", {
                dateStyle: "full",
                timeStyle: "short",
              }).format(new Date(live.scheduledAt))}
            </p>
          </div>
          {isManage ? (
            <div className="flex flex-col items-center gap-3">
              <label className="flex items-center gap-2 text-sm text-white/80">
                <input
                  type="checkbox"
                  checked={notifyOnStart}
                  onChange={(e) => setNotifyOnStart(e.target.checked)}
                  className="size-4 accent-emerald-500"
                />
                Alerter les participants au démarrage
              </label>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  enterFullscreen();
                  void startLive();
                }}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-red-600 px-6 text-base font-bold transition active:scale-95 disabled:opacity-60"
              >
                <IconBroadcast className="size-5" /> Démarrer le live
              </button>
              <button
                type="button"
                onClick={() => setGuestsOpen(true)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-4 text-sm font-semibold"
              >
                <IconUsersGroup className="size-4" />
                {live.guestCount > 0 ? `Invités (${live.guestCount})` : "Inviter"}
              </button>
              <p className="text-xs text-white/50">
                {[
                  live.studentCount > 0 ? `${live.studentCount} élève(s)` : null,
                  live.guestCount > 0 ? `${live.guestCount} invité(s)` : null,
                ]
                  .filter(Boolean)
                  .join(" et ") || "Personne"}{" "}
                attendu(s)
              </p>
            </div>
          ) : (
            <p className="max-w-[24rem] text-sm text-white/70">
              Le live n’a pas encore commencé. Cette page s’actualise toute seule :
              restez ici, vous serez connecté dès le démarrage.
            </p>
          )}
        </div>
      ) : null}

      {/* ---------------- Fin ---------------- */}
      {ended ? (
        <div className="absolute inset-0 z-[35] flex flex-col items-center justify-center gap-3 bg-black/85 px-6 text-center">
          <IconBroadcast className="size-10 text-white/50" />
          <p className="text-xl font-extrabold">
            {live.status === "CANCELLED"
              ? "Live annulé"
              : live.kind === "COURSE"
                ? "Cours terminé"
                : "Réunion terminée"}
          </p>
          {isManage ? (
            <>
              <p className="text-sm text-white/75">{attendanceSummary(live)}</p>
              {live.studentCount > 0 ? (
                <button
                  type="button"
                  onClick={() => setRosterOpen(true)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-4 text-sm font-semibold"
                >
                  <IconUserCheck className="size-4" /> Voir / corriger la présence
                </button>
              ) : null}
              {live.guestCount > 0 ? (
                <button
                  type="button"
                  onClick={() => setGuestsOpen(true)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-4 text-sm font-semibold"
                >
                  <IconUsersGroup className="size-4" /> Voir les invités
                </button>
              ) : null}
              {live.canSyncRegister ? (
                <RegisterButton
                  busy={busy}
                  syncedAt={live.registerSyncedAt}
                  onClick={() => void validateRegister()}
                />
              ) : null}
            </>
          ) : live.me?.status ? (
            <p className="text-sm text-white/75">
              Votre présence : {STATUS_META[live.me.status].label}
            </p>
          ) : null}
          <Link
            href={backHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold"
          >
            <IconArrowLeft className="size-4" /> Retour aux cours en ligne
          </Link>
        </div>
      ) : null}

      {/* ---------------- Barre haute ---------------- */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 bg-gradient-to-b from-black/70 via-black/25 to-transparent px-3 pb-10 pt-[max(0.6rem,env(safe-area-inset-top))]">
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Seule sortie : quitter (élève) / terminer (hôte). */}
          {isManage && isLive ? (
            <button
              type="button"
              disabled={busy}
              onClick={() => setEndOpen(true)}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#E11D48] px-3.5 text-[13px] font-extrabold shadow-lg active:scale-95 disabled:opacity-60"
            >
              <IconPlayerStopFilled className="size-4" />
              <span className="hidden sm:inline">{endLabel}</span>
              <span className="sm:hidden">Terminer</span>
            </button>
          ) : (
            <Link
              href={backHref}
              aria-label={isLive ? "Quitter le live" : "Retour"}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-black/55 px-3.5 text-[13px] font-bold backdrop-blur-sm active:scale-95"
            >
              {isLive ? <IconDoorExit className="size-4" /> : <IconArrowLeft className="size-4" />}
              <span className="hidden sm:inline">{isLive ? "Quitter le live" : "Retour"}</span>
            </Link>
          )}

          <div className="ml-1 flex min-w-0 flex-1 items-center gap-2">
            <Avatar name={live.host.name} image={live.host.image} />
            <div className="min-w-0">
              <p className="truncate text-[14px] font-extrabold">{live.title}</p>
              <p className="truncate text-[11px] text-white/65">
                {live.host.name}
                {live.courseName ? ` · ${live.courseName}` : ""}
                {" · "}
                {audienceLabel}
              </p>
            </div>
          </div>

          {isLive ? (
            <>
              <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-1 text-[10px] font-extrabold tracking-wide">
                <span className="size-1.5 animate-pulse rounded-full bg-white" />
                LIVE
              </span>
              <span className="hidden items-center gap-1 rounded-full bg-black/45 px-2 py-1 text-[11px] font-bold tabular-nums sm:inline-flex">
                <IconClock className="size-3" />
                <LiveClock startedAt={live.startedAt} />
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full bg-black/45 px-2 py-1 text-[11px] font-bold tabular-nums"
                title="Participants connectés"
              >
                <IconEye className="size-3" />
                {live.onlineCount}
              </span>
            </>
          ) : null}
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            className="grid size-9 shrink-0 place-items-center rounded-full bg-black/45"
            aria-label={fullscreen ? "Quitter le plein écran" : "Plein écran"}
          >
            {fullscreen ? (
              <IconMinimize className="size-4" />
            ) : (
              <IconMaximize className="size-4" />
            )}
          </button>
        </div>
      </div>

      {/* ---------------- Bandeaux (centre haut) ---------------- */}
      {isLive ? (
        <div className="pointer-events-none absolute inset-x-0 top-[4.4rem] z-[32] flex flex-col items-center gap-2 px-3">
          {room.needsAudioUnlock ? (
            <button
              type="button"
              onClick={() => void room.unlockAudio()}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black shadow-xl"
            >
              <IconVolume className="size-4" /> Activer le son
            </button>
          ) : null}

          {room.screenOn ? (
            <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-emerald-600 py-1.5 pl-3 pr-1.5 text-[12px] font-bold shadow-xl">
              <IconScreenShare className="size-4" />
              Vous partagez votre écran
              <button
                type="button"
                onClick={() => void room.toggleScreen()}
                className="rounded-full bg-black/30 px-2.5 py-1 text-[11px] font-extrabold"
              >
                Arrêter
              </button>
            </div>
          ) : null}

          {notReported ? (
            <button
              type="button"
              disabled={busy}
              onClick={() => void act({ action: "present" }, "Présence signalée ✔")}
              className="pointer-events-auto inline-flex animate-bounce items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_8px_30px_rgba(16,185,129,0.45)] active:scale-95 disabled:opacity-60"
            >
              <IconUserCheck className="size-5" /> Je suis présent
            </button>
          ) : null}

          {!isManage && !amSpeaker && live.stageRequestsEnabled ? (
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                void act(
                  { action: "hand", raised: !myHand },
                  myHand ? "Demande annulée." : `Demande envoyée à ${hostLabel} ✋`,
                )
              }
              className={cn(
                "pointer-events-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-extrabold shadow-xl active:scale-95 disabled:opacity-60",
                myHand ? "bg-amber-400 text-black" : "bg-white text-black",
              )}
            >
              <IconStairsUp className="size-4" />
              {myHand
                ? "Demande envoyée · Annuler"
                : isGuest
                  ? "Demander la parole"
                  : "Demander à monter pour répondre"}
            </button>
          ) : null}
        </div>
      ) : null}

      {!isManage && isLive && live.me?.status && live.me.selfReportedAt ? (
        <span className="absolute left-3 top-[4.4rem] z-[31] inline-flex items-center gap-1 rounded-full bg-emerald-500/85 px-2.5 py-1 text-[11px] font-bold">
          <IconCheck className="size-3" /> {STATUS_META[live.me.status].label}
        </span>
      ) : null}

      {/* ---------------- Demandes de montée (hôte) ---------------- */}
      {isManage && isLive && requests.length > 0 ? (
        <StageRequestsCard
          requests={requests}
          busy={busy}
          onStage={live.onStageCount}
          stageOpen={live.stageRequestsEnabled}
          onAccept={(request) =>
            void act(
              { ...request.action, canSpeak: true },
              `${request.name} est sur scène.`,
            )
          }
          onRefuse={(request) => void act({ ...request.action, canSpeak: false })}
        />
      ) : null}

      {room.error && isLive && mainTile ? (
        <p
          className={cn(
            "absolute left-1/2 z-[31] -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-[11px] text-amber-200",
            hasBar ? "bottom-[6.5rem]" : "bottom-28",
          )}
        >
          {room.error}
        </p>
      ) : null}

      {/* ---------------- Réactions flottantes ---------------- */}
      <div className="pointer-events-none absolute bottom-24 right-4 z-[45] h-[65vh] w-24">
        {floating.map((r) => (
          <span
            key={r.id}
            className="ol-float absolute bottom-0 text-3xl"
            style={{ left: `${r.left}px` }}
          >
            {r.emoji}
          </span>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[14] h-56 bg-gradient-to-t from-black/70 to-transparent" />

      {/* ---------------- Chat + saisie ---------------- */}
      {isLive ? (
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 z-[20] flex flex-col justify-end gap-2 px-3 pr-[4.25rem]",
            hasBar
              ? "pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-[max(0.6rem,env(safe-area-inset-bottom))] lg:pr-[4.25rem]"
              : "pb-[max(0.6rem,env(safe-area-inset-bottom))]",
          )}
        >
          {chatVisible ? (
            <ChatFeed
              messages={live.messages}
              myUserId={myUserId}
              hostTag={live.kind === "COURSE" ? "Enseignant" : "Animateur"}
            />
          ) : null}
          <div className="pointer-events-auto flex w-full max-w-[28rem] items-center gap-2">
            <button
              type="button"
              aria-label={chatVisible ? "Masquer le chat" : "Afficher le chat"}
              onClick={() => setChatVisible((v) => !v)}
              className="grid size-11 shrink-0 place-items-center rounded-full"
            >
              <IconMessageCircle className="size-5" />
            </button>
            {live.chatEnabled || isManage ? (
              <div className="flex min-h-12 min-w-0 flex-1 items-center gap-2 rounded-2xl bg-white/12 px-3 backdrop-blur-sm">
                <input
                  value={chat}
                  maxLength={500}
                  onChange={(e) => setChat(e.target.value)}
                  placeholder={isManage ? "Écrire à tous…" : "Poser une question…"}
                  enterKeyHint="send"
                  autoComplete="off"
                  className="h-11 min-w-0 flex-1 border-0 bg-transparent text-[15px] text-white outline-none placeholder:text-white/45"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") void sendChat();
                  }}
                />
                <button
                  type="button"
                  aria-label="Envoyer"
                  disabled={!chat.trim()}
                  onClick={() => void sendChat()}
                  className="grid size-9 shrink-0 place-items-center text-emerald-400 disabled:opacity-40"
                >
                  <IconSend className="size-[18px]" />
                </button>
              </div>
            ) : (
              <p className="flex min-h-12 flex-1 items-center rounded-2xl bg-white/8 px-3 text-[13px] text-white/55">
                Commentaires fermés par {hostLabel}
              </p>
            )}
          </div>
        </div>
      ) : null}

      {/* ---------------- Rail droit : main levée + réactions ---------------- */}
      {isLive ? (
        <div
          className={cn(
            "absolute right-2.5 z-40 flex max-h-[62%] flex-col items-center gap-2.5 overflow-y-auto [scrollbar-width:none]",
            hasBar ? "bottom-[5.75rem]" : "bottom-[5.5rem]",
          )}
        >
          {!isManage && !amSpeaker && !live.stageRequestsEnabled ? (
            <RailBtn
              label={myHand ? "Baisser la main" : "Lever la main"}
              wait={myHand}
              onClick={() =>
                void act(
                  { action: "hand", raised: !myHand },
                  myHand ? undefined : "Main levée ✋",
                )
              }
            >
              <IconHandStop className="size-5" />
            </RailBtn>
          ) : null}
          <div className="flex flex-col items-center gap-1.5 rounded-full bg-black/45 px-1 py-1.5">
            {REACTIONS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                aria-label={`Réagir ${emoji}`}
                onClick={() => sendReaction(emoji)}
                className="grid size-9 place-items-center rounded-full text-xl transition-transform active:scale-125"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* ---------------- Barre de contrôle (hôte / élève sur scène) ---------------- */}
      {hasBar ? (
        <div className="absolute inset-x-0 bottom-0 z-[42] flex justify-center px-2 pb-[max(0.6rem,env(safe-area-inset-bottom))]">
          {filtersOpen && isManage ? (
            <FilterPicker
              current={videoFilter.id}
              onPick={pickFilter}
              onClose={() => setFiltersOpen(false)}
            />
          ) : null}
          <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-[22px] border border-white/10 bg-[#16161E]/90 p-1.5 shadow-2xl backdrop-blur-md [scrollbar-width:none]">
            <CtrlBtn
              label={room.micOn ? "Micro" : "Micro coupé"}
              off={!room.micOn}
              onClick={() => void room.toggleMic()}
            >
              {room.micOn ? (
                <IconMicrophone className="size-5" />
              ) : (
                <IconMicrophoneOff className="size-5" />
              )}
            </CtrlBtn>
            <CtrlBtn
              label={room.camOn ? "Caméra" : "Caméra coupée"}
              off={!room.camOn}
              onClick={() => void room.toggleCam()}
            >
              {room.camOn ? (
                <IconVideo className="size-5" />
              ) : (
                <IconVideoOff className="size-5" />
              )}
            </CtrlBtn>
            <CtrlBtn
              label={room.screenOn ? "Arrêter le partage" : "Partager l’écran"}
              active={room.screenOn}
              accent
              disabled={!canShareScreen && !room.screenOn}
              title={
                canShareScreen
                  ? undefined
                  : "Partage d’écran disponible sur ordinateur (Chrome, Edge, Firefox)"
              }
              onClick={() => (room.screenOn ? void room.toggleScreen() : shareScreen())}
            >
              {room.screenOn ? (
                <IconScreenShareOff className="size-5" />
              ) : (
                <IconScreenShare className="size-5" />
              )}
            </CtrlBtn>

            {isManage ? (
              <>
                <CtrlBtn
                  label={videoFilter.id === "natural" ? "Filtres" : videoFilter.label}
                  active={filtersOpen || videoFilter.id !== "natural"}
                  onClick={() => setFiltersOpen((v) => !v)}
                >
                  <IconColorFilter className="size-5" />
                </CtrlBtn>
                <CtrlBtn
                  label={live.stageRequestsEnabled ? "Montées ouvertes" : "Montées fermées"}
                  active={live.stageRequestsEnabled}
                  badge={requests.length || undefined}
                  disabled={busy}
                  onClick={toggleStageRequests}
                >
                  <IconStairsUp className="size-5" />
                </CtrlBtn>
                <span className="mx-0.5 h-8 w-px shrink-0 bg-white/10" />
                {live.classes.length > 0 ? (
                  <CtrlBtn
                    label={`Présence ${live.presentCount}/${live.studentCount}`}
                    badge={
                      requests.filter((r) => r.action.action === "speak").length ||
                      undefined
                    }
                    onClick={() => setRosterOpen(true)}
                  >
                    <IconUsers className="size-5" />
                  </CtrlBtn>
                ) : null}
                <CtrlBtn
                  label={
                    live.guestCount > 0
                      ? `Invités ${live.guestJoinedCount}/${live.guestCount}`
                      : "Inviter"
                  }
                  badge={
                    requests.filter((r) => r.action.action === "speak_guest")
                      .length || undefined
                  }
                  onClick={() => setGuestsOpen(true)}
                >
                  <IconUsersGroup className="size-5" />
                </CtrlBtn>
                <CtrlBtn
                  label={live.chatEnabled ? "Chat ouvert" : "Chat fermé"}
                  off={!live.chatEnabled}
                  onClick={() =>
                    void act({ action: "chat_enabled", enabled: !live.chatEnabled })
                  }
                >
                  {live.chatEnabled ? (
                    <IconMessageCircle className="size-5" />
                  ) : (
                    <IconMessageCircleOff className="size-5" />
                  )}
                </CtrlBtn>
                <CtrlBtn
                  label="Alerter"
                  onClick={() => {
                    if (window.confirm("Renvoyer l’alerte à tous les participants ?")) {
                      void act({ action: "notify" }, "Alerte envoyée.");
                    }
                  }}
                >
                  <IconBell className="size-5" />
                </CtrlBtn>
              </>
            ) : (
              <>
                <span className="mx-0.5 h-8 w-px shrink-0 bg-white/10" />
                <CtrlBtn
                  label="Descendre de scène"
                  danger
                  disabled={busy}
                  onClick={() => void leaveStageNow()}
                >
                  <IconArrowDown className="size-5" />
                </CtrlBtn>
              </>
            )}
          </div>
        </div>
      ) : null}

      {/* ---------------- Terminer (hôte) ---------------- */}
      {endOpen && isManage ? (
        <div
          className="absolute inset-0 z-[70] grid place-items-center overflow-y-auto overscroll-contain bg-black/70 p-4"
          onClick={() => setEndOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="live-end-title"
            className="w-[min(calc(100vw-2rem),36rem)] min-w-0 max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl border border-white/10 bg-[#16161E] p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <p id="live-end-title" className="break-words text-lg font-extrabold">
              {endLabel} ?
            </p>
            <p className="mt-1 break-words text-sm text-white/65">
              {attendanceSummary(live)} · {live.onlineCount} en ligne. Terminer
              déconnecte tout le monde
              {live.canSyncRegister
                ? " ; vous pourrez ensuite valider la présence dans le registre."
                : "."}
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row-reverse sm:flex-wrap">
              <button
                type="button"
                disabled={busy}
                onClick={() => void endForEveryone()}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-[#E11D48] px-4 text-sm font-extrabold disabled:opacity-60 sm:flex-1"
              >
                <IconPlayerStopFilled className="size-4" /> Terminer pour tous
              </button>
              <button
                type="button"
                onClick={() => router.push(backHref)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 text-sm font-bold sm:flex-1"
              >
                <IconDoorExit className="size-4" /> Quitter sans terminer
              </button>
              <button
                type="button"
                onClick={() => setEndOpen(false)}
                className="min-h-10 px-4 text-sm font-semibold text-white/60 sm:min-h-11"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* ---------------- Panneau invités (hôte) ---------------- */}
      {guestsOpen && isManage ? (
        <GuestsPanel
          live={live}
          busy={busy}
          onClose={() => setGuestsOpen(false)}
          onInvite={inviteGuests}
          onRemove={removeGuest}
          onSpeak={(userId, canSpeak) =>
            void act(
              { action: "speak_guest", userId, canSpeak },
              canSpeak ? "Invité sur scène." : "Parole retirée.",
            )
          }
        />
      ) : null}

      {/* ---------------- Panneau présence (enseignant) ---------------- */}
      {rosterOpen && isManage ? (
        <RosterPanel
          live={live}
          busy={busy}
          onClose={() => setRosterOpen(false)}
          onMark={(studentIds, status) =>
            void act({ action: "mark", studentIds, status })
          }
          onValidateRegister={() => void validateRegister()}
          onMarkOnline={() =>
            void act(
              { action: "mark_online_present" },
              "Élèves connectés marqués présents.",
            )
          }
          onSpeak={(studentId, canSpeak) =>
            void act(
              { action: "speak", studentId, canSpeak },
              canSpeak ? "Élève sur scène." : "Élève redescendu.",
            )
          }
        />
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function StreamVideo({
  stream,
  mirror,
  contain,
  filter,
  muted = true,
}: {
  stream: MediaStream | null;
  mirror?: boolean;
  contain?: boolean;
  /** Filtre de l'hôte (jamais sur un partage d'écran). */
  filter?: OnlineLiveVideoFilter | null;
  muted?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.srcObject !== stream) el.srcObject = stream;
    if (stream) void el.play().catch(() => {});
  }, [stream]);
  const css = filter && filter.filter !== "none" ? filter.filter : undefined;
  return (
    <div className="relative h-full w-full">
      <video
        ref={ref}
        autoPlay
        playsInline
        // Le son passe par les éléments <audio> LiveKit.
        muted={muted}
        style={css ? { filter: css } : undefined}
        className={cn(
          "h-full w-full bg-black",
          contain ? "object-contain" : "object-cover",
          mirror && "-scale-x-100",
        )}
      />
      {filter?.grade ? (
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: filter.grade }}
        />
      ) : null}
    </div>
  );
}

function SideTile({
  tile,
  filter,
}: {
  tile: LiveTile;
  filter?: OnlineLiveVideoFilter | null;
}) {
  const stream = tile.camera;
  return (
    <div
      className={cn(
        "relative h-36 w-24 overflow-hidden rounded-2xl border bg-zinc-900 sm:h-44 sm:w-32",
        tile.speaking ? "border-emerald-400" : "border-white/15",
      )}
    >
      {stream ? (
        <StreamVideo stream={stream} mirror={tile.isLocal} filter={filter} />
      ) : (
        <div className="grid h-full place-items-center">
          <IconUser className="size-8 text-white/40" />
        </div>
      )}
      <span className="absolute inset-x-1 bottom-1 flex items-center gap-1 truncate rounded-full bg-black/60 px-1.5 py-0.5 text-[10px] font-bold">
        {tile.micOn ? (
          <IconMicrophone className="size-3 shrink-0" />
        ) : (
          <IconMicrophoneOff className="size-3 shrink-0 text-white/50" />
        )}
        <span className="truncate">{tile.isLocal ? "Vous" : tile.name}</span>
      </span>
    </div>
  );
}

function CtrlBtn({
  children,
  label,
  onClick,
  active,
  off,
  accent,
  danger,
  disabled,
  title,
  badge,
}: {
  children: React.ReactNode;
  label: string;
  onClick?: () => void;
  active?: boolean;
  off?: boolean;
  accent?: boolean;
  danger?: boolean;
  disabled?: boolean;
  title?: string;
  badge?: number;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={title ?? label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "relative flex min-w-[4.25rem] shrink-0 flex-col items-center gap-0.5 rounded-2xl px-2 py-1.5 text-[10px] font-bold transition active:scale-95 disabled:opacity-40",
        danger
          ? "bg-rose-600/90 hover:bg-rose-600"
          : active
            ? accent
              ? "bg-emerald-500 text-white"
              : "bg-white text-black"
            : off
              ? "bg-rose-500/20 text-rose-200 hover:bg-rose-500/30"
              : accent
                ? "bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25"
                : "hover:bg-white/10",
      )}
    >
      {children}
      <span className="max-w-[5.5rem] truncate">{label}</span>
      {badge ? (
        <span className="absolute right-1 top-0.5 grid min-w-4 place-items-center rounded-full bg-amber-400 px-1 text-[9px] font-extrabold text-black">
          {badge}
        </span>
      ) : null}
    </button>
  );
}

function FilterPicker({
  current,
  onPick,
  onClose,
}: {
  current: string;
  onPick: (filter: OnlineLiveVideoFilter) => void;
  onClose: () => void;
}) {
  return (
    <div className="absolute bottom-[calc(100%-0.25rem)] left-1/2 w-[min(36rem,calc(100vw-1rem))] -translate-x-1/2 rounded-3xl border border-white/10 bg-[#16161E]/95 p-3 shadow-2xl backdrop-blur-md">
      <div className="mb-2 flex items-center justify-between px-1">
        <p className="text-[13px] font-extrabold">
          Filtres caméra{" "}
          <span className="font-semibold text-white/50">· visibles par tous</span>
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="grid size-7 place-items-center rounded-full bg-white/10"
        >
          <IconX className="size-3.5" />
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {ONLINE_LIVE_VIDEO_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onPick(f)}
            title={f.hint}
            className="flex w-16 shrink-0 flex-col items-center gap-1"
          >
            <span
              className={cn(
                "grid size-14 place-items-center rounded-2xl border-2 text-xl transition",
                current === f.id ? "border-emerald-400 scale-105" : "border-transparent",
              )}
              style={{ background: f.swatch }}
            >
              {f.emoji}
            </span>
            <span
              className={cn(
                "w-full truncate text-center text-[10px] font-bold",
                current === f.id ? "text-emerald-300" : "text-white/75",
              )}
            >
              {f.label}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-1 px-1 text-[10px] text-white/45">
        Le partage d’écran n’est jamais filtré.
      </p>
    </div>
  );
}

function StageRequestsCard({
  requests,
  busy,
  onStage,
  stageOpen,
  onAccept,
  onRefuse,
}: {
  requests: StageRequest[];
  busy: boolean;
  onStage: number;
  stageOpen: boolean;
  onAccept: (request: StageRequest) => void;
  onRefuse: (request: StageRequest) => void;
}) {
  const full = onStage >= ONLINE_LIVE_MAX_ON_STAGE;
  return (
    <div className="absolute left-3 top-[4.4rem] z-[33] w-[min(19rem,calc(100vw-6rem))] rounded-2xl border border-amber-400/40 bg-[#16161E]/92 p-2.5 shadow-2xl backdrop-blur-md">
      <div className="mb-1.5 flex items-center gap-2 px-1">
        <IconHandStop className="size-4 text-amber-300" />
        <p className="flex-1 text-[12px] font-extrabold">
          {stageOpen ? "Demandes pour monter" : "Mains levées"} ({requests.length})
        </p>
        <span className="text-[10px] font-bold text-white/50">
          Scène {onStage}/{ONLINE_LIVE_MAX_ON_STAGE}
        </span>
      </div>
      <div className="max-h-48 space-y-1 overflow-y-auto [scrollbar-width:none]">
        {requests.map((r) => (
          <div key={r.key} className="flex items-center gap-2 rounded-xl bg-white/5 px-2 py-1.5">
            <Avatar name={r.name} image={r.image} size="size-7" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-bold">{r.name}</p>
              {r.detail ? (
                <p className="truncate text-[10px] text-white/45">{r.detail}</p>
              ) : null}
            </div>
            <button
              type="button"
              disabled={busy || full || !r.canJoin}
              title={full ? "Scène pleine" : "Faire monter sur scène"}
              onClick={() => onAccept(r)}
              className="rounded-lg bg-emerald-500 px-2 py-1 text-[11px] font-extrabold disabled:opacity-40"
            >
              Accepter
            </button>
            <button
              type="button"
              disabled={busy}
              aria-label="Refuser"
              onClick={() => onRefuse(r)}
              className="grid size-6 place-items-center rounded-lg bg-white/10 disabled:opacity-40"
            >
              <IconX className="size-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChatFeed({
  messages,
  myUserId,
  hostTag,
}: {
  messages: OnlineLiveChatRow[];
  myUserId: string;
  hostTag: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const stick = useRef(true);
  const lastId = messages.at(-1)?.id ?? "";
  useEffect(() => {
    const el = ref.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, [lastId]);
  if (messages.length === 0) return null;
  return (
    <div
      ref={ref}
      onScroll={() => {
        const el = ref.current;
        if (el) stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
      }}
      aria-live="polite"
      className="pointer-events-auto max-h-60 w-full max-w-[28rem] space-y-2 overflow-y-auto overscroll-contain [scrollbar-width:none] [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_100%)]"
    >
      {messages.map((m) => (
        <div key={m.id} className="flex items-start gap-2">
          <Avatar name={m.user.name} image={m.user.image} size="size-8" />
          <div className="min-w-0 flex-1">
            <p
              className="flex items-center gap-1.5 truncate text-[12px] font-extrabold [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]"
              style={{ color: m.isHost ? "#fff" : nameColor(m.user.id) }}
            >
              {m.isHost ? (
                <span className="rounded-full bg-blue-500 px-1.5 py-0.5 text-[10px]">
                  {hostTag}
                </span>
              ) : null}
              {m.user.id === myUserId ? "Vous" : m.user.name}
            </p>
            <p className="break-words text-[14px] font-semibold leading-[19px] [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">
              {m.body}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function RailBtn({
  children,
  label,
  count,
  onClick,
  on,
  wait,
}: {
  children: React.ReactNode;
  label: string;
  count?: string;
  onClick?: () => void;
  on?: boolean;
  wait?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cn(
        "relative flex size-11 shrink-0 flex-col items-center justify-center rounded-full border bg-black/55 transition-transform active:scale-[0.94]",
        wait
          ? "border-amber-400/80 bg-amber-400/20"
          : on
            ? "border-emerald-400 bg-emerald-400/20"
            : "border-white/16",
      )}
    >
      {children}
      {count ? (
        <span className="-mt-0.5 max-w-10 truncate text-[9px] font-extrabold tabular-nums">
          {count}
        </span>
      ) : null}
    </button>
  );
}

function RegisterButton({
  busy,
  syncedAt,
  onClick,
  block,
}: {
  busy: boolean;
  syncedAt: string | null;
  onClick: () => void;
  block?: boolean;
}) {
  const when = syncedAt
    ? new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }).format(
        new Date(syncedAt),
      )
    : null;
  return (
    <button
      type="button"
      disabled={busy}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-[12px] font-extrabold disabled:opacity-60",
        block && "w-full",
        syncedAt
          ? "border border-sky-400/50 bg-sky-500/15 text-sky-100"
          : "bg-sky-500 text-white",
      )}
    >
      <IconClipboardCheck className="size-4" />
      {syncedAt
        ? `Validé dans le registre à ${when} · Revalider`
        : "Valider dans le registre"}
    </button>
  );
}

/* ---------------- Panneau d'appel ---------------- */

function RosterPanel({
  live,
  busy,
  onClose,
  onMark,
  onMarkOnline,
  onValidateRegister,
  onSpeak,
}: {
  live: OnlineLiveState;
  busy: boolean;
  onClose: () => void;
  onMark: (studentIds: string[], status: OnlineLiveAttendanceValue) => void;
  onMarkOnline: () => void;
  onValidateRegister: () => void;
  onSpeak: (studentId: string, canSpeak: boolean) => void;
}) {
  const [filter, setFilter] = useState<"all" | "online" | "absent" | "hands">("all");
  const [query, setQuery] = useState("");
  const roster = live.roster ?? [];
  const rows = roster.filter((r) => {
    if (query && !r.name.toLowerCase().includes(query.toLowerCase())) return false;
    if (filter === "online") return r.online;
    if (filter === "absent") return r.status === "ABSENT";
    if (filter === "hands") return Boolean(r.handRaisedAt) || r.canSpeak;
    return true;
  });
  const isLive = live.status === "LIVE";

  return (
    <div
      className="absolute inset-0 z-[60] flex justify-end bg-black/55"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[28rem] flex-col border-l border-white/10 bg-[#12121A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
          <div className="grid size-10 place-items-center rounded-2xl bg-emerald-500/15">
            <IconUserCheck className="size-5 text-emerald-300" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-extrabold">Présence</p>
            <p className="text-[11px] font-semibold text-white/55">
              {live.presentCount}/{live.studentCount} présents · {live.onlineCount} en
              ligne
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full bg-white/10"
            aria-label="Fermer"
          >
            <IconX className="size-4" />
          </button>
        </div>

        <div className="space-y-2 border-b border-white/10 px-3 py-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un élève…"
            className="h-9 w-full rounded-xl bg-white/8 px-3 text-sm outline-none placeholder:text-white/40"
          />
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["all", "Tous"],
                ["online", "En ligne"],
                ["absent", "Absents"],
                ["hands", "Mains levées"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px] font-bold",
                  filter === key ? "bg-white text-black" : "bg-white/10 text-white/80",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          {isLive ? (
            <button
              type="button"
              disabled={busy}
              onClick={onMarkOnline}
              className="w-full rounded-xl bg-emerald-500/90 py-2 text-[12px] font-extrabold disabled:opacity-60"
            >
              Marquer présents tous les élèves connectés
            </button>
          ) : null}
          {live.canSyncRegister ? (
            <RegisterButton
              busy={busy}
              syncedAt={live.registerSyncedAt}
              onClick={onValidateRegister}
              block
            />
          ) : null}
        </div>

        <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-3 py-3">
          {rows.length === 0 ? (
            <p className="px-2 py-8 text-center text-sm text-white/55">
              Aucun élève dans ce filtre.
            </p>
          ) : (
            rows.map((r) => (
              <RosterRow
                key={r.studentId}
                row={r}
                busy={busy}
                isLive={isLive}
                onMark={(status) => onMark([r.studentId], status)}
                onSpeak={(can) => onSpeak(r.studentId, can)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function RosterRow({
  row,
  busy,
  isLive,
  onMark,
  onSpeak,
}: {
  row: OnlineLiveRosterRow;
  busy: boolean;
  isLive: boolean;
  onMark: (status: OnlineLiveAttendanceValue) => void;
  onSpeak: (canSpeak: boolean) => void;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border px-3 py-2.5",
        row.handRaisedAt
          ? "border-amber-400/60 bg-amber-400/10"
          : "border-white/8 bg-white/5",
      )}
    >
      <div className="flex items-center gap-2.5">
        <div className="relative">
          <Avatar name={row.name} image={row.image} />
          {row.online ? (
            <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-[#12121A] bg-emerald-400" />
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{row.name}</p>
          <p className="truncate text-[11px] text-white/50">
            {row.className ? `${row.className} · ` : ""}
            {row.online ? "En ligne" : "Hors ligne"}
            {row.watchedSeconds > 0
              ? ` · ${Math.floor(row.watchedSeconds / 60)} min`
              : ""}
            {row.selfReportedAt ? " · a signalé sa présence" : ""}
          </p>
        </div>
        {row.handRaisedAt ? (
          <IconHandStop className="size-5 shrink-0 text-amber-300" />
        ) : null}
      </div>
      <div className="mt-2 flex items-center gap-1.5">
        {(Object.keys(STATUS_META) as OnlineLiveAttendanceValue[]).map((status) => (
          <button
            key={status}
            type="button"
            disabled={busy}
            title={STATUS_META[status].label}
            onClick={() => onMark(status)}
            className={cn(
              "grid h-7 w-8 place-items-center rounded-lg text-[11px] font-extrabold transition disabled:opacity-60",
              row.status === status
                ? STATUS_META[status].className
                : "bg-white/8 text-white/60 hover:bg-white/15",
            )}
          >
            {STATUS_META[status].short}
          </button>
        ))}
        {isLive && row.userId ? (
          <button
            type="button"
            disabled={busy || (!row.online && !row.canSpeak)}
            onClick={() => onSpeak(!row.canSpeak)}
            className={cn(
              "ml-auto inline-flex h-7 items-center gap-1 rounded-lg px-2 text-[11px] font-bold disabled:opacity-40",
              row.canSpeak ? "bg-rose-500/80" : "bg-white/10",
            )}
          >
            <IconMicrophone className="size-3.5" />
            {row.canSpeak ? "Retirer" : "Donner la parole"}
          </button>
        ) : null}
      </div>
    </div>
  );
}
