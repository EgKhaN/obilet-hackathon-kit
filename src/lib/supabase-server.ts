import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Sunucu tarafı (API routes, server components) Supabase client'ı.
 * Secret key (yeni Supabase API key formatı, eski "service_role" key'in
 * karşılığı) YALNIZ burada kullanılır, asla istemciye gönderilmez.
 */
export function createSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error(
      "Supabase env değişkenleri eksik: NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SECRET_KEY (.env.local dosyasını kontrol edin)"
    );
  }

  return createClient(url, secretKey, {
    auth: { persistSession: false },
  });
}
