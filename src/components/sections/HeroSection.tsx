"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { TibebCrest } from "@/components/TibebMotifs";
import {
  AmbientGoldParticles,
  EASE_EDITORIAL,
  LineReveal,
} from "@/components/MotionPrimitives";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { hero, couple } = weddingConfig;

  return (
    <section
      aria-label="Opening Hero"
      className="relative flex h-[100dvh] min-h-[640px] w-full flex-col justify-end overflow-hidden bg-[#0C0B09]"
    >
      {/* Full-bleed Ken Burns hero photograph */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: prefersReducedMotion ? 1 : 1.12 }}
        animate={{ scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 2.6,
          ease: EASE_EDITORIAL,
        }}
      >
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 580px"
          className="object-cover object-[50%_20%]"
        />
      </motion.div>

      {/* Ambient gold dust & light leak */}
      <AmbientGoldParticles className="z-10" />

      {/* Editorial vignette scrim for crisp typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0C0B09]/92 via-[#0C0B09]/35 to-[#0C0B09]/25"
      />

      {/* Staggered editorial entrance */}
      <div className="relative z-20 flex flex-col items-center px-6 pb-10 text-center text-[#F5F0E6]">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_EDITORIAL }}
          className="mb-3 text-[#E0B44C]"
        >
          <TibebCrest className="h-9 w-24" />
        </motion.div>

        <LineReveal delay={0.3} immediate>
          <p className="font-ethiopic text-xs tracking-[0.18em] text-[#E0B44C] uppercase">
            {hero.eyebrowAmharic}
          </p>
        </LineReveal>

        <LineReveal delay={0.45} immediate className="mt-2.5">
          <h1 className="font-ethiopic text-[2.1rem] leading-[1.2] font-semibold tracking-tight text-[#FAF7F2] sm:text-[2.5rem]">
            {couple.amharicTitle}
          </h1>
        </LineReveal>

        <LineReveal delay={0.6} immediate className="mt-1">
          <p className="font-editorial text-2xl italic tracking-wide text-[#F5F0E6]/90 sm:text-3xl">
            {couple.englishTitle}
          </p>
        </LineReveal>

        <LineReveal delay={0.75} immediate className="mt-3">
          <p className="font-sans text-[11px] font-medium tracking-[0.22em] text-[#F5F0E6]/75 uppercase">
            {hero.subtitle}
          </p>
        </LineReveal>

        {/* Animated vertical scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.9 }}
          className="mt-7 flex flex-col items-center gap-2"
        >
          <span className="font-ethiopic text-[10px] tracking-[0.16em] text-[#E0B44C]/85">
            {hero.scrollPromptAmharic}
          </span>
          <div className="relative h-8 w-[1px] overflow-hidden bg-[#F5F0E6]/20">
            {!prefersReducedMotion && (
              <motion.span
                className="absolute top-0 left-0 h-4 w-full bg-[#E0B44C]"
                animate={{ y: ["-100%", "200%"] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
