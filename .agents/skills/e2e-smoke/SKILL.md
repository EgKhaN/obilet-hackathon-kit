---
name: e2e-smoke
description: SPEC.md'deki demo akışını Playwright ile baştan sona koşan e2e testini yazar/çalıştırır, ekran görüntüsü alır. "e2e", "demo akışını test et", "smoke test" isteklerinde ve her entegrasyon noktasında kullan.
---
# Demo akışı e2e

1. SPEC.md'deki demo akışını adım listesine çevir (4–6 adım).
2. `e2e/demo-flow.spec.ts` yaz: her adım için sayfa açılıyor, kritik metin görünüyor, buton çalışıyor. Seçicilerde `getByRole` / `getByText` tercih et.
3. Her adımda `page.screenshot({ path: 'docs/kanit/e2e-<adım>.png' })`.
4. Çalıştır: `npx playwright test e2e/demo-flow.spec.ts --reporter=line`. Deploy URL'i verildiyse `BASE_URL` ile ona karşı da koş.
5. Çıktıyı `docs/kanit/e2e-<HHMM>.txt`'ye kaydet.
6. Kırılan adımı bulursan sahibini (A veya B) ve dosyayı belirterek rapor et; başkasının dosyasını düzeltme.
7. Boş durum, hata durumu ve yavaş yanıt (network throttle) için birer ek test öner.
