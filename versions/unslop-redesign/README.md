# Mohammed Kharroub, portfolio

Personal site of a front-end and WordPress developer in Tangier. Built with **React + TypeScript + Vite**, **Tailwind CSS** and **lucide** icons.

## Design
- Direction from an [unslop](https://x.com/heydamir) pass (unslop by Damir Sokolovsky, CC BY 4.0): quiet ink neutrals, one Tangier amber accent, Space Grotesk + JetBrains Mono.
- Hero: a coded preview of E-Skills Academy (the final-year LMS project) with a hand-built line chart.
- Signature: pixel art. The **Pixel MK** logo is drawn on a 9 × 7 grid, so at 16 px every cell is one screen pixel.
- Pixel effects from [pixelfx](https://github.com/patch-gg/pixelfx) (MIT): each project card has a sprite that plays on hover (or when on screen on touch devices), and primary actions (`data-burst`) throw a small amber burst on click. Effects respect `prefers-reduced-motion`.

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

## Edit content
Everything (bio, skills, experience, projects, education, certificates, links) lives in **`src/data.ts`**.
- Project descriptions for repos without a README were written from the repo names. Review them.
- Each project's pixel sprite is its `sprite` field; the available sheets are listed in `src/pixelfx/sheets.ts` (files in `public/fx/`).
- To add another pixelfx effect: in a pixelfx checkout run `node tools/render.mjs <category>/<name> --sheet`, copy the PNG to `public/fx/` and add its `meta.pixelfx` values to `sheets.ts`.

## Brand files
`brand/` holds the logo masters: `mk-symbol.svg` (black), `mk-symbol-amber.svg`, `mk-symbol-white.svg`, the 16 px cut `mk-symbol-small.svg`, `mk-app-icon.svg` and `mk-favicon.svg`. Concepts that weren't chosen are in `brand/concepts/`.
Colours: amber `#F2A93B` on ink `#0B0D14`.

## Deploy
**Vercel:** push this folder to a GitHub repo → vercel.com → *Add New Project* → import the repo → framework *Vite* → Deploy.

**GitHub Pages:** the build uses relative paths (`base: './'`), so you can publish the contents of `dist/`.

**Netlify:** drag and drop the `dist/` folder at app.netlify.com/drop.
