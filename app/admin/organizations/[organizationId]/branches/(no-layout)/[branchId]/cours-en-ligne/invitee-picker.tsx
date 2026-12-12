"use client";

import { useEffect, useMemo, useState } from "react";
import {
  IconMail,
  IconMessageCircle,
  IconSearch,
  IconX,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { guestRolesForKind } from "@/lib/online-live/guest-policy";
import {
  ONLINE_LIVE_GUEST_ROLE_LABEL,
  type OnlineLiveGuestRoleValue,
  type OnlineLiveInvitee,
  type OnlineLiveKindValue,
} from "@/lib/online-live/types";

type Result = { items: OnlineLiveInvitee[]; hasMore: boolean };

const SEARCH_HINT: Record<OnlineLiveGuestRoleValue, string> = {
  TEACHER: "Rechercher par nom…",
  STAFF: "Rechercher par nom…",
  STUDENT: "Nom de l’élève ou classe (ex. 6e A)…",
  PARENT: "Nom du parent, de l’enfant ou classe…",
};

/** Grandes listes : « Tout sélectionner » seulement une fois filtrées. */
const LARGE_LIST_ROLES = new Set<OnlineLiveGuestRoleValue>(["STUDENT", "PARENT"]);

/**
 * Choix des invités d'un live : onglets enseignants / personnel / élèves /
 * parents selon le type de live, recherche par nom (ou classe), sélection
 * conservée d'un onglet à l'autre.
 */
export function InviteePicker({
  kind,
  value,
  onChange,
  excludeUserIds,
}: {
  kind: OnlineLiveKindValue;
  value: OnlineLiveInvitee[];
  onChange: (next: OnlineLiveInvitee[]) => void;
  /** Déjà invités : masqués de la liste. */
  excludeUserIds?: string[];
}) {
  const roles = guestRolesForKind(kind);
  const [tab, setTab] = useState<OnlineLiveGuestRoleValue>("TEACHER");
  const role = roles.includes(tab) ? tab : roles[0];
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setError(null);
    const timer = window.setTimeout(
      async () => {
        try {
          const params = new URLSearchParams({ role });
          if (query.trim()) params.set("q", query.trim());
          const res = await fetch(`/api/online-live/invitees?${params}`, {
            signal: controller.signal,
          });
          const data = (await res.json().catch(() => ({}))) as Partial<Result> & {
            error?: string;
          };
          if (!res.ok || !data.items) {
            setResult(null);
            setError(data.error ?? "Liste indisponible.");
            return;
          }
          setResult({ items: data.items, hasMore: Boolean(data.hasMore) });
        } catch {
          if (!controller.signal.aborted) {
            setResult(null);
            setError("Liste indisponible : vérifiez la connexion.");
          }
        }
      },
      query ? 300 : 0,
    );
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [role, query]);

  const selected = useMemo(() => new Set(value.map((v) => v.userId)), [value]);
  const excluded = useMemo(() => new Set(excludeUserIds), [excludeUserIds]);
  const rows = (result?.items ?? []).filter((item) => !excluded.has(item.userId));
  const allSelected = rows.length > 0 && rows.every((r) => selected.has(r.userId));
  // Élèves / parents : après une recherche (une classe, un nom), pas sur la
  // liste brute de toute l'école.
  const canSelectAll =
    rows.length > 1 && (!LARGE_LIST_ROLES.has(role) || query.trim().length > 0);

  const toggle = (item: OnlineLiveInvitee, checked: boolean) =>
    onChange(
      checked
        ? selected.has(item.userId)
          ? value
          : [...value, item]
        : value.filter((v) => v.userId !== item.userId),
    );

  const toggleAll = () => {
    const visible = new Set(rows.map((r) => r.userId));
    onChange(
      allSelected
        ? value.filter((v) => !visible.has(v.userId))
        : [...value, ...rows.filter((r) => !selected.has(r.userId))],
    );
  };

  return (
    <div className="space-y-2">
      {roles.length > 1 ? (
        <div
          role="tablist"
          aria-label="Type d’invité"
          className="grid grid-cols-[repeat(auto-fit,minmax(6.5rem,1fr))] gap-1 rounded-lg bg-muted p-1"
        >
          {roles.map((r) => {
            const count = value.filter((v) => v.role === r).length;
            return (
              <button
                key={r}
                type="button"
                role="tab"
                aria-selected={role === r}
                onClick={() => {
                  setTab(r);
                  setResult(null);
                }}
                className={cn(
                  "min-h-9 truncate rounded-md px-2 text-sm font-medium transition",
                  role === r
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {ONLINE_LIVE_GUEST_ROLE_LABEL[r].many}
                {count > 0 ? ` (${count})` : ""}
              </button>
            );
          })}
        </div>
      ) : null}

      <Input
        value={query}
        maxLength={80}
        onChange={(e) => setQuery(e.target.value)}
        startIcon={<IconSearch className="size-4" />}
        placeholder={SEARCH_HINT[role]}
        aria-label="Rechercher une personne à inviter"
        autoComplete="off"
      />

      <div className="max-h-52 overflow-y-auto rounded-md border p-1">
        {error ? (
          <p className="p-3 text-sm text-destructive">{error}</p>
        ) : !result ? (
          <p className="p-3 text-sm text-muted-foreground">Chargement…</p>
        ) : rows.length === 0 ? (
          <p className="p-3 text-sm text-muted-foreground">
            {query.trim()
              ? "Aucune personne trouvée pour cette recherche."
              : "Personne à inviter ici."}
          </p>
        ) : (
          <>
            {canSelectAll ? (
              <label className="flex cursor-pointer items-center gap-2 rounded border-b px-2 py-2 text-sm font-medium hover:bg-muted">
                <Checkbox checked={allSelected} onCheckedChange={toggleAll} />
                Tout sélectionner ({rows.length})
              </label>
            ) : null}
            {rows.map((item) => (
              <label
                key={item.userId}
                className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-muted"
              >
                <Checkbox
                  checked={selected.has(item.userId)}
                  onCheckedChange={(checked) => toggle(item, checked === true)}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{item.name}</span>
                  {item.detail ? (
                    <span className="block truncate text-xs text-muted-foreground">
                      {item.detail}
                    </span>
                  ) : null}
                </span>
                <ContactHint item={item} />
              </label>
            ))}
            {result.hasMore ? (
              <p className="px-2 py-2 text-xs text-muted-foreground">
                Liste partielle : précisez la recherche pour trouver les autres.
              </p>
            ) : LARGE_LIST_ROLES.has(role) && !query.trim() && rows.length > 1 ? (
              <p className="px-2 py-2 text-xs text-muted-foreground">
                Astuce : tapez une classe (ex. 6e A) puis « Tout sélectionner ».
              </p>
            ) : null}
          </>
        )}
      </div>

      {value.length > 0 ? (
        <div className="flex max-h-24 flex-wrap gap-1 overflow-y-auto">
          {value.map((item) => (
            <span
              key={item.userId}
              className="inline-flex max-w-full items-center gap-1 rounded-full bg-primary/10 py-0.5 pl-2.5 pr-1 text-xs"
            >
              <span className="truncate">{item.name}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-5 rounded-full"
                aria-label={`Retirer ${item.name}`}
                onClick={() => toggle(item, false)}
              >
                <IconX className="size-3" />
              </Button>
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Par quels canaux la personne peut recevoir son invitation. */
function ContactHint({ item }: { item: OnlineLiveInvitee }) {
  if (!item.hasPhone && !item.hasEmail) {
    return (
      <span className="shrink-0 text-xs text-warning-ink">Aucun contact</span>
    );
  }
  return (
    <span className="flex shrink-0 items-center gap-1 text-muted-foreground">
      {item.hasPhone ? (
        <IconMessageCircle
          className="size-4"
          aria-label="Joignable par WhatsApp / Klambo"
        />
      ) : null}
      {item.hasEmail ? (
        <IconMail className="size-4" aria-label="Joignable par email" />
      ) : null}
    </span>
  );
}
