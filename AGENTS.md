# AGENTS.md

Rules for coding agents working in this repository. Follow them exactly.

## Project Overview

- Official DevLift startup landing page.
- Built with React and Vite.
- Entry and section composition: `src/App.jsx`.
- Components: `src/components/`.
- Custom hooks: `src/hooks/`.
- Static assets: `public/`.

## Brand Identity

- Startup Name: DevLift
- Tagline: "ELEVATE. BUILD. SCALE."
- Visual Theme: Dark background surfaces with metallic gold (`#D4AF37` / `#F5C451`) and purple (`#8B5CF6` / `#A855F7`) accents matching the DevLift emblem.
- GitHub Organization: https://github.com/DevLift-Corp
- Contact Email: contactdevlift@gmail.com
- Live Production URL: https://devlift-sentinal-psi.vercel.app/

## Git & PR Workflow

- Never commit or push directly to `main`.
- Always work on feature branches (`feat/...`, `fix/...`, `chore/...`) branched from an up-to-date `main`.
- Keep changes modular and scoped to the requested components.
- Use `target="_blank" rel="noopener noreferrer"` on all external links.
- Before finishing any code task, run `npm run build` (and `npm run lint` if present in `package.json`) to verify zero errors.
