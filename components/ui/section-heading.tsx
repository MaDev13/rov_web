"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
  id,
}: AnimatedSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 lg:mb-16 ${align === "center" ? "text-center mx-auto max-w-3xl" : "text-left max-w-2xl"}`}
    >
      {eyebrow && (
        <span className="mb-3 inline-block text-sm font-medium uppercase tracking-widest text-rov-green-mid">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl font-bold tracking-tight text-rov-ink sm:text-4xl lg:text-5xl ${light ? "text-rov-ink" : ""}`}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-rov-muted sm:text-lg">
          {description}
        </p>
      )}
      <div
        className={`mt-6 h-px w-16 bg-gradient-to-r from-rov-green-bright to-transparent ${align === "center" ? "mx-auto" : ""}`}
      />
    </div>
  );
}
