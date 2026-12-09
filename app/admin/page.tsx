"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import * as XLSX from "xlsx";
import { supabase, isSupabaseConfigured } from "../../utils/supabase";
import { WEDDING_DATA } from "../../utils/weddingData";

const ADMIN_PIN = process.env.NEXT_PUBLIC_ADMIN_PIN || "1371";

const DEFAULT_WA_TEMPLATE = `Assalamu'alaikum Wr. Wb.

Kepada Yth.
*{nama}*

Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri pernikahan kami:

*${WEDDING_DATA.coupleShort}*

Undangan digital & info lengkap acara:
{link}

Merupakan suatu kehormatan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.

Terima kasih.
Wassalamu'alaikum Wr. Wb.

Hormat kami,
*${WEDDING_DATA.coupleShort}*`;

interface GuestRow {
  id: string;
  name: string;
  slug?: string | null;
  is_sent?: boolean | null;
  instagram?: string | null;
  created_at?: string;
}

interface RsvpRow {
  id: string;
  name: string;
  guests: number;
  address?: string | null;
  attending: "Yes" | "No" | string;
  created_at: string;
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [isShaking, setIsShaking] = useState(false);

  // Data states
  const [guests, setGuests] = useState<GuestRow[]>([]);
  const [rsvps, setRsvps] = useState<RsvpRow[]>([]);
  const [sentGuestIds, setSentGuestIds] = useState<Record<string, boolean>>({});
  const [guestInstagrams, setGuestInstagrams] = useState<Record<string, string>>({});

  // Mobile Tab State
  const [activeTab, setActiveTab] = useState<"guests" | "rsvp">("guests");

