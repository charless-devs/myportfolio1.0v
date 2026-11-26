# Charles Restan G. Lambuson — Developer Portfolio

Interactive, single-page developer portfolio built with **React 19**, **Vite 8**,
**Three.js / react-three-fiber** and **Framer Motion**.

The site presents Charles's profile, skills, projects and experience with a
soft-clay 3D aesthetic, an animated cloud backdrop and a floating ID card.

## Tech stack

- **React 19** + **Vite 8** — fast dev server and production builds
- **Three.js** & **@react-three/fiber** / **@react-three/drei** — 3D scenes
- **Framer Motion** — page and section animations
- **Tailwind-free custom CSS** — theme tokens in `src/styles/global.css`
- **ESLint** — code quality gates

## Features

- **Color moods** — four switchable palettes (sky, night, sunset, forest) stored
  in `localStorage` and applied through `data-theme`.
- **⌘K command palette** — jump to any section or trigger actions from the
  keyboard.
- **3D ID card** — a react-three-fiber scene with a QR code and profile photo.
- **Animated backdrop** — drifting cloud grid and floating tech badges, all
  respecting `prefers-reduced-motion`.
- **Project case studies** — filterable project cards with a detail dialog.
- **Contact form** — validated form with accessible error and status messages.
- **Manager page** — a hidden `/manageraddition` route for editing portfolio
  content saved to `localStorage`.
- **Accessibility** — labelled icon buttons, ARIA dialogs, keyboard navigation
  and reduced-motion fallbacks throughout.

## Getting started

Requirements: **Node.js 20.19+** (or 22+) and npm.

```bash
git clone https://github.com/charless-devs/myportfolio1.0v.git
cd myportfolio1.0v
npm install
npm run dev
```

The dev server starts at `http://localhost:5173` with hot module replacement.

## Scripts

| Command            | Description                                    |
| ------------------ | ---------------------------------------------- |
| `npm run dev`      | Start the Vite dev server with HMR             |
| `npm run build`    | Build the production bundle into `dist/`       |
| `npm run preview`  | Serve the production build locally             |
| `npm run lint`     | Run ESLint across the project                  |
| `npm run check`    | Run lint and build together (used by CI)       |

## Project structure

```text
.
├── index.html                     # document shell, fonts and meta tags
├── public/                        # static files served from the root
│   ├── favicon.svg
│   ├── images/                    # profile photos and QR code
│   └── files/charles-resume.pdf
├── src/
│   ├── main.jsx                   # React entry point
│   ├── App.jsx                    # theme, loading and page composition
│   ├── components/                # sections and effects
│   │   ├── Navbar.jsx             # floating nav + mood selector
│   │   ├── Hero.jsx / About.jsx   # introduction sections
│   │   ├── Skills.jsx / Projects.jsx / Experience.jsx
│   │   ├── Contact.jsx / Footer.jsx
│   │   ├── IDCard3D.jsx           # react-three-fiber ID card scene
│   │   ├── ParticleBackground.jsx / CloudBackdrop.jsx
│   │   ├── CommandPalette.jsx     # ⌘K palette
│   │   └── ManagerPage.jsx        # content editor at /manageraddition
│   ├── data/                      # portfolio copy, projects and links
│   ├── hooks/                     # useScrollProgress
│   └── styles/                    # global.css and animations.css
├── vite.config.js
└── .github/workflows/ci.yml       # lint + build on every push
```

## Deployment

The project is a static SPA, so any static host works. On **Vercel** (or
Netlify) use:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`

Every push to `main` also runs lint and a production build in GitHub Actions,
so a broken build fails before it is deployed.

## Content manager

Opening **`/manageraddition`** loads a private editor where the profile copy,
projects, skills and social links can be updated without touching the code.

Edits are stored in the browser under the `portfolio-content` localStorage key
and are local to that browser. To make a change permanent, apply it in
`src/data/portfolioContent.js` (or the related files in `src/data/`) and
commit it.
