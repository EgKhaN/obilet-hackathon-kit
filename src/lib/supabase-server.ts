import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Sunucu tarafı (API routes, server components) Supabase client'ı.
 * Service role key YALNIZ burada kullanılır, asla istemciye gönderilmez.
 */
export function createSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "Supabase env değişkenleri eksik: NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY (.env.local dosyasını kontrol edin)"
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false },
  });
}
