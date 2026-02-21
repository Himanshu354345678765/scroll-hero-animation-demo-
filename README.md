# Scroll-Driven Hero Section Animation

A scroll-driven hero section inspired by [paraschaturvedi/car-scroll-animation](https://paraschaturvedi.github.io/car-scroll-animation), built with **Next.js**, **React**, **Tailwind CSS**, and **GSAP**.

## Features

- **Hero layout**: Full viewport hero with letter-spaced headline (`W E L C O M E   I T Z   F I Z Z`) and impact statistics
- **Initial load animation**: Staggered headline reveal (fade + movement) and sequential stats animation
- **Scroll-based animation**: Main visual (car) moves smoothly with scroll progress using GSAP ScrollTrigger; motion uses `transform` (translate, scale, rotate) for performance
- **Tech stack**: HTML, CSS, JavaScript, GSAP, Next.js, React, Tailwind

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build (static export for GitHub Pages)

```bash
npm run build
```

Output is in the `out/` folder. Serve it with any static host or use the GitHub Actions workflow below.

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. In the repo: **Settings → Pages → Source** choose **GitHub Actions**.
3. A workflow is provided in `.github/workflows/deploy.yml`. On push to `main`, it builds the app and deploys the `out/` folder to GitHub Pages.

If your site is served at `https://<user>.github.io/<repo>/`, set `basePath` in `next.config.js`:

```js
const nextConfig = {
  output: 'export',
  basePath: '/your-repo-name',
  assetPrefix: '/your-repo-name/',
  images: { unoptimized: true },
};
```

Then rebuild and redeploy.

## Project Structure

- `src/app/` — Next.js App Router (layout, page, globals)
- `src/components/HeroSection.tsx` — Hero with GSAP intro and scroll-driven car animation

## License

MIT
