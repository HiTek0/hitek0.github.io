# CLAUDE.md — orientation + build overview for Claude working in this repo

This file is the persistent overview. Read it first; it captures everything built so far
so a fresh chat can continue fine-tuning without the original conversation.

## What this project is
A **reusable static personal-academic-website template**, visually inspired by full-screen,
scroll-driven festival sites (fusion-festival.de): a sticky nav bar, a full-screen hero with
a staged scroll, and a feature-card section. Content is academic/personal — a person seeking
a PhD in philosophy, also showcasing writing, publications, and documented art exhibitions.

Built to be **handed off**: the author (not the end user) builds + tests it, marks the GitHub
repo as a **Template repository**, then a second person clicks **"Use this template"**, edits
the per-page files in `content/` + drops in images, and hosts it free on their own **public** GitHub
Pages. `README.md` is written for that non-technical recipient.

## ⚠️ Non-negotiable write boundary
**Only ever create, edit, or delete files inside this `website_template/` folder.**
Everywhere else on this machine is **read-only** — read for reference, but never write, move,
or delete outside this folder. No exceptions. (Verification scratch like screenshots may go
in `/tmp`, which is fine — it is not user content.)

## Architecture (where things live)
- **`content/`** — the editable content, split into one file per page so each can be worked
  on independently (non-coder ask). Each file starts with `window.SITE = window.SITE || {}`
  then assigns its slice. Heavily commented. Files:
  - `site-wide.js` → `meta`, `nav`, `footer` (loaded on every page)
  - `page-home.js` → `hero`, `profile`, `overview`
  - `page-projects.js` → `writing`
  - `page-cv.js` → `cv` (incl. `intro` paragraph + `cvPdf` download)
  - `page-news.js` → `news`
  Each `*.html` page loads **`site-wide.js` + its own page file** (in that order) before
  `render.js`. The old single `content.js` is gone — don't reintroduce it; add new content
  to the matching `content/` file (or a new `page-*.js` + its `<script>` tags for a new page).
- **`assets/js/render.js`** — reads `window.SITE` (assembled by the content scripts) and
  builds each page's DOM. Pages are detected by the presence of mount elements (`#hero`,
  `#cv-body`, …); each render function no-ops if its mount isn't present. Also injects Google
  Fonts and sets `--accent` from `meta.accentColor`. The CV head takes `cv.intro` as its
  subtitle and the `cvPdf` download button renders **after** the sections.
- **`assets/css/styles.css`** — all styling, driven by CSS custom properties at the top.
- **`*.html`** — thin shells: empty mount `<div>`s + `<script src="content/site-wide.js">`
  + `<script src="content/page-*.js">` then `<script src="assets/js/render.js">` (order
  matters: content before render).
- **`assets/images/`** — pictures. Only files the site uses are kept (9: hero
  `landingpage.jpg`, `portrait.png`, the 3 `*_bluebronze.jpg` boxes, the 3 page banners
  `news/projects/cv.jpg`, and the `blue-bronze-woven-soft.svg` backdrop). Unused variants
  and the template placeholder SVGs were removed (still in git history if needed).

Pages: `index.html` (landing), `writing.html` (Projects & Writing), `cv.html`, `news.html`.
Nav labels (from content/site-wide.js): Home · Projects(→writing.html) · CV · News.

## Landing page — the staged scroll (the heart of the design)
Structure in `index.html`:
```
.hero-stack
   .hero            position:sticky, 100vh, z-index 0   (pinned while the panel rises over it)
      .hero__bg     absolute image layer; background-position panned by JS (NO zoom)
      .hero__inner  title + name + subtitle + quote      (hidden until scrolled; then STAYS)
      .hero__scroll arrow-only cue
   .reveal-gap      45vh transparent spacer (scroll room so text shows BEFORE the panel rises)
   .intro           translucent green panel, rises over the hero (the "overlay")
.boxes              3 clickable cards (News / Projects / CV) — `overview` in content/page-home.js
footer
```
Scroll sequence (all in `render.js` → `renderHero().update()` + CSS):
1. **Top (scrollY 0):** willow image only — no text, no shadow.
2. **Scroll cue:** the down-**arrow** (no "SCROLL" word) fades in ONLY after the page has
   been open **10s** (`setTimeout(…,10000)`), and only while near the top (`y < 60`).
3. **Small scroll (`y > 60`):** title/name/quote fade in and **stay** (they do NOT fade out).
4. **Pan, not zoom:** `hero__bg` `background-position-y` goes **15% → 85%** over ~1.4 screens,
   panning down the tall willow (canopy → trunk). Driven by JS, not transform-scale.
