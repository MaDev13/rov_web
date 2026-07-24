"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Copy, Share2, BookOpen, Check, Play, Sparkles } from "lucide-react";
import { getVerseOfDay } from "@/hooks/useVerseOfDay";
import {
  featuredDevotional,
  featuredShortVideo,
  reflections,
  YOUTUBE_CHANNEL,
} from "@/data/inspira";
import { AnimatedSection, SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export function Inspira() {
  const verse = getVerseOfDay();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`"${verse.text}" — ${verse.reference}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Versículo del día — ROV",
        text: `"${verse.text}" — ${verse.reference}`,
      });
    } else {
      await handleCopy();
    }
  };

  return (
    <AnimatedSection id="inspira" className="relative section-padding overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-64 w-[70%] -translate-x-1/2 rounded-full bg-rov-green-lime/15 blur-3xl" />
      </div>

      <div className="container-rov relative">
        <SectionHeading
          eyebrow="ROV Inspira"
          title="Espacios abiertos para el alma"
          description="Un rinconcito de fe: versículo, reflexión y contenido para acompañarte en el día."
        />

        {/* Versículo — protagonista */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-rov-line bg-gradient-to-br from-white via-rov-green-soft/40 to-rov-mist p-8 shadow-sm sm:p-12 lg:p-14"
        >
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-rov-green-lime/20 blur-2xl" />
          <div className="absolute -bottom-10 -left-6 h-36 w-36 rounded-full bg-rov-leaf/80 blur-2xl" />

          <div className="relative text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-rov-green-mid/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-rov-green-mid">
              <Sparkles className="h-3.5 w-3.5" />
              Versículo del día
            </span>

            <blockquote className="mt-8">
              <p className="font-display text-2xl font-medium leading-snug text-rov-ink sm:text-3xl lg:text-4xl lg:leading-[1.3]">
                &ldquo;{verse.text}&rdquo;
              </p>
              <footer className="mt-6 text-base font-semibold text-rov-green-mid">
                — {verse.reference}
              </footer>
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <Button variant="default" size="sm" onClick={handleCopy}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copiado" : "Copiar"}
              </Button>
              <Button variant="secondary" size="sm" onClick={handleShare}>
                <Share2 className="h-4 w-4" /> Compartir
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a
                  href={`https://www.bible.com/search/bibles?q=${encodeURIComponent(verse.chapter)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BookOpen className="h-4 w-4" /> Leer capítulo
                </a>
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Tres espacios equilibrados */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {/* Devocional */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-rov-line bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={featuredDevotional.image}
                alt={featuredDevotional.title}
                fill
                className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rov-ink/40 to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-rov-green">
                Devocional
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-lg font-semibold text-rov-ink">
                {featuredDevotional.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-rov-muted">
                {featuredDevotional.summary}
              </p>
              <button
                type="button"
                className="mt-4 text-left text-sm font-medium text-rov-green-mid transition-colors hover:text-rov-green"
              >
                Leer más →
              </button>
            </div>
          </motion.article>

          {/* Reflexiones */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18, duration: 0.5 }}
            className="flex flex-col gap-4 rounded-[1.5rem] border border-rov-line bg-white p-5 shadow-sm sm:p-6"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rov-green-mid">
              Reflexión
            </span>
            <div className="flex flex-1 flex-col gap-4">
              {reflections.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-rov-mist/80 p-4 transition-colors hover:bg-rov-green-soft"
                >
                  <p className="text-xs font-semibold text-rov-green">{item.title}</p>
                  <p className="mt-2 font-display text-base italic leading-relaxed text-rov-ink">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Video corto */}
          <motion.a
            href={YOUTUBE_CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.26, duration: 0.5 }}
            className="group relative flex min-h-[280px] flex-col overflow-hidden rounded-[1.5rem] border border-rov-line shadow-sm"
          >
            <Image
              src={featuredShortVideo.thumbnail}
              alt={featuredShortVideo.title}
              fill
              className="object-cover object-[center_35%] transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rov-ink/85 via-rov-ink/35 to-rov-ink/10" />
            <div className="relative mt-auto flex flex-col p-5">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-rov-green shadow-lg transition-transform group-hover:scale-110">
                <Play className="ml-0.5 h-6 w-6 fill-current" />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rov-green-lime">
                Canal oficial · YouTube
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">
                @rovoficial
              </h3>
              <p className="mt-1 text-sm text-white/75">Ver videos de ROV</p>
            </div>
          </motion.a>
        </div>
      </div>
    </AnimatedSection>
  );
}
