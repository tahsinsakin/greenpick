> **© 2026 Tahsin Sakin — TELİF HAKKI / COPYRIGHT. Tüm hakları saklıdır. All rights reserved.**
>
> Bu depo, kaynak kod, tasarım, metin, marka ve fikir **özel mülkiyettir**. Açık kaynak değildir. MIT yoktur.
> İzinsiz kopyalama, çoğaltma, dağıtma, tersine mühendislik, türetilmiş eser, ticari kullanım ve yeniden yayın **yasaktır**.
> Koruma: **5846 sayılı Fikir ve Sanat Eserleri Kanunu**, haksız rekabet hükümleri ve Bern Sözleşmesi.
> İhlalde ihtiyati tedbir, tazminat ve kanunun izin verdiği cezai şikayet yollarına başvurulur.
> İzin: tahcem17@gmail.com · Tam metin: [`LICENSE`](LICENSE)

# GreenPick

Fresh food. Direct from nearby farms.

Hyper-local vegan / plant-based farm marketplace PWA. Farm → nearby buyer. No long supply chain.

## Live

https://tahsinsakin.github.io/greenpick/

On iPhone (Safari): Share → Add to Home Screen.

## This repository

Complete source of the current GreenPick PWA (HTML + CSS + JS + images).

Previously lived under `tahsinsakin.github.io/greenpick/`. Now standalone so development can continue from any machine.

## Run locally

```bash
# Any static server
npx serve .
# or
python3 -m http.server 8000
```

Open http://localhost:8000

## Structure

- `index.html` — main markup
- `app.js` — app logic, seed data, local state
- `styles.css` — styles
- `sw.js` — service worker
- `manifest.webmanifest` — PWA manifest
- `icon.svg` — app icon
- `img/` — product and farm photos

## Notes

- On-device / localStorage first (privacy-minded, consistent with other projects).
- Demo data is Ankara-based farms and harvests.
- Map pins offset until payment (paid contact feature).
- EU organic labels and CO2e estimates on receipts are for reference only.

Publisher: Tahsin Sakin · tahcem17@gmail.com
