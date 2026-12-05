import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import {
  ExternalLink,
  HeadphonesIcon,
  LifeBuoy,
} from "lucide-react";
import { BackLink } from "@/components/ui/back-link";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import {
  canEscalateToPlatformSupport,
  canAccessOrganizationSupportArea,
  canManageOrganizationSupport,
} from "@/lib/support/permissions";
import { listOrganizationSupportAgents } from "@/lib/support/organization-support";
import { listOrganizationEscalationsAction } from "@/lib/support/actions";
import { OrganizationSupportClient } from "./organization-support-client";
import {
  ESCALATION_PRIORITY_LABELS,
  ESCALATION_STATUS_LABELS,
  SUPPORT_TICKET_CHANNEL_LABELS,
  type EscalationStatus,
  type SupportTicketChannel,
} from "@/lib/support/constants";
import { EstablishmentTicketStatusSelect } from "./establishment-ticket-status-select";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ organizationId: string }>;
};

export default async function OrganizationSupportPage({ params }: PageProps) {
  const { organizationId } = await params;

  const organization = await prisma.organization.findUnique({
    where: { id: organizationId },
    select: { id: true, name: true, slug: true },
  });

  if (!organization) notFound();

  const [canManage, canEscalate, canAccess] = await Promise.all([
    canManageOrganizationSupport(organizationId),
    canEscalateToPlatformSupport(organizationId),
    canAccessOrganizationSupportArea(organizationId),
  ]);

  if (!canAccess) {
    redirect(`/admin/organizations/${organizationId}`);
  }

  const [agents, branches, escalationsResult] = await Promise.all([
    listOrganizationSupportAgents(organizationId),
    prisma.branch.findMany({
      where: { organizationId, isActive: true },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    listOrganizationEscalationsAction(organizationId),
  ]);

  const escalations = escalationsResult.ok ? escalationsResult.items : [];

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
      <BackLink
        href={`/admin/organizations/${organizationId}`}
        label="Retour organisation"
      />

      <section className="rounded-2xl bg-primary p-5 text-white shadow-lg shadow-primary/10 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-card/15 px-3 py-1 text-xs font-semibold text-primary-foreground">
              <HeadphonesIcon className="size-3.5" />
              Support {organization.name}
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Support établissement
            </h1>

            <p className="mt-2 text-sm leading-6 text-primary-foreground">
              {canManage
                ? "Gérez les agents internes qui assistent les utilisateurs de votre organisation et escaladez vers Klambocore si nécessaire."
                : "Recevez les signalements de votre établissement et escaladez vers Klambocore lorsque l’intervention plateforme est nécessaire."}
            </p>
          </div>

          {organization.slug && (
            <Button
              size="sm"
              variant="secondary"
              className="rounded-full bg-card text-foreground hover:bg-primary/8"
              asChild
            >
              <Link
                href={`/support/organization/${organization.slug}`}
                target="_blank"
              >
                <ExternalLink className="mr-1.5 size-3.5" />
                Page publique support
              </Link>
            </Button>
          )}
        </div>
      </section>

      {canManage && (
        <OrganizationSupportClient
          organizationId={organizationId}
          initialAgents={agents}
          branches={branches}
        />
      )}

      {canEscalate && (
        <section className="rounded-2xl border border-primary/22 bg-primary/6 p-4 shadow-sm sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <LifeBuoy className="size-4" />
            </span>

            <div>
              <h2 className="text-base font-semibold text-foreground">
                Contacter Klambocore
              </h2>
              <p className="mt-0.5 text-sm leading-5 text-muted-foreground">
                Utilisez ce canal pour les incidents nécessitant l’intervention
                de l’équipe plateforme.
              </p>
            </div>
          </div>

          <div className="mt-4">
            <OrganizationSupportClient
              organizationId={organizationId}
              initialAgents={[]}
              branches={[]}
              escalationOnly
            />
          </div>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">
          Demandes &amp; escalades
        </h2>

        {escalations.length === 0 ? (
          <div className="rounded-2xl border border-dashed bg-card p-5 text-sm text-muted-foreground shadow-sm">
            Aucune demande pour le moment.
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {escalations.map((item) => {
              const priorityLabel =
                ESCALATION_PRIORITY_LABELS[
                  item.priority as keyof typeof ESCALATION_PRIORITY_LABELS
                ] ?? item.priority;

              const statusLabel =
                ESCALATION_STATUS_LABELS[item.status as EscalationStatus] ??
                item.status;

              const channelLabel =
                SUPPORT_TICKET_CHANNEL_LABELS[
                  item.channel as SupportTicketChannel
                ] ?? item.channel;

              return (
                <article
                  key={item.id}
                  className="rounded-2xl border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-semibold text-foreground">
                      {item.subject}
                    </h3>

                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-foreground">
                      {statusLabel}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-5 text-muted-foreground">
                    {item.requesterUser.name} · Priorité {priorityLabel}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {channelLabel}
                    {item.branch?.name ? ` · ${item.branch.name}` : ""} ·{" "}
                    {new Date(item.createdAt).toLocaleDateString("fr-FR")}
                  </p>

                  {item.channel === "ESTABLISHMENT" && (
                    <div className="mt-3">
                      <EstablishmentTicketStatusSelect
                        ticketId={item.id}
                        organizationId={organizationId}
                        status={item.status as EscalationStatus}
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
