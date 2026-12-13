"use client";

import Image from "next/image";
import { weddingConfig } from "@/config/wedding";
import { CurtainReveal, LineReveal } from "@/components/MotionPrimitives";

export function CoupleSection() {
  const { profiles } = weddingConfig.couple;

  return (
    <section
      aria-label="The Couple"
      className="px-5 py-14 sm:px-8 sm:py-16"
    >
      <div className="mb-10 text-center">
        <LineReveal>
          <p className="font-ethiopic text-xs tracking-[0.2em] text-[var(--accent)]">
            ሙሽሪት እና ሙሽራው
          </p>
        </LineReveal>
        <LineReveal delay={0.08} className="mt-1">
          <h2 className="font-editorial text-3xl font-normal tracking-wide text-[var(--text-primary)] sm:text-4xl">
            The Couple
          </h2>
        </LineReveal>
      </div>

      <div className="space-y-10">
        {profiles.map((person, index) => (
          <article
            key={person.nameEnglish}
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

            <div className="px-6 py-7 sm:px-8">
              <div className="flex items-baseline justify-between gap-3 border-b border-[var(--tibeb-border)] pb-3">
                <span className="font-ethiopic text-xs tracking-[0.16em] text-[var(--accent)]">
                  {person.roleAmharic}
                </span>
                <span className="font-sans text-[10px] font-medium tracking-[0.22em] text-[var(--text-muted)] uppercase">
                  {person.roleEnglish}
                </span>
              </div>

              <LineReveal className="mt-4">
                <h3 className="font-ethiopic text-2xl font-semibold text-[var(--text-primary)]">
                  {person.nameAmharic}
                </h3>
              </LineReveal>
              <LineReveal delay={0.08}>
                <p className="font-editorial text-xl italic text-[var(--accent)]">
                  {person.nameEnglish}
                </p>
              </LineReveal>

              {person.bio && (
                <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--text-muted)]">
                  {person.bio}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
