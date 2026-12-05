import { redirect } from "next/navigation";

import { isNodeMode } from "@/lib/node/config";
import { nodeNeedsSetup } from "@/lib/node/setup";

import AccueilPage from "./accueil/page";

export const dynamic = "force-dynamic";

/** Sur un serveur local, pas de site public : installation puis connexion. */
export default async function HomePage() {
  if (isNodeMode()) redirect((await nodeNeedsSetup()) ? "/setup" : "/auth/sign-in");
  return AccueilPage();
}
