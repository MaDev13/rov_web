"use client";

import { AnimatedSection, SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { RovWordmark } from "@/components/ui/rov-wordmark";
import { SITE } from "@/constants";

const values = [
  { title: "Fe", description: "Nuestra música y nuestro tiempo nacen de un corazón que adora." },
  { title: "Cercanía", description: "Somos un grupo pequeño: queremos conocerte y caminar juntos." },
  { title: "Autenticidad", description: "Sin pretensiones. Solo talento, propósito y ganas de servir." },
  { title: "Comunidad", description: "Devocionales, versículos y espacios abiertos para crecer en fe." },
];

export function About() {
  return (
    <AnimatedSection id="nosotros" className="section-padding">
      <div className="container-rov">
        <SectionHeading
          eyebrow="Quiénes somos"
          title="Un grupo cristiano que recién nace"
          description="ROV no es una marca con décadas de historia. Somos amigos unidos por la música y la fe, dando nuestros primeros pasos juntos."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-rov-mist via-rov-green-soft to-rov-leaf p-10 sm:min-h-[360px]">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-rov-green-lime/25 blur-2xl" />
            <RovWordmark size="lg" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-rov-green-mid">
              {SITE.scripture}
            </p>
            <p className="mt-2 text-sm text-rov-muted">{SITE.tagline}</p>
            <Badge className="mt-6 border-rov-green-mid/20 bg-white/70 text-rov-green">
              Grupo pequeño · recién naciendo
            </Badge>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-rov-green">
                Más que canciones, un mensaje
              </h3>
              <p className="mt-3 leading-relaxed text-rov-muted">
                Queremos que este sitio sea un lugar para conocernos: quiénes somos,
                qué nos mueve y cómo puedes acompañarnos — ya sea con una oración,
                siguiendo nuestro contenido o invitándonos a un espacio especial.
              </p>
              <p className="mt-3 leading-relaxed text-rov-muted">
                Aquí encontrarás versículos, reflexiones y un pizarrón abierto para
                anotar lo que Dios pone en tu corazón.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-rov-line bg-white p-5 shadow-sm">
                <h4 className="font-display text-lg font-semibold text-rov-ink">Para qué existimos</h4>
                <p className="mt-2 text-sm leading-relaxed text-rov-muted">
                  Inspirar con música y fe. Compartir esperanza. Crear espacios sencillos
                  donde la gente se acerque a Dios.
                </p>
              </div>
              <div className="rounded-2xl border border-rov-line bg-white p-5 shadow-sm">
                <h4 className="font-display text-lg font-semibold text-rov-ink">Hacia dónde vamos</h4>
                <p className="mt-2 text-sm leading-relaxed text-rov-muted">
                  Crecer con autenticidad: más comunidad, más contenido que edifique,
                  y música que sirva donde se nos abra la puerta.
                </p>
              </div>
            </div>

            <div>
              <h4 className="mb-4 font-display text-lg font-semibold text-rov-ink">Lo que nos mueve</h4>
              <div className="grid gap-3 sm:grid-cols-2">
                {values.map((v) => (
                  <div key={v.title} className="flex items-start gap-3">
                    <Badge className="mt-0.5 shrink-0 border-rov-green-mid/20 bg-rov-green-soft text-rov-green">
                      {v.title}
                    </Badge>
                    <p className="text-sm text-rov-muted">{v.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
