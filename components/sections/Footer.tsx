"use client";

import { WEDDING_DATA } from "../../utils/weddingData";

export default function Footer() {
  return (
    <footer className="relative z-10 px-6 pt-4 pb-28 text-center">
      <div className="inline-flex flex-col items-center px-5 py-3 rounded-2xl bg-[#fdfbf7]/92 border border-[#dcd6c8] shadow-sm">
        <p className="text-[9.5px] font-semibold tracking-[0.22em] uppercase text-[#5c6a47]">
          {WEDDING_DATA.closing.brandLabel}
        </p>
        <p className="text-[11px] text-[#5c1826] mt-0.5 font-medium">
          Crafted with love · {WEDDING_DATA.closing.studioName}
        </p>
      </div>
    </footer>
  );
}
