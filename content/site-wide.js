/* =============================================================================
   site-wide.js  —  things that appear on EVERY page
   =============================================================================

   This file holds the site name, the top menu, and the footer. Whatever you
   change here shows up on all pages (Home, Projects, CV, News).

   The page-specific text lives in the other files in this folder:
     • page-home.js      → the landing page (hero + about + the three boxes)
     • page-projects.js  → the Projects & Writing page
     • page-cv.js        → the CV / Lebenslauf page
     • page-news.js      → the News & Notes page

   QUICK RULES
   -----------
   • Text goes between "quotes". Keep the quotes.
   • Separate items in a list with commas.
   • To remove an item from a list, delete the whole { ... } block (and the comma).
   • To add an item, copy an existing { ... } block and edit it.
   • After editing, save the file and refresh the browser to see changes.

   TWO LANGUAGES (German / English)
   --------------------------------
   This site has a DE / EN switch in the top menu. There are two kinds of text:
     • A plain "string" shows the SAME in both languages. Use this for anything
       that doesn't need translating (names, dates, a post written in one language).
     • A pair { de: "deutsch", en: "english" } switches with the language button.
       If you fill in only one side, the other language falls back to it (so it is
       never blank). Turn any string into a pair by writing { de: "…", en: "…" }.
   Only the "fixed" framing (menu, headings, CV, intros) is translated below; the
   news items and projects are left as plain strings on purpose.

   If the page ever goes blank after an edit, you very likely removed a comma or a
   quote. Press F12 in the browser, open the "Console" tab — it will point to the
   line with the mistake. Undo your last change and try again.
   ============================================================================= */

window.SITE = window.SITE || {};

/* --- Basic site info (browser tab title, author, accent colour) ----------- */
window.SITE.meta = {
  siteTitle: {                                  // shows in the browser tab
    en: "Maximilian Karge — Cognitive & Social Science",
    de: "Maximilian Karge — Kognitions- & Sozialwissenschaft",
  },
  authorName: "Maximilian Karge",

  // --- Languages -----------------------------------------------------------
  // Which language a first-time visitor sees (before they touch the DE/EN
  // button), and the buttons shown in the menu. To run a single-language site,
  // remove one entry from "languages" and the switch disappears.
  defaultLang: "en",
  languages: [
    { code: "en", label: "EN" },
    { code: "de", label: "DE" },
  ],
  // Accent colour used for links, buttons and highlights. Any CSS colour works
  // (e.g. "#9a6b4f", "darkslateblue", "rgb(40,80,120)").
  accentColor: "#9A7B4F",   // bronze
  // Background image for the LOWER half of the site (the static pattern behind the
  // boxes and footer). Like hero.background is the image at the top, this is the
  // image at the bottom. Drop a file in assets/images/ and write its path here.
  backdrop: "assets/images/blue-bronze-woven-soft.svg",
};

/* --- Top navigation menu (same on every page) ----------------------------- */
// label = what the visitor sees; href = which page it opens.
// Keep the four pages below, or rename the labels. Do not invent new href
// values unless a matching .html file exists.
window.SITE.nav = [
  { label: { en: "Home",     de: "Start" },        href: "index.html" },
  { label: { en: "News",     de: "Aktuelles" },    href: "news.html" },
  { label: { en: "Projects", de: "Projekte" },     href: "writing.html" },
  { label: { en: "CV",       de: "Lebenslauf" },   href: "cv.html" },
];

/* --- FOOTER: appears at the bottom of every page -------------------------- */
window.SITE.footer = {
  email: "maximilian.karge@kulturpassage.de",   // shown as a mailto link; "" to hide
  // Extra links (e.g. ORCID, Google Scholar, Bluesky). Delete or add freely.
  links: [
    { label: "ORCID",          href: "https://orcid.org/0009-0006-9527-2966" },
    { label: "Google Scholar", href: "https://scholar.google.com/" },
  ],
  // Same in both languages (a plain string shows identically in DE and EN).
  note: "© 2026 Maximilian Karge. Website design by Josefine Zerbe.",
};
