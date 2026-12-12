"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { IconChevronsLeft, IconMenu2, IconX } from "@tabler/icons-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useAppRouter as useRouter } from "@/hooks/use-app-router";

import { Layout, LayoutHeader } from "./custom/layout";
import { Button } from "./custom/button";
import Nav from "./nav";
import { cn, getBranchImage, normalizeImageSrc } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";
import { buildStaticSideLinks } from "@/lib/sidebar-menu";
import { SIDEBAR_HREF_BRANCH_AREA } from "@/lib/auth/branch-area-permissions";
import { getBranchCycles, type Cycle } from "@/lib/cycle";
import { getBranchNameAction } from "@/app/admin/organizations/[organizationId]/branches/(no-layout)/branche.action";
import { getSidebarPermissionFlagsAction } from "@/lib/auth/sidebar-permission-flags.action";
import { NotificationBell } from "@/components/notification-bell";
import { MessagingLauncherButton } from "@/components/messaging/messaging-launcher-button";
import { AttendanceKioskLink } from "@/components/attendance-kiosk-link";
import { OwnerBranchesLink } from "@/components/owner-branches-link";
import { Search } from "@/components/search";
import { ThemeToggle } from "@/src/theme/ThemeToggle";
import cmj from "@/public/cmj.jpg";
import type { SideLink } from "@/src/data/sidelinks";

interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  isCollapsed: boolean;
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Sidebar({
  className,
  isCollapsed,
  setIsCollapsed,
}: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const organizationIdFromPath = pathname.match(
    /^\/admin\/organizations\/([^/]+)/,
  )?.[1];
  const branchIdFromPath = pathname.match(/\/branches\/([^/]+)/)?.[1];
  const [navOpened, setNavOpened] = useState(false);
  const [branchName, setBranchName] = useState<string | null>(null);
  const [branchLogo, setBranchLogo] = useState<string | null>(null);
  const [branchType, setBranchType] = useState<unknown>(undefined);
  const [branchCycles, setBranchCycles] = useState<Cycle[] | undefined>(
    undefined,
  );
  const [branchLoaded, setBranchLoaded] = useState(false);
  /** false tant que la matrice DAC n'a pas répondu (évite un flash faux). */
  const [dacReady, setDacReady] = useState(false);
  const [dacStrictMenu, setDacStrictMenu] = useState(false);
  // Masquer les menus DAC jusqu'à la réponse serveur : ils ne doivent jamais
  // apparaître brièvement avant l'application du privilège « Voir ».
  const [hideHrefs, setHideHrefs] = useState<string[]>(
    Object.keys(SIDEBAR_HREF_BRANCH_AREA),
  );
  /** Évite un mismatch d’hydratation : useSession() peut différer SSR vs 1er paint client,
   * ce qui change le nombre de Collapsible/DropdownMenu (useId) avant UserNav. */
  const [menuReady, setMenuReady] = useState(false);
  const { data: session } = authClient.useSession();
  const tNav = useTranslations("nav");

  useEffect(() => {
    setMenuReady(true);
  }, []);

  useEffect(() => {
    if (!menuReady || !session?.user?.id) {
      setDacReady(false);
      setDacStrictMenu(false);
      setHideHrefs(Object.keys(SIDEBAR_HREF_BRANCH_AREA));
      return;
    }

    const organizationId =
      organizationIdFromPath ??
      session.organization?.id ??
      session.session?.activeOrganizationId ??
      null;
    const branchId =
      branchIdFromPath ??
      session.branch?.id ??
      session.session?.activeBranchId ??
      null;

    if (!organizationId) {
      setDacReady(false);
      setDacStrictMenu(false);
      setHideHrefs(Object.keys(SIDEBAR_HREF_BRANCH_AREA));
      return;
    }

    let ignore = false;

    const loadFlags = () => {
      void getSidebarPermissionFlagsAction({ organizationId, branchId })
        .then((flags) => {
          if (ignore) return;
          setHideHrefs(flags.hideHrefs);
          setDacStrictMenu(flags.dacStrictMenu);
          setDacReady(true);
        })
        .catch(() => {
          if (ignore) return;
          setHideHrefs(Object.keys(SIDEBAR_HREF_BRANCH_AREA));
          setDacStrictMenu(false);
          setDacReady(true);
        });
    };

    loadFlags();
    const interval = setInterval(loadFlags, 10000);
    const onFocus = () => loadFlags();
    const onVisibility = () => {
      if (document.visibilityState === "visible") loadFlags();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      ignore = true;
      clearInterval(interval);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [
    menuReady,
    session?.user?.id,
    session?.organization?.id,
    session?.session?.activeOrganizationId,
    session?.session?.activeBranchId,
    session?.branchMemberRole,
    organizationIdFromPath,
    branchIdFromPath,
    pathname,
  ]);

  const sessionForLinks = menuReady ? session : null;
  const rawLinks = buildStaticSideLinks(
    sessionForLinks,
    pathname,
    menuReady ? branchType : undefined,
    menuReady ? (branchCycles ?? branchType) : undefined,
    {
      hideHrefs,
      dacReady,
      dacStrictMenu,
    },
  );
  const links = useMemo(() => {
    const translate = (items: SideLink[]): SideLink[] =>
      items.map((item) => ({
        ...item,
        title: tNav(item.title as never),
        sub: item.sub ? translate(item.sub) : undefined,
      }));
    return translate(rawLinks);
  }, [rawLinks, tNav]);
  const branchId = pathname.match(
    /^\/admin\/organizations\/[^/]+\/branches\/([^/]+)/,
  )?.[1];
  const previousBranchId = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!branchId) {
      previousBranchId.current = undefined;
      setBranchName(null);
      setBranchLogo(null);
      setBranchType(undefined);
      setBranchCycles(undefined);
      setBranchLoaded(true);
      return;
    }

    let ignore = false;
    const switchedBranch = previousBranchId.current !== branchId;
    previousBranchId.current = branchId;
    if (switchedBranch) setBranchLoaded(false);

    getBranchNameAction(branchId)
      .then((branch) => {
        if (ignore) return;
        const images = getBranchImage(branch?.image);
        setBranchLogo(images.logo ?? null);
        setBranchName(branch?.name ?? null);
        setBranchType(branch?.typebranch);
        setBranchCycles(branch ? getBranchCycles(branch) : undefined);
        setBranchLoaded(true);
      })
      .catch(() => {
        if (ignore) return;
        setBranchName(null);
        setBranchLogo(null);
        setBranchType(undefined);
        setBranchCycles(undefined);
        setBranchLoaded(true);
      });

    return () => {
      ignore = true;
    };
  }, [branchId, pathname]);

  useEffect(() => {
    setNavOpened(false);
  }, [pathname]);

  useEffect(() => {
    if (!navOpened) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [navOpened]);

  const isBackButtonPage =
    /^\/admin\/student\/[^/]+$/.test(pathname) ||
    /^\/admin\/results\/[^/]+$/.test(pathname) ||
    /^\/admin\/ficheCentrales\/[^/]+$/.test(pathname);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 border-b bg-background/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/90 md:hidden">
        <LayoutHeader className="min-h-16 items-center gap-1.5 px-2 py-2 sm:gap-2 sm:px-3">
          <div
            className={cn(
              "flex shrink-0 flex-col items-center",
              isCollapsed ? "w-full" : "w-[4.5rem]",
            )}
          >
            <Image
              src={
                branchLoaded && branchLogo
                  ? normalizeImageSrc(branchLogo)
                  : cmj
              }
              alt={branchName ?? "Logo établissement"}
              width={120}
              height={120}
              priority
              className="w-9 shrink-0 object-contain"
            />
            {branchName && !isCollapsed && (
              <span className="mt-0.5 line-clamp-2 w-full px-0.5 text-center text-[10px] font-medium leading-tight text-muted-foreground">
                {branchName}
              </span>
            )}
          </div>

          <Search className="min-w-0 flex-1" />

          <div className="flex shrink-0 items-center gap-0.5">
            <ThemeToggle />
            <OwnerBranchesLink className="px-2" />
            <AttendanceKioskLink />
            <MessagingLauncherButton />
            <NotificationBell />
            <Button
              variant="ghost"
              size="icon"
              aria-label={navOpened ? "Fermer le menu" : "Ouvrir le menu"}
              aria-controls="sidebar-menu"
              aria-expanded={navOpened}
              onClick={() => setNavOpened((prev) => !prev)}
            >
              {navOpened ? <IconX /> : <IconMenu2 />}
            </Button>
          </div>
        </LayoutHeader>
      </div>

      {navOpened ? (
        <div
          id="sidebar-menu"
          className="fixed inset-x-0 top-20 bottom-[76px] z-40 overflow-y-auto border-b bg-sidebar text-sidebar-foreground md:hidden"
        >
          <Nav
            className="min-h-0 flex-1 border-b"
            closeNav={() => setNavOpened(false)}
            isCollapsed={isCollapsed}
            links={links}
            mobileNavOpen={navOpened}
          />
        </div>
      ) : null}

      <aside
        className={cn(
          "fixed bottom-0 left-0 top-0 z-40 hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:block md:h-svh",
          isCollapsed ? "md:w-14" : "md:w-52",
          className,
        )}
      >
        <Layout className="h-full">
          <LayoutHeader className="sticky top-0 z-10 min-h-14 flex-col items-center gap-1 border-b border-sidebar-border bg-sidebar px-4 py-3">
            <div
              className={cn(
                "flex w-full flex-col items-center",
                isCollapsed ? "w-full" : "gap-1",
              )}
            >
              <Image
                src={
                  branchLoaded && branchLogo
                    ? normalizeImageSrc(branchLogo)
                    : cmj
                }
                alt={branchName ?? "Logo établissement"}
                width={120}
                height={120}
                priority
                className={cn(
                  "rounded-lg bg-card object-contain p-1 shadow-sm transition-all duration-300",
                  isCollapsed ? "w-full" : "w-12 shrink-0",
                )}
              />
              {branchName && !isCollapsed && (
                <span className="line-clamp-3 w-full px-1 text-center text-xs font-semibold leading-tight text-white/90">
                  {branchName}
                </span>
              )}
            </div>
          </LayoutHeader>

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <Nav
              className="min-h-0 flex-1 overflow-y-auto border-b md:border-none"
              closeNav={() => setNavOpened(false)}
              isCollapsed={isCollapsed}
              links={links}
              mobileNavOpen={false}
            />
          </div>

          <Button
            onClick={() => {
              if (isBackButtonPage) {
                router.back();
                return;
              }

              setIsCollapsed((prev) => !prev);
            }}
            size="icon"
            variant="outline"
            className="absolute -right-5 top-1/2 hidden rounded-full md:inline-flex"
          >
            {isBackButtonPage ? (
              <IconChevronsLeft stroke={1.5} className="h-5 w-5" />
            ) : (
              <IconChevronsLeft
                stroke={1.5}
                className={cn("h-5 w-5", isCollapsed && "rotate-180")}
              />
            )}
          </Button>
        </Layout>
      </aside>
    </>
  );
}
