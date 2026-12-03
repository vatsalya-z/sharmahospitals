"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealDirection = "left" | "right" | "up" | "zoom";

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  once?: boolean;
  className?: string;
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  once = true,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Start visible on SSR/no-JS; only hide after client mounts if not yet in view
  const [hydrated, setHydrated] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setHydrated(true);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setIsVisible(false);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  const directionClass = `reveal-${direction}`;
  const stateClass = !hydrated
    ? ""
    : isVisible
      ? "reveal-ready is-visible"
      : "reveal-ready";

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${directionClass} ${stateClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
