-- ==============================================================================
-- SKRIP MIGRASI SUPABASE - WEDDING INVITATION (MELI & ACOK — HYDRANGEA EDITION)
-- Jalankan skrip ini langsung di SQL Editor pada Dashboard Supabase Anda
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 2. TABEL: GUESTS (Daftar Tamu Undangan Personal)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.guests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE,
    is_sent BOOLEAN DEFAULT false,
    instagram TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tambah kolom is_sent & instagram jika tabel sudah ada sebelumnya (idempotent)
ALTER TABLE public.guests ADD COLUMN IF NOT EXISTS is_sent BOOLEAN DEFAULT false;
ALTER TABLE public.guests ADD COLUMN IF NOT EXISTS instagram TEXT;

-- Index performa pencarian tamu (?id=uuid atau ?id=slug)
CREATE INDEX IF NOT EXISTS idx_guests_id ON public.guests(id);
CREATE INDEX IF NOT EXISTS idx_guests_slug ON public.guests(slug);

-- ==============================================================================
-- 3. TABEL: RSVPS (Konfirmasi Kehadiran)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.rsvps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    guests INTEGER NOT NULL DEFAULT 1 CHECK (guests >= 0),
    address TEXT,
    attending TEXT NOT NULL CHECK (attending IN ('Yes', 'No')),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rsvps_created_at ON public.rsvps(created_at DESC);

-- ==============================================================================
-- 4. TABEL: WISHES (Ucapan & Doa)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.wishes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    relation TEXT NOT NULL DEFAULT 'Sahabat',
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_wishes_created_at ON public.wishes(created_at DESC);

-- ==============================================================================
-- 5. REALTIME PUBLICATION
-- ==============================================================================
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_publication_tables
        WHERE pubname = 'supabase_realtime' AND tablename = 'wishes'
    ) THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.wishes;
    END IF;
END $$;

-- ==============================================================================
-- 6. ROW LEVEL SECURITY (RLS) POLICIES
-- Kebijakan akses untuk tamu umum & Dashboard Admin berbasis PIN
-- ==============================================================================

-- --- TABEL GUESTS ---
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

-- --- TABEL RSVPS ---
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

-- --- TABEL WISHES ---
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

-- ==============================================================================
-- 7. CATATAN CLEANUP DATA TESTING (OPSIONAL - JALANKAN MANUAL SAAT PERLU RESET)
-- ==============================================================================
-- TRUNCATE TABLE public.wishes;
-- TRUNCATE TABLE public.rsvps;
-- TRUNCATE TABLE public.guests;
