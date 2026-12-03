This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# Bongo-Academy-Scout-Development-Platform
<!-- BONGO-ACADEMY-OVERVIEW-BEGIN -->
## Bongo Academy Scout & Development Platform

Football academy management, player development and evidence-based scouting. The current prototype is a synthetic Next.js roster. Go REST backend and PostgreSQL are planned, not implemented. Real-player data is prohibited until applicable release gates are accepted.

### Repository layout and local frontend

- `frontend/` — Next.js, TypeScript and Tailwind.
- `backend/` — planned Go modular monolith (empty locally as reported).
- `docs/` — engineering specifications and project status.

From the repository root, using the already installed dependencies:

```bash
cd frontend
npm run dev
```

Open http://localhost:3000 (intended default). Reported lint and TypeScript checks: `npm run lint` and `./node_modules/.bin/tsc --noEmit --incremental false`, from frontend. Production build and clean install are not yet verified. No backend or database startup commands are available yet.

### Engineering documentation

- [Architecture and specifications](docs/ARCHITECTURE.md)
- [Accepted decisions](docs/DECISIONS.md)
- [Roadmap](docs/ROADMAP.md)
- [Project status, handoff and known issues](docs/PROJECT_STATUS.md)
- [Learning tracker](docs/LEARNING.md)
- [Agent instructions](AGENTS.md)

This overview reflects the current monorepo. Any older root-level Next.js setup instructions above should be interpreted from `frontend/`; do not run commands from the wrong directory.
<!-- BONGO-ACADEMY-OVERVIEW-END -->
