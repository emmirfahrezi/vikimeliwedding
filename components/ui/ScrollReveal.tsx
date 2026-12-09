"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "zoom";
  delay?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const directionClass = {
    up: "reveal-up",
    down: "reveal-down",
    left: "reveal-left",
    right: "reveal-right",
    zoom: "reveal-zoom",
  }[direction];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${Math.min(delay, 220)}ms` }}
      className={`reveal-init ${directionClass} ${active ? "reveal-active" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// SINGLE SHARED PARALLAX MANAGER (Zero per-card scroll listeners, zero mobile jank!)
// ============================================================================
interface ParallaxEntry {
  outer: HTMLDivElement;
  inner: HTMLDivElement;
  speed: number;
  visible: boolean;
}

const activeEntries = new Set<ParallaxEntry>();
let sharedRafId: number | null = null;
let sharedListenersBound = false;

function runSharedParallax() {
  sharedRafId = null;
  const vh = window.innerHeight || 800;
  activeEntries.forEach((entry) => {
    if (!entry.visible) return;
    const rect = entry.outer.getBoundingClientRect();
    const centerDist =
      (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.85);
    const clamped = Math.max(-1.15, Math.min(1.15, centerDist));
    const offsetY = clamped * entry.speed;
    entry.inner.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
  });
}

function scheduleSharedParallax() {
  if (sharedRafId === null) {
    sharedRafId = window.requestAnimationFrame(runSharedParallax);
  }
}

function bindSharedListeners() {
  if (sharedListenersBound || typeof window === "undefined") return;
  sharedListenersBound = true;
  window.addEventListener("scroll", scheduleSharedParallax, { passive: true });
  window.addEventListener("resize", scheduleSharedParallax, { passive: true });
}

interface ParallaxDriftProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Adaptive 60fps parallax wrapper:
 * - On budget/touch mobile screens: skips per-card layout reflows so scroll stays silky 60fps
 *   (while the main Lake Como scenic backdrop & swaying flowers still animate smoothly).
 * - On desktop / fine-pointer high-end screens: uses ONE shared rAF loop + visibility gating.
 */
export function ParallaxDrift({
  children,
  speed = 18,
  className = "",
  style,
}: ParallaxDriftProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Skip per-card parallax reflows on touch mobile or low-core/reduced-motion devices
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;

    if (isCoarsePointer || prefersReduced || lowCores || window.innerWidth < 768) {
      return;
    }

    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const entry: ParallaxEntry = { outer, inner, speed, visible: false };
    activeEntries.add(entry);
    bindSharedListeners();

    const io = new IntersectionObserver(
      (obsEntries) => {
        obsEntries.forEach((e) => {
          entry.visible = e.isIntersecting;
          if (e.isIntersecting) scheduleSharedParallax();
        });
      },
      { rootMargin: "120px 0px" }
    );

    io.observe(outer);

    return () => {
      io.disconnect();
      activeEntries.delete(entry);
      inner.style.transform = "";
    };
  }, [speed]);

  return (
    <div ref={outerRef} className={className} style={style}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
