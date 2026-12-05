import { Facebook, Globe, Instagram, Youtube, type LucideIcon } from "lucide-react";

export type SocialLink = {
  icon: LucideIcon;
  label: string;
  className: string;
  /** Absent : le réseau n'est pas encore configuré (affiché sans lien). */
  href?: string;
};

/**
 * Réseaux sociaux du site public. Les URL se configurent via les variables
 * NEXT_PUBLIC_SOCIAL_* ; sans URL, le badge reste affiché mais n'est pas cliquable.
 */
export const socialLinks: SocialLink[] = [
  {
    icon: Facebook,
    label: "Facebook",
    className: "bg-blue-600",
    href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || undefined,
  },
  {
    icon: Instagram,
    label: "Instagram",
    className: "bg-pink-600",
    href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || undefined,
  },
  {
    icon: Youtube,
    label: "YouTube",
    className: "bg-red-600",
    href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || undefined,
  },
  {
    icon: Globe,
    label: "Site web",
    className: "bg-blue-950",
    href: process.env.NEXT_PUBLIC_SOCIAL_WEBSITE || "/",
  },
];
