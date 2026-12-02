# Project images

How the images in `public/projects/` were made:

1. Each project was run locally and captured with headless Chrome (`shoot.sh URL out.png 1440 900`).
   - The laundry dashboard was seeded with sample orders before capture.
   - SkipIntro has no page of its own, so `skipintro.html` recreates the player with the plugin's exact button style.
   - MediaGrab uses the app's own `assets/preview.png`.
2. Each screenshot was placed in a browser/app window on a tinted background with `cover.html`
   (`cover.html?img=<file>&accent=<hex>&url=<label>` or `&app=<title>`), captured at 1600×1000.
3. Covers were resized to 1200×750 JPG (quality 82).

To add a project image: capture a screenshot, render it through `cover.html`, save it as `public/projects/<id>.jpg`,
and set `image: img('<id>')` on the project in `src/data.ts`.
