# MAZOUZ AHMED THABET — Portfolio

A production-ready personal portfolio for **Mazouz Ahmed Thabet**, an AI and Data Science engineering student and applied machine-learning researcher at ENSIA.

The site uses a warm editorial visual system to present verified work across remote sensing, Arabic speech and NLP, scientific machine learning, reinforcement learning, and production software engineering.

![Portfolio hero preview](./public/assets/og-portfolio.jpg)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FThabetahmed%2Fportfolio)

## Highlights

- Responsive editorial layout for desktop, tablet, and mobile
- Verified project data and links from the connected GitHub account
- Downloadable CV sourced directly from the supplied resume
- Accessible semantic landmarks, skip navigation, focus states, and keyboard-operable mobile menu
- Reduced-motion support and restrained interaction animation
- Optimized WebP portrait and project artwork
- Self-hosted DM Sans and Fraunces font assets
- Open Graph and Twitter social-preview metadata
- Explicit Vercel configuration with SPA fallback routing
- Playwright coverage for links, assets, keyboard navigation, downloads, and responsive overflow

## Featured work

| Project | Focus | Repository |
| --- | --- | --- |
| Cross-Domain Crop Classification | Sentinel-2, Fourier Domain Adaptation, Swin Transformer | [View repository](https://github.com/Thabetahmed/FDA-Swin-Crop-Classification-and-Domain-Adaption) |
| Arabic Speech & Summarization | Whisper, Qwen2.5-7B, QLoRA, FastAPI, React | [View repository](https://github.com/Thabetahmed/arabic-ASR-Summerization) |
| Reinforcement Learning for Drone Delivery | PPO, Stable-Baselines3, PyBullet, curriculum learning | [View repository](https://github.com/YXlh-64/RL-for-Drones-Delivery) |

## Technology stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Lucide React icons
- `@fontsource` DM Sans and Fraunces
- Playwright Test

## Local development

Requirements:

- Node.js 22.12 or newer
- npm

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Vite will print the local development URL in the terminal.

## Available scripts

```bash
npm run dev         # Start the Vite development server
npm run typecheck   # Run TypeScript project checks
npm run build       # Create the optimized production build in dist/
npm run preview     # Preview the production build locally
npm run test:e2e    # Run interaction and responsive Playwright checks
npm run test:visual # Capture responsive visual references
```

Install the Playwright Chromium browser once before running browser tests:

```bash
npx playwright install chromium
```

## Content management

Portfolio content is intentionally separated from the section components:

- `src/data/portfolio.ts` — profile facts, projects, journey entries, skills, and social links
- `src/types/portfolio.ts` — shared TypeScript content contracts
- `public/Ahmed_Thebat_Mazouz_CV.pdf` — downloadable CV
- `public/assets/ahmed-portrait.*` — optimized hero portrait with PNG fallback
- `public/assets/projects/` — project artwork
- `public/assets/og-portfolio.jpg` — 1200×630 social-sharing preview

Files placed in `public/` are copied to the root of the production build. References therefore use root-relative paths such as `/assets/ahmed-portrait.webp` and `/Ahmed_Thebat_Mazouz_CV.pdf`.

## Project structure

```text
portfolio/
├── public/
│   ├── assets/
│   │   ├── projects/
│   │   ├── ahmed-portrait.png
│   │   ├── ahmed-portrait.webp
│   │   └── og-portfolio.jpg
│   ├── Ahmed_Thebat_Mazouz_CV.pdf
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── projects/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tests/
│   └── portfolio.spec.ts
├── index.html
├── vercel.json
└── vite.config.ts
```

## Deploying to Vercel

The repository includes `vercel.json` with the Vite framework preset, `npm run build`, the `dist` output directory, and an SPA fallback rewrite.

### Vercel dashboard

1. Import `Thabetahmed/portfolio` into Vercel.
2. Keep the project root at the repository root.
3. Vercel will use the committed Vite configuration automatically.
4. No environment variables are required.
5. Deploy.

Expected settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Install command | `npm install` |
| Build command | `npm run build` |
| Output directory | `dist` |

### Vercel CLI

```bash
npx vercel
```

After assigning a permanent production domain, add that domain as `og:url` and a canonical URL in `index.html` if desired.

## Validation

Before publishing, the project is checked with:

```bash
npm install
npm run typecheck
npm run build
npm run test:e2e
npm run test:visual
```

The test suite verifies:

- Internal anchor targets
- Public GitHub project destinations
- CV response and browser download behavior
- Portrait and project image delivery
- Mobile-menu visibility and keyboard behavior
- Desktop, tablet, and mobile horizontal overflow
- Responsive section rendering

## Contact

- [GitHub](https://github.com/Thabetahmed)
- [LinkedIn](https://www.linkedin.com/in/ahmed-thebat-mazouz)
- [Email](mailto:ahmed.mazouz@ensia.edu.dz)

All portfolio claims, dates, contact details, and project metrics are sourced from the supplied CV or verified public repositories.
