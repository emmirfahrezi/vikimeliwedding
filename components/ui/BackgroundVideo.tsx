"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const AMBIENT_PETALS = [
  { left: "12%", size: 15, delay: "0s", duration: "13.5s", opacity: 0.5 },
  { left: "28%", size: 11, delay: "4.1s", duration: "16.5s", opacity: 0.38 },
  { left: "50%", size: 16, delay: "7.2s", duration: "14.5s", opacity: 0.44 },
  { left: "70%", size: 12, delay: "2.1s", duration: "15.5s", opacity: 0.4 },
  { left: "86%", size: 14, delay: "9.0s", duration: "17.5s", opacity: 0.36 },
  { left: "39%", size: 10, delay: "11.2s", duration: "18s", opacity: 0.32 },
];

/**
 * Multi-layer Lake Como watercolor parallax canvas + sunlit mist aura
 * + delicate botanical petals + swaying top wisteria & bottom hydrangea garden behind content.
 */
export default function BackgroundVideo() {
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const wisteriaLayerRef = useRef<HTMLDivElement | null>(null);
  const bottomHydrangeaRef = useRef<HTMLDivElement | null>(null);
  const shimmerOverlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const scrollY = window.scrollY || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      // Layer 1 (Deep scenic Lake Como background): gentle vertical glide + slow cinematic zoom
      if (bgLayerRef.current) {
        const bgY = -progress * 44;
        const bgScale = 1.04 + progress * 0.08;
        bgLayerRef.current.style.transform = `translate3d(0, ${bgY.toFixed(2)}px, 0) scale(${bgScale.toFixed(4)})`;
      }

      // Layer 2 (Top hanging blue wisteria): graceful breeze drift on scroll
      if (wisteriaLayerRef.current) {
        const wY = -Math.sin(progress * Math.PI * 2) * 16 - progress * 12;
        const wX = Math.sin(progress * Math.PI * 3) * 10;
        wisteriaLayerRef.current.style.transform = `translate3d(${wX.toFixed(2)}px, ${wY.toFixed(2)}px, 0)`;
      }

      // Layer 3 (Bottom blue hydrangeas): opposing organic lift & sway on scroll
      if (bottomHydrangeaRef.current) {
        const bY = Math.sin(progress * Math.PI * 2) * 14 + progress * 12;
        const bX = -Math.sin(progress * Math.PI * 2.5) * 12;
        bottomHydrangeaRef.current.style.transform = `translate3d(${bX.toFixed(2)}px, ${bY.toFixed(2)}px, 0)`;
      }

      // Subtle misty readability wash deepens gently past the hero opening
      if (shimmerOverlayRef.current) {
        const washOpacity = Math.min(
          0.44,
          0.08 + Math.min(1, scrollY / 480) * 0.34
        );
        shimmerOverlayRef.current.style.opacity = washOpacity.toFixed(3);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* FIXED BACK SCENIC LAYER (Z-0): Lake Como Sky, Mountains, Marble Gazebo, Shimmering Water */}
      <div
        aria-hidden="true"
        className="fixed top-0 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-0 overflow-hidden pointer-events-none bg-[#eaf3fc]"
      >
        <div
          ref={bgLayerRef}
          className="absolute inset-0 will-change-transform origin-center"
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

        {/* Dreamy Sunlit Lake Como Mist Halo (Upper-Left Pearl Glow) */}
        <div
          className="absolute -top-24 -left-24 w-80 h-80 rounded-full pointer-events-none animate-sunbeam"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.78) 0%, rgba(226,241,255,0.34) 48%, transparent 72%)",
          }}
        />

        {/* Ultra-Subtle Cotton Paper Grain Texture */}
        <div className="absolute inset-0 fine-paper-grain opacity-55 pointer-events-none" />

        {/* Soft Dynamic Misty Veil (keeps hero vivid & inner sections effortlessly legible) */}
        <div
          ref={shimmerOverlayRef}
          className="absolute inset-0 bg-gradient-to-b from-[#f6fbff]/84 via-[#eef6fd]/48 to-[#e2f0fb]/26 transition-opacity duration-300"
          style={{ opacity: 0.08 }}
        />

        {/* Ambient Floating Watercolor Hydrangea Petals */}
        <div className="absolute inset-0 overflow-hidden">
          {AMBIENT_PETALS.map((p, idx) => (
            <svg
              key={idx}
              viewBox="0 0 24 24"
              style={{
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity,
                animation: `petalFloat ${p.duration} linear ${p.delay} infinite`,
              }}
              className="absolute -top-8 drop-shadow-[0_2px_4px_rgba(88,130,178,0.2)]"
            >
              <path
                d="M12 2C15.8 4.4 19 8.2 18.6 13.1C18.2 17.4 15.1 20.6 12 22C8.9 20.6 5.8 17.4 5.4 13.1C5 8.2 8.2 4.4 12 2Z"
                fill="url(#petalGrad)"
              />
              <defs>
                <linearGradient id="petalGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#eaf4ff" />
                  <stop offset="55%" stopColor="#b5d3f2" />
                  <stop offset="100%" stopColor="#7ca7d6" />
                </linearGradient>
              </defs>
            </svg>
          ))}
        </div>
      </div>

      {/* FIXED BOTANICAL LAYER BEHIND CONTENT (Z-5): Swaying Hanging Wisteria Top + Lush Hydrangeas Bottom */}
      <div
        aria-hidden="true"
        className="fixed top-0 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] overflow-hidden pointer-events-none"
        style={{ zIndex: 5 }}
      >
        {/* Top Hanging Cascading Blue Wisteria (drapes gracefully behind text & sways in breeze) */}
        <div
          ref={wisteriaLayerRef}
          className="absolute will-change-transform"
          style={{ top: "-12px", right: "-16px", width: "86%", maxWidth: "372px" }}
        >
          <div className="animate-wisteria-sway">
            <Image
              src="/aset_gambar/hydrangea-wisteria-top.webp"
              alt=""
              width={860}
              height={468}
              priority
              sizes="(max-width: 430px) 86vw, 372px"
              className="w-full h-auto object-contain opacity-92 drop-shadow-[0_6px_16px_rgba(36,57,82,0.08)]"
            />
          </div>
        </div>

        {/* Secondary subtle swaying hydrangea accent peeking bottom-left for organic layered motion */}
        <div
          className="absolute pointer-events-none"
          style={{ bottom: "-32px", left: "-40px", width: "56%", opacity: 0.72 }}
        >
          <div className="animate-hydrangea-alt">
            <Image
              src="/aset_gambar/floral-hydrangea.webp"
              alt=""
              width={560}
              height={700}
              sizes="(max-width: 430px) 56vw, 240px"
              className="w-full h-auto object-contain -rotate-[12deg]"
            />
          </div>
        </div>

        {/* Bottom Lush Blue Hydrangea Garden (behind scrollable cards & bottom nav, gently swaying) */}
        <div
          ref={bottomHydrangeaRef}
          className="absolute will-change-transform"
          style={{ bottom: "-28px", left: "-16px", right: "-16px" }}
        >
          <div className="animate-hydrangea-breathe">
            <Image
              src="/aset_gambar/hydrangea-bottom-fg.webp"
              alt=""
              width={860}
              height={540}
              priority
              sizes="(max-width: 430px) 108vw, 464px"
              className="w-full h-auto object-contain opacity-92 drop-shadow-[0_-4px_14px_rgba(36,57,82,0.09)]"
            />
          </div>
        </div>
      </div>
    </>
  );
}
