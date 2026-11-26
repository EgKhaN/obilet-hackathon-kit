# oBilet Hackathon Kit

> Bu, **28–29 Kasım 2026 oBilet iç hackathonu** için hazırlanan çalışma reposu.
> Bu dosya Pazar 12:00'den sonra `docs-writer` agent'ı tarafından gerçek ürün
> README'si ile **değiştirilecektir** (bkz. `docs/templates/README.tpl.md`).

## Önce bu dosyaya bakın
👉 **[KURULUM.md](./KURULUM.md)** — kurulum adımları ve Cumartesi açılışında
sırayla hangi agent'ın çağrılacağı.

## Kısa özet
- Kurallar ve klasör sahipliği: [AGENTS.md](./AGENTS.md)
- Plan (konu açıklanınca doldurulur): [SPEC.md](./SPEC.md)
- Görev kuyrukları: [tasks/A.md](./tasks/A.md) · [tasks/B.md](./tasks/B.md) · [tasks/C.md](./tasks/C.md)
- Canlı log / devir: [PROGRESS.md](./PROGRESS.md) · [HANDOFF.md](./HANDOFF.md)

## Yerel geliştirme
```bash
npm install
cp .env.example .env.local   # Supabase anahtarlarını doldurun
npm run dev                  # http://localhost:3000
npm test                     # Vitest
npm run e2e                  # Playwright (npm run dev ayrı terminalde açık olmalı)
npm run seed                 # örnek sentetik veri üretir
```

## Yığın
Next.js (App Router) + TypeScript + Tailwind + shadcn/ui · Supabase · Vercel · Vitest + Playwright · Faker
