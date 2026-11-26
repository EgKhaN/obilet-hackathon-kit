# Tasks – Lane C (Ürün / QA / Sunum)

> `task-splitter` agent'ı SPEC.md'den bu dosyayı doldurur (Cmt 12:00–12:45).
> Yalnız C bu dosyayı günceller (status/commit alanları).
> `/next-task C` komutu burada status=todo ve deps'i done olan ilk task'ı seçer.

## T-C00 Sentetik veri senaryosu ve e2e iskeleti
- status: todo
- owner: C
- deps: -
- files: e2e/**, docs/**, scripts/seed/**
- size: M
- kabul kriteri:
  - `data-seeder`/`seed-data` ile gerçekçi 3-5 "hikâye kaydı" üretildi, docs/demo-verisi.md'de listeli
  - e2e/demo-flow.spec.ts iskeleti SPEC.md'deki demo akışının adımlarını içeriyor
  - docs/AI_LOG.md başlatıldı
- test: `npx playwright test e2e/demo-flow.spec.ts --reporter=line`
- demo adımı: tüm demonun veri temeli
