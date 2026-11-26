---
name: ui-review
description: Uygulamayı tarayıcıda açıp demo akışındaki ekranları gezer, ekran görüntüsü alır ve UX bulgularını raporlar. "UI'a bak", "ekranları kontrol et", "demo görsel kontrol" isteklerinde ve B'nin her büyük ekranından sonra kullan.
---
# Tarayıcıda UI kontrolü

1. Uygulama çalışmıyorsa `npm run dev` ile başlat (veya verilen deploy URL'ini kullan).
2. SPEC.md'deki demo akışının her ekranını aç; masaüstü ve 390 px mobil genişlikte ekran görüntüsü al (`docs/kanit/ui-<ekran>-<genişlik>.png`).
3. Kontrol listesi:
   - Boş durum, hata durumu, yükleniyor durumu var mı?
   - Metinler Türkçe ve tutarlı mı, taşan / kesilen metin var mı?
   - Renkler STIL.md / tema ile uyumlu mu, kontrast yeterli mi?
   - "Wow" anı ilk bakışta fark ediliyor mu?
   - Konsolda hata var mı?
4. Çıktı: ekran | bulgu | önem (demo'yu kırar / göze batar / küçük) | önerilen düzeltme.
5. Kodu değiştirme; bulguları B'ye ilet. B'nin yedeği olarak çalışıyorsan ve task sende ise yalnız task'ın `files` alanında düzelt.