5. **Panel rise:** `.intro` (translucent, `--intro-bg` alpha 0.82) scrolls up over the pinned
   hero, so the **willow shows through it**. It has a thick bright green-yellow top line
   (`border-top: 3px solid var(--hairline)`) and an upward `box-shadow`.
6. **Text wipe (key detail):** as the panel rises, the hero text is **clipped at the panel's
   top edge** via `clip-path: inset(0 0 Npx 0)` computed each scroll from
   `intro.getBoundingClientRect().top`. Result: text is visible ABOVE the line and gone
   BELOW it — only the willow shows through the translucent panel, never a text ghost.
7. Nav turns **solid** (white, dark text) once `.boxes` reaches the top; transparent (white
   text) over the hero/panel. Inner pages are always solid.

## Static backdrop image (lower half of the site)
Below the hero/intro, the page sits on a **pinned background image** that does NOT move
while you scroll — only the three boxes and the footer scroll over it.
- **Asset:** `assets/images/blue-bronze-woven-soft.svg` (a full-bleed *cover* image; was `bottom.jpg` earlier). It is **set from
  content** via `meta.backdrop` in `content/site-wide.js`, which `render.js` applies as
  the `--backdrop` CSS custom property (mirroring how `hero.background` sets the top
  image). `styles.css` has a matching `--backdrop` fallback + `--backdrop-base` (the navy
  `#16273a` shown behind the image so edges don't flash). Change the image in
  `content/site-wide.js`, not the CSS.
- **Mechanism:** a single `<div class="site-backdrop">` (first child of `<body>` in
  `index.html`) styled `position: fixed; inset: 0; z-index: -1`. `position:fixed` pins on
  **all devices** including iOS (unlike `background-attachment: fixed`, which iOS ignores).
  The opaque hero and the translucent intro (over the sticky hero) cover it up top, so it
  only appears once the intro ends, behind the **transparent** `.boxes` and (landing) footer.
- **Boxes text** is white; the box-title underline uses `--hairline` (light bronze)
  for contrast on the dark backdrop.
- **Footer:** on the landing page it's transparent and shares the one `.site-backdrop`
  (continuous static surface with the boxes). On inner pages it carries the same backdrop
  image (`var(--backdrop)`) with `background-attachment: fixed` (desktop pin, graceful
  mobile scroll).
- **Mobile plan-B:** kept pinned on phones by default; a commented block in the
  `@media (max-width: 760px)` section of `styles.css` reverts it to a normal scrolling
  background if a real device janks.

## Languages (DE / EN switch)
A client-side language toggle lives in the nav (top-right). It is deliberately
lightweight and keeps the no-build / `file://` constraints.
- **One helper does it all:** `t(v)` in `render.js`. A **plain string** is returned
  unchanged → shows the SAME in both languages (this is how "free" content works).
  A `{ de:"…", en:"…" }` object returns the current language, falling back to the
  other side if one is empty (a half-translated page never blanks out). Every text
  value rendered goes through `t()`.
- **What's translated (the fixed framing):** `meta.siteTitle`, `nav[].label`,
  `footer.note` (site-wide.js); hero/profile/overview (page-home.js); the whole CV
  except dates + English paper titles (page-cv.js); the heading + intro of the
  Projects and News pages. **Left as plain strings on purpose:** the `writing.items`
  and `news.items` (blog/news posts) — written once in any language, shown identically.
- **Config:** `meta.defaultLang` (first-visit language; currently `"en"`) and
  `meta.languages` (`[{code,label}]`) in `content/site-wide.js`. Remove a language
  from that array and the switch disappears (single-language site).
- **Mechanism:** the choice is stored in `localStorage["site-lang"]`; clicking a
  language button saves it and `location.reload()`s so every page picks it up.
  `render.js` sets `document.documentElement.lang`. Switch is same-URL, so crawlers
  index only the default language — fine here; a `/de/` + `/en/` split with `hreflang`
  is the upgrade path if real bilingual SEO is ever wanted.
- **Nav markup:** brand on the left; a `.nav__right` wrapper holds the page links,
  the `.nav__lang` switch, and the hamburger (CSS groups them right + keeps the
  switch visible on mobile).

## Theme (current)
- **Colour: blue/grey with a bronze accent.** Set via tokens at top of `styles.css` and
  `meta.accentColor` in `content/site-wide.js` (`#9A7B4F` bronze). Key tokens: `--accent`
  (bronze), `--bg #eef1f4` (light cool-grey page), `--ink #1f2a35` (slate text),
  `--intro-bg rgba(22,39,58,0.80)` (translucent navy overlay), `--footer-bg #16273a`
  (navy), `--hairline #c2a06a` (light-bronze line), `--backdrop-base #16273a`.
- **Fonts: fusion-style stencil.** `--display: "Saira Stencil One"` for headings, nav brand,
  box titles (uppercase + letter-spacing); `--sans: "Saira"` for body. Loaded from Google
  Fonts by `render.js` (needs internet; falls back gracefully offline / on `file://`).

## Hero image workflow (important: no WebP encoder on this machine)
- The hero photo is `assets/images/landingpage.jpg`, a **center-cropped 4:5 portrait
  (currently 3000×3750, ~1.9 MB — could be shrunk with `sips`)** — the tall crop is what gives the big downward pan.
- This machine has **no WebP encoder** (no `cwebp`, no Pillow, `ffmpeg` lacks `libwebp`).
  Use **`sips`** (built-in) for res/crop/recompress, e.g.:
  - resize: `sips --resampleWidth 2000 -s format jpeg -s formatOptions 70 in.jpg --out out.jpg`
  - center-crop to H×W: `sips -c 1500 1200 in.jpg --out out.jpg`
  JPEG is fine everywhere; the size/dimension reduction is the real win. To do WebP you'd
  first `brew install webp` (ask the user before installing anything).

## Conventions (keep intact)
- **Plain HTML/CSS/JS — no build step, no deps, no framework.** Don't add a bundler/npm.
- **Must work when `index.html` is opened from disk (`file://`)** → content stays a
  `<script>` global, NOT `fetch()`ed JSON. Don't convert it.
- **Filenames lower-case, no spaces** (GitHub Pages/Linux is case-sensitive); `content/`
  references must match exactly.
- **Broadly-supported CSS/JS only** (flexbox, grid, clip-path, vanilla JS). Responsive by
  design — keep the viewport meta, fluid units, and mobile hamburger working.

## Local preview & how to verify changes
- **Preview:** VS Code **Live Server** → right-click `index.html` → *Open with Live Server*
  (auto-reload). Or `python3 -m http.server 8000`. Fonts need internet.
- **Headless verification gotcha:** headless Chrome CLI **cannot scroll** (no `--screenshot`
  scroll, hash anchors ignored, `vh` scales with window so full-page capture won't show the
  scrolled states). To screenshot scrolled states, drive Chrome over the **DevTools Protocol**:
  launch `--headless=new --remote-debugging-port=PORT --user-data-dir=/tmp/...`, open a
  websocket to the page target (a raw-socket client works; `websocket-client` isn't installed),
  then `Page.navigate` → `Runtime.evaluate "window.scrollTo(0,Y)"` → `Page.captureScreenshot`.
  This is how the staged scroll was validated. Also check for JS errors via
  `--enable-logging=stderr --dump-dom` and grep for `uncaught|referenceerror|typeerror`.

## Fine-tuning knobs (quick reference)
| Want to change | Where |
|---|---|
| Accent (bronze) / any text | `content/` files: `site-wide.js` (`meta.accentColor`, `meta.backdrop`, `nav`, `footer`), `page-home.js` (`hero`, `profile`, `overview`), `page-projects.js` (`writing`), `page-cv.js` (`cv`), `page-news.js` (`news`) |
| Overlay transparency | `styles.css` `--intro-bg` (last alpha number) |
| Hairline (bronze) line colour/thickness | `styles.css` `--hairline` + `.intro { border-top: 3px … }` |
| Pan amount/speed | `render.js` `update()`: `15 + p * 70` (start %, travel) and `vh * 1.4` (distance) |
| When hero text appears | `render.js` `update()`: `y > 60` |
| Scroll-arrow delay | `render.js` `setTimeout(…, 10000)` |
| Image-phase length before panel rises | `styles.css` `.reveal-gap { height: 45vh }` |
| Fonts | `styles.css` `--display`/`--sans` + Google Fonts URL in `render.js` |
| Hero photo | replace `assets/images/landingpage.jpg` (keep tall ~4:5 for the pan); update `content/page-home.js` `hero.background` if renamed |
| Lower-section backdrop | set `meta.backdrop` in `content/site-wide.js` (full-bleed cover image, currently `assets/images/blue-bronze-woven-soft.svg`) |
| Backdrop pin vs scroll | `styles.css` `.site-backdrop` + the plan-B block in `@media (max-width: 760px)` |
| Box title/text colour & underline | `styles.css` `.box`, `.box__text`, `.box__title::after` (uses `--hairline`) |

## Hosting
Public GitHub repo → **Settings → Pages → Deploy from branch → `main` / root** → live at
`https://<user>.github.io/<repo>/`. Mark repo as **Template repository** for the "Use this
template" hand-off. `.nojekyll` is present so files serve as-is.
