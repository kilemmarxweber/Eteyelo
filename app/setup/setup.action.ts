"use server";

import { z } from "zod";

import { isNodeMode } from "@/lib/node/config";
import { getNodeSetupState, pairAndImport, startImport, type PairResponse } from "@/lib/node/setup";

const pairSchema = z.object({
  upstream: z.string().trim().min(1).max(300),
  email: z.string().trim().min(3).max(200),
  password: z.string().min(1).max(500),
  organizationId: z.string().min(1).max(64).optional(),
  label: z.string().trim().max(100).optional(),
});

/** État du premier lancement (sondé par la page pendant l'import). */
export async function nodeSetupStateAction() {
  if (!isNodeMode()) return { phase: "disabled" as const };
  return getNodeSetupState();
}

export async function pairNodeAction(input: z.input<typeof pairSchema>): Promise<PairResponse> {
  if (!isNodeMode()) return { ok: false, message: "Cette instance n'est pas un serveur local." };
  const parsed = pairSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "Champs invalides." };
  return pairAndImport(parsed.data);
}

/** Reprend un import interrompu (coupure réseau, redémarrage). */
export async function resumeImportAction() {
  if (!isNodeMode()) return { ok: false as const };
  const state = await getNodeSetupState();
  if (state.phase !== "failed" && state.phase !== "importing") return { ok: false as const };
  startImport();
  return { ok: true as const };
}
