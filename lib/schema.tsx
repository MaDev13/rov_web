import { SITE } from "@/constants";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    email: SITE.email,
    areaServed: "Colombia",
    genre: ["Música en vivo", "Gospel", "Pop", "Baladas", "Latina"],
    sameAs: [
      "https://www.instagram.com/contactorov.oficial/",
      "https://www.youtube.com/@rovoficial",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
