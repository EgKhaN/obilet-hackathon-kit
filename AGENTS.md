# AGENTS.md – oBilet Hackathon 2026 (tüm AI araçları için ortak kurallar)

Bu dosyayı Claude Code (`CLAUDE.md` üzerinden `@AGENTS.md`), Codex ve Antigravity
doğrudan okur. Burada yazan kurallar hangi araçla çalışıyor olursanız olun geçerlidir.

## Proje
- Tema: "Fikirden Ürüne: AI ile Hayata Geçir!" Konu açılışta (Cmt 10:00) verilir,
  `docs/KONU.md` dosyasına yapıştırılır.
- Final: 5 dk canlı demo + 3 dk jüri soru-cevap. **Hedef teslim: Pazar 15:30**
  (resmi son 16:00 — pay bırakın).
- Teslim kalemleri: 1) çalışan MVP (link + sürüm) 2) kaynak kod + kurulum kılavuzu
  3) bileşenler ve sınırlamalar 4) AI kullanım özeti (3–5 örnek, doğrulama, kanıt).
- AI puanı ürünün AI özelliğine değil, **geliştirme sürecinde AI'ın nasıl
  kullanıldığına** göre veriliyor → her önemli AI işi kayıt altına alınır.
- Plan dosyası: **`SPEC.md`** (kök dizinde). `docs/MVP_PLAN.md` diye bir dosya
  kullanılmıyor, hepsi SPEC.md'ye yazılır.

## Yığın
- Sabit olanlar: Veri/Auth → **Supabase**, Deploy → **Vercel**.
- Geri kalan teknoloji yığını (framework, dil, test aracı, sentetik veri
  üretimi vb.) **konu açıklanıp fikir seçildikten sonra** `mvp-architect`
  tarafından `SPEC.md`'ye yazılır. Bu repo framework'ten bağımsız boş bir
  altyapıdır — SPEC.md doldurulmadan hiçbir yığın kararı verilmiş sayılmaz.

## Komutlar
- Kurulum/çalıştırma/test komutları, yığın seçilince `SPEC.md`'ye ve
  `README.md`'ye eklenir. O ana kadar bu bölüm boştur.

## Klasör sahipliği (3 kişi)
| Kişi | Rol | Sorumluluk |
|---|---|---|
| **A** | Tech Lead / Backend | API/backend katmanı, paylaşılan tipler/şema, veri tabanı, ortak dosyalar (bağımlılık/konfig dosyaları, `AGENTS.md`, `CLAUDE.md`), deploy |
| **B** | Frontend / UX | Arayüz katmanı, marka/tema varlıkları |
| **C** | Ürün / QA / Sunum | `tasks/C.md`, e2e/test akışı, `docs/**`, `PROGRESS.md`/`AI_LOG` kaydı, README, sunum, demo verisi senaryosu |

Kesin klasör yolları `SPEC.md`/`task-splitter` çıktısıyla netleşince
`tasks/A.md, B.md, C.md` içine yazılır. Başkasının alanına dokunmayın;
gerekiyorsa sahibine task açın veya mesaj atın. Ortak dosyalar yalnız **A**
tarafından değiştirilir. Paket/bağımlılık eklemek isteyen A'ya sorar.

## Oturum protokolü (TÜM AI araçları için zorunlu)
Başlarken:
1. `git pull --rebase`
2. Oku: `HANDOFF.md` (varsa önce bu), `PROGRESS.md` son 15 satır, `tasks/<lane>.md`
3. `HANDOFF.md`'de yarım iş varsa ONU bitir, yeni task alma.

Çalışırken:
- Sadece task'ın `files` alanındaki dosyalara dokun. Başka dosya gerekiyorsa DUR, sor.
- Her çalışan adımda commit: `T-XXX wip: ...` veya `T-XXX: ...`.

Bitirirken (her task sonunda):
- `tasks/<lane>.md` → `status: done` + commit hash
- `PROGRESS.md`'ye 1 satır ekle (format aşağıda)
- `docs/AI_LOG.md`'ye 1 kayıt
- `HANDOFF.md`'yi temizle ("yarım iş yok")

Kullanıcı "handoff" derse veya bağlam/limit doluyorsa: `HANDOFF.md`'yi doldur,
WIP commit + push, dur. Yeni iş başlatma.

`PROGRESS.md` satır formatı:
`HH:MM | araç(model) | lane | T-XXX | durum | test sonucu | commit | not`

## Git / çakışmadan çalışma kuralları
1. **Contract-first:** İlk 45 dk'da A, paylaşılan tipleri/şemayı, API
   sözleşmesini ve seed verisini commit'ler. B ve C bu sözleşmeyle mock veri
   üzerinden ilerler, A'yı beklemez.
2. **Branch:** Hız için doğrudan `main`'e push kabul edilir; her push öncesi
   `git pull --rebase` ve (yığın seçilince netleşecek) build/doğrulama
   komutunu çalıştırın. Main her zaman demo edilebilir olmalı — kıran kişi
   hemen düzeltir.
3. **Her push'ta Vercel deploy.** Deploy kırılırsa herkes durur, kıran düzeltir.
4. **İletişim:** tek kanal + sesli oda. 2 saatte bir `/sync` çıktısı paylaşılır.
   Bloklanınca 10 dk kuralı: 10 dk çözülmezse söyle / `/blocked`.

## Güvenlik
- `.env` okunmaz/commit'lenmez, gerçek müşteri verisi ve anahtar koda/log'a girmez.
  Sadece sentetik veri kullanılır.
- Supabase kullanılıyorsa RLS açık, service key yalnız sunucu tarafında.
- Kod dondurma **Pazar 12:00**; sonrasında yalnız demo'yu kıran hatalar düzeltilir.

## Araç kotası (kısa)
- Claude Pro: claude.ai sohbeti ile Claude Code aynı 5 saatlik kotayı paylaşır →
  hackathon boyunca claude.ai'da sohbet etmeyin. Her task sonrası `/clear`.
  Opus yalnız fikir seçimi/SPEC/task-splitter/zor bug; gerisi Sonnet.
- Codex (ChatGPT Plus): 5 saatlik + haftalık limit. Claude'u devralmak için
  kotanın ~%30'unu rezerv bırakın.
- Antigravity (Google AI Pro): haftalık kota. Cuma provasında bitirmeyin.
- Uyku vardiyası 5 saatlik pencereleri sıfırlar; limit dolarsa AI'sız iş kuyruğuna
  geçin (manuel test, prova, slayt, ekran görüntüsü).
