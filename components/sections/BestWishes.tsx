"use client";

import ScrollReveal, { ParallaxDrift } from "../ui/ScrollReveal";
import {
  HydrangeaDivider,
  MonogramCrest,
  SectionEyebrow,
} from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

export interface WishItem {
  id: string;
  name: string;
  relation: string;
  message: string;
  time: string;
}

interface BestWishesProps {
  wishesList: WishItem[];
  newWishName: string;
  setNewWishName: React.Dispatch<React.SetStateAction<string>>;
  newWishRelation: string;
  setNewWishRelation: React.Dispatch<React.SetStateAction<string>>;
  newWishMessage: string;
  setNewWishMessage: React.Dispatch<React.SetStateAction<string>>;
  wishSuccess: boolean;
  handleWishSubmit: (e: React.FormEvent) => void;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  itemsPerPage: number;
}

export default function BestWishes({
  wishesList,
  newWishName,
  setNewWishName,
  newWishRelation,
  setNewWishRelation,
  newWishMessage,
  setNewWishMessage,
  wishSuccess,
  handleWishSubmit,
  currentPage,
  setCurrentPage,
  itemsPerPage,
}: BestWishesProps) {
  const totalPages = Math.max(1, Math.ceil(wishesList.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedWishes = wishesList.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  return (
    <section
      id="ucapan"
      className="relative px-5 pt-20 pb-10"
      style={{
        background:
          "linear-gradient(180deg, #eaf2fa 0%, rgba(234,242,250,0.92) 48%, rgba(234,242,250,0.32) 76%, rgba(234,242,250,0) 100%)",
      }}
    >
      <ParallaxDrift speed={-8}>
        <ScrollReveal direction="up">
          <div className="hydrangea-glass stationery-inner rounded-2xl px-6 py-8">
            <div className="text-center mb-6">
              <SectionEyebrow>Warm Wishes</SectionEyebrow>
              <h2 className="font-cormorant text-[35px] font-normal text-[#243952] mt-1">
                Ucapan &amp; Doa
              </h2>
              <HydrangeaDivider className="my-3" />
            </div>

            <form onSubmit={handleWishSubmit} className="space-y-3.5">
              <input
                type="text"
                required
                value={newWishName}
                onChange={(e) => setNewWishName(e.target.value)}
                placeholder="Nama Anda"
                className="w-full rounded-xl bg-white/88 border border-[#bfd7ee] px-3.5 py-2.5 text-[13px] text-[#243952] placeholder:text-[#8ea5bc] focus:outline-none focus:border-[#5f8ec2] focus:ring-2 focus:ring-[#9cc1e6]/35"
              />

              <select
                value={newWishRelation}
                onChange={(e) => setNewWishRelation(e.target.value)}
                className="w-full rounded-xl bg-white/88 border border-[#bfd7ee] px-3.5 py-2.5 text-[13px] text-[#243952] focus:outline-none focus:border-[#5f8ec2] focus:ring-2 focus:ring-[#9cc1e6]/35"
              >
                <option value="Sahabat">Sahabat</option>
                <option value="Keluarga">Keluarga</option>
                <option value="Rekan Kerja">Rekan Kerja</option>
                <option value="Kerabat">Kerabat</option>
              </select>

              <textarea
                rows={3}
                required
                value={newWishMessage}
                onChange={(e) => setNewWishMessage(e.target.value)}
                placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
                className="w-full rounded-xl bg-white/88 border border-[#bfd7ee] px-3.5 py-2.5 text-[13px] text-[#243952] placeholder:text-[#8ea5bc] focus:outline-none focus:border-[#5f8ec2] focus:ring-2 focus:ring-[#9cc1e6]/35 resize-none"
              />

              <button
                type="submit"
                className="w-full py-3 rounded-xl hydrangea-btn-primary text-[11px] font-semibold tracking-[0.2em] uppercase cursor-pointer"
              >
                KIRIM UCAPAN
              </button>

              {wishSuccess && (
                <p className="text-center text-[11.5px] font-medium text-[#356394] animate-fadeIn">
                  ✓ Terima kasih, ucapan &amp; doa Anda berhasil terkirim!
                </p>
              )}
            </form>

            {/* Wishes List */}
            <div className="mt-7 pt-6 border-t border-[#d2e3f4] space-y-3">
              {paginatedWishes.length === 0 ? (
                <p className="text-center text-[12px] text-[#6d859e] py-4">
                  Jadilah yang pertama memberikan ucapan &amp; doa restu.
                </p>
              ) : (
                paginatedWishes.map((wish) => (
                  <article
                    key={wish.id}
                    className="rounded-xl bg-white/82 border border-[#d6e6f5] px-4 py-3.5 shadow-[0_4px_14px_rgba(36,57,82,0.05)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-7 h-7 rounded-full bg-[#e3effb] text-[#355a85] text-[11px] font-semibold flex items-center justify-center flex-shrink-0">
                          {wish.name.charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-semibold text-[#243952] truncate">
                            {wish.name}
                          </p>
                          <p className="text-[10px] text-[#6b86a3]">
                            {wish.relation}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] text-[#849cb5] flex-shrink-0">
                        {wish.time}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[12px] leading-relaxed text-[#476079]">
                      {wish.message}
                    </p>
                  </article>
                ))
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-3">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-1.5 rounded-lg hydrangea-btn text-[11px] disabled:opacity-40 cursor-pointer"
                  >
                    Sebelumnya
                  </button>
                  <span className="text-[11px] text-[#587492] font-medium px-2">
                    {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    className="px-3 py-1.5 rounded-lg hydrangea-btn text-[11px] disabled:opacity-40 cursor-pointer"
                  >
                    Berikutnya
                  </button>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </ParallaxDrift>

      {/* Dreamy Closing Thank-You Block Over Lake Como Scenery */}
      <ParallaxDrift speed={-12} className="mt-20 mb-6 text-center px-2">
        <ScrollReveal direction="up">
          <div className="hydrangea-glass stationery-inner rounded-t-[155px] rounded-b-[28px] px-7 pt-10 pb-9 flex flex-col items-center">
            <MonogramCrest
              left={WEDDING_DATA.monogramLeft}
              right={WEDDING_DATA.monogramRight}
              size="sm"
              className="mb-4"
            />
            <SectionEyebrow>Thank You</SectionEyebrow>
            <p className="mt-3 font-cormorant italic text-[15.5px] leading-relaxed text-[#3c5672] max-w-[290px] mx-auto">
              {WEDDING_DATA.closing.message}
            </p>

            <HydrangeaDivider className="my-4" />

            <p className="text-[9.5px] font-semibold tracking-[0.24em] uppercase text-[#5c7894]">
              Kami yang berbahagia,
            </p>
            <h3 className="font-pinyon text-[56px] leading-tight text-[#243952] mt-1">
              {WEDDING_DATA.coupleShort}
            </h3>
          </div>
        </ScrollReveal>
      </ParallaxDrift>
    </section>
  );
}
