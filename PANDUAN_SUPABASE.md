# Panduan Setup Database Supabase
### Undangan Digital Pernikahan Meli & Acok

Dokumen ini adalah panduan langkah demi langkah untuk menyiapkan database **Supabase** (daftar tamu personal, konfirmasi RSVP, dan ucapan & doa) untuk website undangan digital **Meli & Acok**.

Estimasi waktu pengerjaan: **± 5 menit**.

---

## Langkah 1: Buat Project Baru di Supabase

1. Buka [https://supabase.com](https://supabase.com) lalu login (bisa pakai akun GitHub atau Google).
2. Klik tombol **`New Project`**.
3. Isi detail project:
   - **Name**: `meli-acok-wedding` *(bebas)*
   - **Database Password**: buat password bebas dan simpan baik-baik
   - **Region**: pilih **`Southeast Asia (Singapore)`** agar akses dari Indonesia paling cepat
4. Klik **`Create new project`** dan tunggu sekitar 1–2 menit sampai status project aktif (*Ready*).

---

## Langkah 2: Jalankan Skrip SQL Pembuatan Tabel

1. Di sidebar kiri dashboard Supabase, klik menu **`SQL Editor`**.
2. Klik tombol **`+ New query`**.
3. **Copy seluruh skrip SQL** di bawah ini (sama dengan isi file `supabase_migration.sql`), lalu paste ke kotak query:

```sql
-- ==============================================================================
-- SKRIP MIGRASI SUPABASE - WEDDING INVITATION (MELI & ACOK)
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABEL: GUESTS (Daftar Tamu Undangan Personal)
CREATE TABLE IF NOT EXISTS public.guests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE,
    is_sent BOOLEAN DEFAULT false,
    instagram TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.guests ADD COLUMN IF NOT EXISTS is_sent BOOLEAN DEFAULT false;
ALTER TABLE public.guests ADD COLUMN IF NOT EXISTS instagram TEXT;

CREATE INDEX IF NOT EXISTS idx_guests_id ON public.guests(id);
CREATE INDEX IF NOT EXISTS idx_guests_slug ON public.guests(slug);

-- 3. TABEL: RSVPS (Konfirmasi Kehadiran)
CREATE TABLE IF NOT EXISTS public.rsvps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    guests INTEGER NOT NULL DEFAULT 1 CHECK (guests >= 0),
    address TEXT,
    attending TEXT NOT NULL CHECK (attending IN ('Yes', 'No')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rsvps_created_at ON public.rsvps(created_at DESC);

-- 4. TABEL: WISHES (Ucapan & Doa)
CREATE TABLE IF NOT EXISTS public.wishes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    relation TEXT NOT NULL DEFAULT 'Sahabat',
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_wishes_created_at ON public.wishes(created_at DESC);

-- 5. REALTIME PUBLICATION
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_publication_tables
        WHERE pubname = 'supabase_realtime' AND tablename = 'wishes'
    ) THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.wishes;
    END IF;
END $$;

-- 6. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view guest info" ON public.guests;
CREATE POLICY "Public can view guest info"
    ON public.guests FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Authenticated users can insert guests" ON public.guests;
DROP POLICY IF EXISTS "Allow insert guests" ON public.guests;
CREATE POLICY "Allow insert guests"
    ON public.guests FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated users can update guests" ON public.guests;
DROP POLICY IF EXISTS "Allow update guests" ON public.guests;
CREATE POLICY "Allow update guests"
    ON public.guests FOR UPDATE
    TO anon, authenticated
    USING (true)
    WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated users can delete guests" ON public.guests;
DROP POLICY IF EXISTS "Allow delete guests" ON public.guests;
CREATE POLICY "Allow delete guests"
    ON public.guests FOR DELETE
    TO anon, authenticated
    USING (true);

ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can submit RSVP" ON public.rsvps;
CREATE POLICY "Public can submit RSVP"
    ON public.rsvps FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

DROP POLICY IF EXISTS "Only authenticated users can view RSVPs" ON public.rsvps;
DROP POLICY IF EXISTS "Allow view RSVPs" ON public.rsvps;
CREATE POLICY "Allow view RSVPs"
    ON public.rsvps FOR SELECT
    TO anon, authenticated
    USING (true);

DROP POLICY IF EXISTS "Only authenticated users can delete RSVPs" ON public.rsvps;
DROP POLICY IF EXISTS "Allow delete RSVPs" ON public.rsvps;
CREATE POLICY "Allow delete RSVPs"
    ON public.rsvps FOR DELETE
    TO anon, authenticated
    USING (true);

ALTER TABLE public.wishes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view wishes" ON public.wishes;
CREATE POLICY "Public can view wishes"
    ON public.wishes FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Public can submit wishes" ON public.wishes;
CREATE POLICY "Public can submit wishes"
    ON public.wishes FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

DROP POLICY IF EXISTS "Only authenticated users can delete wishes" ON public.wishes;
DROP POLICY IF EXISTS "Allow delete wishes" ON public.wishes;
CREATE POLICY "Allow delete wishes"
    ON public.wishes FOR DELETE
    TO anon, authenticated
    USING (true);
```

4. Klik tombol **`Run`** (atau tekan `Ctrl + Enter`).
5. Pastikan muncul pesan hijau **`Success. No rows returned`**.

---

## Langkah 3: Cek Apakah 3 Tabel Sudah Terbuat

1. Di sidebar kiri Supabase, klik **`Table Editor`**.
2. Pastikan sudah muncul 3 tabel berikut di schema `public`:
   - `guests` (kolom: `id`, `name`, `slug`, `is_sent`, `instagram`, `created_at`)
   - `rsvps` (kolom: `id`, `name`, `guests`, `address`, `attending`, `created_at`)
   - `wishes` (kolom: `id`, `name`, `relation`, `message`, `created_at`)

---

## Langkah 4: Ambil Project URL & Anon Public Key

1. Di sidebar kiri paling bawah, klik **`Project Settings`** (ikon gerigi).
2. Pilih menu **`Data API`** (atau **`API`** / **`API Keys`**).
3. Salin 2 nilai berikut:
   - **Project URL** — bentuknya seperti:
     ```
     https://abcdefghijklmno.supabase.co
     ```
   - **Anon / Publishable Public Key** — cari key yang bertanda `anon` / `public` (JANGAN pakai `service_role` / `secret` key!).

> **Jika kamu hanya bertugas membuatkan Supabase**, cukup kirimkan 2 data ini (**Project URL** dan **Anon Public Key**) ke pemilik project.

---

## Langkah 5: Pasang Kredensial ke Project / Vercel

### A. Untuk Deploy di Vercel (Live Website)
1. Buka dashboard project di **Vercel** → masuk ke tab **`Settings`** → **`Environment Variables`**.
2. Tambahkan variabel berikut:

| Key | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | *(tempel Project URL dari Langkah 4)* |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | *(tempel Anon Public Key dari Langkah 4)* |
| `NEXT_PUBLIC_ADMIN_PIN` | `1371` *(atau ganti 4 digit PIN pilihan)* |
| `NEXT_PUBLIC_SITE_URL` | `https://domain-web-kamu.vercel.app` *(opsional, untuk preview foto saat share WA)* |

3. Klik **`Save`**, lalu masuk ke tab **`Deployments`** → klik titik tiga (`...`) pada deployment terakhir → klik **`Redeploy`** agar environment variables aktif.

### B. Untuk Menjalankan di Lokal (Laptop)
Buat file bernama `.env.local` di folder root project (sejajar dengan `package.json`), lalu isi:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
NEXT_PUBLIC_ADMIN_PIN=1371
```

Lalu restart `npm run dev`.

---

## Langkah 6: Tes Cepat (Verifikasi Koneksi)

1. Buka halaman `/admin` di browser, masukkan PIN **`1371`**.
2. Coba tambah 1 tamu uji coba (misalnya `Tes Tamu`), lalu klik **`Salin Link`** dan buka link tersebut di tab baru.
3. Cek apakah di Cover depan langsung muncul `Kepada Yth. Tes Tamu`.
4. Buka undangan, coba isi form **RSVP** dan form **Ucapan & Doa**.
5. Cek di Supabase **`Table Editor`** (atau refresh `/admin`) — data tamu, RSVP, dan ucapan seharusnya langsung tersimpan otomatis.
6. Setelah selesai tes, hapus data tes langsung dari `/admin` (atau jalankan perintah reset di bawah jika ingin mengosongkan semua tabel sekaligus):

```sql
-- Jalankan HANYA jika ingin mengosongkan semua data uji coba
TRUNCATE TABLE public.wishes;
TRUNCATE TABLE public.rsvps;
TRUNCATE TABLE public.guests;
```

---

## Troubleshooting Umum

- **Data RSVP / Ucapan tidak tersimpan atau muncul pesan error**:
  - Pastikan Langkah 2 (SQL Migration) sudah dijalankan sampai muncul `Success`.
  - Pastikan di Vercel sudah klik **`Redeploy`** setelah menambahkan `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- **Supabase project ter-pause (Free Tier)**:
  - Akun gratis Supabase otomatis *pause* jika tidak ada aktivitas selama 7 hari. Cukup login ke dashboard Supabase lalu klik **`Restore project`** menjelang hari penyebaran undangan.
