"use client";

import {
  BarChart3,
  ChevronDown,
  GraduationCap,
  LogIn,
  Menu,
  School,
  Search,
  UserPlus,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { KlambocoreLogoMark } from "@/components/brand/klambocore-logo-mark";
import { Button } from "@/components/site-ui/button";
import { Input } from "@/components/site-ui/input";
// Design Eteyelo pour les appels de connexion uniquement.
import { Button as AppButton } from "@/components/ui/button";
import { UserNav } from "@/components/user-nav";
import { authClient } from "@/lib/auth-client";

const SIGN_IN_HREF = "/auth/sign-in";

const serviceMenuItems = [
  {
    label: "Gestion scolaire",
    href: "/#services",
    description: "Classes, notes, présences et administration.",
    icon: School,
  },
  {
    label: "Établissements",
    href: "/etablissements",
    description: "Écoles, instituts, universités et leurs filières.",
    icon: GraduationCap,
  },
  {
    label: "Résultats",
    href: "/resultats",
    description: "Bulletins, classements et performances.",
    icon: BarChart3,
  },
  {
    label: "Inscription école",
    href: "/inscription-ecole",
    description: "Ajoutez votre établissement sur Klambocore.",
    icon: UserPlus,
  },
];

const navLinks = [
  ["Établissements", "/etablissements"],
  ["Résultats", "/resultats"],
  ["Support", "/support"],
  ["Contact", "/contact"],
] as const;

/** Recherche d'établissement : envoie vers /etablissements?q=… */
function SiteSearch({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <form action="/etablissements" method="get" role="search" className={className}>
      <label htmlFor={compact ? "site-search-mobile" : "site-search"} className="sr-only">
        Rechercher un établissement
      </label>
      <div className="relative">
        <Search
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-950/60"
        />
        <Input
          id={compact ? "site-search-mobile" : "site-search"}
          name="q"
          type="search"
          autoComplete="off"
          className="rounded-full border-blue-100 bg-blue-50/70 pl-10 text-blue-950 placeholder:text-blue-950/45 focus-visible:ring-blue-950"
          placeholder={
            compact ? "Rechercher une école…" : "Rechercher une école, une ville…"
          }
        />
      </div>
    </form>
  );
}

export function HomeNavbar() {
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const pathname = usePathname();

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileServicesOpen(false);
  };

  // Ferme le menu mobile à chaque navigation et sur Échap.
  useEffect(() => {
    setOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      setMobileServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    !href.includes("#") && pathname?.startsWith(href);

  const mobileLinkClass =
    "block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700";

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link
          href="/"
          onClick={closeMobileMenu}
          aria-label="Klambocore — accueil"
          className="flex min-w-0 flex-1 items-center gap-2.5 lg:flex-none"
        >
          <KlambocoreLogoMark priority />
          <span className="truncate text-xl font-black text-blue-700">
            Klambocore
          </span>
        </Link>

        <SiteSearch className="hidden flex-1 xl:block" />

        <nav
          aria-label="Navigation principale"
          className="hidden flex-1 items-center justify-end gap-5 text-sm font-medium text-slate-600 lg:flex xl:flex-none"
        >
          <div className="group relative -my-3 py-3 after:absolute after:left-0 after:top-full after:h-4 after:w-full after:content-['']">
            <button
              type="button"
              aria-haspopup="true"
              className="flex items-center gap-1 rounded-full px-1 py-2 transition hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-950"
            >
              Services
              <ChevronDown className="h-4 w-4 transition duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
            </button>

            <div className="invisible absolute left-1/2 top-[calc(100%-0.25rem)] z-50 w-[26rem] -translate-x-1/2 translate-y-3 rounded-3xl border border-blue-100 bg-white p-3 opacity-0 shadow-2xl shadow-blue-950/10 transition duration-200 group-hover:visible group-hover:translate-y-1 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-1 group-focus-within:opacity-100">
              <div className="grid gap-2">
                {serviceMenuItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-start gap-3 rounded-2xl p-3 transition hover:bg-blue-50 focus-visible:bg-blue-50 focus-visible:outline-none"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-950 text-white">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-black text-blue-950">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-slate-500">
                        {item.description}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {navLinks.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className="relative transition hover:text-blue-600 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full aria-[current=page]:text-blue-700 aria-[current=page]:after:w-full"
            >
              {label}
            </Link>
          ))}
        </nav>

        {session?.user ? (
          <UserNav />
        ) : (
          <AppButton
            asChild
            className="eteyelo-ui shrink-0 font-sans"
            aria-busy={isPending || undefined}
          >
            <Link href={SIGN_IN_HREF}>
              <LogIn className="size-4" />
              <span>Se connecter</span>
            </Link>
          </AppButton>
        )}

        <button
          type="button"
          onClick={() => {
            setOpen((value) => !value);
            setMobileServicesOpen(false);
          }}
          className="rounded-xl border border-blue-100 p-2 text-blue-950 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-950 lg:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="home-mobile-menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          id="home-mobile-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-blue-100 bg-white shadow-lg shadow-blue-950/5 lg:hidden"
        >
          <div className="mx-auto max-w-7xl space-y-2 px-4 py-4 sm:px-6">
            <SiteSearch compact className="pb-2 xl:hidden" />

            <nav aria-label="Navigation mobile" className="grid gap-1">
              {navLinks.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  onClick={closeMobileMenu}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`${mobileLinkClass} aria-[current=page]:bg-blue-50 aria-[current=page]:text-blue-700`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="rounded-2xl bg-blue-50 p-3">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((value) => !value)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between rounded-xl px-2 py-2 text-left text-sm font-black text-blue-950 transition hover:bg-white"
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-2 grid gap-2">
                  {serviceMenuItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="flex items-center gap-3 rounded-xl bg-white p-3 text-sm transition hover:bg-blue-100"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-950 text-white">
                        <item.icon className="h-4 w-4" />
                      </span>
                      <span className="font-semibold text-blue-950">
                        {item.label}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Button
              asChild
              className="w-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 font-semibold text-white shadow-[0_0_20px_rgba(59,130,246,.35)] hover:opacity-95"
            >
              <Link href="/inscription-ecole" onClick={closeMobileMenu}>
                ⚡ Inscrire une école
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
