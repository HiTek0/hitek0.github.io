/* =============================================================================
   render.js  —  reads window.SITE (from content.js) and fills the pages.
   You do NOT need to edit this file. All content lives in content.js.
   ============================================================================= */
(function () {
  "use strict";

  var S = window.SITE;
  if (!S) {
    document.body.innerHTML =
      '<p style="padding:40px;font-family:sans-serif">' +
      'content.js did not load. Make sure &lt;script src="content.js"&gt; comes ' +
      "before render.js in the HTML.</p>";
    return;
  }

  /* ---- tiny helpers ------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function el(id) { return document.getElementById(id); }

  /* ---- language (DE / EN) ------------------------------------------------- */
  // Which languages exist + which one shows on a first visit. Both come from
  // content/site-wide.js (meta.languages / meta.defaultLang); sensible defaults
  // are used if they're missing.
  var LANGS = (S.meta && S.meta.languages) || [
    { code: "en", label: "EN" },
    { code: "de", label: "DE" },
  ];
  function currentLang() {
    var saved = "";
    try { saved = window.localStorage.getItem("site-lang") || ""; } catch (e) {}
    var def = (S.meta && S.meta.defaultLang) || (LANGS[0] && LANGS[0].code) || "en";
    var ok = LANGS.some(function (l) { return l.code === saved; });
    return ok ? saved : def;
  }
  var LANG = currentLang();
  document.documentElement.lang = LANG;
  // t() — the one helper every piece of text passes through.
  //   • plain string  → returned unchanged → shows the SAME in every language
  //                      (this is how "free" content like news/projects works).
  //   • { de:"…", en:"…" } → returns the current language, falling back to the
  //                      other language if one side is empty (a half-translated
  //                      page never breaks — it just shows the other language).
  function t(v) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      if (v[LANG] != null && v[LANG] !== "") return v[LANG];
      for (var i = 0; i < LANGS.length; i++) {
        var c = LANGS[i].code;
        if (v[c] != null && v[c] !== "") return v[c];
      }
      return "";
    }
    return v == null ? "" : v;
  }
  // Build a "Read more" style button only when there is a link.
  function linkBtn(href, text) {
    if (!href) return "";
    return '<a class="btn" href="' + esc(href) + '" target="_blank" rel="noopener">' +
      esc(text || "Open") + "</a>";
  }
  function currentPage() {
    var p = location.pathname.split("/").pop();
    return p === "" ? "index.html" : p;
  }
  // Build a tiny SVG tab-icon (favicon) from a name's initials, e.g. "MK".
  // First letter of the first word + first letter of the last word.
  function initialsFavicon(name) {
    var parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "";
    var initials = (parts[0].charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : "")).toUpperCase();
    // Canvas hugs the letters (minimal padding) so they render as large as possible;
    // a gentle vertical scale gives them a little extra height (not a full stretch).
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 66 40">' +
      '<g transform="translate(0,20) scale(1,1.2) translate(0,-20)">' +
      '<text x="51%" y="54%" text-anchor="middle" dominant-baseline="central" ' +
      'font-family="Arial, Helvetica, sans-serif" font-weight="400" font-size="42" ' +
      'letter-spacing="1.5" fill="#4d473f">' + initials + "</text></g></svg>";
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  /* ---- load fonts (stencil display + matching sans) from Google Fonts ----- */
  (function loadFonts() {
    var pre1 = document.createElement("link"); pre1.rel = "preconnect"; pre1.href = "https://fonts.googleapis.com";
    var pre2 = document.createElement("link"); pre2.rel = "preconnect"; pre2.href = "https://fonts.gstatic.com"; pre2.crossOrigin = "anonymous";
    var css = document.createElement("link"); css.rel = "stylesheet";
    css.href = "https://fonts.googleapis.com/css2?family=Saira:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Saira+Stencil+One&display=swap";
    document.head.appendChild(pre1); document.head.appendChild(pre2); document.head.appendChild(css);
  })();

  /* ---- global: title, favicon, accent colour ----------------------------- */
  if (S.meta) {
    if (S.meta.siteTitle) document.title = t(S.meta.siteTitle);
    if (S.meta.accentColor)
      document.documentElement.style.setProperty("--accent", S.meta.accentColor);
    if (S.meta.backdrop) {
      // Resolve to an absolute URL so it works regardless of which page/subfolder
      // loads it (relative url()s inside CSS variables are otherwise ambiguous).
      var backdropUrl = new URL(S.meta.backdrop, document.baseURI).href;
      document.documentElement.style.setProperty("--backdrop", "url('" + backdropUrl + "')");
    }
    // Tab icon: use meta.favicon if given, otherwise auto-draw the name's initials
    // (e.g. "Maximilian Karge" → "MK") so it tracks whatever name you set.
    var favHref = S.meta.favicon || initialsFavicon((S.meta.authorName) || (S.hero && S.hero.name) || "");
    if (favHref) {
      var link = document.querySelector('link[rel="icon"]') || document.createElement("link");
      link.rel = "icon"; link.type = S.meta.favicon ? link.type : "image/svg+xml"; link.href = favHref;
      document.head.appendChild(link);
    }
  }

  /* ---- navigation bar (every page) --------------------------------------- */
  function renderNav() {
    var nav = el("nav");
    if (!nav) return;
    var here = currentPage();
    var brand = (S.meta && S.meta.authorName) || "";
    var links = (S.nav || []).map(function (n) {
      var active = n.href === here ? " active" : "";
      return '<li><a class="' + active.trim() + '" href="' + esc(n.href) + '">' +
        esc(t(n.label)) + "</a></li>";
    }).join("");

    // Language switcher (DE / EN). Only shown when more than one language exists.
    // Sits top-right of the nav and stays visible on mobile (not in the menu).
    var langSwitch = "";
    if (LANGS.length > 1) {
      var btns = LANGS.map(function (l) {
        var on = l.code === LANG ? " active" : "";
        return '<button type="button" class="nav__lang-btn' + on +
          '" data-lang="' + esc(l.code) + '" aria-label="' + esc(l.label) + '"' +
          (l.code === LANG ? ' aria-current="true"' : "") + ">" + esc(l.label) + "</button>";
      }).join('<span class="nav__lang-sep" aria-hidden="true">/</span>');
      langSwitch = '<div class="nav__lang" role="group" aria-label="Language">' + btns + "</div>";
    }

    nav.innerHTML =
      '<a class="nav__brand" href="index.html">' + esc(brand) + "</a>" +
      '<div class="nav__right">' +
      '<ul class="nav__links" id="nav-links">' + links + "</ul>" +
      langSwitch +
      '<button class="nav__toggle" aria-label="Menu" aria-expanded="false">' +
      "<span></span><span></span><span></span></button>" +
      "</div>";

    // Hamburger toggle
    var toggle = nav.querySelector(".nav__toggle");
    var list = el("nav-links");
    toggle.addEventListener("click", function () {
      var open = list.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Language buttons: remember the choice and reload so every page picks it up.
    nav.querySelectorAll(".nav__lang-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var code = b.getAttribute("data-lang");
        if (code === LANG) return;
        try { window.localStorage.setItem("site-lang", code); } catch (e) {}
        location.reload();
      });
    });

    // Solid background: always on inner pages; on the landing page it turns
    // solid once the (light) boxes section reaches the top of the viewport.
    var isLanding = !!el("hero");
    var boxes = el("overview");
    function updateNav() {
      var solid = !isLanding;
      if (isLanding && boxes) solid = boxes.getBoundingClientRect().top <= 70;
      nav.classList.toggle("solid", solid);
    }
    updateNav();
    if (isLanding) window.addEventListener("scroll", updateNav, { passive: true });
  }

  /* ---- landing page: hero + profile + overview --------------------------- */
  function renderHero() {
    var host = el("hero");
    if (!host || !S.hero) return;
    var h = S.hero;
    // Rotating quotes: use h.quotes if present, else fall back to a single h.quote.
    var quotes = (h.quotes && h.quotes.length) ? h.quotes : (h.quote ? [{ text: h.quote, author: "" }] : []);
    function quoteInner(q) {
      return '<span class="hero__quote-text">' + esc(t(q.text)) + "</span>" +
        (q.author ? '<cite class="hero__quote-author">— ' + esc(q.author) + "</cite>" : "");
    }
    host.innerHTML =
      '<div class="hero__bg"></div>' +
      '<div class="hero__inner">' +
      (h.title ? '<h1 class="hero__title">' + esc(t(h.title)) + "</h1>" : "") +
      (h.name ? '<p class="hero__name">' + esc(t(h.name)) + "</p>" : "") +
      (h.subtitle ? '<p class="hero__subtitle">' + esc(t(h.subtitle)) + "</p>" : "") +
      (quotes.length ? '<blockquote class="hero__quote">' + quoteInner(quotes[0]) + "</blockquote>" : "") +
      "</div>" +
      '<div class="hero__scroll" aria-hidden="true"></div>';  // arrow only (drawn in CSS)

    var bg = host.querySelector(".hero__bg");
    var inner = host.querySelector(".hero__inner");
    var cue = host.querySelector(".hero__scroll");
    if (h.background) bg.style.backgroundImage = "url('" + h.background + "')";
    var intro = el("intro");

    // Rotate the quotes by a gentle fade: fade out → swap text → fade back in. Started
    // on the first reveal (below) so the visitor always sees the first quote first.
    var quoteEl = host.querySelector(".hero__quote");
    var quotesStarted = false, qIndex = 0;
    function startQuotes() {
      if (quotesStarted || !quoteEl || quotes.length < 2) return;
      quotesStarted = true;
      setInterval(function () {
        quoteEl.classList.add("is-fading");
        setTimeout(function () {
          qIndex = (qIndex + 1) % quotes.length;
          quoteEl.innerHTML = quoteInner(quotes[qIndex]);
          quoteEl.classList.remove("is-fading");
        }, 500);
      }, 10000);
    }

    // The scroll arrow only appears once the page has been open for 10 seconds
    // (and only while still near the top).
    var cueReady = false;
    setTimeout(function () { cueReady = true; update(); }, 10000);

    // Staged scroll feel:
    //  • scrollY 0       → image only (text hidden)
    //  • scrollY > ~60px → title/name/quote appear AND STAY (they don't fade)
    //  • the image pans down as you scroll (no zoom)
    //  • the translucent intro panel rises; we CLIP the hero text exactly at the
    //    panel's top edge, so the text shows above the line and is gone below it
    //    (only the willow image shows through the translucent panel — never the text).
    function update() {
      var y = window.scrollY;
      var vh = window.innerHeight || 800;
      inner.classList.toggle("revealed", y > 60);
      if (y > 60) startQuotes();
      if (cue) cue.classList.toggle("visible", cueReady && y < 60);
      var p = Math.min(y / (vh * 1.4), 1);                 // 0→1 over ~1.4 screens
      bg.style.backgroundPositionY = (15 + p * 70) + "%";  // 15% → 85%

      if (intro) {
        var lineY = intro.getBoundingClientRect().top;     // viewport Y of the panel's top edge
        var r = inner.getBoundingClientRect();
        var clipBottom = Math.min(Math.max(r.bottom - lineY, 0), r.height);
        inner.style.clipPath = "inset(0px 0px " + clipBottom + "px 0px)";
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function renderIntro() {
    var host = el("intro");
    if (!host || !S.profile) return;
    var p = S.profile;
    var paras = (Array.isArray(p.body) ? p.body : [p.body])
      .map(function (para) { return "<p>" + esc(t(para)).replace(/\n/g, "<br>") + "</p>"; }).join("");
    host.innerHTML =
      '<div class="intro__inner">' +
      (p.photo ? '<img class="intro__photo" src="' + esc(p.photo) +
        '" alt="' + esc((S.meta && S.meta.authorName) || "Portrait") + '">' : "") +
      (p.heading ? "<h2>" + esc(t(p.heading)) + "</h2>" : "") +
      paras +
      "</div>";
  }

  function renderOverview() {
    var host = el("overview");
    if (!host || !S.overview) return;
    host.innerHTML =
      '<div class="container"><div class="boxes__grid">' +
      S.overview.map(function (o) {
        return '<a class="box" href="' + esc(o.href) + '">' +
          (o.image ? '<img class="box__img" src="' + esc(o.image) + '" alt="' + esc(t(o.title)) + '">' : "") +
          '<div class="box__title">' + esc(t(o.title)) + "</div>" +
          (o.text ? '<p class="box__text">' + esc(t(o.text)) + "</p>" : "") +
          "</a>";
      }).join("") +
      "</div></div>";
  }

  /* ---- inner page header (shared) ---------------------------------------- */
  function renderHead(host, heading, intro, image) {
    if (!host) return;
    var h = t(heading);
    // intro may be a single string / { de, en } pair, OR an array of them
    // (each array entry becomes its own paragraph, like profile.body). A "\n"
    // inside any string becomes a line break.
    var introHtml = (Array.isArray(intro) ? intro : [intro])
      .map(t).filter(Boolean)
      .map(function (s) { return '<p class="page__intro">' + esc(s).replace(/\n/g, "<br>") + "</p>"; })
      .join("");
    host.innerHTML =
      "<h1>" + esc(h) + "</h1>" +
      (image ? '<img class="page__banner" src="' + esc(image) + '" alt="' + esc(h) + '">' : "") +
      introHtml;
  }

  /* ---- writing page ------------------------------------------------------ */
  function renderWriting() {
    var host = el("writing-list");
    if (!host || !S.writing) return;
    renderHead(el("writing-head"), S.writing.heading, S.writing.intro, S.writing.headerImage);
    host.innerHTML = (S.writing.items || []).map(function (w) {
      var meta = [w.date, w.venue].filter(Boolean).map(esc).join(" · ");
      var inner =
        (meta ? '<div class="entry__meta">' + meta + "</div>" : "") +
        "<h3>" + esc(w.title) + "</h3>" +
        (w.blurb ? "<p>" + esc(w.blurb) + "</p>" : "");
      // With a link the whole box is clickable (and highlights on hover); without
      // one it's a plain box.
      return w.href
        ? '<a class="entry" href="' + esc(w.href) + '" target="_blank" rel="noopener">' + inner + "</a>"
        : '<article class="entry">' + inner + "</article>";
    }).join("");
  }

  /* ---- CV page ----------------------------------------------------------- */
  function renderCV() {
    var host = el("cv-body");
    if (!host || !S.cv) return;
    renderHead(el("cv-head"), S.cv.heading, S.cv.intro || "", S.cv.headerImage);
    // cvPdf may be a single file ("…cv.pdf") or a per-language pair
    // ({ en: "…CV_EN.pdf", de: "…CV_DE.pdf" }) — t() picks the right one.
    var pdfHref = t(S.cv.cvPdf);
    var pdf = pdfHref ? linkBtn(pdfHref, t({ en: "Download CV (PDF)", de: "Lebenslauf herunterladen (PDF)" })) : "";
    var sections = (S.cv.sections || []).map(function (sec) {
      var entries = (sec.entries || []).map(function (e) {
        return '<div class="cv-entry">' +
          '<div class="cv-entry__period">' + esc(t(e.period)) + "</div><div>" +
          '<div class="cv-entry__title">' + esc(t(e.title)) + "</div>" +
          (e.place ? '<div class="cv-entry__place">' + esc(t(e.place)) + "</div>" : "") +
          (e.detail ? '<div class="cv-entry__detail">' + esc(t(e.detail)) + "</div>" : "") +
          "</div></div>";
      }).join("");
      return '<section class="cv-section"><h2>' + esc(t(sec.heading)) + "</h2>" + entries + "</section>";
    }).join("");
    host.innerHTML = sections + pdf;
  }

  /* ---- news page --------------------------------------------------------- */
  function renderNews() {
    var host = el("news-grid");
    if (!host || !S.news) return;
    renderHead(el("news-head"), S.news.heading, S.news.intro, S.news.headerImage);
    host.innerHTML = (S.news.items || []).map(function (n) {
      var inner =
        (n.image ? '<img class="card__img" src="' + esc(n.image) + '" alt="' + esc(n.title) + '">' : "") +
        '<div class="card__body">' +
        (n.date ? '<div class="card__date">' + esc(n.date) + "</div>" : "") +
        "<h3>" + esc(n.title) + "</h3>" +
        (n.body ? "<p>" + esc(n.body) + "</p>" : "") +
        "</div>";
      // With a link the whole card is clickable (and highlights on hover); without
      // one it's a plain card.
      return n.link
        ? '<a class="card" href="' + esc(n.link) + '" target="_blank" rel="noopener">' + inner + "</a>"
        : '<article class="card">' + inner + "</article>";
    }).join("");
  }

  /* ---- footer (every page) ----------------------------------------------- */
  function renderFooter() {
    var host = el("footer");
    if (!host || !S.footer) return;
    var f = S.footer;
    var links = (f.links || []).map(function (l) {
      return '<li><a href="' + esc(l.href) + '" target="_blank" rel="noopener">' +
        esc(l.label) + "</a></li>";
    });
    if (f.email) links.unshift('<li><a href="mailto:' + esc(f.email) + '">' + esc(f.email) + "</a></li>");
    host.innerHTML =
      '<div class="container">' +
      (links.length ? '<ul class="footer__links">' + links.join("") + "</ul>" : "") +
      (f.note ? '<div class="footer__note">' + esc(t(f.note)) + "</div>" : "") +
      "</div>";
  }

  /* ---- run everything (each function no-ops if its mount isn't present) -- */
  renderNav();
  renderHero();
  renderIntro();
  renderOverview();
  renderWriting();
  renderCV();
  renderNews();
  renderFooter();
})();
