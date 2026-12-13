"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { TibebDivider } from "@/components/TibebMotifs";

function IlluminatedLine({
  text,
  index,
  total,
  progress,
  isAmharic,
}: {
  text: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  isAmharic: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const start = (index / total) * 0.45 + 0.08;
  const peak = Math.min(start + 0.25, 0.85);

  const opacity = useTransform(progress, [start, peak], [0.22, 1]);
  const filter = useTransform(
    progress,
    [start, peak],
    ["blur(3px)", "blur(0px)"]
  );

  return (
    <motion.p
      style={prefersReducedMotion ? undefined : { opacity, filter }}
      className={
        isAmharic
          ? "font-ethiopic text-xl leading-[1.75] font-normal text-[var(--text-primary)] sm:text-2xl"
          : "font-editorial text-lg leading-relaxed italic text-[var(--text-muted)] sm:text-xl"
      }
    >
      {text}
    </motion.p>
  );
}

export function BlessingSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "center 0.4"],
  });

  const { blessing } = weddingConfig;

  return (
    <section
      ref={containerRef}
      aria-label="Amharic Blessing and Welcome"
      className="relative px-6 py-20 text-center sm:px-8 sm:py-24"
    >
      <div className="mb-8 flex flex-col items-center gap-1">
        <span className="font-ethiopic text-xs tracking-[0.2em] text-[var(--accent)]">
          {blessing.sectionLabelAmharic}
        </span>
        <span className="font-sans text-[10px] font-medium tracking-[0.26em] text-[var(--text-muted)] uppercase">
          {blessing.sectionLabelEnglish}
        </span>
      </div>

      <TibebDivider />

      <div className="my-10 space-y-3">
        {blessing.amharicLines.map((line, i) => (
          <IlluminatedLine
            key={line}
            text={line}
            index={i}
            total={blessing.amharicLines.length}
            progress={scrollYProgress}
            isAmharic
          />
        ))}
      </div>

      <div className="mx-auto max-w-md space-y-2">
        {blessing.englishLines.map((line, i) => (
          <IlluminatedLine
            key={line}
            text={line}
            index={i}
            total={blessing.englishLines.length}
            progress={scrollYProgress}
            isAmharic={false}
          />
        ))}
      </div>

      <p className="mt-8 font-ethiopic text-[11px] tracking-[0.18em] text-[var(--accent)]">
        {blessing.attribution}
      </p>

      <div className="mt-8">
        <TibebDivider />
      </div>
    </section>
  );
}
