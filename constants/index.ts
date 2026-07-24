import type { NavItem, SocialLink } from "@/types";

export const SITE = {
  name: "ROV",
  tagline: "Más que canciones, un mensaje",
  scripture: "Romanos 8:28",
  description:
    "ROV es un grupo cristiano pequeño que recién nace. Música con propósito, espacios de fe, versículos y comunidad.",
  url: "https://rov-musica.com",
  email: "contacto.rov@gmail.com",
  location: "Colombia",
  appUrl: "https://rov-theta.vercel.app",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Equipo", href: "#integrantes" },
  { label: "Inspira", href: "#inspira" },
  { label: "Pizarrón", href: "#pizarron" },
  { label: "Gratitud", href: "#gratitud" },
  { label: "Invítanos", href: "#servicios" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Instagram", href: "https://www.instagram.com/contactorov.oficial/", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com/@rovoficial", icon: "youtube" },
];

export const EVENT_TYPES = [
  "Iglesia / grupo",
  "Boda",
  "Celebración",
  "Encuentro íntimo",
  "Otro",
] as const;
