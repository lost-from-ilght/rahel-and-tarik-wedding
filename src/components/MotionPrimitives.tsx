"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

/**
 * Wraps the application in Lenis inertial smooth scrolling.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  return <>{children}</>;
}

/**
 * Razor-thin gold scroll progress indicator pinned to the top viewport edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
    />
  );
}

/**
 * Masked upward text line reveal.
 */
export function LineReveal({
  children,
  delay = 0,
  className = "",
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once: true, amount: 0.3 },
            })}
        transition={{
          duration: 0.9,
          delay,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Editorial image curtain reveal (clipPath inset wipe + subtle un-zoom).
 */
export function CurtainReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{
        clipPath: "inset(14% 0% 14% 0%)",
        opacity: 0.65,
      }}
      whileInView={{
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 1.15,
        delay,
        ease: EASE_EDITORIAL,
      }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.09 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 1.4,
          delay,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const GOLD_DUST_PARTICLES = [
  { id: 1, left: "14%", top: "24%", size: 3, duration: 9, delay: 0 },
  { id: 2, left: "78%", top: "18%", size: 2, duration: 11, delay: 1.2 },
  { id: 3, left: "32%", top: "68%", size: 2.5, duration: 10, delay: 2.4 },
  { id: 4, left: "86%", top: "54%", size: 3, duration: 12, delay: 0.8 },
  { id: 5, left: "54%", top: "36%", size: 2, duration: 8.5, delay: 3.1 },
  { id: 6, left: "22%", top: "82%", size: 2.5, duration: 11.5, delay: 1.7 },
  { id: 7, left: "66%", top: "76%", size: 2, duration: 9.5, delay: 2.8 },
];

/**
 * GPU-accelerated floating gold dust particles & soft light-leak shimmer.
 */
export function AmbientGoldParticles({
  className = "",
}: {
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Subtle warm light-leak aura */}
      <div
        className="animate-light-leak absolute -top-1/4 -left-1/4 h-[140%] w-[140%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(224, 180, 76, 0.14) 0%, transparent 55%)",
        }}
      />
      {GOLD_DUST_PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#E0B44C]"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 8px rgba(224, 180, 76, 0.55)",
          }}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            opacity: [0, 0.65, 0.2, 0.7, 0],
            y: [-10, -34, -56],
            x: [0, 6, -4],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
