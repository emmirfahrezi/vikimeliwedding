"use client";

import { WEDDING_DATA } from "../../utils/weddingData";
import { MonogramCrest } from "./VintageOrnaments";

interface CurtainProps {
  stage: "cover" | "sliding-up" | "curtain-opening" | "opened";
  isCurtainOpen: boolean;
}

/**
 * Dreamy Powder-Blue Radial Splash Reveal with Monogram Crest & Calligraphic Couple Names.
 */
export default function Curtain({ stage, isCurtainOpen }: CurtainProps) {
  if (stage === "opened") return null;

  return (
    <div
      className={`fixed inset-0 z-40 flex justify-center pointer-events-none transition-all duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isCurtainOpen ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
    >
      <div
        className="relative w-full max-w-[430px] h-dvh flex items-center justify-center overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, #f8fbff 0%, #dcebf8 54%, #b5d1ea 100%)",
        }}
      >
        <div
          className={`flex flex-col items-center text-center transition-all duration-[900ms] ease-out ${
            isCurtainOpen ? "scale-110 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          <MonogramCrest
            left={WEDDING_DATA.monogramLeft}
            right={WEDDING_DATA.monogramRight}
            size="md"
            className="mb-5"
          />
          <span className="font-pinyon text-[64px] leading-[0.86] text-[#243952] drop-shadow-[0_2px_18px_rgba(255,255,255,0.9)]">
            {WEDDING_DATA.bride.nickname}
          </span>
          <span className="font-pinyon text-[30px] text-[#7ca3cb] -my-2">
            &amp;
          </span>
          <span className="font-pinyon text-[64px] leading-[0.86] text-[#243952] drop-shadow-[0_2px_18px_rgba(255,255,255,0.9)]">
            {WEDDING_DATA.groom.nickname}
          </span>
        </div>
      </div>
    </div>
  );
}
