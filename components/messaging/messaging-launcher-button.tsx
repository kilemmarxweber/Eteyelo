"use client";

import { MessageSquare } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  toggleMessagingDrawer,
  useMessagingLauncher,
} from "@/lib/messaging/messaging-launcher";
import { cn } from "@/lib/utils";

export function MessagingUnreadBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="absolute -right-1 -top-1 flex h-4 min-w-4">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
      <span
        aria-hidden
        className={cn(
          "relative inline-flex h-4 min-w-4 items-center justify-center",
          "rounded-full bg-destructive px-1 text-[10px] font-bold leading-none text-white",
          "ring-2 ring-background",
        )}
      >
        {count > 99 ? "99+" : count}
      </span>
    </span>
  );
}

/**
 * Bouton messagerie des en-têtes (à côté de la cloche). Le panneau lui-même
 * est rendu une seule fois par MessagingDrawer.
 */
export function MessagingLauncherButton({ className }: { className?: string }) {
  const { available, open, unread } = useMessagingLauncher();
  if (!available) return null;
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      data-messaging-trigger=""
      onClick={toggleMessagingDrawer}
      aria-expanded={open}
      aria-controls="messaging-drawer-panel"
      aria-label={
        unread > 0
          ? `Messagerie, ${unread} non lu${unread > 1 ? "s" : ""}`
          : "Messagerie"
      }
      className={cn(
        "relative size-9 rounded-full text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
        open && "bg-accent text-foreground",
        className,
      )}
    >
      <MessageSquare className="size-4" />
      <MessagingUnreadBadge count={unread} />
    </Button>
  );
}
