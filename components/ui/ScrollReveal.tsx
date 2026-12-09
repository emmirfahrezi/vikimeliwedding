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
      { threshold: 0.06, rootMargin: "0px 0px -12px 0px" }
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
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-init ${directionClass} ${active ? "reveal-active" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

interface ParallaxDriftProps {
  children: React.ReactNode;
  /** Maximum vertical travel in px as element passes viewport center (-30 to +30 recommended) */
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Zero-rerender GPU-accelerated parallax wrapper using requestAnimationFrame.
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
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;

      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Normalized position relative to viewport center (-1 at top, 0 at center, +1 at bottom)
      const centerDist = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.85);
      const clamped = Math.max(-1.25, Math.min(1.25, centerDist));
      const offsetY = clamped * speed;
      inner.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return (
    <div ref={outerRef} className={className} style={style}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
