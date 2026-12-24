# MirrDev Portfolio

Personal portfolio website of **Amirul Nur Cahyo (MirrDev)**, hosted at [mirrdev.tech](https://mirrdev.tech).

Built with Next.js App Router, TypeScript, Tailwind CSS v4, Motion, and Three.js, with an interactive Emerald / Yellow theme switch.

## Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`)
- **Animation & 3D:** `motion/react` + `three` (lazy-loaded WebGL Theme Orb with inline SVG fallback)
- **Icons:** `lucide-react`

## Routes

- `/` : Home hero with interactive 3D Theme Orb
- `/about` : Biography, highlights, and interactive particle portrait
- `/projects` : Project catalog with custom theme-reactive SVG banners
- `/projects/[id]` : Detailed project view with interactive exploded System Layers
- `/skills` : Filterable skill list (and optional Certifications section when populated)
- `/experiences` : 3D flip view between Experiences and Education, plus Achievements
- `/contact` : Live local clock (WIB / UTC+7), direct email copy, and social links

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Updating Content

All portfolio data (bio, projects, skills, experiences, education, achievements, and certifications) lives in `src/data/portfolio.ts`.

- Adding an entry to `projects` automatically generates its `/projects/[id]` static page and adds it to the `Ctrl+K` command palette.
- Adding an entry to `certifications` automatically reveals the Certifications section on `/skills`.
