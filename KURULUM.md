# Hackathon Kit – Nasıl Kullanılır

Bu repo zaten hackathon-kit'in kendisi: `AGENTS.md`, `CLAUDE.md`, `SPEC.md`,
`tasks/`, `.claude/`, `.agents/`, `.codex/` burada. İçinde hazır bir kod
iskeleti **yok** — teknoloji yığınını (framework, dil, test aracı vb.) konu
açıklanıp fikir seçildikten sonra siz/`mvp-architect` seçip `SPEC.md`'ye
yazarsınız. Sabit olan tek şey: veri için Supabase, deploy için Vercel.
Yeni bir yere kopyalamanıza gerek yok — doğrudan bu repoyu klonlayıp çalışın.

## Kurulum (her takım üyesi)
1. Repoyu klonlayın.
2. `.env.example`'ı `.env.local` olarak kopyalayın, Supabase anahtarlarını
   (Tech Lead'den alın) doldurun.
3. Claude Code'da `/agents` yazarak 15 agent'ın göründüğünü, Codex'te
   `/skills` ile 7 skill'in, Antigravity'de `/skills` ve `/agents` ile ilgili
   skill/subagent'ların göründüğünü doğrulayın.
4. Yığın seçildikten sonra (`SPEC.md` doldurulunca) proje kurulum/çalıştırma
   komutları `README.md`'ye eklenir; o adımları takip edin.

## Cumartesi açılışta sırayla
1. Konuyu `docs/KONU.md` dosyasına yapıştırın.
2. `idea-judge` → fikir seçimi (12:00'de kilitlenir).
3. `mvp-architect` → `SPEC.md`'yi doldurur (teknoloji yığını dahil).
4. `task-splitter` → `tasks/A.md, B.md, C.md`'yi doldurur (**kritik adım**,
   bu olmadan kimse göreve başlamaz).
5. `brand-designer` (+ `ui-designer`) → isim, logo, stil, ekran bileşen listesi.
6. `domain-researcher` → etki rakamları (paralelde).
7. Geliştirme: her kişi kendi lane'inde `/next-task <A|B|C>` döngüsünü çalıştırır.
   Her task sonunda otomatik `qa-tester` + `code-reviewer`, `ai-log-keeper`.
8. Cmt 18:00: `e2e-tester` ile demo akışını uçtan uca doğrulayın.
9. Kota dolarsa / uyku öncesi: `/handoff` → `./switch.sh <codex|ag> <lane>`.
10. Pazar 12:00 kod dondurma → `docs-writer`, `ai-log-keeper` (final özet),
    `pitch-coach`.

Agent'ı adıyla çağırabilirsiniz: "idea-judge ile fikirleri puanla",
"/next-task A", "task-splitter ile SPEC'i böl".

## Codex ve Antigravity için
- Codex ve Antigravity, Claude Code'un `.claude/agents/**` dosyalarını **okumaz**;
  ikisi de `.agents/skills/**` klasörünü paylaşır (session-protocol, handoff,
  review-diff, ai-log-entry, seed-data, e2e-smoke, spec-gap-check, repo-digest,
  ui-review, log-triage).
- Codex'e özel: `.codex/config.toml`, `.codex/agents/*.toml`
  (diff_reviewer, e2e_runner, spec_critic).
- Antigravity'ye özel: `.agents/rules/hackathon-antigravity.md`,
  `.agents/agents/*.md` (code-auditor, repo-summarizer, ui-reviewer).
- Ayrıntılı kullanım için Downloads klasöründeki 8 ve 9 numaralı rehberlere
  bakın (ChatGPT/Codex ve Gemini/Antigravity).
