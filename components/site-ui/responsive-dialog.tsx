"use client";

// Copie pour le site public (design d'origine). Le design de l'espace
// organisation est dans components/ui.

import * as React from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/site-ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

interface ResponsiveDialogContextValue {
  isMobile: boolean;
}

const ResponsiveDialogContext =
  React.createContext<ResponsiveDialogContextValue>({ isMobile: false });

function ResponsiveDialogContextProvider({
  isMobile,
  children,
}: {
  isMobile: boolean;
  children: React.ReactNode;
}) {
  return (
    <ResponsiveDialogContext.Provider value={{ isMobile }}>
      {children}
    </ResponsiveDialogContext.Provider>
  );
}

interface ResponsiveDialogProps {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function ResponsiveDialog({
  children,
  open,
  onOpenChange,
}: ResponsiveDialogProps) {
  const isMobile = useIsMobile();

  // Attendre le media query pour ne pas monter Dialog puis Drawer à l’ouverture.
  if (isMobile === undefined) {
    return null;
  }

  if (isMobile) {
    return (
      <ResponsiveDialogContextProvider isMobile>
        <Drawer open={open} onOpenChange={onOpenChange}>
          {children}
        </Drawer>
      </ResponsiveDialogContextProvider>
    );
  }

  return (
    <ResponsiveDialogContextProvider isMobile={false}>
      <Dialog open={open} onOpenChange={onOpenChange}>
        {children}
      </Dialog>
    </ResponsiveDialogContextProvider>
  );
}

interface ResponsiveDialogTriggerProps {
  children: React.ReactNode;
}

/** Sur desktop (Base UI Dialog), le seul enfant est passé comme `render` du trigger. */
export function ResponsiveDialogTrigger({
  children,
}: ResponsiveDialogTriggerProps) {
  const { isMobile } = React.useContext(ResponsiveDialogContext);
  const child = React.Children.only(children) as React.ReactElement;

  if (isMobile) {
    return <DrawerTrigger asChild>{child}</DrawerTrigger>;
  }

  return <DialogTrigger asChild>{child}</DialogTrigger>;
}

interface ResponsiveDialogContentProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export function ResponsiveDialogContent({
  children,
  className,
  size = "md",
}: ResponsiveDialogContentProps) {
  const { isMobile } = React.useContext(ResponsiveDialogContext);

  if (isMobile) {
    const lockInnerScroll = className?.includes("overflow-hidden");
    return (
      <DrawerContent
        className={cn(
          "max-h-[94dvh] min-h-0",
          size === "full" && "h-[96dvh] max-h-[96dvh]",
          className,
        )}
      >
        <div
          className={cn(
            "flex min-h-0 flex-1 flex-col",
            lockInnerScroll
              ? "overflow-hidden"
              : "overflow-y-auto overscroll-contain",
          )}
        >
          {children}
        </div>
      </DrawerContent>
    );
  }

  return (
    <DialogContent size={size} className={className}>
      {children}
    </DialogContent>
  );
}

interface ResponsiveDialogHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function ResponsiveDialogHeader({
  children,
  className,
}: ResponsiveDialogHeaderProps) {
  const { isMobile } = React.useContext(ResponsiveDialogContext);

  if (isMobile) {
    return <DrawerHeader className={className}>{children}</DrawerHeader>;
  }

  return <DialogHeader className={className}>{children}</DialogHeader>;
}

interface ResponsiveDialogTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function ResponsiveDialogTitle({
  children,
  className,
}: ResponsiveDialogTitleProps) {
  const { isMobile } = React.useContext(ResponsiveDialogContext);

  if (isMobile) {
    return <DrawerTitle className={className}>{children}</DrawerTitle>;
  }

  return <DialogTitle className={className}>{children}</DialogTitle>;
}

interface ResponsiveDialogDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export function ResponsiveDialogDescription({
  children,
  className,
}: ResponsiveDialogDescriptionProps) {
  const { isMobile } = React.useContext(ResponsiveDialogContext);

  if (isMobile) {
    return (
      <DrawerDescription className={className}>{children}</DrawerDescription>
    );
  }

  return (
    <DialogDescription className={className}>{children}</DialogDescription>
  );
}

interface ResponsiveDialogFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function ResponsiveDialogFooter({
  children,
  className,
}: ResponsiveDialogFooterProps) {
  const { isMobile } = React.useContext(ResponsiveDialogContext);

  if (isMobile) {
    return <DrawerFooter className={className}>{children}</DrawerFooter>;
  }

  return <DialogFooter className={className}>{children}</DialogFooter>;
}

interface ResponsiveDialogCloseProps {
  children: React.ReactNode;
}

export function ResponsiveDialogClose({
  children,
}: ResponsiveDialogCloseProps) {
  const { isMobile } = React.useContext(ResponsiveDialogContext);
  const child = React.Children.only(children) as React.ReactElement;

  if (isMobile) {
    return <DrawerClose asChild>{child}</DrawerClose>;
  }

  return <DialogClose asChild>{child}</DialogClose>;
}
