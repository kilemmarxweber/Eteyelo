import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MapPin, School, Users } from "lucide-react";

import { Badge } from "@/components/site-ui/badge";
import { HomeFooter } from "@/components/home-footer";
import { HomeNavbar } from "@/components/home-navbar";
import { resolvePublicBranchMedia } from "@/lib/branch-public-images";
import { prisma } from "@/lib/prisma";
import { requiresStudentImport } from "@/lib/branch-capabilities";
import {
  countLinkedStudentsByBranch,
  countNativeBranchStudents,
  resolveBranchStudentsCount,
} from "@/lib/branch-student-counts";
import { SITE_NAME, SITE_OG_IMAGE } from "@/lib/seo/site";
import { branchImageBackgroundStyle } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Établissements partenaires",
  description: `Découvrez les écoles et établissements scolaires présents sur ${SITE_NAME} — fiches, contacts et informations locales.`,
  alternates: {
    canonical: "/etablissements",
  },
  openGraph: {
    title: `Établissements partenaires | ${SITE_NAME}`,
    description: `Liste des établissements scolaires sur ${SITE_NAME}.`,
    url: "/etablissements",
    images: [{ url: SITE_OG_IMAGE, alt: SITE_NAME }],
  },
};

export default async function EtablissementsPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string | string[] }>;
}) {
  const rawQuery = (await searchParams)?.q;
  const query = (Array.isArray(rawQuery) ? rawQuery[0] : rawQuery)
    ?.trim()
    .slice(0, 80);

  const branches = await prisma.branch.findMany({
    where: {
      isActive: true,
      ...(query
        ? {
            OR: [
              { name: { contains: query, mode: "insensitive" as const } },
              { ville: { contains: query, mode: "insensitive" as const } },
              { adresse: { contains: query, mode: "insensitive" as const } },
              { pays: { contains: query, mode: "insensitive" as const } },
            ],
          }
        : {}),
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      name: true,
      adresse: true,
      ville: true,
      pays: true,
      image: true,
      typebranch: true,
      branchemembers: {
        select: {
          _count: {
            select: {
              student: true,
            },
          },
        },
      },
    },
  });

  const linkedCounts = await countLinkedStudentsByBranch(
    branches
      .filter((branch) => requiresStudentImport(branch.typebranch))
      .map((branch) => branch.id),
  );

  const cards = await Promise.all(
    branches.map(async (branch) => {
      const media = await resolvePublicBranchMedia(branch.image);
      const studentsCount = resolveBranchStudentsCount({
        typebranch: branch.typebranch,
        nativeCount: countNativeBranchStudents(branch.branchemembers),
        linkedCount: linkedCounts.get(branch.id) ?? 0,
      });

      return {
        id: branch.id,
        name: branch.name,
        adresse: branch.adresse,
        ville: branch.ville,
        pays: branch.pays,
        cover: media.cover,
        studentsCount,
      };
    }),
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      <HomeNavbar />

      <section className="border-b border-primary/10 bg-primary text-primary-foreground shadow-lg shadow-primary/10">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1.5 text-xs font-semibold text-primary-foreground/90">
            <School className="size-3.5" />
            Etablissements
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
            Decouvrez les ecoles partenaires
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-primary-foreground/90 md:text-base">
            Consultez les informations, photos, effectifs et services proposes
            par chaque etablissement.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        {query ? (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              {cards.length} résultat{cards.length > 1 ? "s" : ""} pour{" "}
              <span className="font-semibold text-foreground">« {query} »</span>
            </p>
            <Link
              href="/etablissements"
              className="text-sm font-semibold text-primary hover:underline"
            >
              Voir tous les établissements
            </Link>
          </div>
        ) : null}
        {cards.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-14 text-center">
            <School className="mx-auto size-10 text-muted-foreground/60" />
            <p className="mt-4 font-semibold text-foreground">
              Aucun établissement trouvé
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Essayez un autre nom d’école ou une autre ville.
            </p>
          </div>
        ) : null}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((branch) => (
              <Link key={branch.id} href={`/etablissements/${branch.id}`}>
                <article className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md">
                  {branch.cover ? (
                    <div
                      className="h-52 bg-cover bg-center transition duration-500 group-hover:scale-105"
                      style={branchImageBackgroundStyle(branch.cover)}
                    />
                  ) : (
                    <div className="flex h-52 items-center justify-center bg-gradient-to-br from-blue-950 to-cyan-700">
                      <School className="size-10 text-white/70" />
                    </div>
                  )}

                  <div className="p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <Badge
                        variant="outline"
                        className="border-primary/30 bg-primary/10 text-primary"
                      >
                        <School className="mr-1 size-3" />
                        Partenaire
                      </Badge>

                      <ArrowRight className="size-5 text-primary transition group-hover:translate-x-1" />
                    </div>

                    <h2 className="line-clamp-2 text-xl font-bold text-foreground">
                      {branch.name}
                    </h2>

                    <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="size-4 text-primary" />
                      {branch.adresse ||
                        branch.ville ||
                        branch.pays ||
                        "Adresse non renseignee"}
                    </p>

                    <p className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-primary/5 px-3 py-2 text-sm font-semibold text-foreground">
                      <Users className="size-4 text-primary" />
                      {branch.studentsCount} eleves inscrits
                    </p>
                  </div>
                </article>
              </Link>
          ))}
        </div>
      </section>

      <HomeFooter />
    </main>
  );
}
