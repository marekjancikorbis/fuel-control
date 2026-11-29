# FuelControl

Fuel log for the JANCIK transport fleet (Czech UI). Laravel + Vite app, exported to static files and served by Firebase Hosting as an installable PWA.

- **Data:** Cloud Firestore (`fleet/main` = drivers + vehicles, `records/{id}` = fill-ups). Rules in `firestore.rules`.
- **Access:** Google sign-in. A user gets access only after an admin creates a document `allowed/<uid>` in the Firestore console (the app shows the UID after sign-in). Step-by-step: [ACCESS.md](ACCESS.md).
- **Receipt scan:** free in-browser OCR (tesseract.js, Czech + English), self-hosted from npm by `scripts/copy-tesseract.mjs`.

## Develop

```sh
composer install && npm install
cp .env.example .env && php artisan key:generate
npm run build && php artisan serve     # or: npm run dev + php artisan serve
```

## Deploy

Push to `main`: GitHub Actions builds (`npm run export` -> `dist/`) and deploys to Firebase Hosting.
Manual: `npm run export && firebase deploy` (also deploys Firestore rules; the Action deploys hosting only).

Live: https://fuel-control-jt473.web.app
