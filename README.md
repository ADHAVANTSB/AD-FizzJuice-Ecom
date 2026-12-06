# Fizzi — 3D Soda Landing Page

A responsive 3D landing page for Fizzi soda, built with Next.js, React Three Fiber, GSAP, and Tailwind CSS. This repository is the GitHub Pages deployment maintained by [Adhavan T S B](https://github.com/ADHAVANTSB).

**Live site:** https://adhavantsb.github.io/AD-FizzJuice-Ecom/

| Desktop | Mobile |
| --- | --- |
| ![Fizzi desktop preview](docs/preview-desktop.png) | ![Fizzi mobile preview](docs/preview-mobile.png) |

## What is included

- A five-can 3D hero with floating cans and bubbles.
- A scroll-driven sky scene with a rotating can and animated typography.
- A flavor carousel with five flavors, animated color transitions, and accessible controls.
- Three alternating feature sections with a pinned 3D can.
- A large closing wordmark and a circular footer badge.
- Responsive layouts for desktop, tablet, and mobile, including a compact 3D hero on small screens.
- A fully static export with a configurable GitHub Pages base path.

## Tech stack

- Next.js 14 (App Router, static export)
- React 18
- Three.js, React Three Fiber, and Drei
- GSAP and ScrollTrigger
- Lenis smooth scrolling
- Zustand
- Tailwind CSS

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
```

The static site is written to `out/`. For a local production preview without a base path:

```bash
npx serve out
```

To reproduce the GitHub Pages build locally on PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/AD-FizzJuice-Ecom"
npm run build
```

On macOS or Linux:

```bash
NEXT_PUBLIC_BASE_PATH=/AD-FizzJuice-Ecom npm run build
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`. The workflow installs dependencies, builds the static export with the repository base path, and publishes `out/` through GitHub Pages. The repository's Pages source is configured to use GitHub Actions.

The site is entirely static. It does not require a server, database, private API keys, or payment processing.

## Performance notes

- Flavor labels are served as WebP images.
- The Draco decoder is self-hosted, so the 3D model does not depend on a third-party CDN.
- Mobile uses a compact 3D hero instead of a large static image.
- All 3D scenes share one WebGL canvas through Drei views.

## Credits

Original design and implementation by [Sheyda Hafezifar](https://github.com/sheyda0), published at [sheyda0/fizzi-3d-ecommerce-landing](https://github.com/sheyda0/fizzi-3d-ecommerce-landing). This repository is a GitHub Pages adaptation maintained by [Adhavan T S B](https://github.com/ADHAVANTSB).

The original project does not include a license file. The original code, artwork, 3D model, labels, fonts, and HDR environments remain the property of their respective authors. Obtain permission from the original author before commercial reuse.
