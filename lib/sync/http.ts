import "server-only";

import { NextResponse } from "next/server";

export type SyncErrorCode =
  | "unauthorized"
  | "device_unknown"
  | "device_revoked"
  | "forbidden"
  | "bad_request"
  | "payload_too_large"
  | "rate_limited"
  | "cursor_expired"
  | "client_outdated"
  | "branch_mismatch"
  | "schema_mismatch"
  | "not_found"
  | "internal";

export class SyncHttpError extends Error {
  constructor(
    readonly status: number,
    readonly code: SyncErrorCode,
    message?: string,
  ) {
    super(message ?? code);
  }
}

export function syncJson<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, {
    ...init,
    headers: {
      "Cache-Control": "no-store",
      "X-Server-Time": new Date().toISOString(),
      ...(init?.headers ?? {}),
    },
  });
}

/**
 * Curseur de synchro = position (txid, id) dans le journal SyncChange,
 * sérialisé « <txid>.<id> ». Opaque pour le client.
 */
export type SyncCursor = { txid: bigint; id: bigint };

export const MAX_BIGINT = BigInt("9223372036854775807");

export function cursorToString(cursor: SyncCursor) {
  return `${cursor.txid.toString()}.${cursor.id.toString()}`;
}

export function parseCursor(raw: string | null): SyncCursor {
  const match = raw?.match(/^(\d{1,19})\.(\d{1,19})$/);
  if (!match) {
    throw new SyncHttpError(
      400,
      "bad_request",
      "Curseur manquant ou invalide : lancez un bootstrap.",
    );
  }
  const txid = BigInt(match[1]);
  const id = BigInt(match[2]);
  if (txid > MAX_BIGINT || id > MAX_BIGINT) {
    throw new SyncHttpError(400, "bad_request", "Curseur invalide.");
  }
  return { txid, id };
}

export async function withSyncErrors(fn: () => Promise<Response>) {
  try {
    return await fn();
  } catch (error) {
    if (error instanceof SyncHttpError) {
      return syncJson(
        { ok: false, code: error.code, error: error.message },
        { status: error.status },
      );
    }
    console.error("[sync] erreur interne", error);
    return syncJson(
      { ok: false, code: "internal", error: "Erreur interne." },
      { status: 500 },
    );
  }
}
