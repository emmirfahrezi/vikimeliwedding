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
      {/* SECTION 4A: ACARA — SCENIC TRANSPARENT WINDOW BACK TO LIVE LAKE COMO WATERCOLOR */}
      <section
        id="acara"
        className="relative min-h-[88dvh] flex flex-col justify-center gap-5 px-5 py-24"
        style={{
          background:
            "linear-gradient(180deg, rgba(235,244,253,0.45) 0%, rgba(235,244,253,0.08) 22%, rgba(235,244,253,0.08) 78%, rgba(242,246,251,0.92) 100%)",
        }}
      >
        <ScrollReveal direction="up" className="text-center mb-1">
          <SectionEyebrow>Wedding Celebration</SectionEyebrow>
          <h2 className="font-cormorant text-[34px] font-normal text-[#243952] text-halo mt-1">
            Rangkaian Acara
          </h2>
        </ScrollReveal>

        {eventCards.map((ev, idx) => (
          <ParallaxDrift key={ev.title} speed={idx === 0 ? -12 : 12}>
            <ScrollReveal direction="up" delay={idx * 120 + 80}>
              <div className="hydrangea-glass stationery-inner rounded-2xl px-6 py-8 text-center overflow-hidden">
                {/* Delicate Roman Numeral Crest */}
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#e9f2fb] border border-[#bfd7ee] font-cormorant text-[13px] font-semibold text-[#3f6691] mb-3">
                  {ev.romanNumeral}
                </span>

                <h3 className="font-cormorant text-[27px] font-normal tracking-[0.14em] uppercase text-[#243952]">
                  {ev.title}
                </h3>

                <HydrangeaDivider className="my-3.5" />

                <p className="text-[13px] font-semibold text-[#355170]">
                  {ev.dayDate}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[12.5px] text-[#55708c]">
                  <svg
                    className="w-3.5 h-3.5 text-[#6d94be]"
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

                <div className="mt-4 pt-4 border-t border-[#d8e7f6]">
                  <p className="font-cormorant text-[20px] font-semibold text-[#243952]">
                    {ev.venue}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#5c7590] max-w-[275px] mx-auto">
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
                    className="w-3.5 h-3.5 text-[#4a74a3]"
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

      {/* SECTION 4B: LOKASI ACARA — SOFT PEARL-MIST PAPER BAND */}
      <section
        id="lokasi"
        className="relative min-h-[84dvh] flex flex-col justify-center px-5 py-20"
        style={{
          background:
            "linear-gradient(180deg, #f2f6fb 0%, #edf3f9 65%, #f7f4ee 100%)",
        }}
      >
        <ScrollReveal direction="up" className="text-center mb-6">
          <SectionEyebrow>Venue &amp; Directions</SectionEyebrow>
          <h2 className="font-cormorant text-[35px] font-normal text-[#243952] text-halo mt-1">
            Lokasi Acara
          </h2>
        </ScrollReveal>

        <ParallaxDrift speed={-10}>
          <ScrollReveal direction="zoom" delay={100}>
            <div className="hydrangea-glass stationery-inner rounded-2xl overflow-hidden w-full aspect-[4/3] relative flex items-center justify-center p-1.5">
              <div className="w-full h-full rounded-xl overflow-hidden bg-white/50 flex items-center justify-center">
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
                    className="w-full h-full flex flex-col items-center justify-center gap-3 text-[#53708d] hover:text-[#243952] hover:bg-white/45 transition-colors cursor-pointer px-6"
                  >
                    <span className="w-12 h-12 rounded-full bg-[#e6f1fb] border border-[#b8d3ee] flex items-center justify-center text-[#4d79aa] shadow-sm">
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
              <h3 className="font-cormorant text-[23px] font-medium text-[#243952]">
                {WEDDING_DATA.events.primaryVenueTitle}
              </h3>
              <p className="mt-2 text-[12px] leading-relaxed text-[#58728d] max-w-[290px] mx-auto">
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
