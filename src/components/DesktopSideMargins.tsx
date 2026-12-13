"use client";

import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { weddingConfig } from "@/config/wedding";

/**
 * Cinema-grade framing for desktop viewports:
 * - Subtle blurred ambient backdrop behind the central editorial column
 * - Fixed left margin displaying the couple's Amharic monogram
 * - Fixed right margin displaying a minimal vertical scroll progress indicator
 */
export function DesktopSideMargins() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Subtle ambient blurred backdrop on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden md:block"
      >
        <Image
          src={weddingConfig.hero.image}
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover opacity-[0.07] blur-3xl dark:opacity-[0.12]"
        />
        <div className="absolute inset-0 bg-[var(--bg-primary)]/70" />
      </div>

      {/* Left fixed margin: Amharic monogram */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 left-8 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex xl:left-14"
      >
        <span className="h-10 w-[1px] bg-[var(--tibeb-border)]" />
        <p className="font-ethiopic text-sm tracking-[0.22em] text-[var(--accent)] [writing-mode:vertical-rl]">
          {weddingConfig.couple.monogramAmharic}
        </p>
        <span className="font-editorial text-xs italic tracking-widest text-[var(--text-muted)]">
          {weddingConfig.couple.monogramLatin}
        </span>
        <span className="h-10 w-[1px] bg-[var(--tibeb-border)]" />
      </aside>

      {/* Right fixed margin: Vertical scroll progress */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 right-8 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex xl:right-14"
      >
        <div className="relative h-28 w-[2px] overflow-hidden rounded-full bg-[var(--tibeb-border)]">
          <motion.div
            style={{ scaleY }}
            className="h-full w-full origin-top bg-[var(--accent)]"
          />
        </div>
        <span className="font-sans text-[9px] font-medium tracking-[0.26em] text-[var(--text-muted)] uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
      </aside>
    </>
  );
}
