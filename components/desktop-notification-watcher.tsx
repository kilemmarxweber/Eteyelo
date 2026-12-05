"use client";

import { useCallback, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";

import { useAppRouter as useRouter } from "@/hooks/use-app-router";
import { authClient } from "@/lib/auth-client";
import {
  DESK_NOTIFY_PREF_EVENT,
  currentPermission,
  flashDocumentTitle,
  hasSeen,
  isDeskNotifyEnabled,
  listenServiceWorkerClicks,
  markSeen,
  registerNotifyServiceWorker,
  requestDeskPermission,
  restoreDocumentTitle,
  setAppBadge,
  showDeskNotification,
} from "@/lib/desktop-notify";
import {
  openMessagingDrawer,
  refreshMessagingBell,
  refreshNotificationBell,
} from "@/lib/notification-events";

type FeedItem = {
  id: string;
  type: string;
  title: string;
  body: string;
  href: string | null;
  conversationId: string | null;
  createdAt: string;
};

type CountsResponse = {
  count?: number;
  messagingCount?: number;
  requestCount?: number;
  latest?: FeedItem[];
};

const POLL_MS = 15_000;
/** Au-delà, une seule alerte récapitulative au lieu d'une rafale. */
const MAX_INDIVIDUAL_ALERTS = 3;

function pageIsActive() {
  return document.visibilityState === "visible" && document.hasFocus();
}

/**
 * Surveille les nouveaux messages / notifications de l'utilisateur connecté et
 * les signale : alerte Windows (barre des tâches), titre d'onglet clignotant,
 * pastille d'application et toast dans la page. Monté une seule fois par
 * layout (la cloche, elle, peut être rendue deux fois : mobile + bureau).
 */
export function DesktopNotificationWatcher() {
  const params = useParams<{ organizationId: string; branchId: string }>();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const userId = session?.user?.id ?? "";
  const branchId = params.branchId ?? "";

  const baselineDoneRef = useRef(false);
  const lastRequestCountRef = useRef<number | null>(null);
  const routerRef = useRef(router);
  routerRef.current = router;

  const openItem = useCallback((item: FeedItem) => {
    window.focus();
    restoreDocumentTitle();
    if (item.type === "MESSAGE" && item.conversationId) {
      openMessagingDrawer({ conversationId: item.conversationId });
      return;
    }
    if (item.href) {
      routerRef.current.push(item.href);
      return;
    }
    refreshNotificationBell();
  }, []);

  const alertItems = useCallback(
    async (items: FeedItem[], requestDelta: number) => {
      const active = pageIsActive();
      const messages = items.filter((i) => i.type === "MESSAGE");
      const others = items.filter((i) => i.type !== "MESSAGE");

      const entries: Array<{
        id: string;
        title: string;
        body: string;
        tag?: string;
        onClick?: () => void;
      }> = [];

      if (items.length > MAX_INDIVIDUAL_ALERTS) {
        const parts = [
          messages.length
            ? `${messages.length} message${messages.length > 1 ? "s" : ""}`
            : null,
          others.length
            ? `${others.length} notification${others.length > 1 ? "s" : ""}`
            : null,
        ].filter(Boolean);
        const first = messages[0] ?? items[0];
        entries.push({
          id: `summary-${items.map((i) => i.id).join("-")}`.slice(0, 120),
          title: "Eteyelo · nouveautés",
          body: `${parts.join(" et ")} non lu${items.length > 1 ? "s" : ""}`,
          tag: "eteyelo-summary",
          onClick: () => openItem(first),
        });
      } else {
        for (const item of items) {
          entries.push({
            id: item.id,
            title:
              item.type === "MESSAGE"
                ? `Nouveau message · ${item.title}`
                : item.title,
            body: item.body,
            tag:
              item.type === "MESSAGE" && item.conversationId
                ? `eteyelo-conv-${item.conversationId}`
                : undefined,
            onClick: () => openItem(item),
          });
        }
      }

      if (requestDelta > 0) {
        entries.push({
          id: `requests-${Date.now()}`,
          title: "Nouvelle demande en attente",
          body: `${requestDelta} inscription${requestDelta > 1 ? "s" : ""} / candidature${requestDelta > 1 ? "s" : ""} à traiter`,
          tag: "eteyelo-requests",
          onClick: () => {
            window.focus();
            refreshNotificationBell();
          },
        });
      }

      if (entries.length === 0 || !isDeskNotifyEnabled()) return;

      for (const entry of entries) {
        if (!active) {
          await showDeskNotification(entry);
        }
        if (document.visibilityState === "visible") {
          toast(entry.title, {
            description: entry.body,
            action: entry.onClick
              ? { label: "Ouvrir", onClick: entry.onClick }
              : undefined,
          });
        }
      }

      if (!active) {
        const total = items.length + Math.max(0, requestDelta);
        flashDocumentTitle(
          messages.length > 0
            ? `(${total}) Nouveau message`
            : `(${total}) Nouvelle notification`,
        );
      }
    },
    [openItem],
  );

  const poll = useCallback(async () => {
    if (!branchId || !userId) return;
    let data: CountsResponse;
    try {
      const response = await fetch("/api/notifications/count", {
        cache: "no-store",
      });
      if (!response.ok) return;
      data = (await response.json()) as CountsResponse;
    } catch {
      return;
    }

    setAppBadge(
      isDeskNotifyEnabled()
        ? (data.count ?? 0) + (data.messagingCount ?? 0)
        : 0,
    );

    const latest = Array.isArray(data.latest) ? data.latest : [];
    const unseen = latest
      .filter((item) => !hasSeen(item.id))
      .sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );

    const requestCount =
      typeof data.requestCount === "number" ? data.requestCount : null;
    const previousRequests = lastRequestCountRef.current;
    lastRequestCountRef.current = requestCount;

    // Premier passage : ce qui existe déjà n'est pas « nouveau ».
    if (!baselineDoneRef.current) {
      baselineDoneRef.current = true;
      markSeen(unseen.map((i) => i.id));
      return;
    }

    markSeen(unseen.map((i) => i.id));
    const requestDelta =
      requestCount !== null && previousRequests !== null
        ? requestCount - previousRequests
        : 0;

    if (unseen.length === 0 && requestDelta <= 0) return;

    refreshNotificationBell();
    if (unseen.some((i) => i.type === "MESSAGE")) refreshMessagingBell();
    await alertItems(unseen, requestDelta);
  }, [branchId, userId, alertItems]);

  // Réinitialise la référence quand on change d'utilisateur / branche.
  useEffect(() => {
    baselineDoneRef.current = false;
    lastRequestCountRef.current = null;
  }, [branchId, userId]);

  // Activation par défaut : demande la permission dès que possible.
  useEffect(() => {
    if (!userId || !isDeskNotifyEnabled()) return;
    const permission = currentPermission();
    if (permission === "unsupported" || permission === "denied") return;
    if (permission === "granted") {
      void registerNotifyServiceWorker();
      return;
    }

    // Chromium accepte souvent la demande sans geste ; Firefox/Safari
    // exigent un clic : on réessaie au premier geste de l'utilisateur.
    void requestDeskPermission().then((p) => {
      if (p === "granted") void registerNotifyServiceWorker();
    });

    function onGesture() {
      window.removeEventListener("pointerdown", onGesture, true);
      window.removeEventListener("keydown", onGesture, true);
      if (!isDeskNotifyEnabled() || currentPermission() !== "default") return;
      void requestDeskPermission().then((p) => {
        if (p === "granted") void registerNotifyServiceWorker();
      });
    }
    window.addEventListener("pointerdown", onGesture, true);
    window.addEventListener("keydown", onGesture, true);
    return () => {
      window.removeEventListener("pointerdown", onGesture, true);
      window.removeEventListener("keydown", onGesture, true);
    };
  }, [userId]);

  useEffect(() => listenServiceWorkerClicks(), []);

  // Polling (continue en arrière-plan pour alerter la barre des tâches).
  useEffect(() => {
    if (!branchId || !userId) return;
    void poll();
    const interval = window.setInterval(() => void poll(), POLL_MS);
    function onVisible() {
      if (document.visibilityState === "visible") {
        restoreDocumentTitle();
        void poll();
      }
    }
    function onFocus() {
      restoreDocumentTitle();
    }
    function onPref() {
      if (!isDeskNotifyEnabled()) {
        restoreDocumentTitle();
        setAppBadge(0);
      }
    }
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onFocus);
    window.addEventListener(DESK_NOTIFY_PREF_EVENT, onPref);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener(DESK_NOTIFY_PREF_EVENT, onPref);
    };
  }, [branchId, userId, poll]);

  return null;
}
