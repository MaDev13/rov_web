"use client";

import { useEffect, useState } from "react";
import { Eraser, Pin, Plus } from "lucide-react";
import { AnimatedSection, SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const STARTER_NOTES = [
  "Hoy agradezco por…",
  "Una oración que quiero recordar:",
  "Algo que Dios me está enseñando:",
];

const STORAGE_KEY = "rov-pizarron-notes";

export function Pizarron() {
  const [notes, setNotes] = useState<string[]>(STARTER_NOTES);
  const [draft, setDraft] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setNotes(JSON.parse(saved) as string[]);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes, ready]);

  const addNote = () => {
    const text = draft.trim();
    if (!text) return;
    setNotes((prev) => [text, ...prev].slice(0, 12));
    setDraft("");
  };

  const removeNote = (index: number) => {
    setNotes((prev) => prev.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    setNotes([]);
  };

  return (
    <AnimatedSection id="pizarron" className="section-padding">
      <div className="container-rov">
        <SectionHeading
          eyebrow="Espacio abierto"
          title="El pizarrón de ROV"
          description="Un rincón sencillo para anotar una oración, una idea o algo por lo que das gracias. Se guarda solo en tu dispositivo."
        />

        <div className="chalkboard mx-auto max-w-4xl rounded-2xl p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm text-rov-green-lime">
              <Pin className="h-4 w-4" />
              Anota lo que el corazón te diga
            </p>
            {notes.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAll} className="text-rov-green-soft hover:text-white hover:bg-white/10">
                <Eraser className="h-4 w-4" />
                Limpiar
              </Button>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Escribe aquí… una oración, un versículo, una nota…"
              rows={3}
              className="border-white/15 bg-black/20 font-display text-base italic text-rov-green-soft placeholder:text-white/35"
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                  e.preventDefault();
                  addNote();
                }
              }}
            />
            <Button
              variant="default"
              className="shrink-0 sm:self-end"
              onClick={addNote}
              disabled={!draft.trim()}
            >
              <Plus className="h-4 w-4" />
              Anotar
            </Button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note, i) => (
              <button
                key={`${note.slice(0, 12)}-${i}`}
                type="button"
                onClick={() => removeNote(i)}
                className="group rounded-xl border border-white/10 bg-black/20 p-4 text-left transition-colors hover:border-rov-green-lime/40"
                title="Clic para quitar"
              >
                <p className="font-display text-sm leading-relaxed text-rov-green-soft italic">
                  {note}
                </p>
                <span className="mt-3 block text-[10px] uppercase tracking-wider text-white/40 opacity-0 transition-opacity group-hover:opacity-100">
                  Clic para borrar
                </span>
              </button>
            ))}
          </div>

          {notes.length === 0 && (
            <p className="py-10 text-center text-sm text-rov-green-soft/70">
              El pizarrón está vacío. ¿Qué quieres anotar hoy?
            </p>
          )}
        </div>
      </div>
    </AnimatedSection>
  );
}
