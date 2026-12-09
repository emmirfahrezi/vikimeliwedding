"use client";

import ScrollReveal, { ParallaxDrift } from "../ui/ScrollReveal";
import { HydrangeaDivider } from "../ui/VintageOrnaments";

interface RsvpFormState {
  name: string;
  guests: string;
  address: string;
  attending: string;
}

interface RsvpFormProps {
  rsvpForm: RsvpFormState;
  setRsvpForm: React.Dispatch<React.SetStateAction<RsvpFormState>>;
  rsvpSubmitted: boolean;
  handleRsvpSubmit: (e: React.FormEvent) => void;
}

/**
 * Deep Forest Olive Contrast Band paired with a Warm Ivory Card & Maroon Accent CTA.
 */
export default function RsvpForm({
  rsvpForm,
  setRsvpForm,
  rsvpSubmitted,
  handleRsvpSubmit,
}: RsvpFormProps) {
  return (
    <section
      id="rsvp"
      className="relative px-5 py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(165deg, #354128 0%, #485737 52%, #2f3a24 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 20%, rgba(212,190,145,0.18) 0%, rgba(212,190,145,0) 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#c4a975]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#c4a975]/55 to-transparent"
      />
      <ParallaxDrift speed={-10} className="relative z-10">
        <ScrollReveal direction="up">
          <div className="hydrangea-glass stationery-inner rounded-2xl px-6 py-8">
            <div className="text-center mb-6">
              <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#5b6946]">
                Presence &amp; Prayers
              </p>
              <h2 className="font-cormorant text-[35px] font-normal text-[#5c1826] mt-1">
                RSVP
              </h2>
              <HydrangeaDivider className="my-3" />
              <p className="font-cormorant italic text-[14.5px] leading-relaxed text-[#5c534b]">
                Mohon kesediaan Bapak/Ibu/Saudara/i untuk mengonfirmasi kehadiran.
              </p>
            </div>

            {rsvpSubmitted ? (
              <div className="rounded-xl bg-[#f1f4ea] border border-[#c3cca8] px-5 py-7 text-center animate-fadeIn">
                <div className="w-11 h-11 rounded-full bg-[#6e1f2e] text-white flex items-center justify-center mx-auto mb-3 shadow-md">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="font-cormorant text-[24px] font-medium text-[#5c1826]">
                  Terima Kasih, {rsvpForm.name}
                </h3>
                <p className="text-[12px] text-[#546141] mt-1.5 leading-relaxed">
                  Konfirmasi kehadiran Anda telah kami terima. Sampai jumpa di hari
                  bahagia kami!
                </p>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#536040] mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={rsvpForm.name}
                    onChange={(e) =>
                      setRsvpForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Masukkan nama Anda"
                    className="w-full rounded-xl bg-white border border-[#cfc9b8] px-3.5 py-2.5 text-[13px] text-[#3a1f24] placeholder:text-[#989285] focus:outline-none focus:border-[#6e1f2e] focus:ring-2 focus:ring-[#6e1f2e]/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#536040] mb-1.5">
                    Konfirmasi Kehadiran
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setRsvpForm((prev) => ({ ...prev, attending: "Yes" }))
                      }
                      className={`py-2.5 rounded-xl text-[12px] font-semibold border transition-all cursor-pointer ${
                        rsvpForm.attending === "Yes"
                          ? "bg-[#6e1f2e] text-white border-[#6e1f2e] shadow-sm"
                          : "bg-white text-[#576345] border-[#cfc9b8] hover:border-[#84926c]"
                      }`}
                    >
                      Ya, Saya Hadir
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setRsvpForm((prev) => ({ ...prev, attending: "No" }))
                      }
                      className={`py-2.5 rounded-xl text-[12px] font-semibold border transition-all cursor-pointer ${
                        rsvpForm.attending === "No"
                          ? "bg-[#536140] text-white border-[#536140] shadow-sm"
                          : "bg-white text-[#576345] border-[#cfc9b8] hover:border-[#84926c]"
                      }`}
                    >
                      Maaf, Berhalangan
                    </button>
                  </div>
                </div>

                {rsvpForm.attending === "Yes" && (
                  <div>
                    <label className="block text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#536040] mb-1.5">
                      Jumlah Tamu
                    </label>
                    <select
                      value={rsvpForm.guests}
                      onChange={(e) =>
                        setRsvpForm((prev) => ({
                          ...prev,
                          guests: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl bg-white border border-[#cfc9b8] px-3.5 py-2.5 text-[13px] text-[#3a1f24] focus:outline-none focus:border-[#6e1f2e] focus:ring-2 focus:ring-[#6e1f2e]/20"
                    >
                      <option value="1">1 Orang</option>
                      <option value="2">2 Orang</option>
                      <option value="3">3 Orang</option>
                      <option value="4">4 Orang</option>
                      <option value="5">5 Orang</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#536040] mb-1.5">
                    Domisili / Alamat (Opsional)
                  </label>
                  <input
                    type="text"
                    value={rsvpForm.address}
                    onChange={(e) =>
                      setRsvpForm((prev) => ({
                        ...prev,
                        address: e.target.value,
                      }))
                    }
                    placeholder="Contoh: Pulau Bintan"
                    className="w-full rounded-xl bg-white border border-[#cfc9b8] px-3.5 py-2.5 text-[13px] text-[#3a1f24] placeholder:text-[#989285] focus:outline-none focus:border-[#6e1f2e] focus:ring-2 focus:ring-[#6e1f2e]/20 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl hydrangea-btn-primary text-[11px] font-semibold tracking-[0.2em] uppercase cursor-pointer"
                >
                  KIRIM KONFIRMASI
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </ParallaxDrift>
    </section>
  );
}
