# Mohammed Kharroub — Portfolio

A futuristic, holographic-HUD portfolio built with **React + TypeScript + Vite**, **Three.js** (React Three Fiber + post-processing), **Framer Motion**, **Lenis** smooth scroll and **Tailwind CSS**.

## Features
- Terminal-style boot loader with a glitch exit transition
- Full-screen WebGL scene: shader-driven spiral galaxy, distorted holographic orb, neon rings, bloom + chromatic aberration; camera follows mouse and scroll
- Decoding "scramble" headings, glitch name, typing role line
- Hologram portrait with scan-line, animated counters, skill bars and language rings
- Draggable 3D tech sphere (pure DOM math) + category isolation
- Scroll-drawn experience timeline
- Projects: featured tilt cards with generated cover art, filterable grid, and a **live GitHub API panel**
- Custom glowing cursor with a light trail, magnetic buttons, film grain and scanlines
- Mobile-friendly (lighter 3D on phones) and respects `prefers-reduced-motion`; falls back gracefully without WebGL

## Run locally
```powershell
npm install
npm run dev
```
Open http://localhost:5173

## Build
```powershell
npm run build
npm run preview
```
The static site is output to `dist/`.

## Edit your content
Everything (bio, skills, experience, projects, education, certificates, links) lives in **`src/data.ts`**.
- Project descriptions for repos without a README were written from repo names — review them.
- Your photo is `public/profile.jpg`; the downloadable CV is `public/Mohammed-Kharroub-CV.docx`.

## Other versions
`versions/unslop-redesign/` holds the calm redesign (unslop pass, Pixel MK logo, pixelfx effects). `brand/` holds the Pixel MK logo files.

## Deploy
**Vercel (easiest):** push this folder to a GitHub repo → vercel.com → *Add New Project* → import the repo → Framework *Vite* → Deploy.

**GitHub Pages:** the build uses relative paths (`base: './'`), so you can push the contents of `dist/` to a `gh-pages` branch.

**Netlify:** drag-and-drop the `dist/` folder at app.netlify.com/drop.
