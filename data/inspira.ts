import type { Devotional, ShortVideo } from "@/types";

export const YOUTUBE_CHANNEL = "https://www.youtube.com/@rovoficial";

export const featuredDevotional: Devotional = {
  id: "1",
  title: "La música como acto de adoración",
  summary:
    "Cada nota puede convertirse en oración. Reflexiona con nosotros sobre cómo la música acerca el corazón a Dios.",
  image: "/images/devotional-cover.png",
  date: "2026-07-23",
  slug: "musica-como-adoracion",
};

export const featuredShortVideo: ShortVideo = {
  id: "1",
  title: "Visita nuestro canal",
  thumbnail: "/images/youtube-cover.png",
  duration: "YouTube",
  youtubeId: "rovoficial",
};

export const reflections = [
  {
    id: "1",
    title: "Para meditar hoy",
    text: "¿En qué área de tu vida necesitas recordar que Dios es tu amparo?",
  },
  {
    id: "2",
    title: "Oración sencilla",
    text: "Señor, hoy elijo confiar. Sé mi fortaleza cuando me sienta débil.",
  },
];
