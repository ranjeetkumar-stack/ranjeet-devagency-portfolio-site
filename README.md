# Ranjeet Kumar / DevAgency Portfolio

A responsive, frontend-only portfolio built with **Next.js App Router, React, TypeScript, Tailwind CSS v4, Lucide React and Framer Motion**.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
# 1. Extract the zip and enter the project folder
cd ranjeet-devagency-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy

### Vercel
1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Keep the detected Next.js settings and deploy.

### Netlify
1. Push the project to a Git provider and import it at https://app.netlify.com.
2. Use the Next.js runtime/build integration offered by Netlify.
3. Build command: `npm run build`. Publish settings are normally detected automatically for Next.js projects.

## Personalize before publishing

- Update project entries in `app/page.tsx` (`projects` array). Each placeholder has a `PLACEHOLDER PROJECT` comment.
- Replace the generated browser preview (`ProjectPreview`) with real screenshots or Next.js `Image` assets when you have project images.
- Replace placeholder GitHub / LinkedIn / X profile URLs with your actual profiles.
- Update metadata and `metadataBase` in `app/layout.tsx` to your production domain.
- Adjust estimator prices in the `estimate` calculation in `app/page.tsx`. Current values are illustrative USD ranges, not a binding quote.

## Frontend-only form behavior

The quote form validates the fields in the browser and then offers **Send via WhatsApp** and **Open email** links. It does not store or transmit data to a backend. The WhatsApp link uses the supplied number in international format (`923173287902`).

## Project structure

```text
ranjeet-devagency-portfolio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── .gitignore
├── eslint.config.mjs
├── next-env.d.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```
