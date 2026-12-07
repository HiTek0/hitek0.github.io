/* =============================================================================
   page-home.js  —  the LANDING PAGE (index.html)
   =============================================================================

   This file controls the full-screen opening banner ("hero"), the short "About"
   text that appears as you scroll, and the three clickable boxes near the bottom.

   QUICK RULES
   -----------
   • Text goes between "quotes". Keep the quotes.
   • To hide something, set it to "" (empty quotes).
   • Image names must EXACTLY match a file in assets/images/ (lower-case, no spaces).
   • After editing, save the file and refresh the browser to see changes.

   TWO LANGUAGES: a plain "string" shows the same in DE and EN; a pair
   { de: "deutsch", en: "english" } switches with the menu's language button.
   (See content/site-wide.js for the full note.)
   ============================================================================= */

window.SITE = window.SITE || {};

/* --- HERO: the full-screen opening banner on the landing page ------------- */
window.SITE.hero = {
  title: { en: "Technoscience & The Body", de: "Technowissenschaft & der Körper" }, // big headline
  name: "Maximilian Karge",                      // your name (the tagline) — same in both languages
  subtitle: { en: "Cognitive & Social Scientist", de: "Kognitions- & Sozialwissenschaftler" },
  // Rotating quotes under the name: they fade from one to the next every few seconds,
  // looping. Each has a "text" (plain string OR { de, en } pair) and an "author".
  // Add or remove { ... } blocks freely; with a single quote it just stays still.
  quotes: [
    {
      text: {
        en: "“Our machines are disturbingly lively, and we ourselves frighteningly inert.”",
        de: "„Unsere Maschinen sind beunruhigend lebendig, und wir selbst erschreckend träge.“",
      },
      author: "Donna J. Haraway",
    },
    {
      text: {
        en: "“The world is not what I think, but what I live through.”",
        de: "„Die Welt ist nicht das, was ich denke, sondern das, was ich durchlebe.“",
      },
      author: "Maurice Merleau-Ponty",
    },
    {
      text: {
        en: "“Never believe that a smooth space will suffice to save us.”",
        de: "„Glaube niemals, dass ein glatter Raum genügen wird, um uns zu retten.“",
      },
      author: "Gilles Deleuze & Félix Guattari",
    },
  ],
  background: "assets/images/landingpage.jpg",   // full-screen background image
};

/* --- PROFILE / ABOUT: appears as you scroll past the hero ----------------- */
window.SITE.profile = {
  heading: { en: "About", de: "Über mich" },
  // Each item in this list becomes its own paragraph. Each may be a plain string
  // (same in both languages) or a { de, en } pair (switches with the language button).
  body: [
    {
      en: "Hi, I'm Maximilian Karge.",
      de: "Hi, Ich bin Maximilian Karge.",
    },
    {
      en: "I completed my Bachelor's degree in Cognitive Science at the University of Osnabrück, where I discovered my passion for ethics and philosophy, particularly the philosophy of technology and the philosophy of mind. I then went on to complete two Master's degrees at the University of Vienna: one in Cognitive Science and one in Science and Technology Studies (STS). During this time, I deepened my core interest in the philosophical and ethical questions raised by contemporary technological developments.",
      de: "Meinen Bachelor habe ich an der Universität Osnabrück in den Kognitionswissenschaften abgeschlossen. Hier habe ich meine Leidenschaft für die Ethik und Philosophie, insbesondere in den Bereichen der Technologie, sowie der Geistesphilosophie entdeckt. Nach meinem Bachelor habe ich an der Universität Wien zwei Master abgeschlossen, einen ebenfalls in den Kognitionswissenschaften und einen in der Wissenschafts- und Technikforschung (STS). Mein hauptsächliches Interesse an philosophisch-ethischen Fragen im Bezug zu zeitgenössischen technologischen Entwicklungen habe ich hier vertieft.",
    },
    {
      en: "My work focuses on how technology shapes individual experience, its role in broader societal transformations, and the interplay between these two levels.",
      de: "Meine Arbeit konzentriert sich dabei darauf, wie Technologie das individuelle Erleben prägt, welche Rolle sie in größeren gesellschaftlichen Transformationen spielt und wie diese beiden Ebenen zusammenwirken.",
    },
    {
      en: "Thematic focus: digital transformation, human–technology interaction, society & technology, and the philosophy of mind and technology.",
      de: "Thematische Schwerpunkte: digitale Transformation, Mensch-Technologie-Interaktion, Gesellschaft & Technologie sowie Geistes- und Technikphilosophie.",
    },
  ],
  photo: "assets/images/portrait.png",           // your portrait; set to "" to hide
};

/* --- OVERVIEW: the three boxes on the landing page that link onward ------- */
// Each becomes a clickable card (image + title + text below).
window.SITE.overview = [
  {
    title: { en: "News", de: "Aktuelles" },
    text: { en: "Exhibitions, links, and recent thoughts.", de: "Ausstellungen, Links und aktuelle Gedanken." },
    image: "assets/images/news_bluebronze.jpg",
    href: "news.html",
  },
  {
    title: { en: "Projects", de: "Projekte" },
    text: { en: "Essays, articles, and published work.", de: "Essays, Artikel und veröffentlichte Arbeiten." },
    image: "assets/images/projects_bluebronze.jpg",
    href: "writing.html",
  },
  {
    title: { en: "CV", de: "Lebenslauf" },
    text: { en: "Education and experience.", de: "Ausbildung und Erfahrung." },
    image: "assets/images/cv_bluebronze.jpg",
    href: "cv.html",
  },
];
