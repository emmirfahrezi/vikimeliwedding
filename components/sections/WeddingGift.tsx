"use client";

import Image from "next/image";
import ScrollReveal, { ParallaxDrift } from "../ui/ScrollReveal";
import { HydrangeaDivider } from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

interface WeddingGiftProps {
  activeGift: string | null;
  setActiveGift: React.Dispatch<React.SetStateAction<string | null>>;
  copiedId: string | null;
  handleCopy: (text: string, id: string) => void;
}

export default function WeddingGift({
  activeGift,
  setActiveGift,
  copiedId,
  handleCopy,
}: WeddingGiftProps) {
  const toggleGift = (id: string) => {
    setActiveGift((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="hadiah"
      className="relative px-5 py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #f7f5f0 0%, #f5f3ee 55%, #eaf2fa 100%)",
      }}
    >
      <div className="absolute inset-0 fine-paper-grain opacity-55 pointer-events-none" />
      {/* Edge-Anchored Watercolor Peony Growing From Left Margin */}
      <ParallaxDrift
        speed={16}
        className="absolute pointer-events-none select-none z-0"
        style={{ left: "-64px", top: "24px", width: "195px", opacity: 0.42 }}
      >
        <Image
          src="/aset_gambar/floral-peony-ivory.webp"
          alt=""
          width={520}
          height={650}
          className="w-full h-auto object-contain"
          style={{ transform: "rotate(26deg)" }}
        />
      </ParallaxDrift>

      <ParallaxDrift speed={-8} className="relative z-10">
        <ScrollReveal direction="up">
          <div className="hydrangea-glass stationery-inner rounded-2xl px-6 py-8">
            <div className="text-center mb-6">
              <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#5c7d9f]">
                A Token of Love
              </p>
              <h2 className="font-cormorant text-[35px] font-normal text-[#243952] mt-1">
                Wedding Gift
              </h2>
              <HydrangeaDivider className="my-3" />
              <p className="font-cormorant italic text-[14.5px] leading-relaxed text-[#506b87]">
                {WEDDING_DATA.gifts.introText}
              </p>
            </div>

            <div className="space-y-3">
              {/* Accordion 1: Amplop Digital */}
              <div className="rounded-xl border border-[#c6dcf1] bg-white/75 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleGift("digital")}
                  className="w-full flex items-center justify-between px-4 py-3.5 text-left cursor-pointer hover:bg-white/90 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#e5f0fb] text-[#355d89] flex items-center justify-center">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.7}
                        viewBox="0 0 24 24"
                      >
                        <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
                        <path d="M2.5 10h19" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#243952]">
                        Amplop Digital
                      </p>
                      <p className="text-[10.5px] text-[#647e99]">
                        Transfer Rekening Bank
                      </p>
                    </div>
                  </div>
                  <svg
                    className={`w-4 h-4 text-[#5d7b9b] transition-transform duration-300 ${
                      activeGift === "digital" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{
                    gridTemplateRows: activeGift === "digital" ? "1fr" : "0fr",
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-4 pt-1 space-y-3">
                      {WEDDING_DATA.gifts.accounts.map((acc, index) => (
                        <div
                          key={acc.id}
                          className={`rounded-xl p-4 relative overflow-hidden border ${
                            index === 0
                              ? "bg-gradient-to-br from-[#243c57] via-[#315175] to-[#476f9b] text-white border-[#7ca4cc]/40"
                              : "bg-gradient-to-br from-[#eef5fc] via-[#e2effb] to-[#d2e4f6] text-[#243952] border-[#b7d1eb]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-[10px] font-semibold tracking-[0.2em] uppercase ${
                                index === 0 ? "text-[#c4dcf5]" : "text-[#58789a]"
                              }`}
                            >
                              {acc.bankName}
                            </span>
                            <span
                              className={`w-7 h-5 rounded-sm border ${
                                index === 0
                                  ? "border-white/30 bg-white/15"
                                  : "border-[#8fb2d6]/50 bg-white/60"
                              }`}
                            />
                          </div>

                          <p className="mt-4 font-mono text-[17px] tracking-[0.14em] font-semibold">
                            {acc.accountNumber}
                          </p>
                          <p
                            className={`mt-1 text-[11.5px] ${
                              index === 0 ? "text-white/85" : "text-[#46617d]"
                            }`}
                          >
                            a.n. {acc.accountHolder}
                          </p>

                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(acc.rawAccountNumber, acc.id)
                            }
                            className={`mt-3.5 px-3.5 py-1.5 rounded-lg text-[10.5px] font-semibold tracking-[0.12em] uppercase transition-all cursor-pointer ${
                              index === 0
                                ? "bg-white/18 hover:bg-white/28 text-white border border-white/25"
                                : "bg-white/90 hover:bg-white text-[#243952] border border-[#aac6e3]"
                            }`}
                          >
                            {copiedId === acc.id
                              ? "✓ Tersalin"
                              : "Salin No. Rekening"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Accordion 2: Kirim Kado Fisik */}
              <div className="rounded-xl border border-[#c6dcf1] bg-white/75 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleGift("physical")}
                  className="w-full flex items-center justify-between px-4 py-3.5 text-left cursor-pointer hover:bg-white/90 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#e5f0fb] text-[#355d89] flex items-center justify-center">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.7}
                        viewBox="0 0 24 24"
                      >
                        <rect x="3.5" y="9" width="17" height="11.5" rx="2" />
                        <path d="M12 9v11.5M3.5 13h17" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#243952]">
                        Kirim Kado Fisik
                      </p>
                      <p className="text-[10.5px] text-[#647e99]">
                        Alamat Pengiriman Hadiah
                      </p>
                    </div>
                  </div>
                  <svg
                    className={`w-4 h-4 text-[#5d7b9b] transition-transform duration-300 ${
                      activeGift === "physical" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{
                    gridTemplateRows: activeGift === "physical" ? "1fr" : "0fr",
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-4 pt-1">
                      <div className="rounded-xl bg-[#f3f8fd] border border-[#c9dff3] p-4 text-center">
                        <p className="text-[13px] font-semibold text-[#243952]">
                          {WEDDING_DATA.gifts.physicalGift.recipientName}
                        </p>
                        {WEDDING_DATA.gifts.physicalGift.phone && (
                          <p className="text-[11.5px] text-[#5c7894] mt-0.5">
                            {WEDDING_DATA.gifts.physicalGift.phone}
                          </p>
                        )}
                        <p className="mt-2 text-[12px] leading-relaxed text-[#4f6780]">
                          {WEDDING_DATA.gifts.physicalGift.address}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              WEDDING_DATA.gifts.physicalGift.phone
                                ? `${WEDDING_DATA.gifts.physicalGift.recipientName} (${WEDDING_DATA.gifts.physicalGift.phone}) - ${WEDDING_DATA.gifts.physicalGift.address}`
                                : `${WEDDING_DATA.gifts.physicalGift.recipientName} - ${WEDDING_DATA.gifts.physicalGift.address}`,
                              "physical"
                            )
                          }
                          className="mt-3.5 px-4 py-1.5 rounded-lg hydrangea-btn text-[10.5px] font-semibold tracking-[0.12em] uppercase cursor-pointer"
                        >
                          {copiedId === "physical"
                            ? "✓ Alamat Tersalin"
                            : "Salin Alamat"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </ParallaxDrift>
    </section>
  );
}
