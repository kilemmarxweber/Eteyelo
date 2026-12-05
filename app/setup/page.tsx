import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { defaultUpstreamUrl, isNodeMode } from "@/lib/node/config";
import { getNodeSetupState } from "@/lib/node/setup";

import { SetupClient } from "./setup-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Premier lancement — serveur local" },
  robots: { index: false, follow: false },
};

export default async function NodeSetupPage() {
  if (!isNodeMode()) notFound();
  const state = await getNodeSetupState();
  if (state.phase === "ready") redirect("/auth/sign-in");
  return <SetupClient initialState={state} defaultUpstream={defaultUpstreamUrl()} />;
}
