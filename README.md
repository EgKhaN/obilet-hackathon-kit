# oBilet Hackathon Kit

> Bu, **28–29 Kasım 2026 oBilet iç hackathonu** için hazırlanan çalışma reposu.
> Bu dosya Pazar 12:00'den sonra `docs-writer` agent'ı tarafından gerçek ürün
> README'si ile **değiştirilecektir** (bkz. `docs/templates/README.tpl.md`).

Bu repo bilinçli olarak framework'ten bağımsız (boş) bırakıldı: içinde hazır
bir kod iskeleti yok, sadece AI araçlarını yönlendiren dosyalar (`AGENTS.md`,
`CLAUDE.md`, agent/skill tanımları) ve görev yönetimi (`SPEC.md`, `tasks/`,
`PROGRESS.md`, `HANDOFF.md`) var. Teknoloji yığını konu açıklanıp fikir
seçildikten sonra `mvp-architect` tarafından `SPEC.md`'ye yazılır; sabit olan
tek karar Supabase (veri) ve Vercel (deploy).

## Önce bu dosyaya bakın
👉 **[KURULUM.md](./KURULUM.md)** — Cumartesi açılışında sırayla hangi
agent'ın çağrılacağı ve seçilen yığının nasıl kurulacağı.

## Kısa özet
- Kurallar ve klasör sahipliği: [AGENTS.md](./AGENTS.md)
- Plan (konu açıklanınca doldurulur): [SPEC.md](./SPEC.md)
- Görev kuyrukları: [tasks/A.md](./tasks/A.md) · [tasks/B.md](./tasks/B.md) · [tasks/C.md](./tasks/C.md)
- Canlı log / devir: [PROGRESS.md](./PROGRESS.md) · [HANDOFF.md](./HANDOFF.md)

## Yerel geliştirme
Yığın seçilip `mvp-architect` tarafından `SPEC.md`'ye yazıldıktan sonra kurulum
adımları (bağımlılık kurulumu, çalıştırma, test komutları) buraya eklenir.
Supabase kullanılacaksa `.env.example`'ı `.env.local` olarak kopyalayıp
anahtarları doldurun.

## Yığın
Sabit: Supabase · Vercel. Geri kalanı `SPEC.md`'de belirlenir.
