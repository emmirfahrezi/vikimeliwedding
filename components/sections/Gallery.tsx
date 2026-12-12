"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import ScrollReveal, { ParallaxDrift } from "../ui/ScrollReveal";
import { SectionEyebrow } from "../ui/VintageOrnaments";

const REMAINING_EXTRA_NUMS = [
  25, 26, 28, 29, 30, 31, 32, 33, 34, 36, 37, 39, 40, 41, 42, 44, 45, 46,
  47, 48, 49, 50, 51, 52, 53, 54, 55, 57, 59, 60, 61, 62, 63, 64, 67, 68, 69,
  71, 72, 74, 75, 76, 77, 78, 79,
];

const EXTRA_WA_PHOTOS = REMAINING_EXTRA_NUMS.map(
  (n) => `/aset_gambar/meliviki${n}.jpeg`
);

export const LANDSCAPE_GALLERY_SET = new Set<string>([
  "/aset_gambar/meliviki1.jpeg",
  "/aset_gambar/meliviki8.jpeg",
  "/aset_gambar/meliviki10.jpeg",
  "/aset_gambar/meliviki12.jpeg",
  "/aset_gambar/meliviki25.jpeg",
  "/aset_gambar/meliviki28.jpeg",
  "/aset_gambar/meliviki34.jpeg",
  "/aset_gambar/meliviki36.jpeg",
  "/aset_gambar/meliviki39.jpeg",
  "/aset_gambar/meliviki44.jpeg",
  "/aset_gambar/meliviki45.jpeg",
  "/aset_gambar/meliviki53.jpeg",
  "/aset_gambar/meliviki55.jpeg",
  "/aset_gambar/meliviki59.jpeg",
  "/aset_gambar/meliviki63.jpeg",
]);

export function isLandscapeGalleryPhoto(src: string): boolean {
  return LANDSCAPE_GALLERY_SET.has(src);
}

const GALLERY_PHOTO_POSITIONS: Record<string, string> = {
  "/aset_gambar/meliviki51.jpeg": "50% 100%",
  "/aset_gambar/meliviki18.jpeg": "50% 100%",
};

export function getGalleryPhotoPosition(src: string): string {
  return GALLERY_PHOTO_POSITIONS[src] || "50% 50%";
}

export const GALLERY_IMAGES = [
  "/aset_gambar/meliviki24.jpeg",
  "/aset_gambar/meliviki18.jpeg",
  "/aset_gambar/meliviki1.jpeg",
  "/aset_gambar/meliviki5.jpeg",
  "/aset_gambar/meliviki20.jpeg",
  "/aset_gambar/meliviki4.jpeg",
  "/aset_gambar/meliviki2.jpeg",
  "/aset_gambar/meliviki7.jpeg",
  "/aset_gambar/meliviki3.jpeg",
  "/aset_gambar/meliviki9.jpeg",
  "/aset_gambar/meliviki17.jpeg",
  "/aset_gambar/meliviki12.jpeg",
  "/aset_gambar/meliviki19.jpeg",
  "/aset_gambar/meliviki8.jpeg",
  "/aset_gambar/meliviki16.jpeg",
  "/aset_gambar/meliviki10.jpeg",
  "/aset_gambar/meliviki21.jpeg",
  ...EXTRA_WA_PHOTOS,
];

interface GalleryProps {
  setSelectedImage: React.Dispatch<React.SetStateAction<number | null>>;
}

