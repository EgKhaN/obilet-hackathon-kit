# Tasks – Lane B (Frontend / UX)

> `task-splitter` agent'ı SPEC.md'den bu dosyayı doldurur (Cmt 12:00–12:45).
> Yalnız B bu dosyayı günceller (status/commit alanları).
> `/next-task B` komutu burada status=todo ve deps'i done olan ilk task'ı seçer.

## T-B00 Sayfa iskeletleri ve layout
- status: todo
- owner: B
- deps: -
- files: src/app/(pages)/**, src/components/**, public/brand/**
- size: M
- kabul kriteri:
  - Demo akışındaki tüm ekranlar boş/iskelet halde route'lanmış
  - shadcn/ui kurulu, tema (brand-designer çıktısı) uygulanmış
  - Mock veriyle en az bir ekran uçtan uca render ediyor
- test: `npm run build`
- demo adımı: tüm ekranların temeli
