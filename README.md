# KI-Caller Landingpage

Moderne Marketing-Landingpage (Next.js 15, React 19, TypeScript strict, Tailwind) mit Glassmorphism und dezenten Motion-Primitives.

## Setup

1. Node 18+
2. npm i
3. .env anlegen (siehe .env.example):
   - N8N_WEBHOOK_URL
4. Dev: npm run dev

## Skripte

- npm run dev – Entwicklung
- npm run build – Produktionsbuild
- npm run start – Start für Produktion
- npm run typecheck – TypeScript Strict Check
- npm run lint – ESLint

## Architektur

- App Router (app/), Server Components by default
- API: app/api/callback/route.ts (POST { phone: string } → Forward an N8N_WEBHOOK_URL)
- Komponenten in components/, UI-Primitives in lib/ui.tsx
- Motion-Primitives in lib/animations.ts
- Validierung in lib/validations.ts

## Designsystem

- Tailwind Tokens: brand, ink, Radii rounded-2xl, Schatten shadow-soft/glow
- Glass-Utility: .glass

## Änderungen ohne Brüche

- Beim Umbennen von Props/Komponenten: projektweit Referenzen aktualisieren
- Typecheck (npm run typecheck) + Lint (npm run lint) + Build (npm run build)
