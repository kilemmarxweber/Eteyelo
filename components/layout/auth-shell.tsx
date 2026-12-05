import type { ReactNode } from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

type AuthMode = "sign-in" | "sign-up";

interface AuthShellProps {
  mode: AuthMode;
  children: ReactNode;
  className?: string;
}

const panelCopy: Record<
  AuthMode,
  {
    badge: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    quote: string;
  }
> = {
  "sign-in": {
    badge: "KLAMBOCORE",
    title: "Nouveau sur la plateforme ?",
    description:
      "Créez votre compte et gérez inscriptions, notes, présences et paiements depuis un seul espace.",
    ctaLabel: "Créer un compte",
    ctaHref: "/auth/sign-up",
    quote: "Digitaliser l'éducation, une école à la fois.",
  },
  "sign-up": {
    badge: "KLAMBOCORE",
    title: "Déjà un compte ?",
    description:
      "Reconnectez-vous pour reprendre la gestion de votre établissement scolaire.",
    ctaLabel: "Se connecter",
    ctaHref: "/auth/sign-in",
    quote: "Chaque élève mérite un suivi attentif.",
  },
};

/** Écran auth split : formulaire + panneau promotionnel (design Eteyelo). */
export function AuthShell({ mode, children, className }: AuthShellProps) {
  const panel = panelCopy[mode];

  return (
    <div
      className={cn(
        "relative flex min-h-svh items-center justify-center overflow-x-hidden bg-muted/40 px-3 py-5 font-sans sm:px-6 sm:py-8",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_color-mix(in_oklab,var(--primary)_10%,transparent),_transparent_55%)]"
      />

      <div className="relative z-10 w-full max-w-[26.5rem] overflow-hidden rounded-xl border border-border bg-card shadow-card sm:max-w-xl md:grid md:max-w-4xl md:grid-cols-[1.05fr_0.95fr]">
        <div className="bg-card px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
          {children}
        </div>

        <aside className="relative hidden overflow-hidden bg-sidebar p-6 text-sidebar-foreground md:flex md:flex-col md:justify-between lg:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-16 -right-10 size-56 rounded-full bg-white/10"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-10 size-64 rounded-full bg-primary/25"
          />

          <div className="relative space-y-4">
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1 w-8 rounded-full",
                    i === 0 ? "bg-white" : "bg-white/35",
                  )}
                />
              ))}
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide">
              <GraduationCap className="size-3.5" aria-hidden />
              {panel.badge}
            </div>

            <div className="max-w-4xl space-y-3 pt-1">
              <h2 className="text-balance text-2xl font-semibold tracking-tight lg:text-3xl">
                {panel.title}
              </h2>
              <p className="max-w-4xl text-sm leading-relaxed text-white/80 lg:text-base">
                {panel.description}
              </p>
            </div>

            <Link
              href={panel.ctaHref}
              className="inline-flex h-9 items-center justify-center rounded-md border border-white/30 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/20"
            >
              {panel.ctaLabel}
            </Link>
          </div>

          <p className="relative mt-6 text-sm text-white/70 italic">
            “{panel.quote}”
          </p>
        </aside>
      </div>
    </div>
  );
}
