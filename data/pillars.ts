import { Music, Heart, Users, Sparkles } from "lucide-react";

export const pillars = [
  {
    id: "profesional",
    icon: Music,
    title: "Música profesional",
    description:
      "Formación, ensayo y dedicación en cada presentación. Calidad sonora y escénica desde el primer evento.",
  },
  {
    id: "proposito",
    icon: Heart,
    title: "Propósito cristiano",
    description:
      "Cada canción lleva un mensaje. Más que entretenimiento, adoración, esperanza e inspiración.",
  },
  {
    id: "equipo",
    icon: Users,
    title: "Seis voces, un solo corazón",
    description:
      "Un equipo de músicos apasionados que unieron sus talentos para servir a través de la música.",
  },
  {
    id: "pasion",
    icon: Sparkles,
    title: "Pasión por servir",
    description:
      "Bodas, iglesias, empresas y celebraciones. Nos adaptamos a tu evento con autenticidad y excelencia.",
  },
] as const;
