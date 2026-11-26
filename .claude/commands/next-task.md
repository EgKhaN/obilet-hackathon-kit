---
description: Kendi lane'imden sıradaki task'ı al, uygula, doğrula, commit'le
argument-hint: [lane: A|B|C]
---
Lane: $ARGUMENTS

1. `git pull --rebase`. `tasks/$ARGUMENTS.md`'de `status=todo` olan ve tüm
   `deps`'i (diğer lane dosyalarında dahil) `done` olan İLK task'ı seç. Yoksa
   dur ve söyle. `HANDOFF.md`'de yarım iş varsa önce onu bitir, yeni task alma.
2. Task'ı `status=doing` yap. `SPEC.md` ve task'ı oku. 5 maddelik kısa plan
   yaz, bana göster. Ben "ok" demeden koda geçme. (`size: S` ise ve ben "auto"
   dediysem onaysız devam et.)
3. SADECE task'ın `files` alanındaki dosyaları değiştir. Başka dosya
   gerekiyorsa DUR, sor.
4. Kabul kriterleri için test yaz/çalıştır. Ardından `qa-tester` ve
   `code-reviewer` subagent'larını çağır. Kritik bulgu varsa düzelt, en fazla
   2 tur.
5. Commit: `"T-XXX: <özet>"`. Push. Task'ı `status=done` yap, commit hash'ini
   ekle (`git log -1 --format=%h`).
6. `ai-log-keeper` ile `docs/AI_LOG.md`'ye 1 kayıt: görev, AI'ın yaptığı,
   nasıl doğrulandı, AI'ın hata yaptığı yer varsa o, commit linki. `PROGRESS.md`'ye
   1 satır ekle.
7. Bana 3 satırlık özet ver ve "/clear sonra /next-task $ARGUMENTS" hatırlat.
