# Catherine Danielle — Portfolio

Personal portfolio site. Built with React and Vite, no UI framework — the design
follows Apple's Human Interface Guidelines (system typography, Apple system
colors, Apple Intelligence gradient on display type).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Structure

```
src/
  data/site.js          all page content — edit here, not in components
  hooks/useReveal.js    scroll-reveal hook (respects prefers-reduced-motion)
  components/
    Section.jsx         shared section shell (label + title + children)
    CodeWindow.jsx      Xcode-style window chrome
    ProjectCard.jsx     one project
    Placeholder.jsx     screenshot slot — replace with <img> when ready
    LinkSlot.jsx        renders a real link, or an "add link" placeholder
    ...
  index.css             design tokens + all styles
```

## Filling it in

**Content** — everything lives in `src/data/site.js`. Change text there and the
components pick it up.

**Project links** — set `links.repo` / `links.demo` in `src/data/site.js`. An
empty string renders a dashed "add link" placeholder; a URL renders a real link.

**Screenshots** — drop images in `public/` and swap the `<Placeholder />` in
`ProjectCard.jsx` for:

```jsx
<img src="/shots/ar-robotics.png" alt="AR robotics app" className="shot" />
```

**Colors** — every color is a CSS custom property at the top of `src/index.css`.
The display gradient is one line:

```css
--grad: linear-gradient(96deg, #3E7BFA 0%, #7B4DEC 38%, #B843E8 68%, #E93BC8 100%);
```

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. `npm install --save-dev gh-pages`
3. Add to `package.json`:
   ```json
   "homepage": "https://<username>.github.io/<repo>",
   "scripts": { "deploy": "npm run build && gh-pages -d dist" }
   ```
4. `npm run deploy`, then enable Pages on the `gh-pages` branch.

`vite.config.js` already sets `base: './'` so relative asset paths work on Pages.

## Note on typography

The page uses the Apple system font stack (`-apple-system`, SF Pro). On Apple
devices it renders in real San Francisco; elsewhere it falls back to
Helvetica/Arial. That is deliberate.

---

## Photo, CV, and screenshots

- **Photo** — `public/photo.jpg`. Replace the file to change it; the path is set
  in `profile.photo` in `src/data/site.js`. If the file is missing the hero
  shows a labelled placeholder instead of a broken image.
- **CVs** — both PDFs live in `public/` and are listed in `profile.cvs` in
  `src/data/site.js`. The **first entry** is the hero's Download CV button;
  every entry is listed under Contact. Reorder the array to change which one
  leads. An empty array hides both.
- **Screenshots** — drop the file in `public/shots/`, then set `image` on that
  project in `src/data/site.js`. No JSX to edit.

  ```js
  image: '/shots/arsemble.png',
  imageFit: 'cover',   // or 'contain'
  ```

  **Frame size:** 992 x 496 CSS px, ratio 2:1. Export at **1984 x 992** (2x) so
  it stays sharp on retina displays. PNG for UI screenshots, JPG for photos.

  `cover` fills the frame and crops the overflow — right for wide shots and for
  phone screenshots you have composed side by side on a background.
  `contain` fits the whole image inside the frame — right for a single tall
  phone screenshot or a diagram you do not want cropped.

## Animation

Three hooks in `src/hooks/`:

- `useReveal(delay)` — one-shot fade-and-rise as an element enters view.
  Pass a delay to stagger a row.
- `useScrolled(offset)` — drives the nav going from transparent to blurred.
- `useScrollScale({from, to})` — scroll-linked scale on the hero portrait,
  rAF-throttled.

All three return static values under `prefers-reduced-motion: reduce`, and the
CSS collapses every transition in that mode too.

## Note

`node_modules` here is installed for macOS (darwin-arm64). Run `npm install`
again if you ever move this project to another platform.

## Routing

Each project has its own page at `#/project/<id>` — the ids are the `id` fields
in `src/data/site.js`. `src/hooks/useHashRoute.js` is a ~30-line hash router;
`App.jsx` switches between `<Home />` and `<ProjectDetail />`.

**Why hash routing and not the History API.** GitHub Pages serves static files
and cannot rewrite `/project/taleme` back to `index.html`, so a refresh or a
shared deep link would 404. A hash never reaches the server, so every URL works
with no base path and no `404.html` trick. If you later host on Netlify or
Vercel (which do rewrites), swapping in `react-router-dom` with `BrowserRouter`
is a small change — the route shapes already match.

Because the hash is the route, in-page section links go through
`goToSection(id)` from the same file rather than plain `#section` anchors. It
navigates home first if you are on a project page, then scrolls.
