import Link from "next/link";
import { Mail } from "lucide-react";
import { NAV_ITEMS, SITE, SOCIAL_LINKS } from "@/constants";
import { RovWordmark } from "@/components/ui/rov-wordmark";

const socialIcons: Record<string, React.ReactNode> = {
  instagram: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  youtube: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rov-line bg-rov-mist">
      <div className="container-rov section-padding !py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <RovWordmark size="sm" />
            <p className="mt-4 text-sm leading-relaxed text-rov-muted">
              {SITE.description}
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-rov-line text-rov-muted transition-all hover:border-rov-green-mid/40 hover:text-rov-green"
                  aria-label={social.name}
                >
                  {socialIcons[social.icon]}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-rov-ink">Navegación</h4>
            <ul className="mt-4 space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-rov-muted transition-colors hover:text-rov-green"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-rov-ink">Contacto</h4>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 flex items-center gap-2 text-sm text-rov-muted transition-colors hover:text-rov-green"
            >
              <Mail className="h-4 w-4 shrink-0" />
              {SITE.email}
            </a>
            <p className="mt-6 text-sm text-rov-muted">
              Versículo diario · Devocionales · Pizarrón
            </p>
            <p className="mt-2 text-sm text-rov-muted">
              Un grupo pequeño, con el corazón abierto.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-rov-line pt-8 sm:flex-row">
          <p className="text-xs text-rov-muted">
            © {year} {SITE.name}. Todos los derechos reservados.
          </p>
          <p className="text-xs text-rov-muted">
            Más que canciones, un mensaje · Romanos 8:28
          </p>
        </div>
      </div>
    </footer>
  );
}
