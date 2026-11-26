@AGENTS.md

# CLAUDE.md – Claude Code'a özel notlar

Yukarıdaki `AGENTS.md` ortak kuralların tamamını içerir (yığın, klasör
sahipliği, oturum protokolü, güvenlik). Bu dosya yalnızca Claude Code'a özel
birkaç ek kuraldır; bu dosyayı 150 satırın altında tutun, uzun talimatları
`.claude/skills/` içine taşıyın.

## Claude'a özel kurallar
- `/next-task <lane>` döngüsünü kullan (bkz. `.claude/commands/next-task.md`).
  Her task sonunda `/clear` çalıştır — bağlamı temiz tutmak hem kaliteyi hem
  5 saatlik kotayı korur.
- Model disiplini: Opus yalnız fikir seçimi (`idea-judge`), `mvp-architect`,
  `task-splitter` ve gece zor bug'larda. Gerisi Sonnet. Subagent'lar
  Sonnet/Haiku (bkz. `.claude/settings.json`).
- Agent Teams / çoklu-agent sürüsü **kapalı**. Subagent'lar kod yazmaz; dar
  yetkili uzman/doğrulayıcıdır (review, test, veri, doküman). Ana kodu her
  zaman ana oturum yazar.
- `.env` dosyalarını okuma (bkz. `.claude/settings.json` deny listesi).
- Agent listesi: `idea-judge`, `domain-researcher`, `mvp-architect`,
  `task-splitter`, `brand-designer`, `ui-designer`, `data-seeder`, `debugger`,
  `code-reviewer`, `qa-tester`, `e2e-tester`, `release-checker`, `docs-writer`,
  `ai-log-keeper`, `pitch-coach`. `/agents` ile listeyi doğrula.
