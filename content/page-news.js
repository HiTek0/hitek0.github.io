/* =============================================================================
   page-news.js  —  the NEWS & NOTES page (news.html)
   =============================================================================

   Dated cards — great for exhibitions you've visited, links, and short updates.
   Each entry is one { ... } block.

   TO ADD A NEWS ITEM:  copy one { ... } block below, paste it at the TOP of the
                        list (newest first), and edit the text.
   TO REMOVE ONE:       delete its whole { ... } block (including the trailing comma).
   Keep the quotes and the commas. Set image or link to "" if you don't have one.

   TWO LANGUAGES: only the page heading + intro below are translated as
   { de, en } pairs. The news items are left as plain strings on purpose —
   each shows the same in both languages (write each one in whatever language
   you like). See content/site-wide.js for the full note.
   ============================================================================= */

window.SITE = window.SITE || {};

window.SITE.news = {
  heading: { en: "News & Notes", de: "Aktuelles & Notizen" },
  // Image shown at the top of this page (same picture as the News card on the home
  // page). Set to "" to hide.
  headerImage: "assets/images/news.jpg",
  intro: {
    en: "Exhibitions I've visited, things I've read, and short updates.",
    de: "Besuchte Ausstellungen, Gelesenes und kurze Notizen.",
  },
  items: [
    {
      date: "2026-05",
      title: "Exhibition: Light and Time",
      body: "Notes from a quietly extraordinary show on perception and duration at the city gallery.",
      image: "",   // optional per-card image; "" to hide
      link: "https://example.com/exhibition",
      linkText: "Exhibition page",
    },
    {
      date: "2026-03",
      title: "Reading: Murdoch on attention",
      body: "Returning to Iris Murdoch's idea that love is the extremely difficult realisation that something other than oneself is real.",
      image: "",
      link: "https://example.com/murdoch",
      linkText: "The text",
    },
  ],
};
