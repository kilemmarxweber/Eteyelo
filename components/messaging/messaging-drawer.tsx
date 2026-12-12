"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";

import { MessagingWorkspace } from "@/components/messaging/messaging-workspace";
import { authClient } from "@/lib/auth-client";
import {
  canCreateGroup,
  canUseMessaging,
} from "@/lib/messaging/messaging-policy";
import {
  MESSAGING_DRAWER_OPEN_EVENT,
  type MessagingDrawerOpenDetail,
} from "@/lib/notification-events";
import {
  MESSAGING_DRAWER_TOGGLE_EVENT,
  publishMessagingLauncher,
} from "@/lib/messaging/messaging-launcher";
import { useMessagingRefreshListener } from "@/lib/messaging/use-messaging-refresh-listener";
import { shouldPreventDismissOutside } from "@/lib/radix-portal-dismiss";
import { cn } from "@/lib/utils";

/**
 * Panneau de messagerie de la branche. Il s'ouvre depuis le bouton des
 * en-têtes (MessagingLauncherButton, à côté de la cloche) ou par
 * `openMessagingDrawer()` ; une bulle flottante cachait les boutons des pages.
 */
export function MessagingDrawer() {
  const params = useParams<{ organizationId: string; branchId: string }>();
  const { data: session, isPending } = authClient.useSession();
  const organizationId = params.organizationId;
  const branchId = params.branchId ?? null;
  const currentUserId = session?.user?.id ?? "";
  const memberRole = session?.organization?.role ?? null;

  const allowed = canUseMessaging({
    appRole: session?.user?.role,
    memberRole,
  });

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [contextType, setContextType] = useState<string | null>(null);
  const [contextId, setContextId] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const loadCount = useCallback(async () => {
    if (!organizationId || !allowed || !currentUserId) {
      setUnread(0);
      return;
    }
    try {
      const response = await fetch(
        `/api/organizations/${organizationId}/messaging/unread-count`,
        { cache: "no-store" },
      );
      if (!response.ok) return;
      const data = (await response.json()) as { count?: number };
      if (typeof data?.count === "number") setUnread(data.count);
    } catch {
      // Conserver le dernier compteur connu.
    }
  }, [organizationId, allowed, currentUserId]);

  useEffect(() => {
    void loadCount();
  }, [loadCount]);

  useMessagingRefreshListener(
    loadCount,
    Boolean(mounted && organizationId && allowed && currentUserId),
  );

  const available = Boolean(
    mounted && !isPending && organizationId && allowed && currentUserId,
  );

  // Boutons des en-têtes : visibles seulement si le panneau peut s'ouvrir.
  useEffect(() => {
    publishMessagingLauncher({ available, open, unread });
  }, [available, open, unread]);

  useEffect(
    () => () => publishMessagingLauncher({ available: false, open: false, unread: 0 }),
    [],
  );

  useEffect(() => {
    // Comme Échap ou un clic dehors : la conversation ouverte est gardée.
    function onToggle() {
      setOpen((current) => !current);
    }
    window.addEventListener(MESSAGING_DRAWER_TOGGLE_EVENT, onToggle);
    return () => window.removeEventListener(MESSAGING_DRAWER_TOGGLE_EVENT, onToggle);
  }, []);

  useEffect(() => {
    function onOpen(event: Event) {
      const detail = (event as CustomEvent<MessagingDrawerOpenDetail>).detail;
      setConversationId(detail?.conversationId ?? null);
      setContextType(detail?.contextType ?? null);
      setContextId(detail?.contextId ?? null);
      setOpen(true);
    }
    window.addEventListener(MESSAGING_DRAWER_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(MESSAGING_DRAWER_OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    function onPointerDown(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      // Le bouton d'en-tête gère lui-même l'ouverture / fermeture.
      if (target instanceof Element && target.closest("[data-messaging-trigger]")) {
        return;
      }
      if (panelRef.current?.contains(target)) return;
      if (shouldPreventDismissOutside(event.target)) return;
      if (
        target instanceof Element &&
        (target.closest("[role='dialog']") ||
          target.closest("[data-radix-dialog-overlay]") ||
          document.querySelector("[data-radix-dialog-overlay]"))
      ) {
        return;
      }
      setOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  if (!available || !organizationId) {
    return null;
  }

  return (
    <>
      {open ? (
        <div
          id="messaging-drawer-panel"
          ref={panelRef}
          role="dialog"
          aria-label="Messagerie"
          className={cn(
            "fixed z-40 flex flex-col overflow-hidden border bg-background shadow-2xl",
            "right-2 left-2 top-[4.35rem] bottom-[5.1rem] rounded-xl",
            "md:left-auto md:right-8 md:top-[3.65rem] md:bottom-4 md:w-[26rem]",
          )}
        >
          <MessagingWorkspace
            organizationId={organizationId}
            currentUserId={currentUserId}
            canPurge={false}
            canCreateGroup={canCreateGroup({
              appRole: session?.user?.role,
              memberRole,
            })}
            initialConversationId={conversationId}
            fromBranchId={branchId}
            contextType={contextType}
            contextId={contextId}
            variant="drawer"
            onClose={() => setOpen(false)}
            onUnreadChange={setUnread}
          />
        </div>
      ) : null}
    </>
  );
}
