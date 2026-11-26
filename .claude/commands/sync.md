---
description: Pull yap, tüm task dosyalarının özetini çıkar - kim ne yapıyor, ne bloklu, kritik yol
---
1. `git pull --rebase`.
2. `tasks/A.md`, `tasks/B.md`, `tasks/C.md`, `PROGRESS.md` (son 15 satır) ve
   `HANDOFF.md`'yi oku.
3. Kısa bir durum tablosu ver: lane | şu anki task | status | blocked mu |
   son commit zamanı.
4. Blocked olan task varsa sebebini ve kimin müdahale etmesi gerektiğini
   belirt.
5. Kritik yolu (hangi task hangi lane'i bekletiyor) 1-2 cümlede özetle.
6. Dosya değiştirme; bu salt okunur bir durum raporudur.
