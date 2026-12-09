"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal, { ParallaxDrift } from "../ui/ScrollReveal";
import { SectionEyebrow } from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

interface StoryChapter {
  year: string;
  chapter: string;
  title: string;
  description: string;
  image: string;
  images?: string[];
}

// Exact per-photo focal framing so faces are always centered cleanly (never cut off!)
const PHOTO_POSITIONS: Record<string, string> = {
  "/aset_gambar/story-awal-1.jpeg": "50% 42%",
  "/aset_gambar/story-awal-2.jpeg": "50% 44%",
  "/aset_gambar/story-awal-3.jpeg": "50% 62%",
  "/aset_gambar/story-pacaran-3.jpeg": "50% 88%",
  "/aset_gambar/story-pacaran-2.jpeg": "50% 48%",
  "/aset_gambar/story-pacaran-1.jpeg": "50% 50%",
  "/aset_gambar/story-pacaran-4.jpeg": "50% 35%",
  "/aset_gambar/story-pacaran-5.jpeg": "50% 48%",
  "/aset_gambar/story-pacaran-6.jpeg": "50% 48%",
  "/aset_gambar/story-pacaran-7.jpeg": "50% 54%",
  "/aset_gambar/story-lamaran-4.jpeg": "50% 30%",
  "/aset_gambar/story-lamaran-1.jpeg": "50% 45%",
  "/aset_gambar/story-lamaran-2.jpeg": "50% 45%",
  "/aset_gambar/story-lamaran-6.jpeg": "50% 30%",
  "/aset_gambar/story-lamaran-5.jpeg": "50% 38%",
  "/aset_gambar/story-lamaran-3.jpeg": "50% 64%",
  "/aset_gambar/meliviki23.jpeg": "50% 64%",
  "/aset_gambar/meliviki11.jpeg": "50% 68%",
  "/aset_gambar/meliviki15.jpeg": "50% 66%",
  "/aset_gambar/meliviki6.jpeg": "50% 70%",
};

function StoryCard({
  story,
  isRight,
  delay,
}: {
  story: StoryChapter;
  isRight: boolean;
  delay: number;
}) {
  const photos =
    story.images && story.images.length > 0 ? story.images : [story.image];
  const [idx, setIdx] = useState(0);
  const total = photos.length;

  const goPrev = () => setIdx((prev) => (prev - 1 + total) % total);
  const goNext = () => setIdx((prev) => (prev + 1) % total);
  const currentSrc = photos[idx];
  const objectPosition = PHOTO_POSITIONS[currentSrc] || "50% 50%";

  return (
    <ParallaxDrift
      speed={isRight ? 12 : -12}
      className={`w-[88%] ${isRight ? "self-end" : "self-start"}`}
    >
      <ScrollReveal direction={isRight ? "right" : "left"} delay={delay}>
        <article
          className={`hydrangea-glass stationery-inner rounded-2xl p-4 ${
            isRight ? "text-right" : "text-left"
          }`}
        >
          {/* Multi-Photo Chapter Frame (renders only active slide for low-end mobile performance) */}
          <div className="relative w-full aspect-[5/4] rounded-xl overflow-hidden mb-3.5 bg-[#ebe6dc] ring-1 ring-white/90 shadow-xs">
            <Image
              key={currentSrc}
              src={currentSrc}
              alt={`${story.title} (${idx + 1}/${total})`}
              fill
              unoptimized
              loading="lazy"
              decoding="async"
              sizes="(max-width: 430px) 80vw, 330px"
              className="object-cover photo-fineart"
              style={{ objectPosition }}
            />

            {/* Top Chapter Badge */}
            <span
              className={`absolute top-2.5 ${
                isRight ? "right-2.5" : "left-2.5"
              } px-3 py-0.5 rounded-full bg-[#fdfbf7]/95 border border-[#d2c8b4] text-[10px] font-semibold tracking-[0.16em] text-[#6e1f2e] shadow-xs`}
            >
              {story.year}
            </span>

            {/* Multi-photo counter & prev/next arrows */}
            {total > 1 && (
              <>
                <span
                  className={`absolute top-2.5 ${
                    isRight ? "left-2.5" : "right-2.5"
                  } px-2 py-0.5 rounded-full bg-[#2e1218]/72 text-[9.5px] font-medium tracking-[0.12em] text-[#faf5ee]`}
                >
                  {idx + 1} / {total}
                </span>

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Foto sebelumnya"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#fdfbf7]/90 hover:bg-white border border-[#d2c8b4] text-[#5c1826] flex items-center justify-center shadow-sm cursor-pointer active:scale-95"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Foto berikutnya"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#fdfbf7]/90 hover:bg-white border border-[#d2c8b4] text-[#5c1826] flex items-center justify-center shadow-sm cursor-pointer active:scale-95"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>

                {/* Bottom Dot Indicators */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2b1016]/45">
                  {photos.map((_, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() => setIdx(pIdx)}
                      aria-label={`Pilih foto ${pIdx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        pIdx === idx ? "w-4 bg-[#f8efe2]" : "w-1.5 bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <p className="text-[9.5px] font-semibold tracking-[0.22em] uppercase text-[#5c6b47]">
            {story.chapter}
          </p>
          <h3 className="font-cormorant italic text-[23px] font-medium text-[#5c1826] leading-snug mt-0.5">
            {story.title}
          </h3>
          <p className="mt-1.5 text-[12px] leading-relaxed text-[#574f48]">
            {story.description}
          </p>
        </article>
      </ScrollReveal>
    </ParallaxDrift>
  );
}

export default function LoveStory() {
  return (
    <section
      id="kisah"
      className="relative px-5 py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #f8f4ec 0%, #faf6ef 55%, #ebefe3 100%)",
      }}
    >
      <div className="absolute inset-0 fine-paper-grain opacity-60 pointer-events-none" />
      {/* Edge-Anchored Maroon & Olive Watercolor Hydrangea */}
      <ParallaxDrift
        speed={18}
        className="absolute pointer-events-none select-none z-0"
        style={{ right: "-68px", top: "76px", width: "205px", opacity: 0.48 }}
      >
        <Image
          src="/aset_gambar/floral-hydrangea.webp"
          alt=""
          width={420}
          height={525}
          className="w-full h-auto object-contain"
          style={{ transform: "rotate(-26deg)" }}
        />
      </ParallaxDrift>

      <div className="relative z-10">
        <ScrollReveal direction="up" className="text-center mb-8">
          <SectionEyebrow>Chapters of Us</SectionEyebrow>
          <h2 className="font-cormorant text-[36px] font-normal text-[#5c1826] text-halo mt-1">
            Our Love Story
          </h2>
          <p className="font-cormorant italic text-[14px] text-[#5c6b47] mt-0.5">
            Ketuk panah di foto untuk melihat momen tiap babak
          </p>
        </ScrollReveal>

        <div className="relative flex flex-col gap-6">
          {/* Delicate Olive-Champagne Central Thread */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#9ea889]/80 to-transparent pointer-events-none"
          />

          {WEDDING_DATA.loveStory.map((story, idx) => (
            <StoryCard
              key={story.title}
              story={story}
              isRight={idx % 2 === 1}
              delay={idx * 90}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
