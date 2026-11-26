# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.0] — 2026-11-26

### Added

- `.gitignore` for the Vite/React toolchain; `dist/` no longer tracked
- `.editorconfig` for consistent formatting across editors
- `npm run check` script (lint + build) and a GitHub Actions workflow that runs
  it on every push and pull request, with npm caching, minimal permissions and
  superseded-run cancellation
- `robots.txt` that blocks the hidden `/manageraddition` editor from crawlers
- Social preview metadata (`og:*`, `twitter:card`) and JSON-LD `Person`
  structured data in `index.html`
- Skip-to-content link for keyboard and screen-reader users
- Error boundary with a friendly fallback instead of a blank page
- Visible keyboard focus styles for links, buttons and form controls
- `public/404.html` fallback that preserves deep links on static hosts, with
  path restoration in `src/main.jsx`
- Project README: overview, features, getting started, script reference,
  project structure, deployment notes and content-manager documentation

### Changed

- Package name and description now match the repository; version bumped to
  `1.0.0`
- Profile images resized to 1024 px wide (≈2.2 MB → ≈150 KB each); the profile
  now loads the JPEG asset and the oversized PNG was removed
- The `/manageraddition` editor is code-split with `React.lazy`
- `three`, `framer-motion` and React are split into separate vendor chunks,
  shrinking the main bundle from ≈1.4 MB to ≈310 KB
