# Tasks – Lane A (Tech Lead / Backend)

> `task-splitter` agent'ı SPEC.md'den bu dosyayı doldurur (Cmt 12:00–12:45).
> Format örneği aşağıda. Yalnız A bu dosyayı günceller (status/commit alanları).
> `/next-task A` komutu burada status=todo ve deps'i done olan ilk task'ı seçer.

## T-A00 İskelet: tipler, şema, seed, route iskeleti
- status: todo            # todo | doing | done | blocked
- owner: A
- deps: -
- files: src/types/**, db/**, src/app/api/**
- size: M                 # S ≤ 30 dk, M ≤ 60 dk; L yasak → böl
- kabul kriteri:
  - Paylaşılan tipler `src/types/` altında, B ve C tarafından import edilebilir
  - Seed script çalışıyor, örnek veri üretiyor
  - En az bir API route iskeleti 200 dönüyor
- test: `npm run build`
- demo adımı: tüm akışın temeli

<!-- örnek ek task:
## T-A03 Etkilenen yolcuları önceliklendiren API
- status: todo
- owner: A
- deps: T-A01, T-B00
- files: src/app/api/priority/**, src/lib/priority.ts
- size: S
- kabul kriteri:
  - GET /api/priority?sefer=S12 → öncelik skoruyla sıralı liste
- test: `npm test -- priority`
- demo adımı: sunumda 2. ekran
-->
