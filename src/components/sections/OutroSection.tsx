"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import {
  AmbientGoldParticles,
  EASE_EDITORIAL,
  LineReveal,
} from "@/components/MotionPrimitives";
import { TibebCrest } from "@/components/TibebMotifs";

export function OutroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { outro } = weddingConfig;

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <footer
      aria-label="Closing Portrait"
      className="relative flex min-h-[82dvh] w-full flex-col justify-end overflow-hidden bg-[#0C0B09]"
    >
      <Image
        src={outro.image}
        alt={outro.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, 580px"
        className="object-cover object-[50%_20%]"
      />

      <AmbientGoldParticles className="z-10" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0C0B09]/95 via-[#0C0B09]/45 to-[#0C0B09]/20"
      />

      <div className="relative z-20 flex flex-col items-center px-6 pb-14 text-center text-[#F5F0E6]">
        <div className="mb-4 text-[#E0B44C]">
          <TibebCrest className="h-8 w-20" />
        </div>

        <LineReveal>
          <p className="font-ethiopic text-2xl font-semibold text-[#FAF7F2] sm:text-3xl">
            {outro.amharicThanks}
          </p>
        </LineReveal>

        <LineReveal delay={0.1} className="mt-1.5">
          <p className="font-editorial text-xl italic text-[#F5F0E6]/85 sm:text-2xl">
            {outro.englishThanks}
          </p>
        </LineReveal>

        <p className="mt-4 font-ethiopic text-xs tracking-[0.18em] text-[#E0B44C]/90">
          {outro.signature}
        </p>

        <motion.button
          type="button"
          onClick={handleBackToTop}
          whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#E0B44C]/40 bg-[#161411]/75 px-5 py-2.5 font-sans text-[11px] font-medium tracking-[0.2em] text-[#E0B44C] uppercase backdrop-blur-md transition-colors hover:border-[#E0B44C] hover:bg-[#E0B44C] hover:text-[#0C0B09]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          {outro.backToTopLabel}
        </motion.button>
      </div>
    </footer>
  );
}
