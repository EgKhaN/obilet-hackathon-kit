---
name: spec-gap-check
description: SPEC.md ve tasks/*.md'yi okuyup boşlukları, çelişkileri ve 30 saat riskini listeler. "SPEC'i kontrol et", "task'larda risk var mı" isteklerinde kullan. Dosya değiştirmez.
---
# SPEC ve task kontrolü

Kontrol listesi:
- Demo akışındaki her adımın en az bir task'ı var mı?
- Her task'ın `files` alanı dolu mu, lane'ler arasında çakışma var mı?
- `deps` döngüsü veya başka lane'i gereksiz bekleten bağımlılık var mı?
- L boyutunda (60 dk üstü) görünen task var mı?
- API sözleşmesi ile tipler uyumlu mu? Eksik alan, belirsiz durum (boş liste, hata) var mı?
- Gerçek bir API/veriye bağımlılık var mı, mock'u tanımlanmış mı?
- Cmt 18:00'e kadar uçtan uca dikey dilim çıkıyor mu?

Çıktı: `Kritik / Önemli / Küçük` başlıklı liste + "kesilebilecek kapsam" önerisi (en fazla 3 madde).
