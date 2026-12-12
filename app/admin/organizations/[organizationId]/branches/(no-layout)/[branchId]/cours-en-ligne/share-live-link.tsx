"use client";

import { useEffect, useState } from "react";
import {
  IconBrandWhatsapp,
  IconCheck,
  IconCopy,
  IconLock,
  IconMail,
  IconShare,
} from "@tabler/icons-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { copyText } from "@/lib/copy-text";
import {
  onlineLiveKindLabel,
  onlineLiveShareMessage,
  onlineLiveSharePath,
} from "@/lib/online-live/share";
import type { OnlineLiveKindValue } from "@/lib/online-live/types";

export function onlineLiveShareUrl(liveId: string): string {
  return `${window.location.origin}${onlineLiveSharePath(liveId)}`;
}

function formatWhen(iso: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

/** Copie le lien d'un live (bouton « Copier le lien » des toasts). */
export async function copyOnlineLiveLink(liveId: string) {
  if (await copyText(onlineLiveShareUrl(liveId))) {
    toast.success("Lien copié.");
  } else {
    toast.error("Copie impossible : ouvrez le live et copiez le lien affiché.");
  }
}

/**
 * Lien du live à transmettre par un autre canal (WhatsApp perso, SMS…)
 * quand l'email ou la messagerie de l'école n'arrive pas.
 */
export function ShareLiveLink({
  liveId,
  kind,
  title,
  scheduledAt,
  hasClasses,
}: {
  liveId: string;
  kind: OnlineLiveKindValue;
  title: string;
  scheduledAt: string;
  hasClasses: boolean;
}) {
  // `window` et `navigator.share` : uniquement côté navigateur.
  const [url, setUrl] = useState("");
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUrl(onlineLiveShareUrl(liveId));
    setCanShare(typeof navigator.share === "function");
  }, [liveId]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const message = onlineLiveShareMessage({
    kind,
    title,
    when: formatWhen(scheduledAt),
    url,
  });
  const subject = `${onlineLiveKindLabel(kind)} : ${title}`;

  const copy = async () => {
    if (await copyText(url)) {
      setCopied(true);
      toast.success("Lien copié.");
    } else {
      toast.error("Copie impossible : sélectionnez le lien et copiez-le.");
    }
  };

  const share = async () => {
    try {
      await navigator.share({ title: subject, text: message });
    } catch {
      // Partage annulé par l'utilisateur : rien à signaler.
    }
  };

  return (
    <div className="space-y-2.5">
      <p className="text-sm font-semibold">
        Lien {kind === "MEETING" ? "de la réunion" : "du cours"}
      </p>
      <div className="flex gap-2">
        <Input
          readOnly
          value={url}
          aria-label="Lien du live"
          onFocus={(e) => e.currentTarget.select()}
          className="min-w-0 font-mono text-xs"
        />
        <Button
          type="button"
          className="shrink-0"
          disabled={!url}
          onClick={() => void copy()}
        >
          {copied ? (
            <IconCheck className="size-4" />
          ) : (
            <IconCopy className="size-4" />
          )}
          {copied ? "Copié" : "Copier"}
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button asChild variant="outline" size="sm">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconBrandWhatsapp className="size-4 text-[#25D366]" />
            WhatsApp
          </a>
        </Button>
        <Button asChild variant="outline" size="sm">
          <a
            href={`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`}
          >
            <IconMail className="size-4" />
            Email
          </a>
        </Button>
        {canShare ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void share()}
          >
            <IconShare className="size-4" />
            Autres applis
          </Button>
        ) : null}
      </div>
      <p className="flex gap-1.5 text-xs text-muted-foreground">
        <IconLock className="mt-0.5 size-3.5 shrink-0" />
        <span>
          Le lien seul ne donne pas accès : seuls{" "}
          {hasClasses
            ? "les élèves des classes concernées et les invités"
            : "les invités"}{" "}
          peuvent entrer, après connexion. Pour une nouvelle personne,
          invitez-la d’abord.
        </span>
      </p>
    </div>
  );
}
