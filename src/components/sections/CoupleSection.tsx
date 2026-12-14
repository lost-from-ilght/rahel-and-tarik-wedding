"use client";

import Image from "next/image";
import { weddingConfig } from "@/config/wedding";
import { CurtainReveal, LineReveal } from "@/components/MotionPrimitives";

export function CoupleSection() {
  const { profiles, sectionTitleAmharic } = weddingConfig.couple;

  return (
    <section
      aria-label={sectionTitleAmharic}
      className="px-5 py-14 sm:px-8 sm:py-16"
    >
      <div className="mb-10 text-center">
        <LineReveal>
          <h2 className="font-ethiopic text-2xl font-semibold tracking-wide text-[var(--text-primary)] sm:text-3xl">
            {sectionTitleAmharic}
          </h2>
        </LineReveal>
      </div>

      <div className="space-y-10">
        {profiles.map((person, index) => (
          <article
            key={person.nameAmharic}
            className="overflow-hidden rounded-2xl border border-[var(--tibeb-border)] bg-[var(--bg-surface)]/75 transition-colors duration-500"
          >
            <CurtainReveal delay={index * 0.1}>
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={person.image}
                  alt={person.imageAlt}
                  fill
                  sizes="(max-width: 768px) 92vw, 520px"
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                  style={{ objectPosition: person.objectPosition }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--bg-surface)]/70 to-transparent"
                />
              </div>
            </CurtainReveal>

            <div className="px-6 py-7 text-center sm:px-8">
              <span className="font-ethiopic text-xs tracking-[0.18em] text-[var(--accent)]">
                {person.roleAmharic}
              </span>

              <LineReveal className="mt-2">
                <h3 className="font-ethiopic text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                  {person.nameAmharic}
                </h3>
              </LineReveal>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
