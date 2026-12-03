"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trail = trailRef.current;
    if (!trail) return;

    let scrollRange = 1;
    let frame = 0;

    const measure = () => {
      scrollRange = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
    };

    const update = () => {
      frame = 0;
      trail.style.transform = `scaleX(${Math.min(window.scrollY / scrollRange, 1)})`;
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const handleResize = () => {
      measure();
      scheduleUpdate();
    };

    measure();
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize);

    const observer = new ResizeObserver(handleResize);
    observer.observe(document.documentElement);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={trailRef}
      className="scroll-progress-trail"
      aria-hidden="true"
    />
  );
}
