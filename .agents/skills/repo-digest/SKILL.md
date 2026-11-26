---
name: repo-digest
description: Tüm repoyu okuyup tek sayfalık güncel özet çıkarır (mimari, ekranlar, API'ler, veri, açık riskler). "Repo özeti", "projenin şu anki durumu", "gece ne değişti" isteklerinde, devir öncesi ve Pazar sabahı doküman yazımından önce kullan.
---
# Repo özeti

1. `git log --oneline -30`, `PROGRESS.md`, `tasks/*.md`, `SPEC.md` oku.
2. `src/` ağacını çıkar; her route ve bileşen için tek satır görev yaz.
3. `docs/REPO_OZET.md` dosyasını şu başlıklarla yeniden yaz:
   - Demo akışı ve her adımın durumu (çalışıyor / kısmen / yok)
   - Ekranlar ve bileşenler
   - API route'ları (method, path, kısa açıklama)
   - Veri: kaynak, tablo/JSON dosyaları, sentetik mi
   - Simüle edilen entegrasyonlar (Bileşenler ve sınırlamalar dokümanı için)
   - Açık riskler ve bilinen hatalar
   - Son 6 saatte değişenler
4. Özetin sonunda "README ve sınırlamalar için hazır" diye işaretle; ChatGPT doküman projesi bu dosyayı kullanacak.
5. docs/AI_LOG.md'ye kayıt (aşama: Doküman).
