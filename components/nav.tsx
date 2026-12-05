"use client";

import { IconChevronDown, IconLayoutDashboard } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { buttonVariants } from "./custom/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { TooltipProvider } from "./ui/tooltip";
import { cn } from "@/lib/utils";
import useCheckActiveNav, { isPathActive } from "@/src/hooks/use-check-active-nav";
import { SideLink } from "@/src/data/sidelinks";
import { iconMap } from "@/lib/menu-mapper";

function resolveIcon(icon: unknown) {
  if (!icon) return IconLayoutDashboard;
  if (typeof icon === "string") return iconMap[icon] ?? IconLayoutDashboard;
  return icon;
}

interface NavProps extends React.HTMLAttributes<HTMLDivElement> {
  isCollapsed: boolean;
  links: SideLink[];
  closeNav: () => void;
  mobileNavOpen?: boolean;
}

export default function Nav({
  links,
  isCollapsed,
  className,
  closeNav,
  mobileNavOpen = true,
}: NavProps) {
  const pathname = usePathname();
  const { checkActiveNav } = useCheckActiveNav();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const activeParentTitle = useMemo(() => {
    let bestTitle: string | null = null;
    let bestLength = -1;

    for (const link of links) {
      for (const sub of link.sub ?? []) {
        if (!isPathActive(pathname, sub.href)) continue;
        const length = sub.href.replace(/\/$/, "").length;
        if (length > bestLength) {
          bestLength = length;
          bestTitle = link.title;
        }
      }
    }

    return bestTitle;
  }, [links, pathname]);

  useEffect(() => {
    setOpenMenu(activeParentTitle);
  }, [pathname, activeParentTitle]);

  useEffect(() => {
    if (!mobileNavOpen) {
      setOpenMenu(activeParentTitle);
    }
  }, [mobileNavOpen, activeParentTitle]);

  return (
    <div
      data-collapsed={isCollapsed}
      className={cn(
        "group overflow-x-hidden bg-sidebar px-2 py-2 text-sidebar-foreground transition-all md:border-none",
        className,
      )}
    >
      <TooltipProvider delayDuration={0}>
        <nav
          className={cn(
            "grid gap-1",
            isCollapsed && "items-center justify-center",
          )}
        >
          {links.map((link) => {
            const key = `${link.title}-${link.href}`;
            const Icon = resolveIcon(link.icon);
            const hasChildren = (link.sub?.length ?? 0) > 0;

            if (hasChildren) {
              return (
                <NavLinkDropdown
                  key={key}
                  title={link.title}
                  icon={Icon}
                  sub={link.sub}
                  closeNav={closeNav}
                  checkActiveNav={checkActiveNav}
                  openMenu={openMenu}
                  onOpenChange={setOpenMenu}
                  isCollapsed={isCollapsed}
                />
              );
            }

            return (
              <NavLink
                key={key}
                title={link.title}
                icon={Icon}
                href={link.href}
                closeNav={closeNav}
                isCollapsed={isCollapsed}
                isActive={checkActiveNav(link.href)}
              />
            );
          })}
        </nav>
      </TooltipProvider>
    </div>
  );
}

function NavLink({
  title,
  icon: Icon,
  label,
  href,
  closeNav,
  isCollapsed,
  isActive,
}: {
  title: string;
  icon: React.ComponentType<{ size?: number }>;
  label?: string;
  href: string;
  closeNav: () => void;
  isCollapsed: boolean;
  isActive: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={() => {
        closeNav();
      }}
    >
      <div
        className={cn(
          buttonVariants({
            variant: isActive ? "secondary" : "ghost",
            size: "sm",
          }),
          "h-10 w-full justify-start rounded-md px-3 text-sm font-medium text-sidebar-foreground/85 shadow-none hover:bg-card/10 hover:text-white",
          isActive &&
            "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
          isCollapsed && "justify-center px-2",
        )}
      >
        <Icon size={18} />
        {!isCollapsed && <span className="ml-2 truncate">{title}</span>}
        {!isCollapsed && label && (
          <div className="ml-auto rounded-full bg-sidebar-primary px-1.5 text-[0.625rem] text-sidebar-primary-foreground">
            {label}
          </div>
        )}
      </div>
    </Link>
  );
}

function NavLinkDropdown({
  title,
  icon: Icon,
  sub,
  closeNav,
  checkActiveNav,
  openMenu,
  onOpenChange,
  isCollapsed,
}: {
  title: string;
  icon: React.ComponentType<{ size?: number }>;
  sub?: SideLink[];
  closeNav: () => void;
  checkActiveNav: (href: string) => boolean;
  openMenu: string | null;
  onOpenChange: (title: string | null) => void;
  isCollapsed: boolean;
}) {
  const isOpen = openMenu === title;
  const isChildActive = sub?.some((item) => checkActiveNav(item.href)) ?? false;

  if (isCollapsed) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className={cn(
              buttonVariants({
                variant: isChildActive ? "secondary" : "ghost",
                size: "sm",
              }),
              "h-10 w-full justify-start rounded-md px-3 text-sm font-medium text-sidebar-foreground/85 shadow-none hover:bg-card/10 hover:text-white",
              "justify-center px-2",
              isChildActive && "bg-card/12 text-white",
            )}
            aria-label={title}
          >
            <Icon size={18} />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" align="start" className="min-w-44">
          {sub?.map((sublink) => {
            const SubIcon = resolveIcon(sublink.icon);
            const isActive = checkActiveNav(sublink.href);

            return (
              <DropdownMenuItem key={sublink.title} asChild>
                <Link
                  href={sublink.href}
                  className={cn(
                    "flex w-full items-center gap-2",
                    isActive && "bg-accent text-accent-foreground",
                  )}
                  onClick={() => closeNav()}
                >
                  <SubIcon size={16} />
                  <span>{sublink.title}</span>
                </Link>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={(nextOpen) => onOpenChange(nextOpen ? title : null)}
    >
      <CollapsibleTrigger
        type="button"
        className={cn(
          buttonVariants({
            variant: isOpen || isChildActive ? "secondary" : "ghost",
            size: "sm",
          }),
          "h-10 w-full justify-start rounded-md px-3 text-sm font-medium text-sidebar-foreground/85 shadow-none hover:bg-card/10 hover:text-white",
          "group",
          (isOpen || isChildActive) && "bg-card/10 text-white",
        )}
      >
        <Icon size={18} />
        <span className="ml-2">{title}</span>
        <span
          className={cn(
            "ml-auto transition-transform",
            isOpen && "rotate-180",
          )}
        >
          <IconChevronDown stroke={1} />
        </span>
      </CollapsibleTrigger>

      <CollapsibleContent>
        <ul>
          {sub?.map((sublink) => {
            const SubIcon = resolveIcon(sublink.icon);
            const isActive = checkActiveNav(sublink.href);

            return (
              <li key={sublink.title} className="my-0.5 ml-5 border-l border-sidebar-border pl-2">
                <NavLink
                  title={sublink.title}
                  icon={SubIcon}
                  href={sublink.href}
                  closeNav={closeNav}
                  isCollapsed={false}
                  isActive={isActive}
                />
              </li>
            );
          })}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
