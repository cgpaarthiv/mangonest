# MangoNest — Website

🔗 **Live site: [mangonest.in](https://mangonest.in/)**

Marketing website for **MangoNest**, an exporter of premium Indian mangoes (Alphonso & Imam Pasand) with 40+ years of trusted supply, sourcing directly from farmers and shipping in bulk to Singapore, the UAE and beyond.

The site presents the company's story, product range and sourcing, and lets buyers send bulk-export inquiries directly.

## Tech stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix UI primitives)
- **React Router** for routing
- **React Hook Form** + **Zod** for forms and validation
- **Vitest** + **Testing Library** for tests
- Deployed via **Firebase Hosting**

## Getting started

Requires [Node.js](https://nodejs.org/) 18+.

```sh
# Install dependencies
npm install

# Start the dev server (http://localhost:8080)
npm run dev
```

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run the test suite (Vitest) |

## Project structure

```
src/
  components/   UI sections and shadcn/ui components
  test/         Vitest tests
public/         Static assets (logo, images)
```

## Deployment

```sh
npm run build
firebase deploy
```
