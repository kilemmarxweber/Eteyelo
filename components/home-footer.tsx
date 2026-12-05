import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { KlambocoreLogoMark } from "@/components/brand/klambocore-logo-mark";
import { socialLinks } from "@/lib/home/social-links";

const footerLinkClass =
  "relative inline-block transition hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-white after:transition-all after:duration-300 hover:after:w-full";

export function HomeFooter() {
  return (
    <footer id="contact" className="bg-blue-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="inline-flex rounded-xl bg-white p-1.5">
              <KlambocoreLogoMark />
            </span>
            <span className="text-2xl font-black">Klambocore</span>
          </Link>

          <p className="mt-5 text-sm leading-6 text-blue-100/70">
            Plateforme moderne pour découvrir, promouvoir et digitaliser les
            établissements scolaires en RDC.
          </p>

          <div className="mt-6">
            <p className="text-sm font-bold text-white">
              Suivez la vie des écoles
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {socialLinks.map(({ icon: Icon, label, className, href }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${className}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    key={label}
                    role="img"
                    aria-label={`${label} (bientôt disponible)`}
                    title={`${label} — bientôt disponible`}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white opacity-50 ${className}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-black text-white">Services</h4>
          <ul className="mt-5 space-y-3 text-sm text-blue-100/70">
            {[
              ["Établissements", "/etablissements"],
              ["Inscription école", "/inscription-ecole"],
              ["Inscription élève", "/inscription"],
              ["Résultats en ligne", "/resultats"],
            ].map(([label, href]) => (
              <li key={label}>
                <Link href={href} className={footerLinkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-black text-white">Entreprise</h4>
          <ul className="mt-5 space-y-3 text-sm text-blue-100/70">
            {[
              ["À propos", "/about"],
              ["Contact", "/contact"],
              ["Support", "/support"],
              ["Partenaires", "/#partenaires"],
            ].map(([label, href]) => (
              <li key={label}>
                <Link href={href} className={footerLinkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-black text-white">Contact</h4>
          <div className="mt-5 space-y-4 text-sm text-blue-100/70">
            <a href="tel:+243844952966" className="flex items-center gap-2 transition hover:text-white">
              <Phone className="h-4 w-4" /> +243 844 952 966
            </a>
            <a href="mailto:contact@klambocore.com" className="flex items-center gap-2 transition hover:text-white">
              <Mail className="h-4 w-4" /> contact@klambocore.com
            </a>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Kinshasa, RDC
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 px-6 py-6 text-center text-sm text-blue-100/60 md:flex-row md:items-center md:justify-between md:text-left">
        <p>
          © {new Date().getFullYear()} Klambocore Sarl — Tous droits réservés.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          {[
            ["Conditions", "/terms"],
            ["Confidentialité", "/privacy"],
          ].map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="transition hover:text-white"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
