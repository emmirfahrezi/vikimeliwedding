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
      {/* SECTION 2A: MEMPELAI TYPOGRAPHY — SOFT POWDER-BLUE SILK MIST */}
      <section
        id="mempelai"
        className="relative min-h-[84dvh] flex flex-col items-center justify-center px-6 py-24 text-center overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #eaf2fa 0%, #dceaf8 48%, #e8f1fb 88%, #f3f7fc 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0) 68%)",
          }}
        />
        <ParallaxDrift
          speed={-12}
          className="w-full max-w-[360px] flex flex-col items-center"
        >
          <ScrollReveal direction="up" className="mb-3">
            <SectionEyebrow>The Bride &amp; Groom</SectionEyebrow>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={60}>
            <p className="font-cormorant italic text-[16px] text-[#4b6784] text-halo mb-6">
              Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
            </p>
          </ScrollReveal>

          {/* Bride Full Name */}
          <ScrollReveal direction="up" delay={120}>
            <h2 className="font-cormorant text-[34px] leading-[1.12] tracking-[0.06em] uppercase text-[#243952] font-normal text-halo">
              {WEDDING_DATA.bride.fullName}
            </h2>
            <p className="mt-2.5 text-[12px] leading-relaxed text-[#4b6580] text-halo max-w-[290px] mx-auto">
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
            <h2 className="font-cormorant text-[34px] leading-[1.12] tracking-[0.06em] uppercase text-[#243952] font-normal text-halo">
              {WEDDING_DATA.groom.fullName}
            </h2>
            <p className="mt-2.5 text-[12px] leading-relaxed text-[#4b6580] text-halo max-w-[290px] mx-auto">
              {WEDDING_DATA.groom.childOrder} {WEDDING_DATA.groom.fatherName} &amp;{" "}
              {WEDDING_DATA.groom.motherName}
            </p>
          </ScrollReveal>
        </ParallaxDrift>
      </section>

      {/* SECTION 2B: AESTHETIC STAGGERED POLAROID CARDS — AIRY ICE-PEARL CANVAS */}
      <section
        id="profil"
        className="relative min-h-[90dvh] flex flex-col justify-center px-5 py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #f3f7fc 0%, #f7f9fd 60%, #edf4fb 100%)",
        }}
      >
        <div className="absolute inset-0 fine-paper-grain opacity-50 pointer-events-none" />
        {/* Edge-Anchored Watercolor Botanicals (stems tucked off page edges, never floating!) */}
        <ParallaxDrift
          speed={18}
          className="absolute pointer-events-none select-none z-0"
          style={{ right: "-54px", top: "6px", width: "190px", opacity: 0.58 }}
        >
          <div
            className="animate-wisteria-sway"
            style={{ transformOrigin: "right center" }}
          >
            <Image
              src="/aset_gambar/floral-delphinium.webp"
              alt=""
              width={480}
              height={600}
              className="w-full h-auto object-contain"
              style={{ transform: "rotate(-32deg)" }}
            />
          </div>
        </ParallaxDrift>

        <ParallaxDrift
          speed={-18}
          className="absolute pointer-events-none select-none z-0"
          style={{ left: "-58px", bottom: "8px", width: "200px", opacity: 0.55 }}
        >
          <div
            className="animate-hydrangea-alt"
            style={{ transformOrigin: "left center" }}
          >
            <Image
              src="/aset_gambar/floral-agapanthus.webp"
              alt=""
              width={480}
              height={600}
              className="w-full h-auto object-contain"
              style={{ transform: "scaleX(-1) rotate(-14deg)" }}
            />
          </div>
        </ParallaxDrift>

        <div className="relative z-10 w-full flex flex-col">
          {/* Upper-Left Bride Polaroid Card */}
          <ParallaxDrift speed={-18} className="w-[63%] max-w-[248px] self-start">
            <ScrollReveal direction="left" delay={80}>
              <article className="relative bg-white/95 backdrop-blur-md p-2.5 pb-4 rounded-xl border border-white shadow-[0_18px_44px_rgba(36,57,82,0.15)] -rotate-[1.6deg] hover:rotate-0 hover:-translate-y-1 transition-all duration-500">
                {/* Delicate Translucent Vellum Washi Tape */}
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 rounded-sm bg-[#e7f1fb]/75 border border-white/85 backdrop-blur-sm shadow-xs rotate-[1.5deg] pointer-events-none"
                />

                <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-[#dbe9f6] ring-1 ring-[#c8def2]/70">
                  <Image
                    src={WEDDING_DATA.bride.photo}
                    alt={WEDDING_DATA.bride.fullName}
                    fill
                    sizes="(max-width: 430px) 62vw, 248px"
                    className="object-cover photo-fineart transition-transform duration-700 hover:scale-105"
                    style={{ objectPosition: "82% 42%" }}
                  />
                </div>
                <div className="pt-3 px-1">
                  <p className="text-[8.5px] font-semibold tracking-[0.22em] uppercase text-[#6e89a4]">
                    PENGANTIN WANITA
                  </p>
                  <h3 className="font-pinyon text-[40px] leading-[1.04] text-[#243952] -mt-0.5">
                    {WEDDING_DATA.bride.nickname}
                  </h3>
                  <div className="mt-2 pt-2 border-t border-[#e1ecf7] flex items-center justify-between text-[10px]">
                    <span className="text-[#5e768f] font-medium">
                      {WEDDING_DATA.bride.city}
                    </span>
                    <a
                      href={`https://instagram.com/${WEDDING_DATA.bride.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-0.5 rounded-full bg-[#eef6fd] text-[#4b7bb0] hover:bg-[#dcebfa] hover:text-[#243952] font-medium transition-colors"
                    >
                      @{WEDDING_DATA.bride.instagram}
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          </ParallaxDrift>

          {/* Lower-Right Groom Polaroid Card (Staggered with Opposing Parallax, keeps Bride @ig clearly visible!) */}
          <ParallaxDrift
            speed={16}
            className="w-[64%] max-w-[252px] self-end mt-4"
          >
            <ScrollReveal direction="right" delay={180}>
              <article className="relative bg-white/95 backdrop-blur-md p-2.5 pb-4 rounded-xl border border-white shadow-[0_18px_44px_rgba(36,57,82,0.16)] rotate-[1.6deg] hover:rotate-0 hover:-translate-y-1 transition-all duration-500">
                {/* Delicate Translucent Vellum Washi Tape */}
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 rounded-sm bg-[#e7f1fb]/75 border border-white/85 backdrop-blur-sm shadow-xs -rotate-[2deg] pointer-events-none"
                />

                <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-[#dbe9f6] ring-1 ring-[#c8def2]/70">
                  <Image
                    src={WEDDING_DATA.groom.photo}
                    alt={WEDDING_DATA.groom.fullName}
                    fill
                    sizes="(max-width: 430px) 62vw, 248px"
                    className="object-cover photo-fineart transition-transform duration-700 hover:scale-105"
                    style={{ objectPosition: "66% 22%" }}
                  />
                </div>
                <div className="pt-3 px-1">
                  <p className="text-[8.5px] font-semibold tracking-[0.22em] uppercase text-[#6e89a4]">
                    PENGANTIN PRIA
                  </p>
                  <h3 className="font-pinyon text-[40px] leading-[1.04] text-[#243952] -mt-0.5">
                    {WEDDING_DATA.groom.nickname}
                  </h3>
                  <div className="mt-2 pt-2 border-t border-[#e1ecf7] flex items-center justify-between text-[10px]">
                    <span className="text-[#5e768f] font-medium">
                      {WEDDING_DATA.groom.city}
                    </span>
                    <a
                      href={`https://instagram.com/${WEDDING_DATA.groom.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-0.5 rounded-full bg-[#eef6fd] text-[#4b7bb0] hover:bg-[#dcebfa] hover:text-[#243952] font-medium transition-colors"
                    >
                      @{WEDDING_DATA.groom.instagram}
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          </ParallaxDrift>
        </div>
      </section>
    </>
  );
}
