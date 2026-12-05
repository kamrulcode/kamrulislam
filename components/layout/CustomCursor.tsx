"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };
type CursorVariant = "default" | "interactive" | "media" | "text";

const INTERACTIVE_SELECTOR = [
  "a",
  "button",
  "[role='button']",
  "[role='link']",
  "summary",
  "[data-cursor='interactive']",
].join(",");

const MEDIA_SELECTOR = "img, video, picture, canvas, [data-cursor='media']";

function isTextTarget(element: Element) {
  if (element.closest("textarea, [contenteditable='true'], [contenteditable='']")) {
    return true;
  }

  if (element.closest("select")) {
    return true;
  }

  const input = element.closest("input");
  if (!input) return false;

  const type = (input.getAttribute("type") || "text").toLowerCase();
  return ![
    "button",
    "submit",
    "reset",
    "checkbox",
    "radio",
    "range",
    "color",
    "file",
    "image",
  ].includes(type);
}

function resolveVariant(target: EventTarget | null): CursorVariant {
  if (!(target instanceof Element)) return "default";
  if (isTextTarget(target)) return "text";
  if (target.closest(MEDIA_SELECTOR)) return "media";
  if (target.closest(INTERACTIVE_SELECTOR)) return "interactive";
  return "default";
}

export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLSpanElement>(null);
  const softTrailRef = useRef<HTMLSpanElement>(null);
  const trailRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const glow = glowRef.current;
    const softTrail = softTrailRef.current;
    const trail = trailRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;

    if (!root || !glow || !softTrail || !trail || !ring || !dot) return;

    const docElement = document.documentElement;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerQuery = window.matchMedia(
      "(pointer: fine) and (hover: hover)",
    );

    const canRun = () => finePointerQuery.matches && !motionQuery.matches;

    let dispose: (() => void) | null = null;

    const stop = () => {
      dispose?.();
      dispose = null;
      docElement.classList.remove("has-custom-cursor");
      root.classList.remove(
        "is-visible",
        "is-interactive",
        "is-media",
        "is-text",
        "is-pressed",
      );
    };

    const start = () => {
      if (dispose || !canRun()) return;

      const target: Point = { x: -120, y: -120 };
      const dotPoint: Point = { ...target };
      const ringPoint: Point = { ...target };
      const trailPoint: Point = { ...target };
      const softTrailPoint: Point = { ...target };
      const glowPoint: Point = { ...target };

      let mainRect: DOMRect | null = null;
      let initialized = false;
      let visible = false;
      let variant: CursorVariant = "default";
      let nearEdge = false;
      let insideContent = true;
      let lastPoint: Point = { x: 0, y: 0 };
      let lastRippleAt = 0;
      let rippleCount = 0;
      let raf = 0;
      let lastFrame = 0;
      let measureFrame = 0;
      let hasLeft = false;

      const rippleTimers = new Set<number>();

      const place = (element: HTMLElement, point: Point) => {
        element.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
      };

      const render = () => {
        const now = performance.now();
        const dt = lastFrame
          ? Math.min((now - lastFrame) / (1000 / 60), 2.5)
          : 1;
        lastFrame = now;

        const follow = (current: number, goal: number, speed: number) =>
          current + (goal - current) * (1 - Math.pow(1 - speed, dt));

        dotPoint.x = follow(dotPoint.x, target.x, 0.58);
        dotPoint.y = follow(dotPoint.y, target.y, 0.58);
        ringPoint.x = follow(ringPoint.x, target.x, 0.17);
        ringPoint.y = follow(ringPoint.y, target.y, 0.17);
        trailPoint.x = follow(trailPoint.x, target.x, 0.11);
        trailPoint.y = follow(trailPoint.y, target.y, 0.11);
        softTrailPoint.x = follow(softTrailPoint.x, target.x, 0.075);
        softTrailPoint.y = follow(softTrailPoint.y, target.y, 0.075);
        glowPoint.x = follow(glowPoint.x, target.x, 0.05);
        glowPoint.y = follow(glowPoint.y, target.y, 0.05);

        place(dot, dotPoint);
        place(ring, ringPoint);
        place(trail, trailPoint);
        place(softTrail, softTrailPoint);
        place(glow, glowPoint);

        const settled =
          Math.abs(dotPoint.x - target.x) < 0.08 &&
          Math.abs(dotPoint.y - target.y) < 0.08 &&
          Math.abs(ringPoint.x - target.x) < 0.08 &&
          Math.abs(ringPoint.y - target.y) < 0.08 &&
          Math.abs(trailPoint.x - target.x) < 0.08 &&
          Math.abs(trailPoint.y - target.y) < 0.08 &&
          Math.abs(softTrailPoint.x - target.x) < 0.08 &&
          Math.abs(softTrailPoint.y - target.y) < 0.08 &&
          Math.abs(glowPoint.x - target.x) < 0.08 &&
          Math.abs(glowPoint.y - target.y) < 0.08;

        if (settled) {
          raf = 0;
          lastFrame = 0;
          return;
        }

        raf = window.requestAnimationFrame(render);
      };

      const runLoop = () => {
        if (raf) return;
        lastFrame = 0;
        raf = window.requestAnimationFrame(render);
      };

      const show = () => {
        if (visible) return;
        visible = true;
        root.classList.add("is-visible");
      };

      const hide = () => {
        visible = false;
        root.classList.remove("is-visible", "is-pressed");
      };

      const setVariant = (next: CursorVariant) => {
        if (variant === next) return;
        variant = next;
        root.classList.toggle(
          "is-interactive",
          next === "interactive" || next === "media",
        );
        root.classList.toggle("is-media", next === "media");
        root.classList.toggle("is-text", next === "text");
      };

      const spawnRipple = (x: number, y: number) => {
        const now = performance.now();
        if (now - lastRippleAt < 400 || rippleCount >= 5) return;

        lastRippleAt = now;
        rippleCount += 1;

        const ripple = document.createElement("span");
        ripple.className = "cursor-ripple";
        ripple.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        root.appendChild(ripple);

        const timer = window.setTimeout(() => {
          ripple.remove();
          rippleCount -= 1;
          rippleTimers.delete(timer);
        }, 1500);

        rippleTimers.add(timer);
      };

      const measureContent = () => {
        const main = document.querySelector("main");
        mainRect = main ? main.getBoundingClientRect() : null;
      };

      const scheduleMeasure = () => {
        if (measureFrame) return;
        measureFrame = window.requestAnimationFrame(() => {
          measureFrame = 0;
          measureContent();
        });
      };

      const edgeThreshold = () =>
        Math.max(
          26,
          Math.min(64, Math.min(window.innerWidth, window.innerHeight) * 0.075),
        );

      const evaluateBoundaries = (x: number, y: number) => {
        const threshold = edgeThreshold();
        const isNearEdge =
          x <= threshold ||
          y <= threshold ||
          x >= window.innerWidth - threshold ||
          y >= window.innerHeight - threshold;

        if (isNearEdge && !nearEdge) {
          spawnRipple(x, y);
        } else if (isNearEdge && performance.now() - lastRippleAt > 1000) {
          spawnRipple(x, y);
        }
        nearEdge = isNearEdge;

        if (!mainRect) return;

        const isInsideContent =
          x >= mainRect.left &&
          x <= mainRect.right &&
          y >= mainRect.top &&
          y <= mainRect.bottom;

        if (!isInsideContent && insideContent) {
          spawnRipple(x, y);
        }
        insideContent = isInsideContent;
      };

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") {
          hide();
          return;
        }

        const x = event.clientX;
        const y = event.clientY;

        if (!initialized) {
          initialized = true;
          target.x = x;
          target.y = y;
          dotPoint.x = x;
          dotPoint.y = y;
          ringPoint.x = x;
          ringPoint.y = y;
          trailPoint.x = x;
          trailPoint.y = y;
          softTrailPoint.x = x;
          softTrailPoint.y = y;
          glowPoint.x = x;
          glowPoint.y = y;
          lastPoint = { x, y };

          docElement.classList.add("has-custom-cursor");
          setVariant(resolveVariant(event.target));
          show();
          place(dot, dotPoint);
          place(ring, ringPoint);
          place(trail, trailPoint);
          place(softTrail, softTrailPoint);
          place(glow, glowPoint);
          evaluateBoundaries(x, y);
          runLoop();
          return;
        }

        target.x = x;
        target.y = y;
        lastPoint = { x, y };

        show();
        runLoop();
        evaluateBoundaries(x, y);
      };

      const onPointerOver = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        setVariant(resolveVariant(event.target));
      };

      const onPointerDown = (event: PointerEvent) => {
        if (event.pointerType === "touch") {
          hide();
          return;
        }
        root.classList.add("is-pressed");
      };

      const onPointerUp = () => {
        root.classList.remove("is-pressed");
      };

      const onLeave = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        hasLeft = true;
        nearEdge = false;
        insideContent = true;
        hide();
        setVariant("default");
        if (initialized) spawnRipple(lastPoint.x, lastPoint.y);
      };

      const onEnter = (event: PointerEvent) => {
        if (event.pointerType === "touch" || !initialized) return;
        if (hasLeft) {
          hasLeft = false;
          show();
        }
      };

      const onVisibilityChange = () => {
        if (document.hidden) {
          if (raf) {
            window.cancelAnimationFrame(raf);
            raf = 0;
            lastFrame = 0;
          }
          if (measureFrame) {
            window.cancelAnimationFrame(measureFrame);
            measureFrame = 0;
          }
        }
      };

      const onWindowBlur = () => {
        hide();
      };

      measureContent();

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerover", onPointerOver, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      window.addEventListener("pointercancel", onPointerUp, { passive: true });
      document.addEventListener("pointerleave", onLeave, { passive: true });
      document.addEventListener("pointerenter", onEnter, { passive: true });
      window.addEventListener("scroll", scheduleMeasure, { passive: true });
      window.addEventListener("resize", scheduleMeasure);
      window.addEventListener("blur", onWindowBlur);
      document.addEventListener("visibilitychange", onVisibilityChange);

      dispose = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerover", onPointerOver);
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
        document.removeEventListener("pointerleave", onLeave);
        document.removeEventListener("pointerenter", onEnter);
        window.removeEventListener("scroll", scheduleMeasure);
        window.removeEventListener("resize", scheduleMeasure);
        window.removeEventListener("blur", onWindowBlur);
        document.removeEventListener("visibilitychange", onVisibilityChange);

        if (raf) window.cancelAnimationFrame(raf);
        raf = 0;
        lastFrame = 0;
        if (measureFrame) window.cancelAnimationFrame(measureFrame);
        measureFrame = 0;

        rippleTimers.forEach((timer) => window.clearTimeout(timer));
        rippleTimers.clear();
        rippleCount = 0;

        root
          .querySelectorAll(".cursor-ripple")
          .forEach((ripple) => ripple.remove());
      };
    };

    const sync = () => {
      if (canRun()) {
        start();
      } else {
        stop();
      }
    };

    sync();
    motionQuery.addEventListener("change", sync);
    finePointerQuery.addEventListener("change", sync);

    return () => {
      motionQuery.removeEventListener("change", sync);
      finePointerQuery.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <div ref={rootRef} className="cursor-layer" aria-hidden="true">
      <span ref={glowRef} className="cursor-glow" />
      <span ref={softTrailRef} className="cursor-trail cursor-trail--soft" />
      <span ref={trailRef} className="cursor-trail cursor-trail--dot" />
      <span ref={ringRef} className="cursor-ring" />
      <span ref={dotRef} className="cursor-dot" />
    </div>
  );
}