  // Guest add & feedback states
  const [newGuestName, setNewGuestName] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // WhatsApp Template Editor Modal
  const [waTemplate, setWaTemplate] = useState(DEFAULT_WA_TEMPLATE);
  const [tempTemplate, setTempTemplate] = useState(DEFAULT_WA_TEMPLATE);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<"edit" | "preview">("edit");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Excel / Bulk Paste Import Modal
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importMethod, setImportMethod] = useState<"file" | "paste">("file");
  const [pasteText, setPasteText] = useState("");
  const [parsedGuestNames, setParsedGuestNames] = useState<string[]>([]);
  const [skippedDuplicates, setSkippedDuplicates] = useState<string[]>([]);
  const [importFileName, setImportFileName] = useState("");
  const [importError, setImportError] = useState("");
  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Search, Filters & Pagination
  const [guestSearch, setGuestSearch] = useState("");
  const [guestFilter, setGuestFilter] = useState<"all" | "unsent" | "sent">("all");
  const [rsvpFilter, setRsvpFilter] = useState<"all" | "Yes" | "No">("all");
  const [guestPage, setGuestPage] = useState(1);
  const [rsvpPage, setRsvpPage] = useState(1);
  const ITEMS_PER_PAGE = 8;

  // Confirmation & IG Modals
  const [guestToDelete, setGuestToDelete] = useState<{ id: string; name: string } | null>(null);
  const [rsvpToDelete, setRsvpToDelete] = useState<{ id: string; name: string } | null>(null);
  const [isDeleteAllGuestsModalOpen, setIsDeleteAllGuestsModalOpen] = useState(false);
  const [isDeleteAllRsvpsModalOpen, setIsDeleteAllRsvpsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [igModalTarget, setIgModalTarget] = useState<{ id: string; name: string; link: string } | null>(null);
  const [igUsernameInput, setIgUsernameInput] = useState("");

  const fetchData = async () => {
    if (!isSupabaseConfigured) return;

    const [{ data: guestData }, { data: rsvpData }] = await Promise.all([
      supabase.from("guests").select("*").order("created_at", { ascending: false }),
      supabase.from("rsvps").select("*").order("created_at", { ascending: false }),
    ]);

    if (guestData) setGuests(guestData);
    if (rsvpData) setRsvps(rsvpData);
  };

  // Load saved auth session, template, and local states
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isAuth =
      localStorage.getItem("admin_authenticated") === "true" ||
      sessionStorage.getItem("admin_authenticated") === "true";

    if (isAuth) {
      setIsAuthenticated(true);
      fetchData();
    }

    const savedTemplate = localStorage.getItem("admin_wa_template");
    if (savedTemplate && savedTemplate.trim()) {
      setWaTemplate(savedTemplate);
      setTempTemplate(savedTemplate);
    }

    try {
      const storedSent = localStorage.getItem("admin_sent_guests");
      if (storedSent) setSentGuestIds(JSON.parse(storedSent));
    } catch {}

    try {
      const storedIg = localStorage.getItem("admin_guest_instagram");
      if (storedIg) setGuestInstagrams(JSON.parse(storedIg));
    } catch {}
  }, []);

  // Auto-dismiss toasts
  useEffect(() => {
    if (!actionError) return;
    const t = setTimeout(() => setActionError(""), 5000);
    return () => clearTimeout(t);
  }, [actionError]);

  useEffect(() => {
    if (!actionSuccess) return;
    const t = setTimeout(() => setActionSuccess(""), 4000);
    return () => clearTimeout(t);
  }, [actionSuccess]);

  // Keyboard support for PIN screen
  useEffect(() => {
    if (isAuthenticated) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        handleKeypadPress(e.key);
      } else if (e.key === "Backspace") {
        handleKeypadBackspace();
      } else if (e.key === "Escape") {
        handleKeypadClear();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleVerifyPin = (inputPin: string) => {
    if (inputPin === ADMIN_PIN) {
      setIsAuthenticated(true);
      setPinError("");
      if (typeof window !== "undefined") {
        localStorage.setItem("admin_authenticated", "true");
        sessionStorage.setItem("admin_authenticated", "true");
      }
      fetchData();
    } else {
      setPinError("PIN salah. Silakan coba lagi.");
      setIsShaking(true);
      setPin("");
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const handleKeypadPress = (val: string) => {
    if (pin.length < 4) {
      const nextPin = pin + val;
      setPin(nextPin);
      setPinError("");
      if (nextPin.length === 4) {
        setTimeout(() => handleVerifyPin(nextPin), 100);
      }
    }
  };

  const handleKeypadBackspace = () => {
    setPin((prev) => prev.slice(0, -1));
    setPinError("");
  };

  const handleKeypadClear = () => {
    setPin("");
    setPinError("");
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("admin_authenticated");
      sessionStorage.removeItem("admin_authenticated");
    }
    setIsAuthenticated(false);
    setPin("");
    setPinError("");
  };

  // Helpers for sent status & IG handle
  const isGuestSent = (guest: GuestRow) => {
    if (sentGuestIds[guest.id] !== undefined) return sentGuestIds[guest.id];
    return Boolean(guest.is_sent);
  };

  const getGuestIg = (guest: GuestRow) => {
    if (guestInstagrams[guest.id] !== undefined) return guestInstagrams[guest.id];
    return guest.instagram || "";
  };

  const markGuestSent = async (guestId: string, status: boolean) => {
    const updated = { ...sentGuestIds, [guestId]: status };
    setSentGuestIds(updated);
    setGuests((prev) =>
      prev.map((g) => (g.id === guestId ? { ...g, is_sent: status } : g))
    );
    if (typeof window !== "undefined") {
      localStorage.setItem("admin_sent_guests", JSON.stringify(updated));
    }
    if (isSupabaseConfigured) {
      try {
        await supabase.from("guests").update({ is_sent: status }).eq("id", guestId);
      } catch {}
    }
  };

  const saveGuestIg = async (guestId: string, username: string) => {
    const clean = username.trim().replace(/^@+/, "");
    const updated = { ...guestInstagrams, [guestId]: clean };
    setGuestInstagrams(updated);
    setGuests((prev) =>
      prev.map((g) => (g.id === guestId ? { ...g, instagram: clean } : g))
    );
    if (typeof window !== "undefined") {
      localStorage.setItem("admin_guest_instagram", JSON.stringify(updated));
    }
    if (isSupabaseConfigured) {
      try {
        await supabase.from("guests").update({ instagram: clean || null }).eq("id", guestId);
      } catch {}
    }
    return clean;
  };

  const getInviteLink = (guest: GuestRow) => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://meliwedding.vercel.app";
    return `${origin}/?id=${encodeURIComponent(guest.slug || guest.id)}`;
  };

  const generateShareText = (guestName: string, link: string) => {
    let text = waTemplate
      .replace(/\{nama\}/gi, guestName)
      .replace(/\{link\}/gi, link);
    if (!text.includes(link)) {
      text += `\n\nLink Undangan:\n${link}`;
    }
    return text;
  };

  const handleCopyText = (text: string, id: string, label = "Disalin ke clipboard") => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setActionSuccess(label);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSendWhatsApp = (guest: GuestRow) => {
    const link = getInviteLink(guest);
    const text = generateShareText(guest.name, link);
    markGuestSent(guest.id, true);
    window.open(
      `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  const handleSendInstagram = (guest: GuestRow) => {
    const link = getInviteLink(guest);
    const savedIg = getGuestIg(guest);
    if (savedIg) {
      const text = generateShareText(guest.name, link);
      navigator.clipboard.writeText(text);
      markGuestSent(guest.id, true);
      setActionSuccess(`Teks disalin! Membuka DM @${savedIg} — tinggal Paste.`);
      window.open(`https://ig.me/m/${encodeURIComponent(savedIg)}`, "_blank");
    } else {
      setIgModalTarget({ id: guest.id, name: guest.name, link });
      setIgUsernameInput("");
    }
  };

  const handleConfirmIgSend = async (useGenericInbox: boolean) => {
    if (!igModalTarget) return;
    const text = generateShareText(igModalTarget.name, igModalTarget.link);
    navigator.clipboard.writeText(text);
    await markGuestSent(igModalTarget.id, true);

    if (useGenericInbox) {
      setActionSuccess("Teks undangan disalin! Membuka Inbox DM Instagram.");
      window.open("https://instagram.com/direct/inbox/", "_blank");
    } else {
      const clean = await saveGuestIg(igModalTarget.id, igUsernameInput);
      if (clean) {
        setActionSuccess(`Username @${clean} disimpan & teks disalin! Tinggal Paste.`);
        window.open(`https://ig.me/m/${encodeURIComponent(clean)}`, "_blank");
      } else {
        setActionSuccess("Teks undangan disalin! Membuka Inbox DM Instagram.");
        window.open("https://instagram.com/direct/inbox/", "_blank");
      }
    }
    setIgModalTarget(null);
    setIgUsernameInput("");
  };

  // Add single guest
  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newGuestName.trim();
    if (!cleanName) return;

    setLoading(true);
    setActionError("");
    const slug = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .concat("-", Math.floor(100 + Math.random() * 900).toString());

    if (!isSupabaseConfigured) {
      const localRow: GuestRow = {
        id: `local-${Date.now()}`,
        name: cleanName,
        slug,
        is_sent: false,
        created_at: new Date().toISOString(),
      };
      setGuests((prev) => [localRow, ...prev]);
      setNewGuestName("");
      setActionSuccess(`Tamu "${cleanName}" ditambahkan (mode pratinjau lokal).`);
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("guests").insert([{ name: cleanName, slug }]);
    if (error) {
      if (error.code === "23505") {
        setActionError(`Tamu "${cleanName}" sudah ada di daftar.`);
      } else if (error.code === "42501") {
        setActionError(
          "Izin database Supabase terbatas (RLS). Harap jalankan script SQL di supabase_migration.sql."
        );
      } else {
        setActionError(`Gagal menambahkan tamu: ${error.message}`);
      }
    } else {
      setNewGuestName("");
      setActionSuccess(`Tamu "${cleanName}" berhasil ditambahkan.`);
      await fetchData();
    }
    setLoading(false);
  };

  // Deduplicate parsed names against existing guests
  const processParsedNames = (rawNames: string[]) => {
    const existingSet = new Set(guests.map((g) => g.name.trim().toLowerCase()));
    const seen = new Set<string>();
    const valid: string[] = [];
    const dupes: string[] = [];

    for (const raw of rawNames) {
      const cleaned = raw
        .replace(/^[\s]*(\d+[\.\)\-\s]+|[-•*]\s+)/, "")
        .trim();
      if (!cleaned) continue;
      const lower = cleaned.toLowerCase();
      if (existingSet.has(lower) || seen.has(lower)) {
        dupes.push(cleaned);
      } else {
        seen.add(lower);
        valid.push(cleaned);
      }
    }

    setParsedGuestNames(valid);
    setSkippedDuplicates(dupes);
  };

  const handleDownloadTemplate = () => {
    const ws = XLSX.utils.aoa_to_sheet([
      ["Nama Tamu"],
      ["Bpk. Budi Santoso & Keluarga"],
      ["Ibu Siti Aminah"],
      ["Raka Pratama"],
      ["Nadia Putri"],
      ["Dr. Hendra Wijaya"],
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Daftar Tamu");
    XLSX.writeFile(wb, "Template_Daftar_Tamu_Undangan.xlsx");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError("");
    setImportFileName(file.name);

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = new Uint8Array(evt.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });

        const extracted: string[] = [];
        rows.forEach((row) => {
          const keys = Object.keys(row);
          const nameKey =
            keys.find((k) => k.toLowerCase().includes("nama")) || keys[0];
          const val = String(row[nameKey] || "").trim();
          if (val && val.toLowerCase() !== "nama tamu") {
            extracted.push(val);
          }
        });

        if (extracted.length === 0) {
          setImportError("Tidak ditemukan kolom nama pada file tersebut.");
          setParsedGuestNames([]);
          setSkippedDuplicates([]);
          return;
        }
        processParsedNames(extracted);
      } catch {
        setImportError("File gagal dibaca. Pastikan format .xlsx, .xls, atau .csv valid.");
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handlePasteChange = (val: string) => {
    setPasteText(val);
    setImportError("");
    const lines = val.split(/\r?\n/);
    processParsedNames(lines);
  };

  const handleConfirmImport = async () => {
    if (parsedGuestNames.length === 0) return;
    setIsImporting(true);
    setImportError("");

    const payload = parsedGuestNames.map((name, idx) => ({
      name,
      slug: `${name
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")}-${Date.now().toString().slice(-4)}${idx}`,
    }));

    if (!isSupabaseConfigured) {
      const localRows: GuestRow[] = payload.map((p, idx) => ({
        id: `local-imp-${Date.now()}-${idx}`,
        name: p.name,
        slug: p.slug,
        is_sent: false,
        created_at: new Date().toISOString(),
      }));
      setGuests((prev) => [...localRows, ...prev]);
      setActionSuccess(`${localRows.length} tamu berhasil diimpor (mode pratinjau).`);
      setIsImportModalOpen(false);
      setParsedGuestNames([]);
      setSkippedDuplicates([]);
      setPasteText("");
      setImportFileName("");
      setIsImporting(false);
      return;
    }

    const { error } = await supabase.from("guests").insert(payload);
    if (error) {
      setImportError(`Gagal mengimpor ke Supabase: ${error.message}`);
    } else {
      setActionSuccess(`${payload.length} tamu baru berhasil ditambahkan.`);
      setIsImportModalOpen(false);
      setParsedGuestNames([]);
      setSkippedDuplicates([]);
      setPasteText("");
      setImportFileName("");
      await fetchData();
    }
    setIsImporting(false);
  };

  // Safe Single Guest Delete (also removes matching RSVP)
  const confirmDeleteGuest = async () => {
    if (!guestToDelete) return;
    setIsDeleting(true);

    const { id, name } = guestToDelete;

    if (!isSupabaseConfigured) {
      setGuests((prev) => prev.filter((g) => g.id !== id));
      setRsvps((prev) =>
        prev.filter((r) => r.name.trim().toLowerCase() !== name.trim().toLowerCase())
      );
      setActionSuccess(`Tamu "${name}" dihapus.`);
      setGuestToDelete(null);
      setIsDeleting(false);
      return;
    }

    const { error } = await supabase.from("guests").delete().eq("id", id);
    if (error) {
      setActionError(`Gagal menghapus tamu: ${error.message}`);
    } else {
      // Clean orphan RSVP matching guest name
      await supabase.from("rsvps").delete().ilike("name", name.trim());

      const nextSent = { ...sentGuestIds };
      delete nextSent[id];
      setSentGuestIds(nextSent);
      localStorage.setItem("admin_sent_guests", JSON.stringify(nextSent));

      const nextIg = { ...guestInstagrams };
      delete nextIg[id];
      setGuestInstagrams(nextIg);
      localStorage.setItem("admin_guest_instagram", JSON.stringify(nextIg));

      setActionSuccess(`Tamu "${name}" berhasil dihapus.`);
      await fetchData();
    }
    setGuestToDelete(null);
    setIsDeleting(false);
  };

  // Safe Delete All Guests with post-verification
  const confirmDeleteAllGuests = async () => {
    setIsDeleting(true);
    if (!isSupabaseConfigured) {
      setGuests([]);
      setActionSuccess("Seluruh daftar tamu berhasil dikosongkan.");
      setIsDeleteAllGuestsModalOpen(false);
      setIsDeleting(false);
      return;
    }

    await supabase
      .from("guests")
      .delete()
      .neq("id", "00000000-0000-0000-0000-000000000000");

    const { data: remaining } = await supabase.from("guests").select("id").limit(1);
    if (remaining && remaining.length > 0) {
      setActionError("Sebagian data gagal dihapus. Periksa policy DELETE di Supabase.");
    } else {
      setGuests([]);
      setSentGuestIds({});
      setGuestInstagrams({});
      localStorage.removeItem("admin_sent_guests");
      localStorage.removeItem("admin_guest_instagram");
      setActionSuccess("Seluruh daftar tamu berhasil dikosongkan.");
    }
    setIsDeleteAllGuestsModalOpen(false);
    setIsDeleting(false);
  };

  // Safe Single RSVP Delete
  const confirmDeleteRsvp = async () => {
    if (!rsvpToDelete) return;
    setIsDeleting(true);

    if (!isSupabaseConfigured) {
      setRsvps((prev) => prev.filter((r) => r.id !== rsvpToDelete.id));
      setActionSuccess(`Data RSVP "${rsvpToDelete.name}" dihapus.`);
      setRsvpToDelete(null);
      setIsDeleting(false);
      return;
    }

    const { error } = await supabase.from("rsvps").delete().eq("id", rsvpToDelete.id);
    if (error) {
      setActionError(`Gagal menghapus RSVP: ${error.message}`);
    } else {
      setActionSuccess(`Data RSVP "${rsvpToDelete.name}" dihapus.`);
      await fetchData();
    }
    setRsvpToDelete(null);
    setIsDeleting(false);
  };

  // Safe Delete All RSVPs with post-verification
  const confirmDeleteAllRsvps = async () => {
    setIsDeleting(true);
    if (!isSupabaseConfigured) {
      setRsvps([]);
      setActionSuccess("Seluruh data RSVP berhasil dikosongkan.");
      setIsDeleteAllRsvpsModalOpen(false);
      setIsDeleting(false);
      return;
    }

    await supabase
      .from("rsvps")
      .delete()
      .neq("id", "00000000-0000-0000-0000-000000000000");

    const { data: remaining } = await supabase.from("rsvps").select("id").limit(1);
    if (remaining && remaining.length > 0) {
      setActionError("Sebagian data RSVP gagal dihapus. Periksa policy DELETE di Supabase.");
    } else {
      setRsvps([]);
      setActionSuccess("Seluruh data RSVP berhasil dikosongkan.");
    }
    setIsDeleteAllRsvpsModalOpen(false);
    setIsDeleting(false);
  };

  // WA Template Variable Insert
  const insertVariable = (token: string) => {
    const el = textareaRef.current;
    if (!el) {
      setTempTemplate((prev) => prev + token);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const updated =
      tempTemplate.substring(0, start) + token + tempTemplate.substring(end);
    setTempTemplate(updated);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + token.length, start + token.length);
    }, 0);
  };

  const handleSaveTemplate = () => {
    const clean = tempTemplate.trim() || DEFAULT_WA_TEMPLATE;
    setWaTemplate(clean);
    localStorage.setItem("admin_wa_template", clean);
    setIsTemplateModalOpen(false);
    setActionSuccess("Format pesan WhatsApp berhasil disimpan.");
  };

  // Derived Statistics
  const totalGuests = guests.length;
  const sentCount = guests.filter((g) => isGuestSent(g)).length;
  const unsentCount = totalGuests - sentCount;
  const sentPercent = totalGuests > 0 ? Math.round((sentCount / totalGuests) * 100) : 0;

  const totalRsvps = rsvps.length;
  const attendingRows = rsvps.filter((r) => r.attending === "Yes");
  const totalAttendingPeople = attendingRows.reduce(
    (sum, r) => sum + (Number(r.guests) || 1),
    0
  );
  const notAttendingCount = rsvps.filter((r) => r.attending === "No").length;

  // Filtered & Paginated Guests
  const filteredGuests = guests.filter((g) => {
    const matchSearch = g.name.toLowerCase().includes(guestSearch.trim().toLowerCase());
    const sent = isGuestSent(g);
    if (guestFilter === "sent") return matchSearch && sent;
    if (guestFilter === "unsent") return matchSearch && !sent;
    return matchSearch;
  });
  const totalGuestPages = Math.max(1, Math.ceil(filteredGuests.length / ITEMS_PER_PAGE));
  const safeGuestPage = Math.min(guestPage, totalGuestPages);
  const paginatedGuests = filteredGuests.slice(
    (safeGuestPage - 1) * ITEMS_PER_PAGE,
    safeGuestPage * ITEMS_PER_PAGE
  );

  // Filtered & Paginated RSVPs
  const filteredRsvps = rsvps.filter((r) => {
    if (rsvpFilter === "Yes") return r.attending === "Yes";
    if (rsvpFilter === "No") return r.attending === "No";
    return true;
  });
  const totalRsvpPages = Math.max(1, Math.ceil(filteredRsvps.length / ITEMS_PER_PAGE));
  const safeRsvpPage = Math.min(rsvpPage, totalRsvpPages);
  const paginatedRsvps = filteredRsvps.slice(
    (safeRsvpPage - 1) * ITEMS_PER_PAGE,
    safeRsvpPage * ITEMS_PER_PAGE
  );

  // ============================================================================
  // PIN LOCK SCREEN
  // ============================================================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-dvh w-full bg-[#f6f3ec] text-[#4a1822] flex items-center justify-center p-5 font-montserrat">
        <div
          className={`w-full max-w-[360px] rounded-3xl bg-[#ffffff] border border-[#c9d0bc] p-7 shadow-[0_20px_50px_rgba(75,57,42,0.12)] text-center ${
            isShaking ? "animate-shake" : ""
          }`}
        >
          <div className="w-14 h-14 mx-auto rounded-full bg-[#6e1f2e] text-[#fdfbf7] font-cinzel text-sm tracking-widest flex items-center justify-center border-2 border-[#6e1f2e] shadow-md mb-4">
            {WEDDING_DATA.coupleInitials}
          </div>
          <h1 className="font-cinzel text-xl tracking-[0.14em] text-[#4d141f]">
            ADMIN DASHBOARD
          </h1>
          <p className="text-xs text-[#636f51] mt-1">
            Undangan {WEDDING_DATA.coupleShort}
          </p>

          {/* 4 PIN Indicators */}
          <div className="flex items-center justify-center gap-3 my-6">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className={`w-11 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                  pin.length > idx
                    ? "border-[#6e1f2e] bg-[#eef1e6] shadow-inner"
                    : "border-[#c9d0bc] bg-[#f8f5ee]"
                }`}
              >
                <span
                  className={`w-3 h-3 rounded-full transition-transform ${
                    pin.length > idx ? "bg-[#6e1f2e] scale-100" : "bg-transparent scale-0"
                  }`}
                />
              </div>
            ))}
          </div>

          {pinError && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg py-1.5 px-3 mb-4">
              {pinError}
            </p>
          )}

          {/* Touch Keypad */}
          <div className="grid grid-cols-3 gap-2.5">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleKeypadPress(num)}
                className="h-12 rounded-xl bg-[#f6f3ec] hover:bg-[#e4e8da] border border-[#c9d0bc] font-semibold text-base text-[#4a1822] active:scale-95 transition-all cursor-pointer"
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              onClick={handleKeypadClear}
              className="h-12 rounded-xl bg-[#ebefe3] hover:bg-[#d8ddcd] border border-[#c9d0bc] text-xs font-semibold text-[#6e1f2e] active:scale-95 cursor-pointer"
            >
              C
            </button>
            <button
              type="button"
              onClick={() => handleKeypadPress("0")}
              className="h-12 rounded-xl bg-[#f6f3ec] hover:bg-[#e4e8da] border border-[#c9d0bc] font-semibold text-base text-[#4a1822] active:scale-95 cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleKeypadBackspace}
              className="h-12 rounded-xl bg-[#ebefe3] hover:bg-[#d8ddcd] border border-[#c9d0bc] text-sm font-semibold text-[#6e1f2e] active:scale-95 cursor-pointer"
            >
              ⌫
            </button>
          </div>

          <Link
            href="/"
            className="inline-block mt-6 text-[11px] uppercase tracking-[0.16em] text-[#636f51] hover:text-[#4d141f]"
          >
            &larr; Kembali ke Undangan
          </Link>
        </div>
      </div>
    );
  }

  // ============================================================================
  // AUTHENTICATED ADMIN DASHBOARD
  // ============================================================================
  return (
    <div className="min-h-dvh w-full bg-[#f6f3ec] text-[#4a1822] font-montserrat pb-16">
      {/* Toasts */}
      {(actionError || actionSuccess) && (
        <div
          className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-full shadow-xl border text-xs font-medium flex items-center gap-3 w-[92%] max-w-[440px] animate-fadeIn ${
            actionError
              ? "bg-rose-900 text-rose-50 border-rose-400/40"
              : "bg-[#4a1822] text-[#fdfbf7] border-[#6e1f2e]/50"
          }`}
        >
          <span className="flex-1">{actionError || actionSuccess}</span>
          <button
            type="button"
            onClick={() => {
              setActionError("");
              setActionSuccess("");
            }}
            className="text-base leading-none opacity-75 hover:opacity-100 cursor-pointer"
          >
            &times;
          </button>
        </div>
      )}

      {/* Header Bar */}
      <header className="sticky top-0 z-30 bg-[#ffffff]/95 backdrop-blur-md border-b border-[#c9d0bc]">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#6e1f2e] text-[#fdfbf7] font-cinzel text-xs flex items-center justify-center border border-[#6e1f2e]">
              {WEDDING_DATA.coupleInitials}
            </div>
            <div>
              <h1 className="font-cinzel text-sm sm:text-base font-semibold tracking-wider text-[#4d141f]">
                {WEDDING_DATA.coupleShort}
              </h1>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#636f51]">
                Dashboard Admin
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="px-3.5 py-1.5 rounded-full bg-[#ebefe3] hover:bg-[#d8ddcd] border border-[#c9d0bc] text-[11px] font-medium text-[#4d141f] transition-colors"
            >
              Lihat Web
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3.5 py-1.5 rounded-full bg-[#6e1f2e] hover:bg-[#4d141f] text-[11px] font-medium text-[#fdfbf7] transition-colors cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-6 space-y-6">
        {!isSupabaseConfigured && (
          <div className="rounded-2xl bg-amber-50 border border-amber-300/80 px-4 py-3 text-xs text-amber-900">
            <strong>Mode Pratinjau UI:</strong> Variabel{" "}
            <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code> belum diisi di{" "}
            <code className="font-mono">.env.local</code>. Semua fitur UI dapat dicoba secara lokal; isi kredensial Supabase &amp; jalankan{" "}
            <code className="font-mono">supabase_migration.sql</code> untuk penyimpanan cloud permanen.
          </div>
        )}

        {/* Dual-Group Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Group 1: Pengiriman Undangan */}
          <div className="rounded-2xl bg-[#ffffff] border border-[#c9d0bc] p-4 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5a1724]">
                Pengiriman Undangan
              </h2>
              <span className="text-[11px] font-semibold text-[#6e1f2e] bg-[#ebefe3] px-2.5 py-0.5 rounded-full">
                {sentCount} dari {totalGuests} ({sentPercent}%)
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-[#f8f5ee] border border-[#d8ddcd] p-3">
                <p className="text-xl font-bold text-[#4a1822]">{totalGuests}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#636f51] mt-0.5">
                  Total Tamu
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3">
                <p className="text-xl font-bold text-emerald-800">{sentCount}</p>
                <p className="text-[10px] uppercase tracking-wider text-emerald-700 mt-0.5">
                  Sudah Kirim
                </p>
              </div>
              <div className="rounded-xl bg-[#f1f3ea] border border-[#c9d0bc] p-3">
                <p className="text-xl font-bold text-[#6e1f2e]">{unsentCount}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#636f51] mt-0.5">
                  Belum Kirim
                </p>
              </div>
            </div>
          </div>

          {/* Group 2: Konfirmasi RSVP */}
          <div className="rounded-2xl bg-[#ffffff] border border-[#c9d0bc] p-4 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5a1724]">
                Konfirmasi RSVP
              </h2>
              <span className="text-[11px] font-medium text-[#6e1f2e]">
                {attendingRows.length} Hadir &bull; {notAttendingCount} Batal
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-[#f8f5ee] border border-[#d8ddcd] p-3">
                <p className="text-xl font-bold text-[#4a1822]">{totalRsvps}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#636f51] mt-0.5">
                  Total RSVP
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3">
                <p className="text-xl font-bold text-emerald-800">
                  {totalAttendingPeople}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-emerald-700 mt-0.5">
                  Org Hadir
                </p>
              </div>
              <div className="rounded-xl bg-rose-50/70 border border-rose-200 p-3">
                <p className="text-xl font-bold text-rose-800">
                  {notAttendingCount}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-rose-700 mt-0.5">
                  Berhalangan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Sticky Tab Switcher (< lg) */}
        <div className="lg:hidden sticky top-[61px] z-20 bg-[#f6f3ec]/95 py-2 backdrop-blur-sm">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#e4e8da] border border-[#c9d0bc]">
            <button
              type="button"
              onClick={() => setActiveTab("guests")}
              className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "guests"
                  ? "bg-[#6e1f2e] text-[#fdfbf7] shadow-sm"
                  : "text-[#5a1724]"
              }`}
            >
              Kelola Tamu ({totalGuests})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("rsvp")}
              className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "rsvp"
                  ? "bg-[#6e1f2e] text-[#fdfbf7] shadow-sm"
                  : "text-[#5a1724]"
              }`}
            >
              Respon RSVP ({totalRsvps})
            </button>
          </div>
        </div>

        {/* Main 2-Column Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT PANEL: KELOLA TAMU */}
          <section
            className={`lg:col-span-7 rounded-2xl bg-[#ffffff] border border-[#c9d0bc] p-5 shadow-xs space-y-4 ${
              activeTab === "guests" ? "block" : "hidden lg:block"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-cinzel text-base font-semibold tracking-wider text-[#4d141f]">
                Daftar Tamu Undangan
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTempTemplate(waTemplate);
                    setModalTab("edit");
                    setIsTemplateModalOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#ebefe3] hover:bg-[#d8ddcd] border border-[#c9d0bc] text-[11px] font-medium text-[#4d141f] cursor-pointer"
                >
                  Edit Teks WA
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setImportError("");
                    setParsedGuestNames([]);
                    setSkippedDuplicates([]);
                    setImportFileName("");
                    setPasteText("");
                    setIsImportModalOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#6e1f2e] hover:bg-[#4d141f] text-[11px] font-medium text-[#fdfbf7] cursor-pointer"
                >
                  Upload Excel / Paste
                </button>
                {totalGuests > 0 && (
                  <button
                    type="button"
                    onClick={() => setIsDeleteAllGuestsModalOpen(true)}
                    className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-[11px] font-medium text-rose-700 cursor-pointer"
                  >
                    Kosongkan
                  </button>
                )}
              </div>
            </div>

            {/* Add Guest Manual Form */}
            <form onSubmit={handleAddGuest} className="flex gap-2">
              <input
                type="text"
                value={newGuestName}
                onChange={(e) => setNewGuestName(e.target.value)}
                placeholder="Ketik nama tamu baru (mis. Bpk. Ahmad & Keluarga)"
                className="flex-1 rounded-xl bg-[#f8f5ee] border border-[#c9d0bc] focus:border-[#6e1f2e] focus:outline-none px-3.5 py-2.5 text-sm text-[#4a1822] placeholder:text-[#636f51]"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2.5 rounded-xl bg-[#6e1f2e] hover:bg-[#4d141f] disabled:opacity-60 text-xs font-semibold text-[#fdfbf7] whitespace-nowrap cursor-pointer"
              >
                + Tambah
              </button>
            </form>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={guestSearch}
                onChange={(e) => {
                  setGuestSearch(e.target.value);
                  setGuestPage(1);
                }}
                placeholder="Cari nama tamu..."
                className="flex-1 rounded-xl bg-[#f8f5ee] border border-[#c9d0bc] focus:border-[#6e1f2e] focus:outline-none px-3.5 py-2 text-xs text-[#4a1822]"
              />
              <div className="flex gap-1.5">
                {[
                  { key: "all", label: `Semua (${totalGuests})` },
                  { key: "unsent", label: `Belum (${unsentCount})` },
                  { key: "sent", label: `Terkirim (${sentCount})` },
                ].map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => {
                      setGuestFilter(f.key as "all" | "unsent" | "sent");
                      setGuestPage(1);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                      guestFilter === f.key
                        ? "bg-[#6e1f2e] text-[#fdfbf7] border-[#6e1f2e]"
                        : "bg-[#f8f5ee] text-[#5a1724] border-[#c9d0bc]"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Guest List */}
            <div className="space-y-3">
              {paginatedGuests.length === 0 ? (
                <div className="rounded-xl bg-[#f8f5ee] border border-dashed border-[#c9d0bc] p-8 text-center text-xs text-[#636f51]">
                  Belum ada tamu yang cocok. Tambahkan manual atau unggah Excel di atas.
                </div>
              ) : (
                paginatedGuests.map((guest) => {
                  const sent = isGuestSent(guest);
                  const igHandle = getGuestIg(guest);
                  const link = getInviteLink(guest);

                  return (
                    <div
                      key={guest.id}
                      className="rounded-xl bg-[#faf7f1] border border-[#d8ddcd] p-3.5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-sm text-[#4a1822] break-words">
                            {guest.name}
                          </h3>
                          <p className="text-[10.5px] font-mono text-[#636f51] truncate mt-0.5">
                            {link}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setGuestToDelete({ id: guest.id, name: guest.name })
                          }
                          aria-label={`Hapus ${guest.name}`}
                          className="text-rose-600 hover:bg-rose-50 px-2 py-1 rounded-lg text-xs cursor-pointer"
                        >
                          Hapus
                        </button>
                      </div>

                      {/* Clickable Status & IG Badges */}
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => markGuestSent(guest.id, !sent)}
                          className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold border cursor-pointer ${
                            sent
                              ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                              : "bg-[#ebefe3] text-[#6e1f2e] border-[#c9d0bc]"
                          }`}
                        >
                          {sent ? "✓ Sudah Terkirim" : "Belum Terkirim"}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setIgModalTarget({ id: guest.id, name: guest.name, link });
                            setIgUsernameInput(igHandle);
                          }}
                          className="px-2.5 py-0.5 rounded-full text-[10.5px] font-medium bg-[#ffffff] border border-[#c9d0bc] text-[#5a1724] hover:border-[#6e1f2e] cursor-pointer"
                        >
                          {igHandle ? `@${igHandle}` : "+ Atur IG"}
                        </button>
                      </div>

                      {/* 4 Distribution Action Buttons */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">
                        <button
                          type="button"
                          onClick={() => handleSendWhatsApp(guest)}
                          className="py-1.5 px-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-medium cursor-pointer"
                        >
                          Kirim WA
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSendInstagram(guest)}
                          className="py-1.5 px-2.5 rounded-lg bg-pink-700 hover:bg-pink-800 text-white text-[11px] font-medium cursor-pointer"
                        >
                          Kirim IG
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(
                              generateShareText(guest.name, link),
                              `text-${guest.id}`,
                              "Teks undangan disalin."
                            )
                          }
                          className="py-1.5 px-2.5 rounded-lg bg-[#ebefe3] hover:bg-[#d8ddcd] text-[#4a1822] text-[11px] font-medium border border-[#c9d0bc] cursor-pointer"
                        >
                          {copiedId === `text-${guest.id}` ? "Tersalin!" : "Salin Teks"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(link, `link-${guest.id}`, "Link personal disalin.")
                          }
                          className="py-1.5 px-2.5 rounded-lg bg-[#ffffff] hover:bg-[#ebefe3] text-[#4d141f] text-[11px] font-medium border border-[#c9d0bc] cursor-pointer"
                        >
                          {copiedId === `link-${guest.id}` ? "Tersalin!" : "Salin Link"}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Guest Pagination */}
            {totalGuestPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 pt-2">
                <button
                  type="button"
                  disabled={safeGuestPage <= 1}
                  onClick={() => setGuestPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1 rounded-lg border border-[#c9d0bc] bg-[#f8f5ee] text-xs disabled:opacity-40 cursor-pointer"
                >
                  Prev
                </button>
                <span className="text-xs text-[#5a1724] px-2">
                  Hal {safeGuestPage} / {totalGuestPages}
                </span>
                <button
                  type="button"
                  disabled={safeGuestPage >= totalGuestPages}
                  onClick={() => setGuestPage((p) => Math.min(totalGuestPages, p + 1))}
                  className="px-3 py-1 rounded-lg border border-[#c9d0bc] bg-[#f8f5ee] text-xs disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </section>

          {/* RIGHT PANEL: RESPON RSVP */}
          <section
            className={`lg:col-span-5 rounded-2xl bg-[#ffffff] border border-[#c9d0bc] p-5 shadow-xs space-y-4 ${
              activeTab === "rsvp" ? "block" : "hidden lg:block"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-cinzel text-base font-semibold tracking-wider text-[#4d141f]">
                Respon RSVP
              </h2>
              {totalRsvps > 0 && (
                <button
                  type="button"
                  onClick={() => setIsDeleteAllRsvpsModalOpen(true)}
                  className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-[11px] font-medium text-rose-700 cursor-pointer"
                >
                  Kosongkan RSVP
                </button>
              )}
            </div>

            {/* RSVP Filter Pills */}
            <div className="flex gap-1.5">
              {[
                { key: "all", label: `Semua (${totalRsvps})` },
                { key: "Yes", label: `Hadir (${attendingRows.length})` },
                { key: "No", label: `Batal (${notAttendingCount})` },
              ].map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => {
                    setRsvpFilter(f.key as "all" | "Yes" | "No");
                    setRsvpPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium border cursor-pointer ${
                    rsvpFilter === f.key
                      ? "bg-[#6e1f2e] text-[#fdfbf7] border-[#6e1f2e]"
                      : "bg-[#f8f5ee] text-[#5a1724] border-[#c9d0bc]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* RSVP Cards */}
            <div className="space-y-3">
              {paginatedRsvps.length === 0 ? (
                <div className="rounded-xl bg-[#f8f5ee] border border-dashed border-[#c9d0bc] p-8 text-center text-xs text-[#636f51]">
                  Belum ada konfirmasi RSVP yang masuk.
                </div>
              ) : (
                paginatedRsvps.map((rsvp) => {
                  const isYes = rsvp.attending === "Yes";
                  return (
                    <div
                      key={rsvp.id}
                      className="rounded-xl bg-[#faf7f1] border border-[#d8ddcd] p-3.5 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <h3 className="font-semibold text-sm text-[#4a1822]">
                          {rsvp.name}
                        </h3>
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            isYes
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-neutral-200 text-neutral-700"
                          }`}
                        >
                          {isYes ? `HADIR • ${rsvp.guests} TAMU` : "TIDAK HADIR"}
                        </span>
                        {rsvp.address && (
                          <p className="text-[11px] text-[#5a1724]">{rsvp.address}</p>
                        )}
                        <p className="text-[10px] text-[#636f51]">
                          {new Date(rsvp.created_at).toLocaleString("id-ID")}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setRsvpToDelete({ id: rsvp.id, name: rsvp.name })
                        }
                        className="text-rose-600 hover:bg-rose-50 px-2 py-1 rounded-lg text-xs cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {totalRsvpPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 pt-2">
                <button
                  type="button"
                  disabled={safeRsvpPage <= 1}
                  onClick={() => setRsvpPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1 rounded-lg border border-[#c9d0bc] bg-[#f8f5ee] text-xs disabled:opacity-40 cursor-pointer"
                >
                  Prev
                </button>
                <span className="text-xs text-[#5a1724] px-2">
                  Hal {safeRsvpPage} / {totalRsvpPages}
                </span>
                <button
                  type="button"
                  disabled={safeRsvpPage >= totalRsvpPages}
                  onClick={() => setRsvpPage((p) => Math.min(totalRsvpPages, p + 1))}
                  className="px-3 py-1 rounded-lg border border-[#c9d0bc] bg-[#f8f5ee] text-xs disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* ==================================================================== */}
      {/* MODAL: IMPORT EXCEL & BULK PASTE                                     */}
      {/* ==================================================================== */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-[#ffffff] border border-[#c9d0bc] p-5 shadow-2xl space-y-4 max-h-[90dvh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-cinzel text-base font-semibold text-[#4d141f]">
                Impor Daftar Tamu
              </h3>
              <button
                type="button"
                onClick={() => setIsImportModalOpen(false)}
                className="text-xl text-[#636f51] hover:text-[#4a1822] cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#ebefe3]">
              <button
                type="button"
                onClick={() => setImportMethod("file")}
                className={`py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                  importMethod === "file"
                    ? "bg-[#6e1f2e] text-white"
                    : "text-[#5a1724]"
                }`}
              >
                Upload Excel / CSV
              </button>
              <button
                type="button"
                onClick={() => setImportMethod("paste")}
                className={`py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                  importMethod === "paste"
                    ? "bg-[#6e1f2e] text-white"
                    : "text-[#5a1724]"
                }`}
              >
                Tempel Daftar Nama
              </button>
            </div>

            {importMethod === "file" ? (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleDownloadTemplate}
                  className="w-full py-2 rounded-xl border border-[#6e1f2e] bg-[#f8f5ee] hover:bg-[#ebefe3] text-xs font-semibold text-[#5a1724] cursor-pointer"
                >
                  Unduh Contoh (.xlsx)
                </button>
                <div className="rounded-xl border-2 border-dashed border-[#c9d0bc] bg-[#f8f5ee] p-5 text-center">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 rounded-lg bg-[#6e1f2e] text-white text-xs font-medium cursor-pointer"
                  >
                    Pilih File Excel / CSV
                  </button>
                  {importFileName && (
                    <p className="text-xs text-[#5a1724] mt-2">{importFileName}</p>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <textarea
                  rows={5}
                  value={pasteText}
                  onChange={(e) => handlePasteChange(e.target.value)}
                  placeholder={"1. Bpk. Budi Santoso\n2. Ibu Siti Aminah\n- Raka Pratama"}
                  className="w-full rounded-xl bg-[#f8f5ee] border border-[#c9d0bc] p-3 text-xs text-[#4a1822]"
                />
                <p className="text-[11px] text-[#636f51] mt-1">
                  Nomor urut &amp; simbol bullet otomatis dibersihkan.
                </p>
              </div>
            )}

            {importError && (
              <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-2.5">
                {importError}
              </p>
            )}

            {(parsedGuestNames.length > 0 || skippedDuplicates.length > 0) && (
              <div className="rounded-xl bg-[#f8f5ee] border border-[#c9d0bc] p-3 text-xs space-y-1">
                <p className="font-semibold text-emerald-800">
                  Siap diimpor: {parsedGuestNames.length} tamu baru
                </p>
                {skippedDuplicates.length > 0 && (
                  <p className="text-amber-800">
                    Duplikat dilewati: {skippedDuplicates.length} nama
                  </p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsImportModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#c9d0bc] text-xs font-medium cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={parsedGuestNames.length === 0 || isImporting}
                onClick={handleConfirmImport}
                className="px-5 py-2 rounded-xl bg-[#6e1f2e] hover:bg-[#4d141f] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
              >
                {isImporting ? "Mengimpor..." : `Impor (${parsedGuestNames.length})`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL: EDITOR TEMPLATE WHATSAPP                                      */}
      {/* ==================================================================== */}
      {isTemplateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-[#ffffff] border border-[#c9d0bc] p-5 shadow-2xl space-y-4 max-h-[90dvh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-cinzel text-base font-semibold text-[#4d141f]">
                Format Pesan WhatsApp
              </h3>
              <button
                type="button"
                onClick={() => setIsTemplateModalOpen(false)}
                className="text-xl text-[#636f51] cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#ebefe3]">
              <button
                type="button"
                onClick={() => setModalTab("edit")}
                className={`py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  modalTab === "edit" ? "bg-[#6e1f2e] text-white" : "text-[#5a1724]"
                }`}
              >
                Editor
              </button>
              <button
                type="button"
                onClick={() => setModalTab("preview")}
                className={`py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  modalTab === "preview" ? "bg-[#6e1f2e] text-white" : "text-[#5a1724]"
                }`}
              >
                Pratinjau
              </button>
            </div>

            {modalTab === "edit" ? (
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => insertVariable("{nama}")}
                    className="px-2.5 py-1 rounded-lg bg-[#ebefe3] border border-[#c9d0bc] text-[11px] font-semibold text-[#4d141f] cursor-pointer"
                  >
                    + {"{nama}"}
                  </button>
                  <button
                    type="button"
                    onClick={() => insertVariable("{link}")}
                    className="px-2.5 py-1 rounded-lg bg-[#ebefe3] border border-[#c9d0bc] text-[11px] font-semibold text-[#4d141f] cursor-pointer"
                  >
                    + {"{link}"}
                  </button>
                </div>
                <textarea
                  ref={textareaRef}
                  rows={10}
                  value={tempTemplate}
                  onChange={(e) => setTempTemplate(e.target.value)}
                  className="w-full rounded-xl bg-[#f8f5ee] border border-[#c9d0bc] p-3 text-xs leading-relaxed text-[#4a1822]"
                />
              </div>
            ) : (
              <div className="rounded-2xl bg-[#dcf8c6] border border-emerald-200 p-4 text-xs text-neutral-800 whitespace-pre-wrap leading-relaxed shadow-inner">
                {tempTemplate
                  .replace(/\{nama\}/gi, "Bpk. Budi Santoso")
                  .replace(/\{link\}/gi, "https://meliwedding.vercel.app/?id=budi-santoso")}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setTempTemplate(DEFAULT_WA_TEMPLATE)}
                className="text-xs text-[#636f51] hover:text-[#4a1822] underline cursor-pointer"
              >
                Kembalikan Default
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsTemplateModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#c9d0bc] text-xs cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleSaveTemplate}
                  className="px-5 py-2 rounded-xl bg-[#6e1f2e] text-white text-xs font-semibold cursor-pointer"
                >
                  Simpan Format
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL: INSTAGRAM USERNAME & DM                                       */}
      {/* ==================================================================== */}
      {igModalTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#ffffff] border border-[#c9d0bc] p-5 shadow-2xl space-y-4">
            <h3 className="font-cinzel text-sm font-semibold text-[#4d141f]">
              Kirim DM Instagram — {igModalTarget.name}
            </h3>
            <p className="text-xs text-[#5a1724]">
              Masukkan username Instagram tamu agar langsung membuka ruang DM 1-on-1 (teks otomatis tersalin).
            </p>
            <input
              type="text"
              value={igUsernameInput}
              onChange={(e) => setIgUsernameInput(e.target.value)}
              placeholder="@username_tamu"
              className="w-full rounded-xl bg-[#f8f5ee] border border-[#c9d0bc] px-3.5 py-2.5 text-sm text-[#4a1822]"
            />
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleConfirmIgSend(false)}
                className="w-full py-2.5 rounded-xl bg-pink-700 hover:bg-pink-800 text-white text-xs font-semibold cursor-pointer"
              >
                Simpan &amp; Buka Chat DM
              </button>
              <button
                type="button"
                onClick={() => handleConfirmIgSend(true)}
                className="w-full py-2 rounded-xl bg-[#ebefe3] text-[#4d141f] text-xs font-medium cursor-pointer"
              >
                Buka DM Umum Saja
              </button>
              <button
                type="button"
                onClick={() => setIgModalTarget(null)}
                className="w-full py-1.5 text-xs text-[#636f51] cursor-pointer"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* CONFIRMATION MODALS (DELETE)                                         */}
      {/* ==================================================================== */}
      {(guestToDelete ||
        rsvpToDelete ||
        isDeleteAllGuestsModalOpen ||
        isDeleteAllRsvpsModalOpen) && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#ffffff] border border-[#c9d0bc] p-5 shadow-2xl space-y-4 text-center">
            <h3 className="font-cinzel text-base font-semibold text-[#4d141f]">
              Konfirmasi Penghapusan
            </h3>
            <p className="text-xs text-[#5a1724] leading-relaxed">
              {guestToDelete &&
                `Hapus "${guestToDelete.name}" dari daftar tamu? Data RSVP dengan nama yang sama juga akan dibersihkan.`}
              {rsvpToDelete && `Hapus data RSVP milik "${rsvpToDelete.name}"?`}
              {isDeleteAllGuestsModalOpen &&
                "Anda yakin ingin mengosongkan SELURUH daftar tamu? Tindakan ini tidak dapat dibatalkan."}
              {isDeleteAllRsvpsModalOpen &&
                "Anda yakin ingin mengosongkan SELURUH data RSVP? Tindakan ini tidak dapat dibatalkan."}
            </p>
            <div className="flex justify-center gap-2.5 pt-1">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => {
                  setGuestToDelete(null);
                  setRsvpToDelete(null);
                  setIsDeleteAllGuestsModalOpen(false);
                  setIsDeleteAllRsvpsModalOpen(false);
                }}
                className="px-4 py-2 rounded-xl border border-[#c9d0bc] text-xs font-medium cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => {
                  if (guestToDelete) confirmDeleteGuest();
                  else if (rsvpToDelete) confirmDeleteRsvp();
                  else if (isDeleteAllGuestsModalOpen) confirmDeleteAllGuests();
                  else if (isDeleteAllRsvpsModalOpen) confirmDeleteAllRsvps();
                }}
                className="px-5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold cursor-pointer"
              >
                {isDeleting ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
