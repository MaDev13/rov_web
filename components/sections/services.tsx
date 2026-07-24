"use client";

import { Heart, Church, Music, Users } from "lucide-react";
import { SITE } from "@/constants";
import { AnimatedSection, SectionHeading } from "@/components/ui/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SongRequestsBoard } from "@/components/sections/song-requests";

const lightServices = [
  {
    id: "iglesias",
    title: "Iglesias y grupos",
    description: "Alabanza, retiros y momentos de adoración con un corazón de servicio.",
    icon: Church,
  },
  {
    id: "bodas",
    title: "Bodas y celebraciones",
    description: "Música en vivo para días especiales, con calidez y propósito.",
    icon: Heart,
  },
  {
    id: "encuentros",
    title: "Encuentros íntimos",
    description: "Espacios pequeños, serenatas o reuniones donde la cercanía importa.",
    icon: Users,
  },
  {
    id: "musica",
    title: "Música con mensaje",
    description: "Repertorio que edifica. Si nos invitas, vamos con todo el corazón.",
    icon: Music,
  },
];

export function Services() {
  return (
    <AnimatedSection id="servicios" className="section-padding">
      <div className="container-rov">
        <SectionHeading
          eyebrow="También musicalizamos"
          title="Si quieres invitarnos"
          description="Somos un grupo que recién empieza. Si tienes un espacio donde nuestra música pueda servir, conversemos."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {lightServices.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.id}
                className="border-rov-line transition-all hover:border-rov-green-mid/30 hover:shadow-md"
              >
                <CardContent className="p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-rov-green-soft text-rov-green-mid">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-rov-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-rov-muted">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <SongRequestsBoard />

        <div className="mt-8 text-center">
          <Button asChild variant="outline" size="sm">
            <a href={`mailto:${SITE.email}`}>Escríbenos</a>
          </Button>
        </div>
      </div>
    </AnimatedSection>
  );
}
