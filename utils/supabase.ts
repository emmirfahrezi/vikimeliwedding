import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-project.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder")
);

if (!isSupabaseConfigured && typeof window !== "undefined") {
  console.warn(
    "Supabase URL or Anon Key is missing. Isi .env.local untuk mengaktifkan fitur database."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
