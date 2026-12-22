# Naveen Kumar — Portfolio

A minimal, responsive personal portfolio built with Next.js App Router, TypeScript, and custom CSS. Inspired by the restrained typography and project-first presentation of Matthias Kretschmann's portfolio.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customize before publishing

1. Update the contact email (`hello@naveenkumar.dev`) in `app/page.tsx`.
2. Replace the LinkedIn placeholder URL in `app/page.tsx` with your profile.
3. Add your LeetCode and Codeforces usernames. Their cards intentionally show placeholders until real usernames are provided; no stats are fabricated.
4. Review the project descriptions and links in `lib/data.ts`.
5. The blog entries in `lib/data.ts` are editable starter drafts/examples. Replace or approve them before publishing as your own writing.
6. Update the metadata URL in `app/layout.tsx` when you have a domain.

## Features

- Responsive minimal editorial layout.
- Light/dark theme toggle, persisted in local storage.
- Selected projects and live/demo links.
- Latest public GitHub repositories fetched from GitHub's public API (cached for one hour; gracefully falls back if unavailable).
- LeetCode and Codeforces profile placeholders until usernames are configured.
- Blog index and statically generated article pages.
- No database or environment variables required for the starter.

## Stack

Next.js App Router, React, TypeScript, Lucide React, CSS.
