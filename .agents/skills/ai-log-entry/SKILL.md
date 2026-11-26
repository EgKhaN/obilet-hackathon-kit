---
name: ai-log-entry
description: Önemli her AI etkileşiminden sonra docs/AI_LOG.md'ye jüri için kayıt ekler. "Log'a ekle", "AI kaydı" isteklerinde ve her task sonunda kullan.
---
# AI kullanım kaydı

docs/AI_LOG.md tablosuna bir satır ekle:
`| # | Zaman | Kişi | Aşama | Araç / Model | Görev (prompt özeti) | Çıktı | Doğrulama | Kanıt |`

- Aşama: Fikir · Tasarım · Geliştirme · Test · Doküman · Sunum
- Görev: AI'a ne verildi, tek cümle. Hassas bilgi yerine `[gizlendi]`.
- Doğrulama: nasıl kontrol edildi (test, manuel deneme, review) ve ne düzeltildi.
- Kanıt: commit hash (`git log -1 --format=%h`), test çıktısı yolu (`docs/kanit/...`), ekran görüntüsü yolu.
- AI hatalı bir şey ürettiyse ve yakalandıysa Doğrulama sütununa `AI HATASI:` ile başlayan açıklama yaz.
