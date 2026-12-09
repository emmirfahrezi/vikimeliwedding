"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { WEDDING_DATA } from "../../utils/weddingData";

interface LightboxModalProps {
  selectedImage: number | null;
  setSelectedImage: React.Dispatch<React.SetStateAction<number | null>>;
  galleryImages: string[];
}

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
  const goPrev = () => setSelectedImage((currentIndex - 1 + total) % total);
  const goNext = () => setSelectedImage((currentIndex + 1) % total);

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

  return (
    <div
      className="fixed inset-0 z-50 bg-[#142233]/92 backdrop-blur-md overscroll-none flex flex-col justify-between text-[#f2f7fc]"
      onClick={() => setSelectedImage(null)}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between px-5 py-4 border-b border-[#a7c6e4]/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col">
          <span className="font-pinyon text-3xl leading-none text-[#eaf3fc]">
            {WEDDING_DATA.coupleShort}
          </span>
          <span className="text-[10px] tracking-[0.22em] uppercase text-[#a6c2de] mt-1">
            {currentIndex + 1} / {total}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSelectedImage(null)}
          aria-label="Tutup galeri"
          className="w-9 h-9 rounded-full border border-[#a7c6e4]/40 bg-[#243952]/70 hover:bg-[#355375] text-white flex items-center justify-center text-xl leading-none transition-colors cursor-pointer"
        >
          &times;
        </button>
      </div>

      {/* Swipeable Image Track */}
      <div
        className="relative flex-1 overflow-hidden flex items-center"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`flex w-full h-full items-center ${
            isSwiping ? "" : "transition-transform duration-300 ease-out"
          }`}
          style={{
            transform: `translateX(calc(-${currentIndex * 100}% + ${touchDelta}px))`,
          }}
        >
          {galleryImages.map((imgSrc, idx) => (
            <div
              key={imgSrc}
              className="relative w-full h-full flex-shrink-0 flex items-center justify-center p-4 sm:p-8"
            >
              <div className="relative w-full max-w-[380px] aspect-[3/4] rounded-2xl overflow-hidden border border-white/25 shadow-2xl bg-[#1e3248]">
                <Image
                  src={imgSrc}
                  alt={`Galeri Momen ${idx + 1}`}
                  fill
                  priority={Math.abs(idx - currentIndex) <= 1}
                  sizes="(max-width: 430px) 92vw, 380px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Left / Right Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Foto sebelumnya"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1a2c40]/75 hover:bg-[#315072] border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Foto berikutnya"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1a2c40]/75 hover:bg-[#315072] border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Bottom Dot Indicators */}
      <div
        className="flex flex-col items-center gap-2.5 pb-6 pt-3 px-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2">
          {galleryImages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedImage(idx)}
              aria-label={`Pilih foto ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === currentIndex
                  ? "w-6 bg-[#9cc3e8]"
                  : "w-1.5 bg-white/35 hover:bg-white/65"
              }`}
            />
          ))}
        </div>
        <p className="text-[10px] tracking-[0.18em] uppercase text-[#a6c2de]/80">
          Geser layar atau tekan panah
        </p>
      </div>
    </div>
  );
}
