"use client";

import { useEffect, useState } from "react";
import ScrollReveal, { ParallaxDrift } from "../ui/ScrollReveal";
import { WEDDING_DATA } from "../../utils/weddingData";

interface CountDateProps {
  handleAddToCalendar: () => void;
}

/**
 * Deep Velvet Maroon Contrast Band with Champagne-Gold & Olive Highlights.
 */
export default function CountDate({ handleAddToCalendar }: CountDateProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(WEDDING_DATA.eventIsoDate).getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad2 = (n: number) => String(n).padStart(2, "0");
  const pad3 = (n: number) => String(n).padStart(3, "0");

  return (
    <section
      id="tanggal"
      className="relative min-h-[82dvh] flex flex-col items-center justify-center px-6 py-24 text-center overflow-hidden text-[#faf5ee]"
      style={{
        background:
          "linear-gradient(165deg, #4b1420 0%, #681d2c 48%, #45121d 100%)",
      }}
    >
      {/* Warm Candlelight Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 34%, rgba(212,184,132,0.18) 0%, rgba(212,184,132,0) 64%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#c4a975]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#c4a975]/55 to-transparent"
      />

      <ParallaxDrift speed={-14} className="relative z-10 w-full max-w-[348px]">
        <ScrollReveal direction="up">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-4 h-[1px] bg-[#c4a975]/75" />
            <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#d8e0c7]">
              Counting Down
            </span>
            <span className="w-4 h-[1px] bg-[#c4a975]/75" />
          </div>
          <h2 className="font-cormorant text-[40px] font-normal tracking-wide text-[#fffaf4]">
            Save the Date
          </h2>
        </ScrollReveal>

        {/* Velvet Medallion Days Counter */}
        <ScrollReveal direction="zoom" delay={120} className="mt-6">
          <div
            className="inline-flex flex-col items-center justify-center w-40 h-40 rounded-full"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,248,240,0.14) 0%, rgba(212,184,132,0.06) 100%)",
              border: "1px solid rgba(218, 194, 152, 0.38)",
              boxShadow:
                "0 12px 28px rgba(34, 8, 14, 0.35), inset 0 0 0 5px rgba(139, 152, 112, 0.16)",
            }}
          >
            <span
              className="font-cormorant leading-none font-normal tracking-tight text-white tabular-nums"
              style={{ fontSize: "70px" }}
            >
              {pad3(timeLeft.days)}
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#dfc79a]">
              HARI
            </span>
          </div>
        </ScrollReveal>

        {/* Velvet Pills for HH : MM : SS */}
        <ScrollReveal direction="up" delay={200} className="mt-6">
          <div className="grid grid-cols-3 gap-2.5 max-w-[276px] mx-auto">
            {[
              { val: pad2(timeLeft.hours), label: "JAM" },
              { val: pad2(timeLeft.minutes), label: "MENIT" },
              { val: pad2(timeLeft.seconds), label: "DETIK" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl py-3 px-2 flex flex-col items-center"
                style={{
                  background: "rgba(255, 248, 240, 0.1)",
                  border: "1px solid rgba(218, 194, 152, 0.24)",
                }}
              >
                <span className="font-cormorant text-[28px] leading-none text-white tabular-nums">
                  {item.val}
                </span>
                <span className="mt-1.5 text-[9.5px] font-semibold tracking-[0.2em] uppercase text-[#d8e0c7]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={280} className="mt-7">
          <p className="font-cormorant italic text-[18px] text-[#f5ebdd]">
            {WEDDING_DATA.events.akad.dayDate}
          </p>

          <button
            type="button"
            onClick={handleAddToCalendar}
            className="mt-5 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#faf6ef] hover:bg-white text-[#541622] shadow-[0_10px_26px_rgba(32,8,14,0.34)] text-[10.5px] font-semibold tracking-[0.2em] uppercase transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <svg
              className="w-3.5 h-3.5 text-[#5b6946]"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
              <path strokeLinecap="round" d="M8 3.5v3M16 3.5v3M3.5 9.5h17" />
            </svg>
            SIMPAN KE KALENDER
          </button>
        </ScrollReveal>
      </ParallaxDrift>
    </section>
  );
}
