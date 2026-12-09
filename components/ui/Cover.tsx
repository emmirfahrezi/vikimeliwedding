"use client";

import Image from "next/image";
import { WEDDING_DATA } from "../../utils/weddingData";

interface CoverProps {
  stage: "cover" | "sliding-up" | "curtain-opening" | "opened";
  isCoverSlidUp: boolean;
  handleOpenInvitation: () => void;
  guestName: string;
}

/**
 * Minimalist Editorial Luxury Cover:
 * Clean full-bleed couple photograph, whisper-light top label,
 * smooth pearl-mist bottom dissolve, and refined typography without floral clutter.
 */
export default function Cover({
  stage,
  isCoverSlidUp,
  handleOpenInvitation,
  guestName,
}: CoverProps) {
  if (stage === "opened") return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-center transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isCoverSlidUp
          ? "-translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="relative w-full max-w-[430px] h-dvh overflow-hidden bg-[#f8f4ec] shadow-[0_20px_70px_rgba(62,20,29,0.26)] flex flex-col items-center justify-between text-center">
        {/* Full-Bleed Couple Photograph with Slow Subtle Ken Burns Zoom */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{ zIndex: 0 }}
        >
          <div className="relative w-full h-full animate-cover-kenburns">
            <Image
              src="/aset_gambar/openingmeliviki.jpeg"
              alt={`Foto Mempelai ${WEDDING_DATA.coupleShort}`}
              fill
              priority
              unoptimized
              sizes="(max-width: 430px) 100vw, 430px"
              className="object-cover photo-fineart"
              style={{ objectPosition: "50% 24%" }}
            />
          </div>

          {/* Clean Editorial Top & Bottom Soft Warm Ivory Mist Vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(46,16,23,0.34) 0%, rgba(46,16,23,0.06) 18%, rgba(255,255,255,0) 46%, rgba(249,245,237,0.74) 72%, rgba(250,246,239,0.96) 88%, rgba(250,246,239,1) 100%)",
            }}
          />
        </div>

        {/* Minimal Top Whisper Label */}
        <header
          className="relative pt-10 px-6 flex flex-col items-center"
          style={{ zIndex: 10 }}
        >
          <p
            className="text-white/92 uppercase font-medium"
            style={{
              fontSize: "10px",
              letterSpacing: "0.38em",
              textShadow: "0 1px 10px rgba(15, 28, 44, 0.45)",
            }}
          >
            The Wedding of
          </p>
        </header>

        {/* Clean Unobstructed Center Photo Space */}
        <div className="flex-1" aria-hidden="true" />

        {/* Minimalist Bottom Editorial Typography & Single Refined CTA */}
        <div
          className="relative w-full px-8 pb-11 pt-6 flex flex-col items-center"
          style={{ zIndex: 10 }}
        >
          <h1
            className="font-pinyon text-[#5a1725]"
            style={{ fontSize: "58px", lineHeight: 0.98 }}
          >
            {WEDDING_DATA.bride.nickname}{" "}
            <span className="text-[#697752]" style={{ fontSize: "34px" }}>
              &amp;
            </span>{" "}
            {WEDDING_DATA.groom.nickname}
          </h1>

          <p
            className="mt-1.5 text-[#546141] font-medium uppercase"
            style={{ fontSize: "10.5px", letterSpacing: "0.3em" }}
          >
            {WEDDING_DATA.shortDate}
          </p>

          {/* Subtle Minimal Olive-Champagne Hairline */}
          <span
            aria-hidden="true"
            className="block w-8 h-[1px] bg-[#95a17d] my-4"
          />

          <span
            className="text-[#6c7858] uppercase font-medium"
            style={{ fontSize: "9px", letterSpacing: "0.26em" }}
          >
            Kepada Yth.
          </span>
          <p className="mt-0.5 font-cormorant text-[21px] font-medium text-[#4a1823] leading-snug max-w-[290px] truncate">
            {guestName === "Nama Tamu" ? "Bapak/Ibu/Saudara/i" : guestName}
          </p>

          <button
            type="button"
            onClick={handleOpenInvitation}
            className="mt-5 px-8 py-2.5 rounded-full hydrangea-btn-primary uppercase font-medium cursor-pointer"
            style={{ fontSize: "10px", letterSpacing: "0.26em" }}
          >
            Buka Undangan
          </button>
        </div>
      </div>
    </div>
  );
}
