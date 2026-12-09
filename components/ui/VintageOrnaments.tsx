"use client";

import { useEffect, useRef } from "react";

export function MonogramCrest({
  left,
  right,
  size = "md",
  className = "",
}: {
  left: string;
  right: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const dim = size === "sm" ? "w-14 h-14" : "w-20 h-20";
  const txt = size === "sm" ? "text-[17px]" : "text-[23px]";
  return (
    <div
      className={`relative inline-flex items-center justify-center ${dim} rounded-full bg-white/65 backdrop-blur-sm border border-[#b9d3ec]/80 shadow-[0_6px_22px_rgba(36,57,82,0.09)] ${className}`}
    >
      {/* Subtle inner double hairline pearl ring */}
      <span className="absolute inset-1.5 rounded-full border border-[#c8b896]/55 pointer-events-none" />
      <span className="absolute -top-1 w-1.5 h-1.5 rotate-45 bg-[#8db5de] pointer-events-none" />
      <span className="absolute -bottom-1 w-1.5 h-1.5 rotate-45 bg-[#c8b896] pointer-events-none" />
      <div className={`font-cormorant tracking-[0.06em] text-[#243952] flex items-center gap-1 ${txt}`}>
        <span>{left}</span>
        <span className="font-pinyon text-[#6f99c7] text-[0.95em] -mx-0.5">&amp;</span>
        <span>{right}</span>
      </div>
    </div>
  );
}

export function HydrangeaDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 my-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-14 bg-gradient-to-r from-transparent via-[#a7c5e3] to-[#8cb2d9]" />
      <svg
        className="w-4 h-4 text-[#7ea6d4]"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <circle cx="12" cy="7" r="2.5" opacity="0.88" />
        <circle cx="16.5" cy="11.5" r="2.5" opacity="0.72" />
        <circle cx="12" cy="16" r="2.5" opacity="0.88" />
        <circle cx="7.5" cy="11.5" r="2.5" opacity="0.72" />
        <circle cx="12" cy="11.5" r="1.4" fill="#c8b896" />
      </svg>
      <span className="h-[1px] w-14 bg-gradient-to-l from-transparent via-[#a7c5e3] to-[#8cb2d9]" />
    </div>
  );
}

export function SectionEyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <span className="w-4 h-[1px] bg-[#9cbbe0]" />
      <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#5c7d9f] text-halo">
        {children}
      </span>
      <span className="w-4 h-[1px] bg-[#9cbbe0]" />
    </div>
  );
}

