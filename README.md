# sandeep-v1404.github.io

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Personal portfolio of **Sandeep Valpasani**, software engineer (React, Next.js, React Native, TypeScript).

Live: **https://sandeep-v1404.github.io/**

## Stack

- [Next.js](https://nextjs.org/) (App Router, static export) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) with a small token layer in `src/app/globals.css`
- Fonts: Bricolage Grotesque (display), Inter Tight (body), JetBrains Mono (labels) via `next/font`
- [Lucide](https://lucide.dev/) icons
- Deployed to GitHub Pages by GitHub Actions

## Where things live

| Path | What |
| --- | --- |
| `src/lib/content.ts` | All copy: profile, experience, case studies, projects, skills, education, achievements. May go deeper than the résumé, never contradict it |
| `resume.tex` | Résumé source, kept concise; CI compiles it to `/resume.pdf` |
| `src/components/sections/` | One file per page section |
| `src/app/globals.css` | Swiss-grid palette (off-white / black / cobalt) for light and dark mode, and utilities |
| `.github/workflows/deploy.yml` | Build + deploy on every push to `main` |

To update the site, edit `src/lib/content.ts` (and `resume.tex` if the résumé changed) and push to `main`.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run start      # serve out/ locally
```

Requires Node 22.18+. `/resume.pdf` only exists in CI builds (no LaTeX needed locally).

## License

[MIT](LICENSE)
