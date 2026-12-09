"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import ScrollReveal, { ParallaxDrift } from "../ui/ScrollReveal";
import { SectionEyebrow } from "../ui/VintageOrnaments";

export const GALLERY_IMAGES = [
  "/aset_gambar/meliviki5.jpeg",
  "/aset_gambar/meliviki20.jpeg",
  "/aset_gambar/meliviki4.jpeg",
  "/aset_gambar/meliviki2.jpeg",
  "/aset_gambar/meliviki7.jpeg",
  "/aset_gambar/meliviki13.jpeg",
  "/aset_gambar/meliviki3.jpeg",
  "/aset_gambar/meliviki14.jpeg",
  "/aset_gambar/meliviki9.jpeg",
  "/aset_gambar/meliviki17.jpeg",
  "/aset_gambar/meliviki12.jpeg",
  "/aset_gambar/meliviki19.jpeg",
  "/aset_gambar/meliviki8.jpeg",
  "/aset_gambar/meliviki16.jpeg",
  "/aset_gambar/meliviki22.jpeg",
  "/aset_gambar/meliviki10.jpeg",
  "/aset_gambar/meliviki21.jpeg",
];

interface GalleryProps {
  setSelectedImage: React.Dispatch<React.SetStateAction<number | null>>;
}

/**
 * Fine-Art Horizontal Swipeable Peek Carousel with frosted polaroid matte & Lightbox zoom.
 */
export default function Gallery({ setSelectedImage }: GalleryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const total = GALLERY_IMAGES.length;
  const pad2 = (n: number) => String(n).padStart(2, "0");

  const scrollToSlide = (idx: number) => {
    const wrapped = (idx + total) % total;
    setActiveIdx(wrapped);
    if (trackRef.current) {
      const card = trackRef.current.children[wrapped] as HTMLElement | undefined;
      if (card) {
        trackRef.current.scrollTo({
          left: card.offsetLeft - 24,
          behavior: "smooth",
        });
      }
    }
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.74;
    if (cardWidth > 0) {
      const next = Math.round(el.scrollLeft / cardWidth);
      setActiveIdx(Math.max(0, Math.min(total - 1, next)));
    }
  };

  const progressPct = ((activeIdx + 1) / total) * 100;

  return (
    <section
      id="galeri"
      className="relative min-h-[82dvh] flex flex-col justify-center py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #eef4fb 0%, #dce9f7 48%, #d2e2f3 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 24%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0) 62%)",
        }}
      />
      <ScrollReveal direction="up" className="px-6 mb-7 text-center">
        <SectionEyebrow>Captured Moments</SectionEyebrow>
        <h2 className="font-cormorant text-[38px] font-normal text-[#243952] text-halo mt-1">
          Galeri
        </h2>
        <p className="font-cormorant italic text-[14.5px] text-[#53708e] text-halo mt-0.5">
          Geser atau ketuk foto untuk layar penuh
        </p>
      </ScrollReveal>

      <ParallaxDrift speed={-10} className="relative w-full">
        {/* Floating Left Arrow */}
        <button
          type="button"
          onClick={() => scrollToSlide(activeIdx - 1)}
          aria-label="Foto sebelumnya"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-[#c3d9ef] shadow-[0_8px_20px_rgba(36,57,82,0.16)] text-[#243952] flex items-center justify-center transition-all cursor-pointer active:scale-95"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Floating Right Arrow */}
        <button
          type="button"
          onClick={() => scrollToSlide(activeIdx + 1)}
          aria-label="Foto berikutnya"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-[#c3d9ef] shadow-[0_8px_20px_rgba(36,57,82,0.16)] text-[#243952] flex items-center justify-center transition-all cursor-pointer active:scale-95"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* Swipeable Horizontal Carousel Track with Fine-Art White Photo Matte */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex gap-3.5 px-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
        >
          {GALLERY_IMAGES.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setSelectedImage(idx)}
              className="group relative flex-shrink-0 w-[72%] snap-center rounded-2xl p-2 bg-white/90 backdrop-blur-sm border border-white shadow-[0_16px_38px_rgba(36,57,82,0.16)] cursor-pointer focus:outline-none transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#d5e6f6]">
                <Image
                  src={src}
                  alt={`Galeri Momen ${idx + 1}`}
                  fill
                  sizes="(max-width: 430px) 72vw, 310px"
                  className="object-cover object-center photo-fineart transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-white/88 backdrop-blur-sm text-[9.5px] font-semibold tracking-[0.16em] text-[#2c4a6d]">
                  {pad2(idx + 1)} / {pad2(total)}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Sleek Editorial Progress Indicator & Counter */}
        <div className="mt-5 px-10 flex items-center justify-center gap-3">
          <span className="text-[10px] font-semibold tracking-[0.18em] text-[#3c5c80] tabular-nums">
            {pad2(activeIdx + 1)}
          </span>
          <div className="flex-1 max-w-[160px] h-[3px] rounded-full bg-[#c6ddf2]/75 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#3d648f] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-[10px] font-medium tracking-[0.18em] text-[#6d89a6] tabular-nums">
            {pad2(total)}
          </span>
        </div>
      </ParallaxDrift>
    </section>
  );
}