export function CalligraphicAmpersand({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/70 border border-[#bfd7ee]/80 shadow-[0_4px_16px_rgba(36,57,82,0.08)] backdrop-blur-sm ${className}`}
    >
      <span className="font-pinyon text-[30px] leading-none text-[#6e98c6] pr-0.5 pt-0.5">
        &amp;
      </span>
    </div>
  );
}

interface MusicButtonProps {
  isPlayingMusic: boolean;
  toggleMusic: () => void;
}

/**
 * Floating top-right circular dark-charcoal music button (exact match to Enviory Hydrangea screenshots).
 */
export function FloatingMusicButton({
  isPlayingMusic,
  toggleMusic,
}: MusicButtonProps) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 pointer-events-none px-4 flex justify-end">
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlayingMusic ? "Jeda musik latar" : "Putar musik latar"}
        className="pointer-events-auto relative w-10 h-10 rounded-full bg-[#1a222c]/92 hover:bg-[#243952] text-white shadow-[0_6px_20px_rgba(20,32,48,0.32)] border border-white/25 flex items-center justify-center transition-all cursor-pointer active:scale-95"
      >
        {isPlayingMusic && (
          <span className="absolute -inset-1 rounded-full border border-[#8fb6df]/70 animate-ping opacity-35 pointer-events-none" />
        )}
        <svg
          className={`w-[18px] h-[18px] ${isPlayingMusic ? "animate-gentle-float" : "opacity-70"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
          />
          {!isPlayingMusic && (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4l16 16"
            />
          )}
        </svg>
      </button>
    </div>
  );
}

export interface NavItem {
  id: string;
  label: string;
  icon: "home" | "quote" | "couple" | "profile" | "date" | "event" | "location" | "story" | "gallery" | "rsvp" | "gift" | "wishes";
}

export const NAV_ITEMS: NavItem[] = [
  { id: "pembuka", label: "Pembuka", icon: "home" },
  { id: "kutipan", label: "Kutipan", icon: "quote" },
  { id: "mempelai", label: "Mempelai", icon: "couple" },
  { id: "profil", label: "Profil", icon: "profile" },
  { id: "tanggal", label: "Tanggal", icon: "date" },
  { id: "acara", label: "Acara", icon: "event" },
  { id: "lokasi", label: "Lokasi", icon: "location" },
  { id: "kisah", label: "Kisah", icon: "story" },
  { id: "galeri", label: "Galeri", icon: "gallery" },
  { id: "rsvp", label: "RSVP", icon: "rsvp" },
  { id: "hadiah", label: "Hadiah", icon: "gift" },
  { id: "ucapan", label: "Ucapan", icon: "wishes" },
];

function NavIcon({ type }: { type: NavItem["icon"] }) {
  const cls = "w-[17px] h-[17px]";
  switch (type) {
    case "home":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6.5h-5V21H4a1 1 0 01-1-1v-9.5z" />
        </svg>
      );
    case "quote":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 8.5c-2 1-3 2.5-3 5a2 2 0 104 0c0-1.1-.9-2-2-2M17.5 8.5c-2 1-3 2.5-3 5a2 2 0 104 0c0-1.1-.9-2-2-2" />
        </svg>
      );
    case "couple":
    case "profile":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11a3 3 0 100-6 3 3 0 000 6zM8 11a3 3 0 100-6 3 3 0 000 6zM3.5 19.5a4.5 4.5 0 019 0M11.5 19.5a4.5 4.5 0 019 0" />
        </svg>
      );
    case "date":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5V12l3 2" />
        </svg>
      );
    case "event":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
          <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
          <path strokeLinecap="round" d="M8 3.5v3M16 3.5v3M3.5 9.5h17" />
        </svg>
      );
    case "location":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 10-13 0c0 5.4 6.5 11 6.5 11z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    case "story":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 20s-7.5-4.8-7.5-10.2A4.3 4.3 0 0112 6.8a4.3 4.3 0 017.5 3C19.5 15.2 12 20 12 20z" />
        </svg>
      );
    case "gallery":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
          <circle cx="8.8" cy="9.5" r="1.4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 17.5l4.8-4.5 3.4 3.2 2.8-2.6 4 3.9" />
        </svg>
      );
    case "rsvp":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6.5h16a1.5 1.5 0 011.5 1.5v8A1.5 1.5 0 0120 17.5H4A1.5 1.5 0 012.5 16V8A1.5 1.5 0 014 6.5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l9 5.5L21 8" />
        </svg>
      );
    case "gift":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
          <rect x="3.5" y="9" width="17" height="11.5" rx="2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v11.5M3.5 13h17M12 9c-1.8 0-3.8-1-3.8-2.7A2.1 2.1 0 0112 5.3a2.1 2.1 0 013.8 1C15.8 8 13.8 9 12 9z" />
        </svg>
      );
    case "wishes":
      return (
        <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 11.5a7.5 7.5 0 01-11.2 6.5L4 19.5l1.3-4.3A7.5 7.5 0 1120 11.5z" />
        </svg>
      );
  }
}

interface BottomNavProps {
  activeSection: string;
  visible: boolean;
}

/**
 * Floating Pill Bottom Navigation Bar (exact style of Enviory Hydrangea screenshots 5–11).
 */
export function BottomNav({ activeSection, visible }: BottomNavProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Auto-center active pill in horizontal nav bar
  useEffect(() => {
    const btn = itemRefs.current[activeSection];
    if (btn && scrollRef.current) {
      btn.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeSection]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label="Navigasi bagian undangan"
      className={`fixed bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[404px] z-40 transition-all duration-500 ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-8 opacity-0 pointer-events-none"
      }`}
    >
      <div
        ref={scrollRef}
        className="flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#c7ddf2]/80 shadow-[0_10px_30px_rgba(32,56,88,0.16)] overflow-x-auto no-scrollbar"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`flex-shrink-0 flex flex-col items-center justify-center min-w-[68px] px-2.5 py-1.5 rounded-full transition-all duration-250 cursor-pointer ${
                isActive
                  ? "bg-[#faf4e8] text-[#243952] font-semibold shadow-[0_2px_8px_rgba(36,57,82,0.08)]"
                  : "text-[#6c8299] hover:text-[#243952] hover:bg-[#eef5fc]/65"
              }`}
            >
              <NavIcon type={item.icon} />
              <span className="text-[10px] leading-tight mt-0.5 tracking-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
