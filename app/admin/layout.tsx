import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";

import { AppIntlProvider } from "@/components/app-intl-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { UserLocaleSync } from "@/components/user-locale-sync";
import { UserThemeSync } from "@/components/user-theme-sync";
import { AdminSessionExpiredGate } from "@/components/auth/admin-session-expired-gate";
import { AdminShell } from "@/components/layout/admin-shell";
import { EteyeloUiScope } from "@/components/layout/eteyelo-ui-scope";
import { TemporaryPrivilegeBanner } from "@/components/layout/temporary-privilege-banner";
import { getCachedSession } from "@/lib/auth/get-session-cached";
import { enforceAdminRouteAccess } from "@/lib/auth/enforce-admin-route-access";
import { loadMessages } from "@/lib/i18n";
import { resolvePreferredLocale } from "@/lib/resolve-preferred-locale";
import {
  normalizeUserTheme,
  userThemeStorageKey,
} from "@/lib/user-theme";

/** Zone privée — ne pas indexer. */
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const requestHeaders = await headers();
  // Session mémoïsée par requête : réutilisée par les guards et layouts enfants
  // (chaque résolution déclenche plusieurs requêtes DB via customSession).
  const session = await getCachedSession();

  // Soft-lock (popup) plutôt que /auth/sign-in — l’identité est en sessionStorage.
  if (!session?.user) {
    return (
      <EteyeloUiScope>
        <AdminSessionExpiredGate />
      </EteyeloUiScope>
    );
  }

  const pathname = requestHeaders.get("x-pathname") ?? "/admin";
  const organizationId = pathname.match(/^\/admin\/organizations\/([^/]+)/)?.[1];
  await enforceAdminRouteAccess(pathname);

  const isChangePasswordRoute =
    pathname === "/admin/account/change-password" ||
    pathname.startsWith("/admin/account/change-password/");

  const userId = session.user.id;
  const preferredTheme = normalizeUserTheme(
    (session.user as { theme?: string | null }).theme,
  );
  const preferredLocale = await resolvePreferredLocale(
    (session.user as { locale?: string | null }).locale,
  );
  const messages = await loadMessages(preferredLocale);

  // Design Eteyelo : application connectée uniquement (le site public garde le sien).
  return (
    <EteyeloUiScope>
    <ThemeProvider
      key={userId}
      attribute="class"
      defaultTheme={preferredTheme}
      enableSystem={false}
      storageKey={userThemeStorageKey(userId)}
      disableTransitionOnChange
    >
      <AppIntlProvider
        key={`${userId}-${preferredLocale}`}
        locale={preferredLocale}
        messages={messages}
      >
        <UserThemeSync userId={userId} preferredTheme={preferredTheme} />
        <UserLocaleSync userId={userId} preferredLocale={preferredLocale} />
        {isChangePasswordRoute ? (
          children
        ) : (
          <AdminShell>
            {organizationId ? (
              <TemporaryPrivilegeBanner organizationId={organizationId} />
            ) : null}
            {children}
          </AdminShell>
        )}
      </AppIntlProvider>
    </ThemeProvider>
    </EteyeloUiScope>
  );
}
