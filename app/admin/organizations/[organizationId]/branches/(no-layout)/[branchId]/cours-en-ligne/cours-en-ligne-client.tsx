"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  IconBroadcast,
  IconCalendarEvent,
  IconCheck,
  IconPlus,
  IconShare,
  IconUsers,
  IconUsersGroup,
  IconVideo,
} from "@tabler/icons-react";
import { toast } from "sonner";

import { BranchPageShell } from "@/components/layout/branch-page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { guestRolesForKind } from "@/lib/online-live/guest-policy";
import type {
  OnlineLiveAttendanceValue,
  OnlineLiveInvitee,
  OnlineLiveKindValue,
  OnlineLiveListItem,
} from "@/lib/online-live/types";

import { InviteePicker } from "./invitee-picker";
import { copyOnlineLiveLink, ShareLiveLink } from "./share-live-link";

type Option = { id: string; label: string };
type FormOptions = {
  classes: Option[];
  courses: Option[];
  teachings: Array<{ classId: string; courseId: string }> | null;
} | null;

const STATUS_LABEL: Record<OnlineLiveAttendanceValue, string> = {
  PRESENT: "Présent",
  LATE: "En retard",
  ABSENT: "Absent",
  EXCUSED: "Excusé",
};

function formatWhen(iso: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

/** Valeur par défaut du champ datetime-local : prochaine demi-heure. */
function defaultStart() {
  const d = new Date(Date.now() + 15 * 60_000);
  d.setMinutes(d.getMinutes() < 30 ? 30 : 60, 0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function CoursEnLigneClient({
  organizationId,
  branchId,
  mode,
  initialItems,
  formOptions,
  liveConfigured,
}: {
  organizationId: string;
  branchId: string;
  mode: "manage" | "student";
  initialItems: OnlineLiveListItem[];
  formOptions: FormOptions;
  liveConfigured: boolean;
}) {
  const router = useRouter();
  const base = `/admin/organizations/${organizationId}/branches/${branchId}/cours-en-ligne`;
  const [items, setItems] = useState(initialItems);
  const [createOpen, setCreateOpen] = useState(false);

  // Rafraîchit la liste (un live peut démarrer pendant que l'élève attend).
  useEffect(() => {
    setItems(initialItems);
  }, [initialItems]);
  useEffect(() => {
    const timer = window.setInterval(async () => {
      if (document.hidden) return;
      const res = await fetch("/api/online-live", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { items?: OnlineLiveListItem[] };
      if (data.items) setItems(data.items);
    }, 20_000);
    return () => window.clearInterval(timer);
  }, []);

  const live = items.filter((i) => i.status === "LIVE");
  const upcoming = items
    .filter((i) => i.status === "SCHEDULED")
    .sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt));
  const past = items.filter((i) => i.status === "ENDED" || i.status === "CANCELLED");

  return (
    <BranchPageShell
      title={mode === "student" ? "Mes cours en ligne" : "Cours en ligne"}
      description={
        mode === "student"
          ? "Suivez les cours en direct de votre classe et signalez votre présence."
          : formOptions
            ? "Programmez un cours ou une réunion en direct : vos classes, leurs parents et vos invités sont alertés."
            : "Rejoignez les réunions en ligne auxquelles vous êtes invité(e)."
      }
      badge={
        <Badge variant="outline-primary" icon={<IconBroadcast size={14} />}>
          Live
        </Badge>
      }
      actions={
        mode === "manage" && formOptions ? (
          <Button onClick={() => setCreateOpen(true)}>
            <IconPlus className="mr-2 size-4" />
            Programmer un live
          </Button>
        ) : null
      }
    >
      <div className="space-y-6 pb-10">
        {!liveConfigured && formOptions ? (
          <Card className="border-warning/50 bg-warning/5 p-4 text-sm">
            <p>
              La diffusion vidéo n’est pas encore configurée (variables
              <code className="mx-1">LIVEKIT_URL</code>,
              <code className="mx-1">LIVEKIT_API_KEY</code>,
              <code className="mx-1">LIVEKIT_API_SECRET</code>). Vous pouvez
              programmer des lives, mais la vidéo ne démarrera qu’une fois
              configurée.
            </p>
          </Card>
        ) : null}

        <Section title="En direct" icon={<span className="size-2 animate-pulse rounded-full bg-destructive" />}>
          {live.length === 0 ? (
            <Empty text="Aucun live en cours." />
          ) : (
            live.map((item) => (
              <LiveCard key={item.id} item={item} href={`${base}/${item.id}`} mode={mode} />
            ))
          )}
        </Section>

        <Section title="À venir" icon={<IconCalendarEvent className="size-4" />}>
          {upcoming.length === 0 ? (
            <Empty text="Aucun live programmé." />
          ) : (
            upcoming.map((item) => (
              <LiveCard key={item.id} item={item} href={`${base}/${item.id}`} mode={mode} />
            ))
          )}
        </Section>

        {past.length > 0 ? (
          <Section title="Terminés (30 derniers jours)" icon={<IconCheck className="size-4" />}>
            {past.map((item) => (
              <LiveCard key={item.id} item={item} href={`${base}/${item.id}`} mode={mode} />
            ))}
          </Section>
        ) : null}
      </div>

      {mode === "manage" && formOptions ? (
        <CreateLiveDialog
          open={createOpen}
          onOpenChange={setCreateOpen}
          options={formOptions}
          onCreated={(id, startNow) => {
            setCreateOpen(false);
            if (startNow) {
              router.push(`${base}/${id}?start=1`);
            } else {
              router.refresh();
            }
          }}
        />
      ) : null}
    </BranchPageShell>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        {icon}
        {title}
      </h2>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{children}</div>
    </section>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground md:col-span-2 xl:col-span-3">
      {text}
    </p>
  );
}

function LiveCard({
  item,
  href,
  mode,
}: {
  item: OnlineLiveListItem;
  href: string;
  mode: "manage" | "student";
}) {
  const isLive = item.status === "LIVE";
  const ended = item.status === "ENDED" || item.status === "CANCELLED";
  const guestOnly = item.invited && !item.canManage;
  const canShare = item.canManage && !ended;
  const [sharing, setSharing] = useState(false);
  return (
    <Card
      className={cn(
        "flex flex-col gap-3 p-4",
        isLive && "border-destructive/60 shadow-[0_0_0_1px_rgba(239,68,68,0.25)]",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate font-semibold">{item.title}</p>
          <p className="text-xs text-muted-foreground">
            {item.kind === "MEETING" ? "Réunion" : (item.courseName ?? "Cours")}
            {" · "}
            {item.hostName}
          </p>
        </div>
        {isLive ? (
          <Badge variant="destructive" className="shrink-0">EN DIRECT</Badge>
        ) : item.status === "CANCELLED" ? (
          <Badge variant="secondary" className="shrink-0">Annulé</Badge>
        ) : ended ? (
          <Badge variant="secondary" className="shrink-0">Terminé</Badge>
        ) : (
          <Badge variant="outline" className="shrink-0">Prévu</Badge>
        )}
      </div>
      <div className="flex flex-wrap gap-1">
        {item.classes.map((c) => (
          <Badge key={c.id} variant="outline" className="text-[11px]">
            {c.name}
          </Badge>
        ))}
        {guestOnly ? (
          <Badge variant="outline-primary" className="text-[11px]">
            Vous êtes invité(e)
          </Badge>
        ) : item.guestCount > 0 ? (
          <Badge
            variant="outline"
            className="text-[11px]"
            icon={<IconUsersGroup size={12} />}
          >
            {item.guestCount} invité{item.guestCount > 1 ? "s" : ""}
          </Badge>
        ) : null}
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <IconCalendarEvent className="size-3.5" />
          {formatWhen(item.startedAt ?? item.scheduledAt)}
        </span>
        {item.canManage ? (
          <span className="inline-flex items-center gap-1">
            <IconUsers className="size-3.5" />
            {item.studentCount > 0 || item.guestCount === 0
              ? `${item.presentCount}/${item.studentCount} présents`
              : `${item.guestJoinedCount}/${item.guestCount} ont rejoint`}
          </span>
        ) : item.myStatus && item.myStatus !== "ABSENT" ? (
          <span className="font-medium text-success">
            {STATUS_LABEL[item.myStatus]}
          </span>
        ) : null}
      </div>
      {mode === "manage" && (item.canManage || !ended) ? (
        <div className="flex gap-2">
          <Button
            asChild
            variant={isLive ? "destructive" : "outline"}
            size="sm"
            className="min-w-0 flex-1"
          >
            <Link href={href}>
              <IconVideo className="mr-2 size-4" />
              {isLive
                ? "Rejoindre le live"
                : ended
                  ? "Voir la présence"
                  : item.canManage
                    ? "Ouvrir / démarrer"
                    : "Ouvrir"}
            </Link>
          </Button>
          {canShare ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              title="Partager le lien"
              onClick={() => setSharing(true)}
            >
              <IconShare className="size-4" />
              Lien
            </Button>
          ) : null}
        </div>
      ) : isLive ? (
        <Button asChild variant="destructive" size="sm">
          <Link href={href}>
            <IconVideo className="mr-2 size-4" />
            Rejoindre le live
          </Link>
        </Button>
      ) : null}
      {canShare ? (
        <Dialog open={sharing} onOpenChange={setSharing}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Partager le lien</DialogTitle>
              <DialogDescription>
                Si l’email ou la messagerie n’arrive pas, envoyez ce lien par
                un autre moyen.
              </DialogDescription>
            </DialogHeader>
            <ShareLiveLink
              liveId={item.id}
              kind={item.kind}
              title={item.title}
              scheduledAt={item.scheduledAt}
              hasClasses={item.classes.length > 0}
            />
          </DialogContent>
        </Dialog>
      ) : null}
    </Card>
  );
}

function CreateLiveDialog({
  open,
  onOpenChange,
  options,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  options: NonNullable<FormOptions>;
  onCreated: (id: string, startNow: boolean) => void;
}) {
  const [kind, setKind] = useState<OnlineLiveKindValue>("COURSE");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [courseId, setCourseId] = useState("");
  const [classIds, setClassIds] = useState<string[]>([]);
  const [scheduledAt, setScheduledAt] = useState(defaultStart);
  const [guests, setGuests] = useState<OnlineLiveInvitee[]>([]);
  const [notify, setNotify] = useState(true);
  const [busy, setBusy] = useState(false);

  // Enseignant : un cours n'est proposé que pour les classes où il l'enseigne.
  const availableCourses = useMemo(() => {
    if (!options.teachings || classIds.length === 0) return options.courses;
    return options.courses.filter((course) =>
      classIds.every((classId) =>
        options.teachings!.some(
          (t) => t.classId === classId && t.courseId === course.id,
        ),
      ),
    );
  }, [classIds, options]);

  useEffect(() => {
    if (courseId && !availableCourses.some((c) => c.id === courseId)) {
      setCourseId("");
    }
  }, [availableCourses, courseId]);

  function changeKind(next: OnlineLiveKindValue) {
    setKind(next);
    // Un cours n'accepte que des enseignants : les autres invités tombent.
    const allowed = guestRolesForKind(next);
    setGuests((cur) => cur.filter((g) => allowed.includes(g.role)));
  }

  async function submit(startNow: boolean) {
    if (!title.trim()) return toast.error("Donnez un titre au live.");
    if (kind === "COURSE" && classIds.length === 0) {
      return toast.error("Choisissez au moins une classe.");
    }
    if (classIds.length === 0 && guests.length === 0) {
      return toast.error("Choisissez au moins une classe ou une personne à inviter.");
    }
    if (kind === "COURSE" && !courseId) return toast.error("Choisissez le cours.");
    setBusy(true);
    try {
      const res = await fetch("/api/online-live", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          kind,
          courseId: kind === "COURSE" ? courseId : null,
          classIds,
          guests: guests.map((g) => ({ userId: g.userId, role: g.role })),
          scheduledAt: startNow
            ? new Date().toISOString()
            : new Date(scheduledAt).toISOString(),
          // Démarrage immédiat : l'alerte « en direct » part au démarrage.
          notify: startNow ? false : notify,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        id?: string;
        error?: string;
      };
      if (!res.ok || !data.id) {
        toast.error(data.error ?? "Création impossible.");
        return;
      }
      const liveId = data.id;
      toast.success(
        startNow
          ? "Live créé — démarrage…"
          : notify
            ? "Live programmé, participants alertés."
            : "Live programmé.",
        startNow
          ? undefined
          : {
              action: {
                label: "Copier le lien",
                onClick: () => void copyOnlineLiveLink(liveId),
              },
            },
      );
      setTitle("");
      setDescription("");
      setClassIds([]);
      setGuests([]);
      onCreated(data.id, startNow);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg" className="grid-cols-1 overflow-x-hidden [&>*]:min-w-0">
        <DialogHeader className="pr-6">
          <DialogTitle>Programmer un live</DialogTitle>
          <DialogDescription>
            Les élèves des classes choisies suivent le live et signalent leur
            présence. Les personnes invitées le rejoignent avec leur compte.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {(["COURSE", "MEETING"] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => changeKind(k)}
                className={cn(
                  "rounded-lg border p-3 text-left text-sm transition",
                  kind === k ? "border-primary bg-primary/5" : "hover:bg-muted",
                )}
              >
                <p className="font-medium">
                  {k === "COURSE" ? "Cours en ligne" : "Réunion"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {k === "COURSE"
                    ? "Classe(s) et enseignants invités"
                    : "Enseignants, personnel, élèves, parents ou classes"}
                </p>
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ol-title">Titre</Label>
            <Input
              id="ol-title"
              value={title}
              maxLength={140}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex. Chapitre 4 — Les fractions"
            />
          </div>

          <div className="space-y-1.5">
            <Label>
              Classes concernées{kind === "MEETING" ? " (optionnel)" : ""}
            </Label>
            <div className="grid max-h-52 gap-1 overflow-y-auto rounded-md border p-2 sm:grid-cols-2">
              {options.classes.length === 0 ? (
                <p className="p-2 text-sm text-muted-foreground">
                  Aucune classe affectée.
                </p>
              ) : (
                options.classes.map((c) => (
                  <label
                    key={c.id}
                    className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-muted"
                  >
                    <Checkbox
                      checked={classIds.includes(c.id)}
                      onCheckedChange={(checked) =>
                        setClassIds((cur) =>
                          checked
                            ? [...new Set([...cur, c.id])]
                            : cur.filter((id) => id !== c.id),
                        )
                      }
                    />
                    {c.label}
                  </label>
                ))
              )}
            </div>
          </div>

          {kind === "COURSE" ? (
            <div className="space-y-1.5">
              <Label>Cours</Label>
              <Select value={courseId} onValueChange={setCourseId}>
                <SelectTrigger className="w-full min-w-0 [&>span]:truncate">
                  <SelectValue placeholder="Choisir le cours" />
                </SelectTrigger>
                <SelectContent>
                  {availableCourses.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ) : null}

          <div className="space-y-1.5">
            <Label>
              {kind === "COURSE"
                ? "Enseignants invités à suivre le cours (optionnel)"
                : "Personnes invitées"}
            </Label>
            <InviteePicker kind={kind} value={guests} onChange={setGuests} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ol-when">Début prévu</Label>
            <Input
              id="ol-when"
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ol-desc">Consignes (optionnel)</Label>
            <Textarea
              id="ol-desc"
              value={description}
              maxLength={2000}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Matériel à préparer, pages du manuel…"
            />
          </div>

          <label className="flex items-start gap-2 text-sm">
            <Checkbox
              className="mt-0.5"
              checked={notify}
              onCheckedChange={(v) => setNotify(v === true)}
            />
            <span>
              Prévenir les participants
              <span className="block text-xs text-muted-foreground">
                Classes et parents par la messagerie de l’école (WhatsApp ou
                Klambo) ; invités par la messagerie et par email.
              </span>
            </span>
          </label>
        </div>

        <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:gap-2">
          <Button variant="outline" disabled={busy} onClick={() => void submit(false)}>
            Programmer
          </Button>
          <Button disabled={busy} onClick={() => void submit(true)}>
            <IconBroadcast className="mr-2 size-4" />
            Démarrer maintenant
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
