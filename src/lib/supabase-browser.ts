import { createClient } from "@supabase/supabase-js";

/**
 * Tarayıcı/istemci tarafı Supabase client'ı. Yalnız NEXT_PUBLIC_* anahtarları
 * kullanır (yeni Supabase API key formatı: "publishable" key, eski "anon"
 * key'in karşılığı). Secret key burada KULLANILMAZ.
 */
export function createSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error(
      "Supabase env değişkenleri eksik: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (.env.local dosyasını kontrol edin)"
    );
  }

  return createClient(url, publishableKey);
}
