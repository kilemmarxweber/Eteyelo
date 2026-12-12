import Link from "next/link";
import { IconLock } from "@tabler/icons-react";

import { cn } from "@/lib/utils";

/**
 * Lien de live ouvert par quelqu'un qui n'y a pas accès (non invité,
 * invitation retirée, autre école) : explication au lieu d'une page 404.
 */
export function LiveUnavailable({
  message,
  href,
  hrefLabel,
  dark = false,
}: {
  message: string;
  href: string;
  hrefLabel: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "eteyelo-ui grid min-h-dvh place-items-center bg-background px-4 py-10 text-foreground",
        dark && "dark",
      )}
    >
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 text-center shadow-card">
        <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
          <IconLock className="size-6" />
        </div>
        <h1 className="mt-4 text-lg font-bold">Accès réservé aux participants</h1>
        <p className="mt-2 text-sm text-muted-foreground">{message}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Si vous devriez y participer, demandez à l’organisateur de vous inviter.
        </p>
        <Link
          href={href}
          className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          {hrefLabel}
        </Link>
      </div>
    </div>
  );
}
