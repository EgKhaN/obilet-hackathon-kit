---
name: log-triage
description: Uzun build, test, deploy (Vercel) veya runtime loglarını analiz edip kök nedeni bulur. "Build kırıldı", "deploy hata veriyor", "bu log ne diyor" isteklerinde kullan.
---
# Log analizi

1. Logu tam oku (kullanıcı yapıştırdıysa onu, yoksa `npm run build 2>&1 | tail -200` veya test çıktısı).
2. İlk gerçek hatayı bul (sonraki hatalar çoğu zaman bunun sonucudur).
3. Kök neden, dosya:satır, son hangi commit'te geldiği (`git log -p -- <dosya>` ile).
4. En olası 2 düzeltme; her biri için risk.
5. Hata başka bir lane'in dosyasındaysa sahibini belirt, kendin düzeltme.
6. 10 dakika kuralı: aynı hata için diğer araç (Claude / Codex) farklı model olarak denenebilir; bunu kullanıcıya hatırlat.
