import Link from "next/link";
import {
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Plus,
  Search,
} from "lucide-react";

import { BackLink } from "@/components/ui/back-link";
import { Input } from "@/components/ui/input";
import { prisma } from "@/lib/prisma";
import { normalizeImageSrc } from "@/lib/utils";
import { PartenaireActions } from "./partenaire-actions";
import { migratePartenaireUploadsToSharedDirectory } from "./actions";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ organizationId: string }>;
  searchParams: Promise<{ q?: string }>;
};

export default async function OrganizationPartenairesPage({
  params,
  searchParams,
}: PageProps) {
  const { organizationId } = await params;
  const { q } = await searchParams;

  const branchesHref = `/admin/organizations/${organizationId}/branches`;

  await migratePartenaireUploadsToSharedDirectory();

  const partenaires = await prisma.partnaire.findMany({
    where: {
      OR: [
        {
          branch: {
            organizationId,
          },
        },
        {
          // Partenaires org-level (sans branche) visibles pour le owner
          branchId: null,
        },
      ],
      ...(q
        ? {
            name: {
              contains: q,
              mode: "insensitive" as const,
            },
          }
        : {}),
    },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: 100,
    select: {
      id: true,
      name: true,
      type: true,
      secteur: true,
      image: true,
      logo: true,
      email: true,
      website: true,
      ville: true,
      pays: true,
      isActive: true,
      isFeatured: true,
      branch: {
        select: {
          name: true,
        },
      },
    },
  });

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
      <BackLink href={branchesHref} label="Retour aux établissements" />

      <section className="rounded-2xl bg-primary p-5 text-white shadow-lg shadow-primary/10 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-card/15 px-3 py-1 text-xs font-semibold text-primary-foreground">
              <Building2 className="size-3.5" />
              Partenaires
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Gérez les partenaires
            </h1>

            <p className="mt-2 text-sm leading-6 text-primary-foreground">
              Créez et affichez les partenaires officiels liés à votre
              organisation ou à vos établissements.
            </p>
          </div>

          <Link
            href={`/admin/organizations/${organizationId}/partenaires/new`}
            className="inline-flex h-8 items-center justify-center rounded-full bg-card px-3 text-sm font-medium text-foreground transition hover:bg-primary/8"
          >
            <Plus className="mr-1.5 size-3.5" />
            Ajouter un partenaire
          </Link>
        </div>
      </section>

      <section className="rounded-2xl border bg-card p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Liste des partenaires
            </h2>
            <p className="text-sm text-muted-foreground">
              {partenaires.length} partenaire
              {partenaires.length > 1 ? "s" : ""} enregistré
              {partenaires.length > 1 ? "s" : ""}.
            </p>
          </div>

          <form className="w-full sm:w-[300px]">
            <div className="flex h-10 items-center rounded-xl border bg-card px-3 shadow-sm transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
              <Search className="mr-2 size-4 shrink-0 text-muted-foreground" />
              <Input
                name="q"
                defaultValue={q || ""}
                placeholder="Rechercher un partenaire..."
                className="h-auto border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
              />
            </div>
          </form>
        </div>
      </section>

      {partenaires.length === 0 ? (
        <section className="rounded-2xl border border-dashed bg-card p-5 text-sm text-muted-foreground shadow-sm">
          Aucun partenaire trouvé.
        </section>
      ) : (
        <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {partenaires.map((partenaire) => {
            const logo = partenaire.logo
              ? normalizeImageSrc(partenaire.logo)
              : partenaire.image
                ? normalizeImageSrc(partenaire.image)
                : "";

            return (
              <article
                key={partenaire.id}
                className="overflow-hidden rounded-2xl border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cover bg-center bg-primary/8 text-foreground"
                    style={{
                      backgroundImage: logo ? `url('${logo}')` : undefined,
                    }}
                  >
                    {!logo ? <Building2 className="size-4" /> : null}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-foreground">
                      {partenaire.name}
                    </h3>

                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {partenaire.type || "Partenaire"}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {partenaire.isActive ? (
                        <span className="rounded-full bg-success/14 px-2 py-0.5 text-xs font-semibold text-success-ink">
                          Actif
                        </span>
                      ) : (
                        <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">
                          Inactif
                        </span>
                      )}

                      {partenaire.isFeatured ? (
                        <span className="rounded-full bg-primary/14 px-2 py-0.5 text-xs font-semibold text-primary">
                          Mis en avant
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <MapPin className="size-3.5" />
                    {partenaire.ville ||
                      partenaire.pays ||
                      "Lieu non renseigné"}
                  </p>

                  <p className="flex items-center gap-2">
                    <Mail className="size-3.5" />
                    {partenaire.email || "Email non renseigné"}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    Branche : {partenaire.branch?.name || "Organisation"}
                  </p>
                </div>

                {partenaire.website ? (
                  <a
                    href={partenaire.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center text-sm font-semibold text-primary hover:underline"
                  >
                    Voir le site
                    <ExternalLink className="ml-1.5 size-3.5" />
                  </a>
                ) : null}
                <PartenaireActions id={partenaire.id} organizationId={organizationId} isActive={partenaire.isActive} />
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
