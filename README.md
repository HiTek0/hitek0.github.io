# Personal Academic Website — Template

A clean, scroll-driven personal website for academics and writers: a full-screen
landing page, plus **Writing & Publications**, **CV**, and **News & Notes** pages.
The layout is inspired by large festival sites (full-screen sections, a sticky menu
bar); the content is yours.

**All your text lives in the [`content/`](content/) folder — one small file per page —
and your pictures go into [`assets/images/`](assets/images/).** You never touch the
HTML, CSS, or other JavaScript. It is plain HTML/CSS/JS: no build step, no installation,
no dependencies.

Each page has its own file, so you can work on one part at a time:

| To change… | Edit this file |
|---|---|
| Your name, the top menu, the footer (shows on every page) | [`content/site-wide.js`](content/site-wide.js) |
| The landing page (hero banner, About text, the three boxes) | [`content/page-home.js`](content/page-home.js) |
| The **Projects & Writing** page | [`content/page-projects.js`](content/page-projects.js) |
| The **CV / Lebenslauf** page | [`content/page-cv.js`](content/page-cv.js) |
| The **News & Notes** page | [`content/page-news.js`](content/page-news.js) |

> _Live demo:_ `https://YOUR-USERNAME.github.io/YOUR-REPO/` _(fill this in once you've published)._

---

## 1. Get your own copy

You do **not** need to know Git. Pick one option on the GitHub page of this project:

- **Recommended — "Use this template":** click the green **Use this template** button →
  **Create a new repository**. Give it a name, keep it **Public**, click **Create
  repository**. You now have your own independent copy.
- **Alternative — Fork:** click **Fork**. (This also works, but keeps a visible link to
  the original project.)

> GitHub Pages hosting is **free for public repositories**. Private repositories need a
> paid GitHub plan, so keep your repo **Public**.

---

## 2. Edit your content

Open the file for the page you want to change (see the table above) and edit the text
between the quotes. Two ways:

- **In the browser (easiest):** open the file (e.g. `content/page-cv.js`) on your GitHub
  repo page, click the **pencil icon** (✏️ Edit), make changes, then **Commit changes**.
- **On your computer:** see *Preview locally* below.

**Adding pictures:**
1. Put your image files in the **`assets/images/`** folder (on GitHub: open the folder →
   **Add file → Upload files**).
2. In the matching file in `content/`, set the field to the file's path, e.g.
   `background: "assets/images/hero.jpg"`.

**Two rules that prevent 99% of problems:**
- Keep image file names **all lower-case, no spaces** (e.g. `hero.jpg`, not `Hero Photo.JPG`).
  Names are **case-sensitive** once the site is live, so `Hero.JPG` ≠ `hero.jpg`.
- Don't delete the quotes or the commas. To hide something, set it to `""`.

> Only edit the files in `content/` and `assets/images/`. Leave the `.html`, `.css`,
> and `assets/js/` files alone — they make everything work.

---

## 2b. Add a News item, a Project, or a CV entry

Every list works the same way: each item is one block wrapped in `{ … }`. **To add an
item, copy a block that's already there, paste a copy right below it, and change the
text between the quotes.** Keep the comma at the end of each block.

**A News item** — in `content/page-news.js`, copy one block in the list and edit it:
```js
{
  date: "2026-06",                       // year-month; newest items go at the TOP
  title: "Your headline here",
  body: "A sentence or two about it.",
  image: "",                             // "assets/images/news-2.svg", or "" for none
  link: "https://example.com",           // "" for no link button
  linkText: "Read more",
},
```

**A Project** — in `content/page-projects.js`:
```js
{
  title: "Your project or article title",
  date: "2026",
  venue: "Where it appeared",            // or "" to hide
  blurb: "One or two sentences about it.",
  href: "https://example.com/link",      // "" for no link button
  linkText: "Read the article",
},
```

**A CV entry** — in `content/page-cv.js`, inside the section you want (e.g. Berufserfahrung):
```js
{ period: "2026 – 2027", title: "Role or degree", place: "Employer or university", detail: "Optional extra line; set to \"\" to hide." },
```
To add a whole **new CV section**, copy a full `{ heading: "…", entries: [ … ] }` block.

> **To remove** any item, delete its whole `{ … }` block, including the comma after it.
> If the page goes blank, you probably deleted a quote or a comma — see Troubleshooting.

---

## 3. Preview locally (optional)

You can see the site on your own computer before publishing:

- **Easiest:** double-click `index.html` — it opens in your browser.
- **Recommended (VS Code):** install the **Live Server** extension, then right-click
  `index.html` → **Open with Live Server**. The page reloads automatically every time you
  save — great while editing.
- **Closest to the live site:** in the project folder run `python3 -m http.server 8000`
  (Python comes with macOS/Linux), then open `http://localhost:8000`.

---

## 4. Publish on GitHub Pages (free)

1. On your repo, go to **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Pick branch **`main`** and folder **`/ (root)`**, then **Save**.
4. Wait ~1 minute, then visit **`https://YOUR-USERNAME.github.io/YOUR-REPO/`**.

That's it — your site is live. Every time you edit a file in `content/` and commit, the site
updates automatically within a minute.

---

## 5. Optional: custom domain

If you own a domain, add it under **Settings → Pages → Custom domain** and follow the
DNS instructions GitHub shows you.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| **An image doesn't show** | Check the filename in the `content/` file matches the file in `assets/images/` **exactly**, including upper/lower case. |
| **The page is blank** | You probably removed a quote or comma in the `content/` file you edited. In the browser press **F12 → Console** to see which line. Undo your last edit. |
| **Live site didn't update** | Wait a minute, then hard-refresh (**Cmd/Ctrl + Shift + R**). |
| **404 after enabling Pages** | Double-check Settings → Pages is set to branch `main`, folder `/ (root)`. |

---

## What's in here (for the curious)

```
content/            ← the files you edit (all text, links, image names)
  site-wide.js        name, top menu, footer (every page)
  page-home.js        landing page (hero + about + the three boxes)
  page-projects.js    Projects & Writing page
  page-cv.js          CV / Lebenslauf page
  page-news.js        News & Notes page
index.html          landing page (hero + about + section links)
writing.html        Projects & Writing
cv.html             Curriculum Vitae
news.html           News & Notes (exhibitions, links, updates)
assets/             your CV PDF and other downloads
assets/css/         styling (colours come from content/site-wide.js)
assets/js/          the script that fills the pages from the content/ files
assets/images/      your pictures (placeholders included)
```

License: see [LICENSE](LICENSE). Use it freely for your own site.
