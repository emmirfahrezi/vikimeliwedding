"use client";

import { useState } from "react";
import ScrollReveal, { ParallaxDrift } from "../ui/ScrollReveal";
import { HydrangeaDivider, SectionEyebrow } from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

export default function EventDetails() {
  const [mapLoaded, setMapLoaded] = useState(false);

  const eventCards = [WEDDING_DATA.events.akad, WEDDING_DATA.events.resepsi];

  return (
    <>
      {/* SECTION 4A: ACARA — SCENIC TRANSPARENT WINDOW BACK TO MAROON & OLIVE WATERCOLOR */}
      <section
        id="acara"
        className="relative min-h-[88dvh] flex flex-col justify-center gap-5 px-5 py-24"
        style={{
          background:
            "linear-gradient(180deg, rgba(245,242,234,0.45) 0%, rgba(245,242,234,0.08) 22%, rgba(245,242,234,0.08) 78%, rgba(238,241,231,0.92) 100%)",
        }}
      >
        <ScrollReveal direction="up" className="text-center mb-1">
          <SectionEyebrow>Wedding Celebration</SectionEyebrow>
          <h2 className="font-cormorant text-[34px] font-normal text-[#5c1826] text-halo mt-1">
            Rangkaian Acara
          </h2>
        </ScrollReveal>

        {eventCards.map((ev, idx) => (
          <ParallaxDrift key={ev.title} speed={idx === 0 ? -12 : 12}>
            <ScrollReveal direction="up" delay={idx * 120 + 80}>
              <div className="hydrangea-glass stationery-inner rounded-2xl px-6 py-8 text-center overflow-hidden">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#eef2e6] border border-[#bec7ad] font-cormorant text-[13px] font-semibold text-[#4e5c3b] mb-3">
                  {ev.romanNumeral}
                </span>

                <h3 className="font-cormorant text-[27px] font-normal tracking-[0.14em] uppercase text-[#5c1826]">
                  {ev.title}
                </h3>

                <HydrangeaDivider className="my-3.5" />

                <p className="text-[13px] font-semibold text-[#4b5838]">
                  {ev.dayDate}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[12.5px] text-[#5e6a4c]">
                  <svg
                    className="w-3.5 h-3.5 text-[#7a2434]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.7}
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <path strokeLinecap="round" d="M12 7.5V12l3 2" />
                  </svg>
                  {ev.time}
                </p>

                <div className="mt-4 pt-4 border-t border-[#e5dfd2]">
                  <p className="font-cormorant text-[20px] font-semibold text-[#5a1826]">
                    {ev.venue}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#5e564e] max-w-[275px] mx-auto">
                    {ev.address}
                  </p>
                </div>

                <a
                  href={ev.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-6 px-6 py-2.5 rounded-full hydrangea-btn text-[10.5px] font-semibold tracking-[0.18em] uppercase"
                >
                  <svg
                    className="w-3.5 h-3.5 text-[#5b6946]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 10-13 0c0 5.4 6.5 11 6.5 11z"
                    />
                    <circle cx="12" cy="10" r="2.2" />
                  </svg>
                  LIHAT LOKASI
                </a>
              </div>
            </ScrollReveal>
          </ParallaxDrift>
        ))}
      </section>

      {/* SECTION 4B: LOKASI ACARA — SOFT OLIVE-LINEN PAPER BAND */}
      <section
        id="lokasi"
        className="relative min-h-[84dvh] flex flex-col justify-center px-5 py-20"
        style={{
          background:
            "linear-gradient(180deg, #eef1e7 0%, #eaece2 65%, #f8f4ec 100%)",
        }}
      >
        <ScrollReveal direction="up" className="text-center mb-6">
          <SectionEyebrow>Venue &amp; Directions</SectionEyebrow>
          <h2 className="font-cormorant text-[35px] font-normal text-[#5c1826] text-halo mt-1">
            Lokasi Acara
          </h2>
        </ScrollReveal>

        <ParallaxDrift speed={-10}>
          <ScrollReveal direction="zoom" delay={100}>
            <div className="hydrangea-glass stationery-inner rounded-2xl overflow-hidden w-full aspect-[4/3] relative flex items-center justify-center p-1.5">
              <div className="w-full h-full rounded-xl overflow-hidden bg-[#f8f5ef] flex items-center justify-center">
                {mapLoaded ? (
                  <iframe
                    title="Peta Lokasi Pernikahan"
                    src={WEDDING_DATA.events.mapsEmbedUrl}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="w-full h-full flex flex-col items-center justify-center gap-3 text-[#576444] hover:text-[#5c1826] hover:bg-white/60 transition-colors cursor-pointer px-6"
                  >
                    <span className="w-12 h-12 rounded-full bg-[#edf1e5] border border-[#bfc8ae] flex items-center justify-center text-[#6e1f2e] shadow-sm">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.7}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 10-13 0c0 5.4 6.5 11 6.5 11z"
                        />
                        <circle cx="12" cy="10" r="2.2" />
                      </svg>
                    </span>
                    <span className="text-[12.5px] font-medium tracking-wide">
                      Ketuk untuk memuat peta
                    </span>
                  </button>
                )}
              </div>
            </div>
          </ScrollReveal>
        </ParallaxDrift>

        <ParallaxDrift speed={10} className="mt-4">
          <ScrollReveal direction="up" delay={200}>
            <div className="hydrangea-glass stationery-inner rounded-2xl px-6 py-7 text-center">
              <h3 className="font-cormorant text-[23px] font-medium text-[#5c1826]">
                {WEDDING_DATA.events.primaryVenueTitle}
              </h3>
              <p className="mt-2 text-[12px] leading-relaxed text-[#5c554d] max-w-[290px] mx-auto">
                {WEDDING_DATA.events.primaryLocationLabel}
              </p>
              <a
                href={WEDDING_DATA.events.primaryMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-5 px-6 py-2.5 rounded-full hydrangea-btn text-[10.5px] font-semibold tracking-[0.18em] uppercase"
              >
                PETUNJUK ARAH
              </a>
            </div>
          </ScrollReveal>
        </ParallaxDrift>
      </section>
    </>
  );
}
