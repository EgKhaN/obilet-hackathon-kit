---
name: seed-data
description: SPEC.md'deki veri şemasına göre Faker ile gerçekçi Türkçe sentetik veri ve seed script'i üretir. "Seed", "sentetik veri", "demo verisi" isteklerinde kullan.
---
# Sentetik veri

1. SPEC.md'deki şemayı ve `src/types/` tiplerini oku. Tip yoksa A'dan iste, kendin tip dosyası yazma.
2. `scripts/seed/` altında script yaz (`@faker-js/faker`, locale `tr`). Sabit seed kullan (`faker.seed(42)`), çıktı her çalıştırmada aynı olsun.
3. Veri gerçekçi olsun: Türk şehirleri ve otogarlar, gerçekçi saatler, firma adları **uydurma** (gerçek firma adı kullanma), telefonlar `+90 5XX` biçiminde sahte.
4. Demo senaryosu için 3–5 "hikâye kaydı" ekle (ör. aktarmalı yolcu, gecikmeli sefer). Bunları `docs/demo-verisi.md`'ye listele: sunum bu kayıtlar üzerinden yapılır.
5. Çıktı: JSON (`data/*.json`) ve gerekiyorsa SQL/Supabase insert. `npm run seed` script'ini package.json'a eklemek A'nın işi: komutu A'ya öner.
6. Bileşenler ve sınırlamalar için bir satır yaz: "Tüm veri Faker ile üretilmiş sentetik veridir."
