---
name: handoff
description: Kullanıcı "handoff" dediğinde, kota veya bağlam dolmak üzereyken, uyku öncesi ya da başka bir AI aracına geçmeden önce yarım işi HANDOFF.md'ye yazar ve WIP commit atar.
---
# Handoff

1. Testleri bir kez çalıştır, sonucu not al (kaç geçti / kaç kaldı).
2. `HANDOFF.md`'yi aşağıdaki şablonla tamamen yeniden yaz:

```markdown
# HANDOFF — <HH:MM>, <bu araç> → (sıradaki araç)
Task: T-XXX <başlık> (lane <X>)
Branch / son commit: <branch> / <hash> (wip)
Yapıldı:
- ...
Kaldı (sırayla):
1. ... (dosya:satır varsa yaz)
Bulgular / tuzaklar:
- ...
Doğrulama komutu: `...`
Dokunma: <başka lane'lerin klasörleri>
```
3. `git add -A && git commit -m "T-XXX wip: handoff" && git push`
4. PROGRESS.md'ye `handoff` durumlu satır ekle.
5. Dur. Yeni iş başlatma. Kullanıcıya hangi komutla devam edileceğini söyle (ör. `./switch.sh claude A`).
