# Vinay Ghate: AI & Backend Engineer Portfolio

Personal portfolio for Vinay Ghate, live at https://v1nay.is-a.dev. It is a static React site deployed to GitHub Pages.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5000
npm run verify    # typecheck, tests, production build
```

`npm run build` needs `VITE_GOOGLE_ANALYTICS_ID`. Copy `.env.example` to `.env` and fill it in.

## Stack

- React 18, TypeScript, Vite
- Tailwind CSS, Framer Motion, anime.js, Radix UI (toast, tooltip, slot)
- TanStack Query, Wouter
- Sentry (browser) and Google Analytics 4
- Jest and Testing Library

## Project structure

```
client/
  index.html
  public/            static assets (images, icons, fonts)
  src/
    components/      UI sections and widgets
    data/            portfolio-data.ts: all content (bio, experience, projects, skills, blogs)
    hooks/           data and toast hooks
    lib/             analytics, Sentry, helpers
    pages/           Home, Works, Blog, 404
shared/schema.ts     shared content types
script/build.ts      production build and static route pages (/blog, /works, 404)
```

## Updating content

Edit `client/src/data/portfolio-data.ts`. The resume source of truth is the [resume repo](https://github.com/vinay-ghate/resume).

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: install, typecheck, tests, build, then deploy `dist/public` to GitHub Pages.

Repository secrets used by the workflow: `GOOGLE_ANALYTICS_ID` and `SENTRY_DSN` (optional).

## License

MIT
