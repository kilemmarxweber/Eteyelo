import { getCachedSession } from "@/lib/auth/get-session-cached";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getCachedSession();

  if (!session) redirect("/auth/sign-in");
  return <>{children}</>;
}
