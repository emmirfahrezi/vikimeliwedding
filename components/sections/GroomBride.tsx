"use client";

import Image from "next/image";
import ScrollReveal, { ParallaxDrift } from "../ui/ScrollReveal";
import {
  CalligraphicAmpersand,
  SectionEyebrow,
} from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

export default function GroomBride() {
  return (
    <>
      {/* SECTION 2A: MEMPELAI TYPOGRAPHY — SOFT OLIVE-SAGE SILK MIST FADING INTO SCENERY */}
      <section
        id="mempelai"
        className="relative min-h-[84dvh] flex flex-col items-center justify-center px-6 py-24 text-center overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #ecefe3 0%, #e1e7d5 46%, rgba(232,237,223,0.74) 78%, rgba(232,237,223,0) 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(255,253,248,0.72) 0%, rgba(255,253,248,0) 68%)",
          }}
        />
        <ParallaxDrift
          speed={-12}
          className="relative z-10 w-full max-w-[360px] flex flex-col items-center"
        >
          <ScrollReveal direction="up" className="mb-3">
            <SectionEyebrow>The Bride &amp; Groom</SectionEyebrow>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={60}>
            <p className="font-cormorant italic text-[16px] text-[#536040] text-halo mb-6">
              Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
            </p>
          </ScrollReveal>

          {/* Bride Full Name */}
          <ScrollReveal direction="up" delay={120}>
            <h2 className="font-cormorant text-[34px] leading-[1.12] tracking-[0.06em] uppercase text-[#5c1826] font-normal text-halo">
              {WEDDING_DATA.bride.fullName}
            </h2>
            <p className="mt-2.5 text-[12px] leading-relaxed text-[#4f5940] text-halo max-w-[295px] mx-auto">
              {WEDDING_DATA.bride.childOrder} {WEDDING_DATA.bride.fatherName} &amp;{" "}
              {WEDDING_DATA.bride.motherName}
            </p>
          </ScrollReveal>

          {/* Delicate Calligraphic Ampersand Emblem */}
          <ScrollReveal direction="zoom" delay={200} className="my-6">
            <CalligraphicAmpersand />
          </ScrollReveal>

          {/* Groom Full Name */}
          <ScrollReveal direction="up" delay={280}>
            <h2 className="font-cormorant text-[34px] leading-[1.12] tracking-[0.06em] uppercase text-[#5c1826] font-normal text-halo">
              {WEDDING_DATA.groom.fullName}
            </h2>
            <p className="mt-2.5 text-[12px] leading-relaxed text-[#4f5940] text-halo max-w-[295px] mx-auto">
              {WEDDING_DATA.groom.childOrder} {WEDDING_DATA.groom.fatherName} &amp;{" "}
              {WEDDING_DATA.groom.motherName}
            </p>
          </ScrollReveal>
        </ParallaxDrift>
      </section>

      {/* SECTION 2B: AESTHETIC STAGGERED POLAROID CARDS OVER LIVE MAROON & OLIVE SCENERY */}
      <section
        id="profil"
        className="relative min-h-[92dvh] flex flex-col justify-center px-5 py-24 overflow-visible"
        style={{
          background:
            "linear-gradient(180deg, rgba(244,242,235,0) 0%, rgba(244,242,235,0.06) 50%, rgba(75,20,32,0.16) 100%)",
        }}
      >
        <div className="relative z-10 w-full flex flex-col">
          {/* Upper-Left Bride Polaroid Card */}
          <ParallaxDrift speed={-18} className="w-[63%] max-w-[248px] self-start">
            <ScrollReveal direction="left" delay={80}>
              <article className="relative bg-[#fffdfa]/97 p-2.5 pb-4 rounded-xl border border-[#efe9dc] shadow-[0_12px_28px_rgba(68,24,34,0.14)] -rotate-[1.6deg] hover:rotate-0 hover:-translate-y-1 transition-transform duration-300">
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 rounded-sm bg-[#e6ecdb]/88 border border-white/90 rotate-[1.5deg] pointer-events-none"
                />

                <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-[#efe8dd] ring-1 ring-[#d8d3c2]">
                  <Image
                    src={WEDDING_DATA.bride.photo}
                    alt={WEDDING_DATA.bride.fullName}
                    fill
                    sizes="(max-width: 430px) 62vw, 248px"
                    className="object-cover photo-fineart"
                    style={{ objectPosition: "50% 18%" }}
                  />
                </div>
                <div className="pt-3 px-1">
                  <p className="text-[8.5px] font-semibold tracking-[0.22em] uppercase text-[#667450]">
                    PENGANTIN WANITA
                  </p>
                  <h3 className="font-pinyon text-[40px] leading-[1.04] text-[#5e1827] -mt-0.5">
                    {WEDDING_DATA.bride.nickname}
                  </h3>
                  <div className="mt-2 pt-2 border-t border-[#e8e3d6] flex items-center justify-between text-[10px]">
                    <span className="text-[#5e6a4b] font-medium">
                      {WEDDING_DATA.bride.city}
                    </span>
                    <a
                      href={`https://instagram.com/${WEDDING_DATA.bride.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-0.5 rounded-full bg-[#f6e8eb] text-[#6e1f2e] hover:bg-[#edd4da] font-medium transition-colors"
                    >
                      @{WEDDING_DATA.bride.instagram}
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          </ParallaxDrift>

          {/* Lower-Right Groom Polaroid Card */}
          <ParallaxDrift
            speed={16}
            className="w-[64%] max-w-[252px] self-end mt-4"
          >
            <ScrollReveal direction="right" delay={180}>
              <article className="relative bg-[#fffdfa]/97 p-2.5 pb-4 rounded-xl border border-[#efe9dc] shadow-[0_12px_28px_rgba(68,24,34,0.15)] rotate-[1.6deg] hover:rotate-0 hover:-translate-y-1 transition-transform duration-300">
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 rounded-sm bg-[#f2e2e5]/88 border border-white/90 -rotate-[2deg] pointer-events-none"
                />

                <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-[#efe8dd] ring-1 ring-[#d8d3c2]">
                  <Image
                    src={WEDDING_DATA.groom.photo}
                    alt={WEDDING_DATA.groom.fullName}
                    fill
                    sizes="(max-width: 430px) 62vw, 248px"
                    className="object-cover photo-fineart"
                    style={{ objectPosition: "50% 18%" }}
                  />
                </div>
                <div className="pt-3 px-1">
                  <p className="text-[8.5px] font-semibold tracking-[0.22em] uppercase text-[#667450]">
                    PENGANTIN PRIA
                  </p>
                  <h3 className="font-pinyon text-[40px] leading-[1.04] text-[#5e1827] -mt-0.5">
                    {WEDDING_DATA.groom.nickname}
                  </h3>
                  <div className="mt-2 pt-2 border-t border-[#e8e3d6] flex items-center justify-between text-[10px]">
                    <span className="text-[#5e6a4b] font-medium">
                      {WEDDING_DATA.groom.city}
                    </span>
                    <a
                      href={`https://instagram.com/${WEDDING_DATA.groom.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-0.5 rounded-full bg-[#ebf0e2] text-[#4b5838] hover:bg-[#dce4ce] font-medium transition-colors"
                    >
                      @{WEDDING_DATA.groom.instagram}
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          </ParallaxDrift>

          {/* Individual Staggered Polaroid Story Sequence (Separated — Native 3:2 Proportions) */}
          {/* Card 3: Meli Leaning Pose (Left-Aligned Polaroid) */}
          <ParallaxDrift
            speed={-14}
            className="w-[80%] max-w-[305px] self-start mt-8"
          >
            <ScrollReveal direction="left" delay={140}>
              <article className="relative bg-[#fffdfa]/97 p-2.5 pb-3.5 rounded-xl border border-[#efe9dc] shadow-[0_12px_28px_rgba(68,24,34,0.14)] -rotate-[1.8deg] hover:rotate-0 transition-transform duration-300">
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 rounded-sm bg-[#e6ecdb]/88 border border-white/90 rotate-[1.5deg] pointer-events-none"
                />
                <div className="relative w-full aspect-[3/2] rounded-lg overflow-hidden bg-[#1a337a] ring-1 ring-[#e2dccf]">
                  <Image
                    src="/aset_gambar/mempelai-pose-bride.jpeg"
                    alt={`Pose ${WEDDING_DATA.bride.nickname}`}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 430px) 78vw, 305px"
                    className="object-cover object-center photo-fineart"
                  />
                </div>
                <p className="mt-2.5 px-1 font-cormorant italic text-[14px] text-[#5e1827] text-left">
                  Menatap langkah yang sama...
                </p>
              </article>
            </ScrollReveal>
          </ParallaxDrift>

          {/* Card 4: Acok Leaning Pose (Right-Aligned Polaroid) */}
          <ParallaxDrift
            speed={14}
            className="w-[80%] max-w-[305px] self-end mt-5"
          >
            <ScrollReveal direction="right" delay={180}>
              <article className="relative bg-[#fffdfa]/97 p-2.5 pb-3.5 rounded-xl border border-[#efe9dc] shadow-[0_12px_28px_rgba(68,24,34,0.14)] rotate-[1.8deg] hover:rotate-0 transition-transform duration-300">
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 rounded-sm bg-[#f2e2e5]/88 border border-white/90 -rotate-[2deg] pointer-events-none"
                />
                <div className="relative w-full aspect-[3/2] rounded-lg overflow-hidden bg-[#1a337a] ring-1 ring-[#e2dccf]">
                  <Image
                    src="/aset_gambar/mempelai-pose-groom.jpeg"
                    alt={`Pose ${WEDDING_DATA.groom.nickname}`}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 430px) 78vw, 305px"
                    className="object-cover object-center photo-fineart"
                  />
                </div>
                <p className="mt-2.5 px-1 font-cormorant italic text-[14px] text-[#4b5838] text-right">
                  ...menuju masa depan bersamamu
                </p>
              </article>
            </ScrollReveal>
          </ParallaxDrift>

          {/* Card 5: Reaching Hands (Centered Wide Polaroid Finale) */}
          <ParallaxDrift
            speed={-10}
            className="w-[90%] max-w-[350px] self-center mt-6"
          >
            <ScrollReveal direction="zoom" delay={220}>
              <article className="relative bg-[#fffdfa]/97 p-2.5 pb-4 rounded-xl border border-[#efe9dc] shadow-[0_14px_32px_rgba(68,24,34,0.15)] -rotate-[0.7deg] hover:rotate-0 transition-transform duration-300">
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 rounded-sm bg-[#e6ecdb]/88 border border-white/90 rotate-[1deg] pointer-events-none"
                />
                <div className="relative w-full aspect-[3/2] rounded-lg overflow-hidden bg-[#1a337a] ring-1 ring-[#e2dccf]">
                  <Image
                    src="/aset_gambar/mempelai-hands.jpeg"
                    alt={`Genggaman ${WEDDING_DATA.coupleShort}`}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 430px) 88vw, 350px"
                    className="object-cover object-center photo-fineart"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="text-[9px] font-semibold tracking-[0.22em] uppercase text-[#667450]">
                    {WEDDING_DATA.shortDate}
                  </span>
                  <span className="font-pinyon text-[26px] leading-none text-[#5e1827]">
                    Bismillah Menuju Halal
                  </span>
                </div>
              </article>
            </ScrollReveal>
          </ParallaxDrift>
        </div>
      </section>
    </>
  );
}
