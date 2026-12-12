"use client";

import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { Toaster as Sonner, type ToasterProps } from "sonner";

import { useIsMobileLayout } from "@/hooks/use-is-mobile-layout";

/** Durée d'affichage ; la barre de temps restant (app/toast.css) la suit. */
const TOAST_DURATION_MS = 5000;

/*
 * Icônes : rond plein de la couleur du type (CSS) + symbole tracé.
 * `pathLength=1` permet l'animation de tracé (stroke-dashoffset 1 → 0).
 */
const glyphProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function SuccessIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        className="app-toast-glyph"
        pathLength={1}
        d="M6.5 12.5l3.6 3.6L17.5 8.5"
        {...glyphProps}
      />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        className="app-toast-glyph"
        pathLength={1}
        d="M8 8l8 8M16 8l-8 8"
        {...glyphProps}
      />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        className="app-toast-glyph"
        pathLength={1}
        d="M12 6.5v7"
        {...glyphProps}
      />
      <circle className="app-toast-dot" cx="12" cy="17.6" r="1.5" fill="currentColor" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle className="app-toast-dot" cx="12" cy="6.9" r="1.5" fill="currentColor" />
      <path
        className="app-toast-glyph"
        pathLength={1}
        d="M12 11v6.5"
        {...glyphProps}
      />
    </svg>
  );
}

function LoadingIcon() {
  return (
    <svg className="app-toast-spinner" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.6" />
      <path d="M20 12a8 8 0 0 0-8-8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 7l10 10M17 7L7 17"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Notifications de l'app (Sonner, rendu maison dans app/toast.css).
 * - Ordinateur : en bas à droite (zone libre, hors des actions de page).
 * - Téléphone : en haut, comme les notifications natives iOS / Android
 *   (le bas est pris par la barre de navigation et le clavier).
 */
const Toaster = ({ toastOptions, ...props }: ToasterProps) => {
  const isMobile = useIsMobileLayout();
  const tCommon = useTranslations("common");

  return (
    <Sonner
      theme="light"
      position={isMobile ? "top-center" : "bottom-right"}
      offset={20}
      mobileOffset={{
        top: "calc(env(safe-area-inset-top, 0px) + 10px)",
        left: 10,
        right: 10,
      }}
      gap={10}
      visibleToasts={4}
      duration={TOAST_DURATION_MS}
      closeButton
      className="app-toaster"
      style={{ "--width": "384px" } as CSSProperties}
      icons={{
        success: <SuccessIcon />,
        error: <ErrorIcon />,
        warning: <WarningIcon />,
        info: <InfoIcon />,
        loading: <LoadingIcon />,
        close: <CloseIcon />,
      }}
      toastOptions={{
        unstyled: true,
        closeButtonAriaLabel: tCommon("close"),
        ...toastOptions,
        style: {
          "--toast-duration": `${TOAST_DURATION_MS}ms`,
          ...toastOptions?.style,
        } as CSSProperties,
        classNames: {
          toast: "app-toast",
          icon: "app-toast-icon",
          content: "app-toast-content",
          title: "app-toast-title",
          description: "app-toast-description",
          closeButton: "app-toast-close",
          actionButton: "app-toast-action",
          cancelButton: "app-toast-cancel",
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  );
};

export { toast } from "sonner";
export { Toaster };
