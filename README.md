# DevLift Landing Page

**ELEVATE. BUILD. SCALE.**

The official landing page for **DevLift**, a digital studio building websites, APIs, and mobile experiences. The site presents DevLift's services, team, projects, testimonials, and contact flow with a dark, metallic-gold and purple visual identity.

**Live site:** https://devlift-sentinal-psi.vercel.app/

---

## Overview

DevLift helps businesses grow their digital presence through:

- Website building
- API integration
- Mobile development
- SEO

This repository contains the single-page marketing site, including a projects showcase that links out to DevLift's public work on GitHub.

## Tech Stack

- **React** 19 (React DOM 19)
- **Vite** 8 with `@vitejs/plugin-react`
- **ESLint** 10 (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- Vanilla CSS with design tokens, custom animations, and scroll-triggered reveals
- Deployed on **Vercel**

## Local Setup

Requires Node.js (LTS) and npm.

```bash
# Install dependencies
npm install

# Start the dev server with hot module reload
npm run dev

# Create a production build in dist/
npm run build

# Preview the production build locally
npm run preview

# Lint the codebase
npm run lint
```

## Project Structure

```text
src/
  components/      # Page sections and shared UI (Navbar, Hero, ProjectsSection, ...)
  data/            # Content data (projects.js)
  hooks/           # Reusable hooks (useScrollAnimation.js)
  App.jsx          # Section composition
  index.css        # Design tokens, section styles, responsive rules
  main.jsx         # App entry point
```

Project cards in `src/components/ProjectsSection.jsx` are driven by `src/data/projects.js`. Each entry exposes `id`, `title`, `category`, `summary`, `stack`, `repoUrl`, `demoUrl` (nullable), and `status` (`Live`, `In Development`, or `Open Source`).

## Contributing

`main` is the production branch and is deployed automatically, so all work happens on feature branches.

1. Create a feature branch off `main`:

   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-feature
   ```

2. Make your changes and commit them:

   ```bash
   git add .
   git commit -m "feat: describe your change"
   ```

3. Push the branch and open a Pull Request against `main` in
   [DevLift-Corp/devlift-sentinal](https://github.com/DevLift-Corp/devlift-sentinal):

   ```bash
   git push -u origin feat/your-feature
   ```

4. Once approved and merged to `main`, Vercel automatically builds and deploys the update to
   **https://devlift-sentinal-psi.vercel.app/**.

## Deployment

Deployment is handled by Vercel's Git integration. Any merge to `main` on
`DevLift-Corp/devlift-sentinal` triggers a production build and release to
https://devlift-sentinal-psi.vercel.app/. Pull Requests receive preview deployments.

## Contact

- Email: contactdevlift@gmail.com
- GitHub: [github.com/DevLift-Corp](https://github.com/DevLift-Corp)
