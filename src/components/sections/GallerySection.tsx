"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { weddingConfig, type GalleryItem } from "@/config/wedding";
import { EASE_EDITORIAL, LineReveal } from "@/components/MotionPrimitives";
import { TibebDivider } from "@/components/TibebMotifs";

function GalleryCard({
  item,
  onSelect,
  parallaxOffset = 18,
  className = "",
}: {
  item: GalleryItem;
  onSelect: (item: GalleryItem) => void;
  parallaxOffset?: number;
  className?: string;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [parallaxOffset, -parallaxOffset]
  );

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(item)}
      style={{ y }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
      className={`group relative block w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${className}`}
    >
      <motion.div
        layoutId={`gallery-frame-${item.id}`}
        className={`relative w-full overflow-hidden rounded-xl border border-[var(--tibeb-border)] bg-[var(--bg-surface)] ${item.aspect}`}
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 92vw, 540px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          style={{ objectPosition: item.objectPosition ?? "50% 20%" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0B09]/78 via-transparent to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
        />
        <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
          <p className="font-ethiopic text-xs text-[#E0B44C] sm:text-sm">
            {item.amharicCaption}
          </p>
          <p className="font-editorial text-sm italic text-[#FAF7F2]/95 sm:text-base">
            {item.englishCaption}
          </p>
        </div>
      </motion.div>
    </motion.button>
  );
}

type GalleryBlock =
  | { type: "single"; item: GalleryItem }
  | { type: "pair"; left: GalleryItem; right: GalleryItem };

function groupGalleryItems(items: GalleryItem[]): GalleryBlock[] {
  const blocks: GalleryBlock[] = [];
  let i = 0;

  while (i < items.length) {
    const current = items[i];
    const next = items[i + 1];

    if (
      current.layout === "stagger-left" &&
      next &&
      next.layout === "stagger-right"
    ) {
      blocks.push({ type: "pair", left: current, right: next });
      i += 2;
    } else {
      blocks.push({ type: "single", item: current });
      i += 1;
    }
  }

  return blocks;
}

export function GallerySection() {
  const { gallery } = weddingConfig;
  const blocks = groupGalleryItems(gallery.items);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedIndex = gallery.items.findIndex((item) => item.id === selectedId);
  const activeItem = selectedIndex >= 0 ? gallery.items[selectedIndex] : null;

  const showPrev = () => {
    if (selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + gallery.items.length) % gallery.items.length;
    setSelectedId(gallery.items[prevIdx].id);
  };

  const showNext = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % gallery.items.length;
    setSelectedId(gallery.items[nextIdx].id);
  };

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
      if (e.key === "ArrowLeft") {
        const prevIdx =
          (selectedIndex - 1 + gallery.items.length) % gallery.items.length;
        setSelectedId(gallery.items[prevIdx].id);
      }
      if (e.key === "ArrowRight") {
        const nextIdx = (selectedIndex + 1) % gallery.items.length;
        setSelectedId(gallery.items[nextIdx].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeItem, gallery.items, selectedIndex]);

  return (
    <section aria-label="Curated Photo Gallery" className="px-5 py-16 sm:px-8">
      <div className="mb-12 text-center">
        <LineReveal>
          <p className="font-ethiopic text-xs tracking-[0.2em] text-[var(--accent)]">
            {gallery.sectionLabelAmharic} • {gallery.headingAmharic}
          </p>
        </LineReveal>
        <LineReveal delay={0.08} className="mt-1">
          <h2 className="font-editorial text-3xl font-normal tracking-wide text-[var(--text-primary)] sm:text-4xl">
            {gallery.headingEnglish}
          </h2>
        </LineReveal>
        <p className="mt-2 font-sans text-[11px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
          Tap any photograph to view
        </p>
      </div>

      <div className="space-y-10 sm:space-y-12">
        {blocks.map((block) => {
          if (block.type === "pair") {
            return (
              <div
                key={`${block.left.id}-${block.right.id}`}
                className="grid grid-cols-2 items-start gap-3.5 sm:gap-5"
              >
                <GalleryCard
                  item={block.left}
                  onSelect={(item) => setSelectedId(item.id)}
                  parallaxOffset={14}
                />
                <div className="mt-8 sm:mt-12">
                  <GalleryCard
                    item={block.right}
                    onSelect={(item) => setSelectedId(item.id)}
                    parallaxOffset={24}
                  />
                </div>
              </div>
            );
          }

          const isFull = block.item.layout === "full";
          return (
            <div
              key={block.item.id}
              className={isFull ? "-mx-5 sm:mx-0" : "mx-auto max-w-[92%]"}
            >
              <GalleryCard
                item={block.item}
                onSelect={(item) => setSelectedId(item.id)}
                parallaxOffset={isFull ? 16 : 20}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-14">
        <TibebDivider />
      </div>

      {/* Full-screen Framer Motion layoutId Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C0B09]/94 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close photograph"
              className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#E0B44C]/35 bg-[#161411]/80 text-[#F5F0E6] transition-colors hover:border-[#E0B44C]"
            >
              <X className="h-4 w-4" />
            </button>

            <motion.div
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x > 65) showPrev();
                else if (info.offset.x < -65) showNext();
              }}
              className="relative flex w-full max-w-[460px] flex-col items-center"
            >
              <motion.div
                layoutId={`gallery-frame-${activeItem.id}`}
                transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#E0B44C]/30 bg-[#161411] shadow-2xl"
              >
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 768px) 94vw, 460px"
                  className="object-cover"
                  style={{
                    objectPosition: activeItem.objectPosition ?? "50% 20%",
                  }}
                />
              </motion.div>

              <div className="mt-5 flex w-full items-center justify-between gap-4 px-1 text-[#F5F0E6]">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E0B44C]/30 bg-[#161411]/80 text-[#E0B44C] transition-colors hover:border-[#E0B44C]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="text-center">
                  <p className="font-ethiopic text-base text-[#E0B44C]">
                    {activeItem.amharicCaption}
                  </p>
                  <p className="font-editorial text-lg italic text-[#F5F0E6]">
                    {activeItem.englishCaption}
                  </p>
                  <p className="mt-0.5 font-sans text-[10px] tracking-[0.22em] text-[#9C9283] uppercase">
                    {activeItem.location} • {selectedIndex + 1} /{" "}
                    {gallery.items.length}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E0B44C]/30 bg-[#161411]/80 text-[#E0B44C] transition-colors hover:border-[#E0B44C]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
