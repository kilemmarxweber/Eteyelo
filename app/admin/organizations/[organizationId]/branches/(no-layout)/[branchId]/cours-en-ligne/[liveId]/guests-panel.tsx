"use client";

import { useState } from "react";
import {
  IconHandStop,
  IconMicrophone,
  IconUserMinus,
  IconUserPlus,
  IconUsersGroup,
  IconX,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import {
  ONLINE_LIVE_GUEST_ROLE_LABEL,
  type OnlineLiveGuestRow,
  type OnlineLiveInvitee,
  type OnlineLiveState,
} from "@/lib/online-live/types";

import { InviteePicker } from "../invitee-picker";
import { ShareLiveLink } from "../share-live-link";
import { Avatar } from "./live-avatar";

/**
 * Invités du live (hôte) : en ajouter, partager le lien, leur donner la
 * parole, les retirer.
 * Panneau interne à la salle : une boîte de dialogue serait invisible en plein
 * écran.
 */
export function GuestsPanel({
  live,
  busy,
  onClose,
  onInvite,
  onRemove,
  onSpeak,
}: {
  live: OnlineLiveState;
  busy: boolean;
  onClose: () => void;
  onInvite: (guests: OnlineLiveInvitee[], notify: boolean) => Promise<boolean>;
  onRemove: (guest: OnlineLiveGuestRow) => void;
  onSpeak: (userId: string, canSpeak: boolean) => void;
}) {
  const guests = live.guests ?? [];
  const isLive = live.status === "LIVE";
  const open = isLive || live.status === "SCHEDULED";
  const [adding, setAdding] = useState(open && guests.length === 0);
  const [picked, setPicked] = useState<OnlineLiveInvitee[]>([]);
  const [notify, setNotify] = useState(true);

  const invite = async () => {
    if (!(await onInvite(picked, notify))) return;
    setPicked([]);
    setAdding(false);
  };

  return (
    <div
      className="absolute inset-0 z-[60] flex justify-end bg-black/55"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="live-guests-title"
        className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#12121A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
          <div className="grid size-10 place-items-center rounded-2xl bg-sky-500/15">
            <IconUsersGroup className="size-5 text-sky-300" />
          </div>
          <div className="min-w-0 flex-1">
            <p id="live-guests-title" className="text-sm font-extrabold">
              Invités
            </p>
            <p className="text-[11px] font-semibold text-white/55">
              {live.guestJoinedCount}/{live.guestCount} ont rejoint
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full bg-white/10"
            aria-label="Fermer"
          >
            <IconX className="size-4" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
          {open ? (
            // Secours si l'email ou la messagerie n'arrive pas.
            <div className="dark eteyelo-ui mb-3 rounded-2xl border border-white/10 bg-background p-3 text-foreground">
              <ShareLiveLink
                liveId={live.id}
                kind={live.kind}
                title={live.title}
                scheduledAt={live.scheduledAt}
                hasClasses={live.classes.length > 0}
              />
            </div>
          ) : null}
          {open && adding ? (
            // Jetons sombres : mêmes composants que le formulaire de création.
            <div className="dark eteyelo-ui mb-3 space-y-3 rounded-2xl border border-white/10 bg-background p-3 text-foreground">
              <InviteePicker
                kind={live.kind}
                value={picked}
                onChange={setPicked}
                excludeUserIds={[
                  live.host.userId,
                  ...guests.map((g) => g.userId),
                ]}
              />
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={notify}
                  onCheckedChange={(v) => setNotify(v === true)}
                />
                Envoyer l’invitation (messagerie et email)
              </label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  className="flex-1"
                  disabled={busy || picked.length === 0}
                  onClick={() => void invite()}
                >
                  Inviter{picked.length > 0 ? ` (${picked.length})` : ""}
                </Button>
                {guests.length > 0 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setAdding(false)}
                  >
                    Annuler
                  </Button>
                ) : null}
              </div>
            </div>
          ) : open ? (
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="mb-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-4 text-sm font-bold hover:bg-white/15"
            >
              <IconUserPlus className="size-4" /> Ajouter des invités
            </button>
          ) : null}

          {guests.length === 0 ? (
            <p className="px-2 py-6 text-center text-sm text-white/55">
              {live.kind === "COURSE"
                ? "Aucun enseignant invité à suivre ce cours."
                : "Aucun invité pour cette réunion."}
            </p>
          ) : (
            <ul className="space-y-1.5">
              {guests.map((guest) => (
                <GuestRow
                  key={guest.userId}
                  guest={guest}
                  busy={busy}
                  isLive={isLive}
                  onRemove={open ? () => onRemove(guest) : undefined}
                  onSpeak={(can) => onSpeak(guest.userId, can)}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function guestStatus(guest: OnlineLiveGuestRow, isLive: boolean) {
  const minutes = Math.floor(guest.watchedSeconds / 60);
  if (isLive && guest.online) return `En ligne${minutes ? ` · ${minutes} min` : ""}`;
  if (guest.joined) return `A participé${minutes ? ` · ${minutes} min` : ""}`;
  return guest.notifiedAt ? "Invitation envoyée" : "Pas encore prévenu(e)";
}

function GuestRow({
  guest,
  busy,
  isLive,
  onRemove,
  onSpeak,
}: {
  guest: OnlineLiveGuestRow;
  busy: boolean;
  isLive: boolean;
  onRemove?: () => void;
  onSpeak: (canSpeak: boolean) => void;
}) {
  return (
    <li
      className={cn(
        "rounded-2xl border px-3 py-2.5",
        guest.handRaisedAt
          ? "border-amber-400/60 bg-amber-400/10"
          : "border-white/8 bg-white/5",
      )}
    >
      <div className="flex items-center gap-2.5">
        <div className="relative">
          <Avatar name={guest.name} image={guest.image} />
          {isLive && guest.online ? (
            <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-[#12121A] bg-emerald-400" />
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{guest.name}</p>
          <p className="truncate text-[11px] text-white/50">
            {ONLINE_LIVE_GUEST_ROLE_LABEL[guest.role].one} ·{" "}
            {guestStatus(guest, isLive)}
          </p>
        </div>
        {guest.handRaisedAt ? (
          <IconHandStop className="size-5 shrink-0 text-amber-300" />
        ) : null}
        {onRemove ? (
          <button
            type="button"
            disabled={busy}
            onClick={onRemove}
            aria-label={`Retirer ${guest.name}`}
            title="Retirer l’invitation"
            className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/8 text-white/70 hover:bg-rose-500/30 disabled:opacity-40"
          >
            <IconUserMinus className="size-4" />
          </button>
        ) : null}
      </div>
      {isLive ? (
        <button
          type="button"
          disabled={busy || (!guest.online && !guest.canSpeak)}
          onClick={() => onSpeak(!guest.canSpeak)}
          className={cn(
            "mt-2 inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold disabled:opacity-40",
            guest.canSpeak ? "bg-rose-500/80" : "bg-white/10",
          )}
        >
          <IconMicrophone className="size-3.5" />
          {guest.canSpeak ? "Retirer la parole" : "Donner la parole"}
        </button>
      ) : null}
    </li>
  );
}
