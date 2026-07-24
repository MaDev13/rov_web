import type { GalleryItem } from "@/types";

const IMG = "https://images.unsplash.com/photo";

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    type: "photo",
    src: "/images/hero-banner.png",
    thumbnail: "/images/hero-banner.png",
    alt: "ROV — Identidad del grupo",
    category: "El equipo",
  },
  {
    id: "2",
    type: "photo",
    src: `${IMG}-1493225457124-a3eb161ffa5f?w=800`,
    thumbnail: `${IMG}-1493225457124-a3eb161ffa5f?w=400`,
    alt: "Ensayo musical — preparación",
    category: "Ensayos",
  },
  {
    id: "3",
    type: "photo",
    src: `${IMG}-1511379938943-a6bfacadbe3f?w=800`,
    thumbnail: `${IMG}-1511379938943-a6bfacadbe3f?w=400`,
    alt: "Instrumentos y música en vivo",
    category: "Detrás de escena",
  },
  {
    id: "4",
    type: "photo",
    src: `${IMG}-1516280440614-37939bbacd81?w=800`,
    thumbnail: `${IMG}-1516280440614-37939bbacd81?w=400`,
    alt: "Músicos en escena",
    category: "El equipo",
  },
  {
    id: "5",
    type: "photo",
    src: `${IMG}-1470225620780-dba8ba36b745?w=800`,
    thumbnail: `${IMG}-1470225620780-dba8ba36b745?w=400`,
    alt: "Ambiente de presentación en vivo",
    category: "Detrás de escena",
  },
  {
    id: "6",
    type: "photo",
    src: `${IMG}-1493225457124-a3eb161ffa5f?w=800`,
    thumbnail: `${IMG}-1493225457124-a3eb161ffa5f?w=400`,
    alt: "Ensayo del grupo",
    category: "Ensayos",
  },
];
