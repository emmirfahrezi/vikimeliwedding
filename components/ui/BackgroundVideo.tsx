"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const AMBIENT_PETALS = [
  { left: "16%", size: 11, delay: "0s", duration: "14s" },
  { left: "54%", size: 10, delay: "5s", duration: "16s" },
  { left: "82%", size: 9, delay: "9.5s", duration: "15s" },
];

/**
 * Ultra-lightweight 60fps Mobile Lake Como watercolor parallax canvas
 * + swaying top wisteria & bottom hydrangea behind content.
 * Zero drop-shadow filters, zero layout reflows (reads only window.scrollY).
 */
export default function BackgroundVideo() {
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const wisteriaLayerRef = useRef<HTMLDivElement | null>(null);
  const bottomHydrangeaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId: number | null = null;
    let cachedMaxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    const updateBounds = () => {
      cachedMaxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const updateParallax = () => {
      rafId = null;
      const scrollY = window.scrollY || 0;
      const progress = Math.min(1, Math.max(0, scrollY / cachedMaxScroll));

      // Single pure-GPU transform on background lake scenery (zero layout read!)
      if (bgLayerRef.current) {
        const bgY = -progress * 36;
        bgLayerRef.current.style.transform = `translate3d(0, ${bgY.toFixed(1)}px, 0) scale(1.06)`;
      }

      if (wisteriaLayerRef.current) {
        const wY = -progress * 14;
        wisteriaLayerRef.current.style.transform = `translate3d(0, ${wY.toFixed(1)}px, 0)`;
      }

      if (bottomHydrangeaRef.current) {
        const bY = progress * 14;
        bottomHydrangeaRef.current.style.transform = `translate3d(0, ${bY.toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateBounds, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateBounds);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* FIXED BACK SCENIC LAYER (Z-0): Lake Como Sky, Mountains, Marble Gazebo, Shimmering Water */}
      <div
        aria-hidden="true"
        className="fixed top-0 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-0 overflow-hidden pointer-events-none bg-[#f7f4ec]"
        style={{ contain: "strict" }}
      >
        <div
          ref={bgLayerRef}
          className="absolute inset-0 will-change-transform origin-center"
          style={{ transform: "scale(1.06)" }}
        >
          <Image
            src="/aset_gambar/hydrangea-lake-bg.webp"
            alt="Lake Como Watercolor Scenery"
            fill
            priority
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover object-center"
          />
        </div>

        {/* 3 Ultra-Lightweight CSS Petals (zero SVG filters or drop-shadow) */}
        <div className="absolute inset-0 overflow-hidden">
          {AMBIENT_PETALS.map((p, idx) => (
            <span
              key={idx}
              style={{
                left: p.left,
                width: `${p.size}px`,
                height: `${Math.round(p.size * 0.72)}px`,
                animation: `petalFloat ${p.duration} linear ${p.delay} infinite`,
              }}
              className="absolute -top-6 rounded-tl-full rounded-br-full bg-[#c98b95]/55"
            />
          ))}
        </div>
      </div>

      {/* FIXED BOTANICAL LAYER BEHIND CONTENT (Z-5): Swaying Hanging Wisteria Top + Lush Hydrangeas Bottom */}
      <div
        aria-hidden="true"
        className="fixed top-0 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] overflow-hidden pointer-events-none"
        style={{ zIndex: 5, contain: "layout style" }}
      >
        {/* Top Hanging Cascading Blue Wisteria (GPU transform only, no drop-shadow) */}
        <div
          ref={wisteriaLayerRef}
          className="absolute will-change-transform"
          style={{ top: "-12px", right: "-16px", width: "84%", maxWidth: "365px" }}
        >
          <div className="animate-wisteria-sway">
            <Image
              src="/aset_gambar/hydrangea-wisteria-top.webp"
              alt=""
              width={640}
              height={348}
              priority
              sizes="(max-width: 430px) 84vw, 365px"
              className="w-full h-auto object-contain opacity-92"
            />
          </div>
        </div>

        {/* Bottom Lush Blue Hydrangea Garden (GPU transform only, no drop-shadow) */}
        <div
          ref={bottomHydrangeaRef}
          className="absolute will-change-transform"
          style={{ bottom: "-28px", left: "-16px", right: "-16px" }}
        >
          <div className="animate-hydrangea-breathe">
            <Image
              src="/aset_gambar/hydrangea-bottom-fg.webp"
              alt=""
              width={640}
              height={402}
              priority
              sizes="(max-width: 430px) 108vw, 464px"
              className="w-full h-auto object-contain opacity-92"
            />
          </div>
        </div>
      </div>
    </>
  );
}
