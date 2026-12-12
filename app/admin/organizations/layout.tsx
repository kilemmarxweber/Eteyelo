import { getCachedSession } from "@/lib/auth/get-session-cached";
import { safeInternalCallbackUrl } from "@/lib/auth/safe-callback-url";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getCachedSession();

  if (!session) {
    // Lien direct (email, live partagé…) : revenir à la page après connexion.
    // `x-pathname` est posé par proxy.ts sur toutes les routes /admin.
    const path = safeInternalCallbackUrl((await headers()).get("x-pathname"));
    redirect(
      path
        ? `/auth/sign-in?callbackUrl=${encodeURIComponent(path)}`
        : "/auth/sign-in",
    );
  }
  return <>{children}</>;
}
