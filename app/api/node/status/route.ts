import { NextResponse } from "next/server";

import { isNodeMode } from "@/lib/node/config";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

/** Serveur local : état de la synchronisation avec le serveur central (pour l'indicateur). */
export async function GET() {
  if (!isNodeMode()) return NextResponse.json({ ok: false }, { status: 404 });
  const rows = await prisma.syncMeta.findMany({ where: { key: { in: ["node.sync", "node.state"] } } });
  const read = (key: string) => {
    const raw = rows.find((r) => r.key === key)?.value;
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };
  const state = read("node.state") as { phase?: string } | null;
  return NextResponse.json(
    { ok: true, phase: state?.phase ?? "unpaired", sync: read("node.sync") },
    { headers: { "Cache-Control": "no-store" } },
  );
}
