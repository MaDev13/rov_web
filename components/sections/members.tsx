"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { members } from "@/data/members";
import { AnimatedSection, SectionHeading } from "@/components/ui/section-heading";

export function Members() {
  return (
    <AnimatedSection id="integrantes" className="section-padding section-alt">
      <div className="container-rov">
        <SectionHeading
          eyebrow="El equipo"
          title="Las personas detrás de ROV"
          description="Seis amigos unidos por la fe y la música. Este es el rostro de un grupo que recién comienza."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, i) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                delay: i * 0.07,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-[1.75rem] shadow-md shadow-rov-green/5"
            >
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover object-[center_18%] scale-110 transition-transform duration-700 ease-out group-hover:scale-[1.18]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Overlay translúcido */}
              <div className="absolute inset-0 bg-gradient-to-t from-rov-ink/80 via-rov-ink/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-rov-green/0 transition-colors duration-500 group-hover:bg-rov-green/10" />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <motion.div
                  initial={false}
                  className="translate-y-1 transition-transform duration-500 group-hover:translate-y-0"
                >
                  <h3 className="font-display text-xl font-semibold text-white drop-shadow-sm sm:text-2xl">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-rov-green-lime">
                    {member.instrument}
                  </p>
                  <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-white/90 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {member.description}
                  </p>
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
