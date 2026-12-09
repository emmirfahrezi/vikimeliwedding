"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { WEDDING_DATA } from "../../utils/weddingData";
import {
  getGalleryPhotoPosition,
  isLandscapeGalleryPhoto,
} from "../sections/Gallery";

interface LightboxModalProps {
  selectedImage: number | null;
  setSelectedImage: React.Dispatch<React.SetStateAction<number | null>>;
  galleryImages: string[];
}

/**
 * Memory-safe swipeable fullscreen lightbox:
 * Only mounts <Image> for active slide and immediate neighbors (max 3 decoded images at once),
 * so even 68+ gallery photos run smoothly on low-end mobile phones.
 */
export default function LightboxModal({
  selectedImage,
  setSelectedImage,
  galleryImages,
}: LightboxModalProps) {
  const [touchDelta, setTouchDelta] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = galleryImages.length;

  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedImage((prev) =>
          prev === null ? null : (prev - 1 + total) % total
        );
      } else if (e.key === "ArrowRight") {
        setSelectedImage((prev) => (prev === null ? null : (prev + 1) % total));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, setSelectedImage, total]);

  if (selectedImage === null) return null;

  const currentIndex = selectedImage;
  const prevIndex = (currentIndex - 1 + total) % total;
  const nextIndex = (currentIndex + 1) % total;

  const goPrev = () => setSelectedImage(prevIndex);
  const goNext = () => setSelectedImage(nextIndex);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsSwiping(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    setTouchDelta(e.touches[0].clientX - touchStartX.current);
  };

  const handleTouchEnd = () => {
    if (touchDelta > 40) goPrev();
    else if (touchDelta < -40) goNext();
    setTouchDelta(0);
    setIsSwiping(false);
    touchStartX.current = null;
  };

  const progressPct = ((currentIndex + 1) / total) * 100;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2b1016]/96 overscroll-none flex flex-col justify-between text-[#faf5ee]"
      onClick={() => setSelectedImage(null)}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between px-5 py-4 border-b border-[#c4a975]/25"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col">
          <span className="font-pinyon text-3xl leading-none text-[#faf3e9]">
            {WEDDING_DATA.coupleShort}
          </span>
          <span className="text-[10px] tracking-[0.22em] uppercase text-[#c7cca8] mt-1">
            {currentIndex + 1} / {total}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSelectedImage(null)}
          aria-label="Tutup galeri"
          className="w-9 h-9 rounded-full border border-[#c4a975]/45 bg-[#5a1a27]/80 hover:bg-[#752233] text-white flex items-center justify-center transition-colors cursor-pointer"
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
              d="M6 6l12 12M18 6L6 18"
            />
          </svg>
        </button>
      </div>

      {/* Virtualized 3-Slide Swipeable Stage (Prev / Current / Next) */}
      <div
        className="relative flex-1 overflow-hidden flex items-center justify-center"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`flex w-full h-full items-center ${
            isSwiping ? "" : "transition-transform duration-250 ease-out"
          }`}
          style={{
            transform: `translate3d(calc(-100% + ${touchDelta}px), 0, 0)`,
          }}
        >
          {[prevIndex, currentIndex, nextIndex].map((idx, slot) => {
            const src = galleryImages[idx];
            const isLandscape = isLandscapeGalleryPhoto(src);
            return (
              <div
                key={`${slot}-${idx}`}
                className="relative w-full h-full flex-shrink-0 flex items-center justify-center p-4 sm:p-8"
              >
                <div
                  className={`relative w-full rounded-2xl overflow-hidden border border-[#c4a975]/35 shadow-2xl bg-[#3d1720] ${
                    isLandscape
                      ? "max-w-[540px] aspect-[3/2]"
                      : "max-w-[380px] aspect-[3/4]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Galeri Momen ${idx + 1}`}
                    fill
                    unoptimized
                    priority={slot === 1}
                    sizes={
                      isLandscape
                        ? "(max-width: 540px) 92vw, 540px"
                        : "(max-width: 430px) 92vw, 380px"
                    }
                    className="object-cover"
                    style={{ objectPosition: getGalleryPhotoPosition(src) }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Left / Right Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Foto sebelumnya"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#4c1722]/85 hover:bg-[#6e1f2e] border border-[#c4a975]/35 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Foto berikutnya"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#4c1722]/85 hover:bg-[#6e1f2e] border border-[#c4a975]/35 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Bottom Progress Bar & Hint */}
      <div
        className="flex flex-col items-center gap-2.5 pb-6 pt-3 px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full max-w-[220px] h-1 rounded-full bg-white/20 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#c4a975] transition-all duration-250"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <p className="text-[10px] tracking-[0.18em] uppercase text-[#c7cca8]/85">
          Geser layar atau tekan panah
        </p>
      </div>
    </div>
  );
}
