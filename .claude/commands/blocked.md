---
description: Bir task'ı blocked yap ve ilgili kişiye not düş
argument-hint: T-XXX <sebep>
---
Argüman: $ARGUMENTS (ilk kelime T-XXX, geri kalanı sebep)

1. İlgili `tasks/<lane>.md` dosyasında task'ı bul, `status: blocked` yap ve
   sebebi task'ın altına tek satır not olarak ekle.
2. `PROGRESS.md`'ye satır ekle: `HH:MM | <araç>(<model>) | <lane> | T-XXX |
   blocked | - | - | <sebep>`.
3. Task'ı bekleten başka bir lane varsa (deps üzerinden) kısaca kime
   söylenmesi gerektiğini belirt.
4. Başka dosya değiştirme.
