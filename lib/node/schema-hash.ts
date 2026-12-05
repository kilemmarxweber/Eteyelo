import { createHash } from "node:crypto";

/** Empreinte de la liste ordonnée des migrations appliquées (VPS et nœud doivent coïncider). */
export function schemaHashOf(migrations: string[]) {
  return createHash("sha256").update(migrations.join("\n")).digest("hex");
}
