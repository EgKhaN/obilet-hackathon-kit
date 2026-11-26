---
name: review-diff
description: Başka bir AI aracının (genelde Claude Code) yazdığı commit veya diff'i bağımsız gözle inceler. "Review et", "son commit'e bak", "Claude'un diff'ini incele" isteklerinde kullan. Kodu değiştirmez.
---
# Bağımsız diff review

1. Kapsamı belirle: kullanıcı commit verdiyse `git show <hash>`, vermediyse `git diff HEAD~1`.
2. İlgili task'ı `tasks/*.md` içinde commit mesajındaki T-XXX ile bul; kabul kriterlerini oku.
3. Kontrol et (öncelik sırasıyla):
   - Demo akışını kırabilecek hata (null, boş liste, yanlış route, tip uyuşmazlığı)
   - Kabul kriterlerinden karşılanmayan
   - Task'ın `files` alanı dışına taşan değişiklik
   - Güvenlik: anahtar/sır, `.env` sızıntısı, RLS kapalı, kullanıcı girdisi doğrulanmıyor
   - Test eksikliği
4. Çıktı formatı:
```
## Review: <hash> (T-XXX) — inceleyen: <araç/model>
Kritik: ...
Önemli: ...
Küçük: ...
Önerilen tek komut doğrulama: `...`
```
5. Dosya değiştirme. Bulgu kritikse kullanıcıya "kod sahibine iletin" de.
6. docs/AI_LOG.md'ye kayıt ekle (aşama: Test, araç: bu araç). Gerçek bir hata yakaladıysan "AI hatası yakalandı" diye işaretle: AI özetinde en değerli örnek budur.
