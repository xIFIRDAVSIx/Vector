# VECTOR — multilingual setup

The site now supports three locales:

- `/ru` — Russian (default)
- `/en` — English
- `/uz` — Uzbek (Latin)

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The locale proxy redirects the root URL to `/ru` by default. Use the RU / EN / UZ controls in the header to switch languages.

## Where translations live

Edit the message files in the project root:

- `messages/ru.json`
- `messages/en.json`
- `messages/uz.json`

The page components read these dictionaries through `next-intl`.

## Routing files

- `src/i18n/routing.ts` — supported languages and default locale
- `src/i18n/request.ts` — loads the selected dictionary
- `src/i18n/navigation.ts` — locale-aware links
- `src/proxy.ts` — locale routing for Next.js 16
- `src/app/[locale]/` — localized app layout and page

The previous root-level `src/app/layout.tsx` and `src/app/page.tsx` were moved into the `[locale]` route segment so Next.js can render each language under its own URL.
