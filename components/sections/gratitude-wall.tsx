"use client";

import { useState } from "react";
import { AnimatedSection, SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";

const reflections = [
  {
    id: "1",
    prompt: "¿Por qué un muro de gratitud?",
    text: "Creemos que agradecer transforma la perspectiva. Este espacio nacerá para que nuestra comunidad comparta las bendiciones que Dios obra cada día.",
  },
  {
    id: "2",
    prompt: "Romanos 8:28",
    text: "Sabemos que a los que aman a Dios, todas las cosas les ayudan a bien. Esa convicción es el fundamento de todo lo que hacemos en ROV.",
  },
  {
    id: "3",
    prompt: "Tu voz importa",
    text: "Pronto podrás compartir tu testimonio de gratitud aquí. Mientras tanto, te invitamos a reflexionar: ¿por qué estás agradecido hoy?",
  },
];

export function GratitudeWall() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <AnimatedSection id="gratitud" className="section-padding">
      <div className="container-rov">
        <SectionHeading
          eyebrow="Muro de gratitud"
          title="Cada día hay una razón para dar gracias"
          description="Un espacio que estamos construyendo para nuestra comunidad. Pronto podrás compartir tu testimonio y animar a otros."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {reflections.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-rov-line bg-white p-6 shadow-sm"
            >
              <p className="text-xs font-medium uppercase tracking-widest text-rov-green-mid">
                {item.prompt}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-rov-muted">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-dashed border-rov-green-mid/30 bg-rov-green-soft/60 p-8 text-center">
          <p className="font-display text-lg text-rov-ink">
            Esta comunidad está comenzando
          </p>
          <p className="mt-2 text-sm text-rov-muted">
            Sé de los primeros en compartir tu gratitud cuando abramos este espacio.
          </p>
          <Button variant="default" size="lg" className="mt-6" onClick={() => setModalOpen(true)}>
            Quiero anotar mi gratitud
          </Button>
        </div>
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Próximamente</DialogTitle>
            <DialogDescription>
              Estamos preparando este espacio para que puedas compartir tu testimonio de gratitud con nuestra comunidad. Mientras tanto, reflexiona sobre las bendiciones de hoy y síguenos en redes para no perderte el lanzamiento.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </AnimatedSection>
  );
}
