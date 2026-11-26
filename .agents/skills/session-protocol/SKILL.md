---
name: session-protocol
description: Oturum başında ve sonunda kullanılır. "Devam et", "lane X'te çalış", "HANDOFF'tan devam", "task'ı bitir" isteklerinde ya da yeni bir oturum repoda ilk kez başladığında uygula.
---
# Oturum protokolü

## Başlarken
1. `git pull --rebase` çalıştır. Çakışma varsa dur ve kullanıcıya söyle.
2. Sırayla oku: `HANDOFF.md`, `PROGRESS.md` son 15 satır, `tasks/<lane>.md`, `SPEC.md` ilgili bölüm.
3. HANDOFF.md'de yarım iş varsa onu bitir. Yoksa `status: todo` olan ve tüm `deps`'i (diğer lane dosyaları dahil) `done` olan ilk task'ı seç.
4. Task'ı `status: doing` yap, PROGRESS.md'ye `doing` satırı ekle.
5. 5 maddelik plan yaz ve kullanıcı onayı bekle (task `size: S` ve kullanıcı "auto" dediyse bekleme).

## Çalışırken
- Yalnız task'ın `files` alanındaki dosyaları değiştir. Başka dosya gerekirse dur, sor.
- Her çalışan adımda commit: `T-XXX wip: <özet>`.

## Bitirirken
1. Kabul kriterlerini test et (`npm test -- <ilgili>` veya task'taki komut). Kırmızı test varken `done` deme.
2. Commit `T-XXX: <özet>` + push.
3. `tasks/<lane>.md`: `status: done`, `commit: <hash>` (`git log -1 --format=%h`).
4. PROGRESS.md'ye satır: `HH:MM | <araç>(<model>) | <lane> | T-XXX | done | <test sonucu> | <hash> | <not>`
5. `ai-log-entry` skill'i ile docs/AI_LOG.md'ye kayıt.
6. HANDOFF.md içeriğini `yarım iş yok` yap.
7. Kullanıcıya 3 satır özet ver.
