"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface TibebProps {
  className?: string;
}

/**
 * Architectural Ethiopian Tibeb (ጥበብ) crest inspired by traditional
 * handwoven diamond & cross-hatch borders.
 */
export function TibebCrest({ className = "w-20 h-8" }: TibebProps) {
  const prefersReducedMotion = useReducedMotion();

  const drawTransition = (delay = 0) => ({
    duration: prefersReducedMotion ? 0 : 1.35,
    delay: prefersReducedMotion ? 0 : delay,
    ease: EASE_EDITORIAL,
  });

  return (
    <svg
      viewBox="0 0 120 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer hairline wings */}
      <motion.path
        d="M4 22H36M84 22H116"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
        initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={drawTransition(0.2)}
      />
      {/* Central diamond weave */}
      <motion.path
        d="M60 4L76 22L60 40L44 22L60 4Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="miter"
        initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={drawTransition(0.35)}
      />
      {/* Inner interlocking diamond */}
      <motion.path
        d="M60 11L69 22L60 33L51 22L60 11Z"
        stroke="currentColor"
        strokeWidth="0.75"
        initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={drawTransition(0.5)}
      />
      {/* Cross-hatch Habesha star */}
      <motion.path
        d="M60 15V29M53 22H67"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeLinecap="round"
        initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={drawTransition(0.65)}
      />
      {/* Flanking micro-diamonds */}
      <motion.path
        d="M39 22L44 17L49 22L44 27L39 22ZM71 22L76 17L81 22L76 27L71 22Z"
        stroke="currentColor"
        strokeWidth="0.7"
        initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={drawTransition(0.55)}
      />
    </svg>
  );
}

/**
 * Scroll-animated horizontal Tibeb geometric divider.
 */
export function TibebDivider({ className = "w-full max-w-[260px] h-7" }: TibebProps) {
  const prefersReducedMotion = useReducedMotion();

  const transition = (delay = 0) => ({
    duration: prefersReducedMotion ? 0 : 1.15,
    delay: prefersReducedMotion ? 0 : delay,
    ease: EASE_EDITORIAL,
  });

  return (
    <div className="flex items-center justify-center py-2">
      <svg
        viewBox="0 0 260 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <motion.path
          d="M2 14H98M162 14H258"
          stroke="var(--tibeb-border)"
          strokeWidth="1"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={transition(0)}
        />
        <motion.path
          d="M130 3L141 14L130 25L119 14L130 3Z"
          stroke="var(--accent)"
          strokeWidth="1"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={transition(0.15)}
        />
        <motion.path
          d="M110 8L116 14L110 20L104 14L110 8ZM150 8L156 14L150 20L144 14L150 8Z"
          stroke="var(--accent)"
          strokeWidth="0.8"
          strokeOpacity="0.75"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={transition(0.25)}
        />
        <motion.path
          d="M130 9V19M125 14H135"
          stroke="var(--accent)"
          strokeWidth="0.8"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={transition(0.35)}
        />
      </svg>
    </div>
  );
}

/**
 * Corner Tibeb geometric flourish for framing editorial detail cards.
 */
export function TibebCornerFlourish({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const prefersReducedMotion = useReducedMotion();

  const rotationClass = {
    "top-left": "top-3 left-3 rotate-0",
    "top-right": "top-3 right-3 rotate-90",
    "bottom-right": "bottom-3 right-3 rotate-180",
    "bottom-left": "bottom-3 left-3 -rotate-90",
  }[position];

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none absolute h-7 w-7 text-[var(--accent)] ${rotationClass}`}
      aria-hidden="true"
    >
      <motion.path
        d="M2 30V2H30"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.55"
        initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, ease: EASE_EDITORIAL }}
      />
      <motion.path
        d="M8 20V8H20"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.4"
        initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, delay: 0.15, ease: EASE_EDITORIAL }}
      />
      <motion.path
        d="M8 8L13 13L8 18L3 13L8 8Z"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.65"
        initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, delay: 0.25, ease: EASE_EDITORIAL }}
      />
    </svg>
  );
}
