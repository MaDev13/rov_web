export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Member {
  id: string;
  name: string;
  instrument: string;
  description: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SongRequest {
  id: string;
  title: string;
  artist: string;
  from?: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  type: "photo" | "video";
  src: string;
  thumbnail: string;
  alt: string;
  category: string;
}

export interface Video {
  id: string;
  title: string;
  youtubeId: string;
  thumbnail: string;
  duration?: string;
}

export interface Verse {
  text: string;
  reference: string;
  chapter: string;
  image: string;
}

export interface Devotional {
  id: string;
  title: string;
  summary: string;
  image: string;
  date: string;
  slug: string;
}

export interface ShortVideo {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  youtubeId: string;
}

export interface GratitudeEntry {
  id: string;
  name: string;
  city: string;
  message: string;
  date: string;
  reactions: {
    amen: number;
    praying: number;
    inspired: number;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  event: string;
  rating: number;
  comment: string;
  image: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}
