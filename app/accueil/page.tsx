import {
  School,
  GraduationCap,
  Users,
  Trophy,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/site-ui/button";
import { Badge } from "@/components/site-ui/badge";
import { HeroRotatingContent } from "@/components/home/hero-rotating-content";
import { HeroSchoolRotator } from "@/components/home/hero-school-rotator";
import { HomeBranchesMapSection } from "@/components/home/home-branches-map-section";
import {
  HomeFeaturedEventsFooter,
  HomeFeaturedEventsGrid,
} from "@/components/home/home-featured-events-grid";
import { HomeFeaturedSectionHeader } from "@/components/home/home-featured-section-header";
import { HomeGallerySection } from "@/components/home/home-gallery-section";
import { HomeSideImageRotator } from "@/components/home/home-side-image-rotator";
import { HomeFooter } from "@/components/home-footer";
import { HomeNavbar } from "@/components/home-navbar";
import { HomeBranchVideoPromo } from "@/components/home/home-branch-video-promo";
import { HomeResultsRotator } from "@/components/home/home-results-rotator";
import { galleryImages, getHomeData } from "@/lib/home/home-data";
import { socialLinks } from "@/lib/home/social-links";
import { RevealWords } from "@/components/site-motion/reveal-words";
import "@/components/site-motion/site-motion.css";
import {
  JsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo/json-ld";

export const dynamic = "force-dynamic";
const quickServices = [
  {
    icon: School,
    title: "Établissements",
    text: "Trouvez écoles, instituts et universités partout en RDC.",
    href: "/etablissements",
    iconClassName: "bg-blue-950 text-white",
    haloClassName: "bg-blue-50",
  },
  {
    icon: GraduationCap,
    title: "Filières",
    text: "Découvrez les formations et spécialisations disponibles.",
    href: "/etablissements",
    iconClassName: "bg-cyan-500 text-white",
    haloClassName: "bg-cyan-50",
  },
  {
    icon: CheckCircle2,
    title: "Inscrire une école",
    text: "Ajoutez votre établissement et augmentez votre visibilité.",
    href: "/inscription-ecole",
    iconClassName: "bg-emerald-500 text-white",
    haloClassName: "bg-emerald-50",
  },
];

export default async function HomePage() {
  const {
    schools,
    events,
    partners,
    branchVideos,
    mapLocations,
    resultSlides,
    successRate,
    stats,
  } = await getHomeData();

  const schoolImageSlides = schools
    .map((school) => {
      // Hero / à la une : photos école uniquement (jamais logo)
      const slideImage = school.cover || school.ecole.find(Boolean);
      if (!slideImage) return null;
      return {
        id: school.id,
        heroLabel: school.heroLabel,
        heroTitle: school.heroTitle,
        image: slideImage,
      };
    })
    .filter((slide): slide is NonNullable<typeof slide> => Boolean(slide));

  /** Images d'événements calendrier uniquement. */
  const eventSliderImages = Array.from(
    new Set(
      events
        .map((event) => event.image?.trim())
        .filter((src): src is string => Boolean(src)),
    ),
  );

  /** Photos « événement » des branches — uniquement pour le bloc événements. */
  const branchEventImages = Array.from(
    new Set(
      schools
        .flatMap((school) => school.event)
        .filter((src): src is string => Boolean(src)),
    ),
  );

  const rightSliderImages =
    eventSliderImages.length > 0
      ? eventSliderImages
      : branchEventImages;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <div aria-hidden className="sm-progress" />
      {/* TOP BAR */}
      <div className="bg-blue-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-3 py-2 text-[11px] sm:grid sm:grid-cols-3 sm:px-6 sm:text-xs">
          <span className="hidden text-left sm:block">🇨🇩 Marketing & Communication</span>

          <span className="text-center">
            🏫 Écoles, instituts & universités
          </span>

          <span className="hidden text-right sm:block">📊 Résultats en ligne</span>
        </div>
      </div>

      <HomeNavbar />

      {/* HERO */}
      <section className="sm-hero relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_35%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-6 px-4 pt-4 pb-10 sm:px-6 sm:pt-5 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(360px,520px)] lg:items-center lg:gap-8 lg:pt-6 lg:pb-14">
          <div className="sm-hero-exit mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
            <HeroRotatingContent
              segments={stats.segments}
              verified={stats.verified}
            >
              <Button
                asChild
                variant="outline"
                className="rounded-full border-white bg-white text-slate-950 hover:bg-slate-100 hover:text-slate-950"
              >
                <Link href="/rejoindre-klambocore">Rejoindre Klambocore</Link>
              </Button>
            </HeroRotatingContent>
          </div>
          {/* Ecole images schools*/}
          <div className="sm-hero-media mx-auto w-full rounded-[1.5rem] bg-white/15 p-2 shadow-2xl backdrop-blur sm:w-[36rem] sm:rounded-[2rem] sm:p-3 lg:w-full">
            <div className="relative min-h-[260px] overflow-hidden rounded-[1.25rem] bg-blue-950 sm:min-h-[340px] sm:rounded-[1.5rem] lg:min-h-[400px]">
              <HeroSchoolRotator slides={schoolImageSlides} intervalMs={5000} />
            </div>
          </div>
        </div>
      </section>

      {/* QUICK SERVICES */}
      <section className="mx-auto -mt-10 max-w-7xl px-4 sm:px-6">
        <div className="sm-stagger relative z-10 grid gap-4 rounded-[2rem] border border-blue-100 bg-white/95 p-4 shadow-2xl shadow-blue-950/10 backdrop-blur md:grid-cols-3">
          {quickServices.map((item, index) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <div
                aria-hidden
                className={`absolute -right-10 -top-10 h-28 w-28 rounded-full ${item.haloClassName}`}
              />
              <div className="relative flex items-start justify-between gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg ${item.iconClassName}`}
                >
                  <item.icon className="h-7 w-7" />
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-950">
                  0{index + 1}
                </span>
              </div>
              <div className="relative mt-6">
                <h3 className="text-xl font-black text-blue-950">
                  {item.title}
                </h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                  {item.text}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-700">
                    Explorer
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-950 text-white transition group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* À LA UNE + IMAGE DROITE */}
      <section id="etablissements" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6">
        <div className="sm-rise mb-6 flex flex-wrap items-end justify-between gap-4">
          <HomeFeaturedSectionHeader segments={stats.segments} />

          <Link
            href="/etablissements"
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700 transition hover:bg-blue-200"
          >
            Voir tous les établissements
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.75fr_0.85fr] lg:items-start">
          {/* Image école + 4 petites cartes événements */}
          <div className="sm-fade-up">
            <HomeFeaturedEventsGrid
              schools={schools}
              events={events}
              pageSize={4}
            />
            <HomeFeaturedEventsFooter />
          </div>

          {/* BLOC IMAGE DROITE — photos d’événements, sinon photos d’établissement */}
          <div className="sm-unveil relative h-[320px] self-start overflow-hidden rounded-3xl sm:h-[420px] lg:h-[500px] bg-slate-100 shadow-2xl shadow-blue-950/15">
            <HomeSideImageRotator
              images={rightSliderImages}
              intervalMs={6000}
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <Badge className="sm-rise bg-cyan-100 text-cyan-700">
              Solutions informatiques
            </Badge>

            <h2 className="mt-3 text-3xl font-black text-blue-950 sm:text-4xl">
              <RevealWords text="Digitalisez la gestion de votre établissement" />
            </h2>
          </div>

          <div className="sm-stagger mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Users,
                title: "Gestion scolaire",
                text: "Administration des élèves, classes, notes, bulletins, absences et emplois du temps.",
                bg: "bg-blue-50",
                border: "border-blue-100",
                iconBg: "bg-blue-600",
                iconColor: "text-white",
              },
              {
                icon: School,
                title: "Portail Parents",
                text: "Communication, paiements, résultats, annonces et suivi scolaire en temps réel.",
                bg: "bg-emerald-50",
                border: "border-emerald-100",
                iconBg: "bg-emerald-600",
                iconColor: "text-white",
              },
              {
                icon: Trophy,
                title: "Résultats & Statistiques",
                text: "Classements, performances, meilleurs élèves et tableaux de bord décisionnels.",
                bg: "bg-orange-50",
                border: "border-orange-100",
                iconBg: "bg-orange-500",
                iconColor: "text-white",
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`group rounded-3xl border ${item.border} ${item.bg} p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.iconBg} ${item.iconColor} shadow-lg`}
                >
                  <item.icon className="h-8 w-8" />
                </div>

                <h3 className="mt-6 text-xl font-black text-blue-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>

                <div className="mt-6">
                  <Link
                    href="/produits-digitaux"
                    aria-label={`En savoir plus : ${item.title}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition group-hover:bg-blue-600 group-hover:text-white"
                  >
                    En savoir plus <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeGallerySection
        schools={schools}
        fallbackImages={galleryImages}
      />

      {/* INSCRIPTION */}
      <section className="bg-gradient-to-br from-blue-700 to-cyan-500 py-10 text-white sm:py-14">
        <div className="sm-stagger mx-auto grid max-w-7xl items-stretch gap-5 px-4 sm:px-6 lg:grid-cols-2">
          {/* Gauche */}
          <div className="rounded-3xl bg-white/15 p-5 backdrop-blur sm:p-8">
            <h2 className="text-2xl font-black leading-tight sm:text-3xl">
              Candidature & inscriptions en ligne
            </h2>

            <p className="mt-3 text-sm leading-6 text-blue-50 sm:text-base">
              Les parents peuvent inscrire leurs enfants, les candidats peuvent
              postuler, et les écoles reçoivent les demandes directement depuis
              leur espace d'administration.
            </p>

            <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
              <Button
                asChild
                className="w-full rounded-full bg-blue-950 px-6 text-white hover:bg-blue-900 sm:w-auto"
              >
                <Link href="/inscription">Inscrire un élève ou un apprenant</Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="w-full rounded-full border-white bg-white px-6 text-slate-950 hover:bg-slate-100 hover:text-slate-950 sm:w-auto"
              >
                <Link href="/depot-candidature">Déposer une candidature</Link>
              </Button>
            </div>
          </div>

          {/* Droite — vidéos branches, sinon vidéo stock élèves / classe */}
          <HomeBranchVideoPromo videos={branchVideos} />
        </div>
      </section>

      {/* RESULTATS + ANNIVERSAIRES */}
      <section id="resultats" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6">
        <div className="sm-stagger grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-blue-950 p-8 text-white sm:p-10">
            <Badge className="bg-white/10 text-cyan-300">Résultats</Badge>

            <div className="mt-6 grid gap-6 md:grid-cols-[1fr_170px] md:items-center">
              <div>
                <h2 className="text-3xl font-black sm:text-4xl">
                  Résultats scolaires en ligne
                </h2>
                <p className="mt-4 text-slate-300">
                  Suivez les meilleurs élèves par école, les taux de réussite et
                  les performances scolaires en temps réel.
                </p>

                <Button
                  asChild
                  className="mt-8 rounded-full bg-cyan-400 text-blue-950 hover:bg-cyan-300"
                >
                  <Link href="/resultats">Consulter les résultats</Link>
                </Button>
              </div>

              <div
                role="img"
                aria-label={`Taux de réussite : ${successRate} %`}
                className="sm-spin-in relative mx-auto flex h-36 w-36 items-center justify-center rounded-full bg-cyan-400/20"
              >
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `conic-gradient(#22d3ee 0 ${successRate}%, rgba(255,255,255,0.15) ${successRate}% 100%)`,
                  }}
                />
                <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full bg-blue-950 text-center">
                  <span className="text-3xl font-black text-cyan-300">
                    {successRate}%
                  </span>
                  <span className="text-[11px] text-slate-300">Réussite</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-7">
            <Badge className="bg-cyan-100 text-cyan-700">
              🏆 Meilleurs élèves
            </Badge>

            <h2 className="mt-3 text-3xl font-black text-blue-950">Résultats par école</h2>

            <p className="mt-2 text-sm text-slate-500">
              Découvrez les 3 meilleurs élèves des établissements partenaires
              avec leurs performances.
            </p>

            <HomeResultsRotator slides={resultSlides} />
          </div>
        </div>
      </section>

      <HomeBranchesMapSection locations={mapLocations} />

      {/* PARTENAIRES */}
      {partners.length > 0 ? (
        <section id="partenaires" className="scroll-mt-24 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
            <h2 className="text-xl font-black text-blue-950">
              Nos partenaires officiels
            </h2>

            <ul className="sm-stagger mt-8 flex flex-wrap items-start justify-center gap-x-10 gap-y-6">
              {partners.map((partner, index) => {
                const logo = partner.logo || partner.image;
                const content = (
                  <>
                    <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-blue-50 ring-1 ring-blue-100 transition group-hover:scale-110">
                      {logo ? (
                        <Image
                          src={logo}
                          alt=""
                          fill
                          sizes="48px"
                          unoptimized
                          className="object-cover"
                        />
                      ) : (
                        <School aria-hidden className="h-5 w-5 text-blue-700" />
                      )}
                    </span>
                    <span className="text-center leading-tight">
                      <span className="block text-xs font-bold text-blue-900">
                        {partner.name}
                      </span>
                      <span className="mt-0.5 block text-[10px] font-medium text-blue-500">
                        {partner.type || "Partenaire"}
                      </span>
                    </span>
                  </>
                );
                const itemClass =
                  "group flex w-[120px] flex-col items-center gap-2 rounded-2xl p-2";

                return (
                  <li key={`${partner.name}-${index}`}>
                    {partner.website ? (
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${itemClass} transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600`}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className={itemClass}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      {/* SOCIAL */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-black text-blue-950">
            <RevealWords text="Suivez la vie des écoles" />
          </h2>
          <p className="sm-rise mt-3 text-slate-500">
            Photos, annonces, événements, résultats et nouvelles inscriptions.
          </p>

          <div className="sm-stagger mt-8 flex flex-wrap justify-center gap-3">
            {socialLinks.map(({ icon: Icon, label, className, href }) =>
              href ? (
                <Button
                  key={label}
                  asChild
                  className={`rounded-full px-5 text-white hover:opacity-90 ${className}`}
                >
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    {label}
                  </a>
                </Button>
              ) : (
                <span
                  key={label}
                  title="Bientôt disponible"
                  className={`inline-flex h-10 cursor-default items-center rounded-full px-5 text-sm font-medium text-white opacity-60 ${className}`}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {label}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      <HomeFooter />
    </main>
  );
}
