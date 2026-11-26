---
description: Anlık AI kullanım kaydı ekle (önemli prompt, AI hatası, ekran görüntüsü)
argument-hint: [kısa not]
---
`ai-log-keeper` agent'ını çağırarak `docs/AI_LOG.md`'ye şu notla 1 kayıt ekle:
$ARGUMENTS

Zaman, kişi, aşama, araç/model, görev özeti, çıktı, doğrulama ve varsa kanıt
(commit hash `git log -1 --format=%h`, ekran görüntüsü yolu) alanlarını doldur.
Hassas veri varsa "[gizlendi]" yaz.
