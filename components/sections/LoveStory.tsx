"use client";

import Image from "next/image";
import ScrollReveal, { ParallaxDrift } from "../ui/ScrollReveal";
import { SectionEyebrow } from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

export default function LoveStory() {
  return (
    <section
      id="kisah"
      className="relative px-5 py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #f7f4ee 0%, #f9f6f0 55%, #eef4fb 100%)",
      }}
    >
      <div className="absolute inset-0 fine-paper-grain opacity-60 pointer-events-none" />
      {/* Edge-Anchored Watercolor Hydrangea Growing From Right Margin */}
      <ParallaxDrift
        speed={18}
        className="absolute pointer-events-none select-none z-0"
        style={{ right: "-68px", top: "76px", width: "205px", opacity: 0.45 }}
      >
        <Image
          src="/aset_gambar/floral-hydrangea.webp"
          alt=""
          width={560}
          height={700}
          className="w-full h-auto object-contain"
          style={{ transform: "rotate(-26deg)" }}
        />
      </ParallaxDrift>

      <div className="relative z-10">
        <ScrollReveal direction="up" className="text-center mb-8">
          <SectionEyebrow>Chapters of Us</SectionEyebrow>
          <h2 className="font-cormorant text-[36px] font-normal text-[#243952] text-halo mt-1">
            Our Love Story
          </h2>
        </ScrollReveal>

        {/* Alternating Left / Right Staggered Fine-Art Story Cards */}
        <div className="relative flex flex-col gap-6">
          {/* Delicate Central Botanical Thread */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#89b1dc]/75 to-transparent pointer-events-none"
          />

          {WEDDING_DATA.loveStory.map((story, idx) => {
            const isRight = idx % 2 === 1;
            return (
              <ParallaxDrift
                key={story.year + story.title}
                speed={isRight ? 12 : -12}
                className={`w-[88%] ${isRight ? "self-end" : "self-start"}`}
              >
                <ScrollReveal
                  direction={isRight ? "right" : "left"}
                  delay={idx * 90}
                >
                  <article
                    className={`hydrangea-glass stationery-inner rounded-2xl p-4 ${
                      isRight ? "text-right" : "text-left"
                    }`}
                  >
                    <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-3.5 bg-[#dbe9f6] ring-1 ring-white/90 shadow-xs">
                      <Image
                        src={story.image}
                        alt={story.title}
                        fill
                        sizes="(max-width: 430px) 80vw, 330px"
                        className="object-cover object-center photo-fineart transition-transform duration-700 hover:scale-105"
                      />
                      <span
                        className={`absolute top-2.5 ${
                          isRight ? "right-2.5" : "left-2.5"
                        } px-3 py-0.5 rounded-full bg-white/90 backdrop-blur-sm border border-[#c6dcf1]/80 text-[10px] font-semibold tracking-[0.16em] text-[#325884] shadow-xs`}
                      >
                        {story.year}
                      </span>
                    </div>

                    <p className="text-[9.5px] font-semibold tracking-[0.22em] uppercase text-[#648bb7]">
                      {story.chapter}
                    </p>
                    <h3 className="font-cormorant italic text-[23px] font-medium text-[#243952] leading-snug mt-0.5">
                      {story.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[#4f6780]">
                      {story.description}
                    </p>
                  </article>
                </ScrollReveal>
              </ParallaxDrift>
            );
          })}
        </div>
      </div>
    </section>
  );
}
