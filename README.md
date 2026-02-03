# Presta

Aplicativo de avaliação de produtos: escaneie código de barras, leia e escreva avaliações.

## Stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix)
- **Supabase** (auth + banco)

## Estrutura

- `src/pages/` — Páginas (Home, Scan, MyReviews, Profile)
- `src/components/{domain}/` — product, review, scan
- `src/components/common/` — ConfirmDialog, RatingStars
- `src/components/ui/` — Primitivos shadcn (não editar)
- `src/hooks/` — useProducts, useReviews, useScanner
- `src/lib/services/` — productService, reviewService (Supabase)
- `src/contexts/` — Auth, Theme, Language (i18n)
- `src/i18n/translations/` — pt.ts, en.ts
- `src/types/` — product, review, user

Fluxo: **Componente → Hook → Service**.

## Setup

```bash
npm install
cp .env.example .env   # preencher VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY
npm run dev
```

## Verificação

```bash
npx tsc --noEmit
npm run test:run
npm run lint
npm run build
```

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run preview` — preview do build
- `npm run lint` — ESLint
- `npm run test` / `npm run test:run` — Vitest
- `npm run typecheck` — `tsc --noEmit`