export default function Gallery({ setSelectedImage }: GalleryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [viewMode, setViewMode] = useState<"slide" | "grid">("slide");
  const [activeIdx, setActiveIdx] = useState(0);
  const [gridLimit, setGridLimit] = useState(12);

  const total = GALLERY_IMAGES.length;
  const pad2 = (n: number) => String(n).padStart(2, "0");

  const scrollToSlide = (idx: number) => {
    const wrapped = (idx + total) % total;
    setActiveIdx(wrapped);
    if (trackRef.current) {
      const card = trackRef.current.children[wrapped] as HTMLElement | undefined;
      if (card) {
        const targetLeft =
          card.offsetLeft - (trackRef.current.clientWidth - card.clientWidth) / 2;
        trackRef.current.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: "smooth",
        });
      }
    }
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    for (let i = 0; i < el.children.length; i++) {
      const child = el.children[i] as HTMLElement;
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const dist = Math.abs(center - childCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    }
    setActiveIdx(closest);
  };

  const progressPct = ((activeIdx + 1) / total) * 100;
  const visibleGridImages = GALLERY_IMAGES.slice(0, gridLimit);

  return (
    <section
      id="galeri"
      className="relative min-h-[82dvh] flex flex-col justify-center py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #ebefe3 0%, #dfe5d4 48%, #d6dec8 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 24%, rgba(255,253,248,0.68) 0%, rgba(255,253,248,0) 62%)",
        }}
      />

      {/* Header & 2-Mode View Toggle (Geser / Grid) */}
      <ScrollReveal direction="up" className="relative z-10 px-6 mb-6 text-center">
        <SectionEyebrow>Captured Moments</SectionEyebrow>
        <h2 className="font-cormorant text-[38px] font-normal text-[#5c1826] text-halo mt-1">
          Galeri
        </h2>
        <p className="font-cormorant italic text-[14.5px] text-[#556343] text-halo mt-0.5">
          {total} momen berharga · Ketuk foto untuk layar penuh
        </p>

        {/* Sleek Maroon & Olive Segmented Toggle */}
        <div className="mt-4 inline-flex items-center p-1 rounded-full bg-[#fdfbf7]/92 border border-[#c6ccb8] shadow-xs">
          <button
            type="button"
            onClick={() => setViewMode("slide")}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer ${
              viewMode === "slide"
                ? "bg-[#6e1f2e] text-[#fdf9f4] shadow-xs"
                : "text-[#586644] hover:text-[#5c1826]"
            }`}
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <rect x="4" y="5" width="11" height="14" rx="2" />
              <path strokeLinecap="round" d="M18.5 7v10" />
            </svg>
            Geser
          </button>

          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer ${
              viewMode === "grid"
                ? "bg-[#556440] text-[#fdf9f4] shadow-xs"
                : "text-[#586644] hover:text-[#5c1826]"
            }`}
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
              <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
              <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
              <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
            </svg>
            Grid
          </button>
        </div>
      </ScrollReveal>

      {/* MODE 1: ORIENTATION-AWARE HORIZONTAL SWIPEABLE CAROUSEL */}
      {viewMode === "slide" ? (
        <ParallaxDrift speed={-10} className="relative z-10 w-full">
          {/* Floating Left Arrow */}
          <button
            type="button"
            onClick={() => scrollToSlide(activeIdx - 1)}
            aria-label="Foto sebelumnya"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#fdfbf7]/95 hover:bg-white border border-[#c6ccb8] shadow-[0_8px_20px_rgba(58,20,28,0.16)] text-[#5c1826] flex items-center justify-center transition-all cursor-pointer active:scale-95"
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
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#fdfbf7]/95 hover:bg-white border border-[#c6ccb8] shadow-[0_8px_20px_rgba(58,20,28,0.16)] text-[#5c1826] flex items-center justify-center transition-all cursor-pointer active:scale-95"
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

          {/* Swipeable Carousel: Landscape stays horizontal (3:2), Portrait stays vertical (3:4)! */}
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex items-center gap-3.5 px-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
          >
            {GALLERY_IMAGES.map((src, idx) => {
              const isLandscape = isLandscapeGalleryPhoto(src);
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`group relative flex-shrink-0 snap-center rounded-2xl p-2 bg-[#fffdfa]/96 border border-[#f2ece1] shadow-[0_10px_24px_rgba(58,20,28,0.14)] cursor-pointer focus:outline-none ${
                    isLandscape ? "w-[86%]" : "w-[72%]"
                  }`}
                >
                  <div
                    className={`relative w-full rounded-xl overflow-hidden bg-[#ebe6dc] ${
                      isLandscape ? "aspect-[3/2]" : "aspect-[3/4]"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`Galeri Momen ${idx + 1}`}
                      fill
                      unoptimized
                      loading={idx < 2 ? "eager" : "lazy"}
                      decoding="async"
                      sizes={
                        isLandscape
                          ? "(max-width: 430px) 86vw, 370px"
                          : "(max-width: 430px) 72vw, 310px"
                      }
                      className="object-cover photo-fineart"
                      style={{ objectPosition: getGalleryPhotoPosition(src) }}
                    />
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#fdfbf7]/94 text-[9.5px] font-semibold tracking-[0.16em] text-[#5c1826]">
                      {pad2(idx + 1)} / {pad2(total)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sleek Editorial Progress Indicator & Counter */}
          <div className="mt-5 px-10 flex items-center justify-center gap-3">
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#5c1826] tabular-nums">
              {pad2(activeIdx + 1)}
            </span>
            <div className="flex-1 max-w-[160px] h-[3px] rounded-full bg-[#bfc8ad]/80 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#6e1f2e] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-[10px] font-medium tracking-[0.18em] text-[#596645] tabular-nums">
              {pad2(total)}
            </span>
          </div>
        </ParallaxDrift>
      ) : (
        /* MODE 2: ORIENTATION-AWARE DENSE BENTO GRID (Landscape = full 2-col 3:2, Portrait = 1-col 3:4!) */
        <div className="relative z-10 px-4 animate-fadeIn">
          <div className="grid grid-cols-2 grid-flow-dense gap-2.5">
            {visibleGridImages.map((src, idx) => {
              const isLandscape = isLandscapeGalleryPhoto(src);
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`group relative rounded-2xl p-1.5 bg-[#fffdfa]/96 border border-[#f2ece1] shadow-[0_8px_20px_rgba(58,20,28,0.12)] cursor-pointer focus:outline-none ${
                    isLandscape ? "col-span-2" : "col-span-1"
                  }`}
                >
                  <div
                    className={`relative w-full rounded-xl overflow-hidden bg-[#ebe6dc] ${
                      isLandscape ? "aspect-[3/2]" : "aspect-[3/4]"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`Galeri Momen ${idx + 1}`}
                      fill
                      unoptimized
                      loading={idx < 4 ? "eager" : "lazy"}
                      decoding="async"
                      sizes={
                        isLandscape
                          ? "(max-width: 430px) 92vw, 395px"
                          : "(max-width: 430px) 45vw, 195px"
                      }
                      className="object-cover photo-fineart"
                      style={{ objectPosition: getGalleryPhotoPosition(src) }}
                    />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-[#fdfbf7]/92 text-[9px] font-semibold tracking-[0.12em] text-[#5c1826]">
                      {pad2(idx + 1)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Progressive Load More / Collapse Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {gridLimit < total ? (
              <>
                <button
                  type="button"
                  onClick={() => setGridLimit((prev) => Math.min(total, prev + 12))}
                  className="px-5 py-2.5 rounded-full hydrangea-btn-primary text-[10.5px] font-semibold tracking-[0.16em] uppercase cursor-pointer"
                >
                  Muat 12 Foto Lagi ({total - gridLimit} tersisa)
                </button>
                <button
                  type="button"
                  onClick={() => setGridLimit(total)}
                  className="px-4 py-2.5 rounded-full hydrangea-btn text-[10.5px] font-semibold tracking-[0.14em] uppercase cursor-pointer"
                >
                  Semua ({total})
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setGridLimit(12)}
                className="px-5 py-2 rounded-full hydrangea-btn text-[10.5px] font-semibold tracking-[0.16em] uppercase cursor-pointer"
              >
                Ringkas Grid
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
