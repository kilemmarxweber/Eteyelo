import "server-only";

import { NextResponse } from "next/server";

import { OnlineLiveError } from "@/lib/online-live/service";

/** Réponse JSON d'erreur ; laisse passer redirect() / notFound() de Next. */
export function onlineLiveErrorResponse(error: unknown) {
  const digest = (error as { digest?: unknown })?.digest;
  if (typeof digest === "string" && digest.startsWith("NEXT_")) throw error;
  if (error instanceof OnlineLiveError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  console.error("[online-live]", error);
  return NextResponse.json(
    { error: "Erreur inattendue sur le live." },
    { status: 500 },
  );
}
