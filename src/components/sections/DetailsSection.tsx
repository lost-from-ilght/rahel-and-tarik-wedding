"use client";

import { Calendar, Clock, MapPin, ArrowUpRight } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { TibebCornerFlourish } from "@/components/TibebMotifs";
import { LineReveal } from "@/components/MotionPrimitives";

export function DetailsSection() {
  const { details } = weddingConfig;

  return (
    <section
      aria-label="The Wedding Day"
      className="px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="mb-10 text-center">
        <LineReveal>
          <p className="font-ethiopic text-xs tracking-[0.2em] text-[var(--accent)]">
            {details.sectionLabelAmharic} • {details.headingAmharic}
          </p>
        </LineReveal>
        <LineReveal delay={0.08} className="mt-1">
          <h2 className="font-editorial text-3xl font-normal tracking-wide text-[var(--text-primary)] sm:text-4xl">
            {details.headingEnglish}
          </h2>
        </LineReveal>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[var(--tibeb-border)] bg-[var(--bg-surface)]/85 px-6 py-10 text-center shadow-[0_12px_40px_rgba(0,0,0,0.04)] sm:px-10 sm:py-12">
        <TibebCornerFlourish position="top-left" />
        <TibebCornerFlourish position="top-right" />
        <TibebCornerFlourish position="bottom-left" />
        <TibebCornerFlourish position="bottom-right" />

        <div className="space-y-8">
          {/* Date: Gregorian + Ethiopian Calendar */}
          <div className="flex flex-col items-center">
            <Calendar
              className="mb-2.5 h-4 w-4 text-[var(--accent)]"
              strokeWidth={1.5}
            />
            <span className="font-sans text-[10px] font-medium tracking-[0.24em] text-[var(--text-muted)] uppercase">
              Date
            </span>
            <p className="mt-1.5 font-editorial text-2xl font-medium text-[var(--text-primary)]">
              {details.gregorianDate}
            </p>
            <p className="mt-1 font-ethiopic text-sm text-[var(--accent)]">
              {details.ethiopianDate}
            </p>
          </div>

          <div className="mx-auto h-[1px] w-16 bg-[var(--tibeb-border)]" />

          {/* Time */}
          <div className="flex flex-col items-center">
            <Clock
              className="mb-2.5 h-4 w-4 text-[var(--accent)]"
              strokeWidth={1.5}
            />
            <span className="font-sans text-[10px] font-medium tracking-[0.24em] text-[var(--text-muted)] uppercase">
              Time
            </span>
            <p className="mt-1.5 font-sans text-sm font-medium text-[var(--text-primary)]">
              {details.time}
            </p>
            <p className="mt-1 font-ethiopic text-xs text-[var(--text-muted)]">
              {details.dressNoteAmharic} • {details.dressNoteEnglish}
            </p>
          </div>

          <div className="mx-auto h-[1px] w-16 bg-[var(--tibeb-border)]" />

          {/* Location */}
          <div className="flex flex-col items-center">
            <MapPin
              className="mb-2.5 h-4 w-4 text-[var(--accent)]"
              strokeWidth={1.5}
            />
            <span className="font-sans text-[10px] font-medium tracking-[0.24em] text-[var(--text-muted)] uppercase">
              Location
            </span>
            <p className="mt-1.5 font-editorial text-2xl font-medium text-[var(--text-primary)]">
              {details.venueName}
            </p>
            {details.venueAddress && (
              <p className="mt-1 font-ethiopic text-sm text-[var(--accent)]">
                {details.venueAddress}
              </p>
            )}

            {details.mapsUrl && (
              <a
                href={details.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[var(--tibeb-border)] bg-[var(--bg-primary)]/70 px-5 py-2 font-sans text-[11px] font-medium tracking-[0.18em] text-[var(--accent)] uppercase transition-all duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0C0B09]"
              >
                Open in Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
