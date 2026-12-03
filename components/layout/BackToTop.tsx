"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";

const SIZE = 64;
const RADIUS = 27.5;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * Two seamless wave tiles. Each path is three periods wide so it can drift by
 * one period (64 user units) without exposing an edge.
 */
const WAVE_FRONT =
  "M0 6 Q 16 2 32 6 T 64 6 T 96 6 T 128 6 T 160 6 T 192 6 V 90 H 0 Z";
const WAVE_BACK =
  "M0 6 Q 16 10 32 6 T 64 6 T 96 6 T 128 6 T 160 6 T 192 6 V 90 H 0 Z";

export default function BackToTop() {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipId = `btt-clip-${uid}`;
  const liquidId = `btt-liquid-${uid}`;
  const waveId = `btt-wave-${uid}`;
  const ringId = `btt-ring-${uid}`;

  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const ringOffset = useTransform(
    smoothProgress,
    (value) => CIRCUMFERENCE * (1 - value),
  );
  const liquidY = useTransform(smoothProgress, [0, 1], [58, -12]);

  const metrics = useRef({ heroBottom: 0, end: 1 });
  const visibleRef = useRef(false);
  const frameRef = useRef(0);

  /**
   * Cache geometry so the scroll handler never forces a layout read.
   * Re-measured on resize and whenever the document height changes.
   */
  const measure = useCallback(() => {
    const hero =
      document.querySelector<HTMLElement>("[data-hero]") ??
      document.querySelector<HTMLElement>("#home") ??
      document.querySelector<HTMLElement>("main section");
    const footer = document.querySelector<HTMLElement>("footer");
    const scrollY = window.scrollY;
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1,
    );

    const heroBottom = hero
      ? hero.getBoundingClientRect().bottom + scrollY
      : window.innerHeight;
    const footerTop = footer
      ? footer.getBoundingClientRect().top + scrollY
      : document.documentElement.scrollHeight;

    // Reach 100% as the footer enters the viewport.
    const end = Math.min(
      Math.max(footerTop - window.innerHeight, 1),
      maxScroll,
    );

    metrics.current = { heroBottom, end };
  }, []);

  const update = useCallback(() => {
    const y = window.scrollY;
    const { heroBottom, end } = metrics.current;

    progress.set(Math.min(Math.max(y / end, 0), 1));

    // Stay hidden until the hero has essentially scrolled away.
    const shouldShow = y > heroBottom - window.innerHeight * 0.1;
    if (shouldShow !== visibleRef.current) {
      visibleRef.current = shouldShow;
      setVisible(shouldShow);
    }
  }, [progress]);

  const scheduleUpdate = useCallback(() => {
    if (frameRef.current) return;

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      update();
    });
  }, [update]);

  useEffect(() => {
    measure();
    scheduleUpdate();

    const handleResize = () => {
      measure();
      scheduleUpdate();
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    const observer = new ResizeObserver(handleResize);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      observer.disconnect();

      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [measure, scheduleUpdate]);

  // Client-side route changes swap the hero/footer elements without remounting
  // the root layout, so recalculate once the new page has rendered.
  useEffect(() => {
    measure();
    scheduleUpdate();
  }, [pathname, measure, scheduleUpdate]);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed right-4 z-[60] sm:right-6"
          style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={
            reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 20 }
          }
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="group relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 scale-110 rounded-full bg-accent/20 blur-xl transition-all duration-500 group-hover:scale-125 group-hover:bg-accent/35"
            />

            <motion.button
              type="button"
              onClick={handleClick}
              aria-label="Back to top"
              title="Back to top"
              className="relative grid size-14 place-items-center overflow-hidden rounded-full border border-white/15 bg-white/[0.06] text-white shadow-[0_18px_45px_-12px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl transition-colors duration-300 hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:size-16"
              whileHover={reduceMotion ? undefined : { scale: 1.06 }}
              whileTap={reduceMotion ? undefined : { scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
            >
              {/* Liquid fill */}
              <span
                aria-hidden="true"
                className="absolute inset-[3px] overflow-hidden rounded-full"
              >
                <svg
                  viewBox={`0 0 ${SIZE} ${SIZE}`}
                  className="absolute inset-0 size-full"
                  aria-hidden="true"
                >
                  <defs>
                    <clipPath id={clipId}>
                      <circle cx="32" cy="32" r="29" />
                    </clipPath>
                    <linearGradient
                      id={liquidId}
                      x1="0"
                      y1="64"
                      x2="0"
                      y2="0"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#ff0055" />
                      <stop offset="55%" stopColor="#ff2f74" />
                      <stop offset="100%" stopColor="#ff8fb3" />
                    </linearGradient>
                    <linearGradient
                      id={waveId}
                      x1="0"
                      y1="64"
                      x2="0"
                      y2="0"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#ff3d7f" />
                      <stop offset="100%" stopColor="#ffc2d6" />
                    </linearGradient>
                  </defs>

                  <g clipPath={`url(#${clipId})`}>
                    <circle
                      cx="32"
                      cy="32"
                      r="29"
                      fill="rgba(255,255,255,0.04)"
                    />

                    <motion.g style={{ y: liquidY }} className="will-change-transform">
                      <g className="[animation:btt-wave-drift_11s_linear_infinite_reverse] motion-reduce:[animation:none]">
                        <path
                          d={WAVE_BACK}
                          fill={`url(#${waveId})`}
                          opacity="0.55"
                        />
                      </g>
                      <g className="[animation:btt-wave-drift_7s_linear_infinite] motion-reduce:[animation:none]">
                        <path
                          d={WAVE_FRONT}
                          fill={`url(#${liquidId})`}
                          opacity="0.95"
                        />
                      </g>
                    </motion.g>
                  </g>
                </svg>
              </span>

              {/* Glass highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_22%,rgba(255,255,255,0.22),transparent_42%)]"
              />

              {/* Progress ring */}
              <svg
                viewBox={`0 0 ${SIZE} ${SIZE}`}
                className="absolute inset-0 size-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id={ringId}
                    x1="0"
                    y1="64"
                    x2="64"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#ff0055" />
                    <stop offset="55%" stopColor="#ff5c8a" />
                    <stop offset="100%" stopColor="#ffd1e0" />
                  </linearGradient>
                </defs>
                <circle
                  cx="32"
                  cy="32"
                  r={RADIUS}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r={RADIUS}
                  fill="none"
                  stroke={`url(#${ringId})`}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  style={{ strokeDashoffset: ringOffset }}
                  transform="rotate(-90 32 32)"
                  className="drop-shadow-[0_0_5px_rgba(255,0,85,0.65)]"
                />
              </svg>

              <span className="relative z-10 grid size-7 place-items-center rounded-full border border-white/10 bg-black/15 backdrop-blur-md transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-white/25 group-hover:bg-black/25 sm:size-8">
                <ArrowUp
                  size={16}
                  strokeWidth={2.4}
                  className="drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]"
                />
              </span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
