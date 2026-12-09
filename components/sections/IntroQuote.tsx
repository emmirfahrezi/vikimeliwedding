"use client";

import ScrollReveal, { ParallaxDrift } from "../ui/ScrollReveal";
import { WEDDING_DATA } from "../../utils/weddingData";
import { HydrangeaDivider, SectionEyebrow } from "../ui/VintageOrnaments";

interface IntroQuoteProps {
  toggleMusic: () => void;
  isPlayingMusic: boolean;
}

export default function IntroQuote({
  toggleMusic: _toggleMusic,
  isPlayingMusic: _isPlayingMusic,
}: IntroQuoteProps) {
  return (
    <>
      {/* SECTION 1A: PEMBUKA / HERO OPENING */}
      <section
        id="pembuka"
        className="relative min-h-[100dvh] flex flex-col items-center justify-between px-6 pt-28 pb-32 text-center"
      >
        <ParallaxDrift
          speed={-16}
          className="w-full flex flex-col items-center mt-5"
        >
          <ScrollReveal direction="down" delay={80}>
            <p
              className="font-medium uppercase text-[#566343] text-halo"
              style={{ fontSize: "10.5px", letterSpacing: "0.32em" }}
            >
              The Wedding Of
            </p>
          </ScrollReveal>

          <ScrollReveal direction="zoom" delay={180} className="w-full">
            <div className="relative w-full max-w-[320px] mx-auto py-2 mt-1 select-none">
              <div className="flex items-center justify-center gap-2 -ml-8">
                <h1
                  className="font-pinyon text-[#5e1827] text-halo"
                  style={{ fontSize: "72px", lineHeight: 0.86 }}
                >
                  {WEDDING_DATA.bride.nickname}
                </h1>
                <span
                  className="font-pinyon text-[#6a7853] text-halo mt-2"
                  style={{ fontSize: "32px" }}
                >
                  &amp;
                </span>
              </div>
              <h2
                className="font-pinyon text-[#5e1827] text-halo ml-12 -mt-2"
                style={{ fontSize: "72px", lineHeight: 0.86 }}
              >
                {WEDDING_DATA.groom.nickname}
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={280} className="mt-4">
            <p
              className="font-medium uppercase text-[#536040] text-halo"
              style={{ fontSize: "11px", letterSpacing: "0.26em" }}
            >
              {WEDDING_DATA.fullDateDisplay}
            </p>
          </ScrollReveal>
        </ParallaxDrift>

        {/* Airy lower window showcasing the Gazebo & Swaying Maroon/Olive Florals */}
        <ScrollReveal direction="up" delay={420} className="mb-4">
          <a
            href="#kutipan"
            className="inline-flex flex-col items-center gap-1.5 text-[#5a1a27]/90 hover:text-[#3d492e] transition-colors text-halo"
          >
            <span className="text-[9px] font-semibold tracking-[0.26em] uppercase">
              Gulir ke Bawah
            </span>
            <span className="w-5 h-8 rounded-full border border-[#7c8a64]/75 bg-[#fdfbf7]/90 flex items-start justify-center p-1 shadow-sm">
              <span className="w-1 h-2 rounded-full bg-[#6e1f2e] animate-bounce" />
            </span>
          </a>
        </ScrollReveal>
      </section>

      {/* SECTION 1B: KUTIPAN AYAT — WARM IVORY COTTON PAPER BAND */}
      <section
        id="kutipan"
        className="relative min-h-[80dvh] flex flex-col items-center justify-center px-6 py-24 text-center"
        style={{
          background:
            "linear-gradient(180deg, rgba(248,244,236,0) 0%, rgba(248,244,236,0.96) 14%, #f8f4ec 86%, #ecefe3 100%)",
        }}
      >
        <div className="absolute inset-0 fine-paper-grain opacity-60 pointer-events-none" />
        <ParallaxDrift speed={-14} className="relative z-10 w-full max-w-[348px]">
          <ScrollReveal direction="up">
            <div className="relative hydrangea-glass stationery-inner rounded-t-[165px] rounded-b-[28px] px-7 pt-12 pb-9 overflow-hidden">
              <span
                aria-hidden="true"
                className="font-cormorant text-[92px] leading-none text-[#8e9b74]/26 absolute top-2 left-1/2 -translate-x-1/2 select-none pointer-events-none"
              >
                &ldquo;
              </span>

              <SectionEyebrow className="mb-4">Our Sacred Vow</SectionEyebrow>

              <p className="relative z-10 font-cormorant italic text-[19.5px] leading-[1.7] text-[#412128] font-normal">
                &ldquo;{WEDDING_DATA.quote.text}&rdquo;
              </p>

              <HydrangeaDivider className="my-5" />

              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#6e1f2e]">
                {WEDDING_DATA.quote.source}
              </p>
            </div>
          </ScrollReveal>
        </ParallaxDrift>
      </section>
    </>
  );
}
