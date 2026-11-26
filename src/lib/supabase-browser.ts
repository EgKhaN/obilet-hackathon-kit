import { createClient } from "@supabase/supabase-js";

/**
 * Tarayıcı/istemci tarafı Supabase client'ı. Yalnız NEXT_PUBLIC_* anahtarları
 * kullanır (anon key). Service role key burada KULLANILMAZ.
 */
export function createSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Supabase env değişkenleri eksik: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY (.env.local dosyasını kontrol edin)"
    );
  }

  return createClient(url, anonKey);
}
