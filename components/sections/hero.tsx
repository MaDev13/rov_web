"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { getVerseOfDay } from "@/hooks/useVerseOfDay";
import { SITE } from "@/constants";
import { Button } from "@/components/ui/button";

export function Hero() {
  const verse = getVerseOfDay();

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden"
    >
      {/* Atmósfera clara */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-rov-green-lime/20 blur-3xl animate-float-soft" />
        <div
          className="absolute -right-16 bottom-32 h-80 w-80 rounded-full bg-rov-leaf/80 blur-3xl animate-float-soft"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 pb-16 pt-28 text-center sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold uppercase tracking-[0.35em] text-rov-green-bright"
        >
          Versículo del día
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <p className="font-display text-3xl font-medium leading-[1.25] text-rov-ink sm:text-4xl lg:text-5xl">
            &ldquo;{verse.text}&rdquo;
          </p>
          <footer className="mt-6 text-sm font-medium tracking-wide text-rov-green-mid sm:text-base">
            — {verse.reference}
          </footer>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mx-auto mt-10 h-px w-16 bg-gradient-to-r from-transparent via-rov-green-bright to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mx-auto mt-8 max-w-md text-base leading-relaxed text-rov-muted"
        >
          Un grupo cristiano pequeño. Un espacio para inspirarte y caminar juntos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button asChild size="lg">
            <a href={SITE.appUrl} target="_blank" rel="noopener noreferrer">
              Entrar a la app
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#inspira">Seguir inspirándome</Link>
          </Button>
        </motion.div>
      </div>

      <motion.a
        href="#nosotros"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-rov-green-bright transition-colors hover:text-rov-green"
        aria-label="Desplazarse hacia abajo"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2 }}
        >
          <ChevronDown className="h-7 w-7" />
        </motion.div>
      </motion.a>
    </section>
  );
}
