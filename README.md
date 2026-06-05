# Dimitrios Seintidis — Trockenbau und Türmontage

Premium business website for Dimitrios Seintidis, Hamburg.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- TailwindCSS
- shadcn/ui
- Framer Motion
- React Three Fiber

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Pages

- `/` — Homepage with all sections
- `/impressum` — Legal notice (TMG)
- `/datenschutz` — Privacy policy (DSGVO)

## Features

- Dark premium design with gold accents
- Cinematic animations (Framer Motion)
- Subtle 3D hero scene (React Three Fiber)
- Before/After image comparison slider
- DSGVO cookie banner placeholder
- Local SEO for Hamburg
- Schema.org structured data (LocalBusiness, WebSite, FAQPage)

## Customization

Update business details in `src/lib/constants.ts`.

Replace gallery images in `src/lib/constants.ts` with your own project photos.

Add USt-IdNr. in `src/app/impressum/page.tsx`.
