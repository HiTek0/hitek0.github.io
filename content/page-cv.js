/* =============================================================================
   page-cv.js  —  the CV / LEBENSLAUF page (cv.html)
   =============================================================================

   The CV is made of "sections" (e.g. Ausbildung, Berufserfahrung). Each section
   has a heading and a list of entries. Each entry is one { ... } block with:
     period  → the dates (e.g. "2021 – 2025")
     title   → the degree / role / publication title
     place   → the university / employer / venue   (set to "" to hide)
     detail  → extra line(s) underneath             (set to "" to hide)

   TO ADD AN ENTRY:    copy one { ... } block inside a section, paste it, edit it.
   TO ADD A SECTION:   copy a whole { heading: ..., entries: [...] } block.
   TO REMOVE EITHER:   delete its whole { ... } block (including the trailing comma).

   The downloadable PDF (cvPdf) and the short intro paragraph are set just below.

   TWO LANGUAGES: a plain "string" shows the same in DE and EN; a pair
   { de: "deutsch", en: "english" } switches with the menu's language button.
   Dates (period) and English paper titles are left as plain strings on purpose.
   ============================================================================= */

window.SITE = window.SITE || {};

window.SITE.cv = {
  heading: { en: "Curriculum Vitae", de: "Lebenslauf" },

  // Image shown at the top of this page (same picture as the CV card on the home
  // page). Set to "" to hide.
  headerImage: "assets/images/cv.jpg",

  // Short paragraph shown under the heading (your profile). Set to "" to hide.
  intro: [
    {
      en: "An interdisciplinary scholar in the humanities and social sciences, holding two master's degrees passed with distinction in Cognitive Science and Science-Technology-Society. Several years of experience in academic writing, literature research, and the editorial revision of scholarly texts.",
      de: "Interdisziplinär ausgebildeter Geistes- und Sozialwissenschaftler mit zwei mit Auszeichnung abgeschlossenen Masterabschlüssen in Cognitive Science und Science-Technology-Society. Mehrjährige Erfahrung in wissenschaftlichem Schreiben, Literaturrecherche und redaktioneller Bearbeitung akademischer Texte.",
    },
    {
      en: "Thematic focus: digital transformation, human–technology interaction, society & technology, and the philosophy of mind and technology.",
      de: "Thematische Schwerpunkte: digitale Transformation, Mensch-Technologie-Interaktion, Gesellschaft & Technologie sowie Geistes- und Technikphilosophie."
    },
  ],
  // Downloadable PDF, shown as a button at the BOTTOM of the page. A per-language
  // pair serves the matching CV in each language (English CV in EN, German in DE).
  // To use a single PDF for both, replace the pair with one path, e.g.
  //   cvPdf: "assets/my-cv.pdf",
  // Set cvPdf to "" to hide the download button.
  cvPdf: { en: "assets/CV_EN.pdf", de: "assets/CV_DE.pdf" },

  // Each section has a "heading" and a list of "entries".
  sections: [
    {
      heading: { en: "Education", de: "Ausbildung" },
      entries: [
        {
          period: "2021 – 2025",
          title: { en: "M.A. Science-Technology-Society (with distinction)", de: "M.A. Science-Technology-Society (mit Auszeichnung)" },
          place: { en: "University of Vienna", de: "Universität Wien" },
          detail: {
            en: "Focus: digital transformation, the societal impact of AI, science communication. Thesis: an ethnographic study of digital activism and hacking culture in Germany.",
            de: "Schwerpunkte: Digitale Transformation, gesellschaftliche Auswirkungen von KI, Wissenschaftskommunikation. Abschlussarbeit: Ethnographische Studie zu digitalem Aktivismus und Hacking-Kultur in Deutschland.",
          },
        },
        {
          period: "2021 – 2025",
          title: { en: "M.Sc. Cognitive Science (with distinction)", de: "M.Sc. Cognitive Science (mit Auszeichnung)" },
          place: { en: "University of Vienna", de: "Universität Wien" },
          detail: {
            en: "Focus: philosophy of mind and technology, phenomenology, ethics. Thesis: embodied cognition in sport and video games.",
            de: "Schwerpunkte: Geistes- und Technikphilosophie, Phänomenologie, Ethik. Abschlussarbeit: Verkörperte Kognition im Bereich Sport und Videospiel.",
          },
        },
        {
          period: "2015 – 2020",
          title: "B.Sc. Cognitive Science",
          place: { en: "Osnabrück University", de: "Universität Osnabrück" },
          detail: {
            en: "Thesis: trans- and posthumanism in light of contemporary technologies.",
            de: "Abschlussarbeit: Trans- und Posthumanismus im Lichte gegenwärtiger Technologien.",
          },
        },
      ],
    },
    {
      heading: { en: "Experience", de: "Berufserfahrung" },
      entries: [
        {
          period: { en: "since 04/2026", de: "seit 04/2026" },
          title: { en: "Online Tutoring", de: "Online-Nachhilfe" },
          place: "GoStudent.at",
          detail: {
            en: "Structured teaching and adaptive explanation, tailored to individual learning needs.",
            de: "Strukturierte Wissensvermittlung und adaptives Erklären, abgestimmt auf individuelle Lernbedürfnisse.",
          },
        },
        {
          period: "01/2026 – 03/2026",
          title: { en: "Ski and Snowboard Instructor", de: "Ski- und Snowboardlehrer" },
          place: "Vereinigte Skischule Oberwiesenthal",
          detail: {
            en: "Instruction for groups across a range of ages and skill levels.",
            de: "Unterricht für Gruppen unterschiedlicher Alters- und Kompetenzstufen.",
          },
        },
        {
          period: "07/2022 – 10/2022",
          title: { en: "Internship — Sustainable Computing Lab (SCL)", de: "Praktikum — Sustainable Computing Lab (SCL)" },
          place: { en: "WU Vienna · with Ass. Prof. Dr. Soheil Human", de: "WU Wien · bei Ass.-Prof. Dr. Soheil Human" },
          detail: {
            en: "Literature research on epistemic plurality in digital environments during times of crisis.",
            de: "Literaturrecherche zur epistemischen Pluralität in digitalen Umgebungen in Krisenzeiten.",
          },
        },
        {
          period: "10/2020 – 02/2021",
          title: { en: "Internship — 4TU Center for Ethics and Technology", de: "Praktikum — 4TU Center for Ethics and Technology" },
          place: { en: "TU Eindhoven · with Prof. Dr. Vincent C. Müller", de: "TU Eindhoven · bei Prof. Dr. Vincent C. Müller" },
          detail: {
            en: "Editorial revision and proofreading of academic texts prior to publication. Organisation and support of a lecture series on ethics in AI.",
            de: "Redaktionelle Bearbeitung und Lektorat akademischer Texte vor der Veröffentlichung. Organisation und Begleitung einer Vorlesungsreihe zur Ethik in der KI.",
          },
        },
        {
          period: "09/2020",
          title: { en: "Volunteer Work", de: "Ehrenamtliche Mitarbeit" },
          place: "Bundesverband Friedrich-Bödecker-Kreis, Leipzig",
          detail: {
            en: "Literacy-promotion projects for school classes with German as a second language.",
            de: "Literaturförderprojekte für Schulklassen mit Deutsch als Zweitsprache.",
          },
        },
        {
          period: "2013 – 2014",
          title: { en: "Federal Voluntary Service (Care)", de: "Bundesfreiwilligendienst (Pflege)" },
          place: "St. Georg Hospital Leipzig",
          detail: "",
        },
      ],
    },
    {
      heading: { en: "Publications", de: "Publikationen" },
      // Paper titles are proper names — left as plain strings (the same in both
      // languages). Only the German "Masterarbeit, …" descriptor is translated.
      entries: [
        { period: "2026", title: "A Critical Reading of the CrowS-Pairs benchmark", place: "Jupyter Notebook", detail: "" },
        { period: "2025", title: "‘Bringing Chaos to the Order’ — The Hackerspace as Enacting a Counter-Imaginary", place: { en: "Master's thesis, University of Vienna", de: "Masterarbeit, Universität Wien" }, detail: "" },
        { period: "2025", title: "Play and Skillful Coping — Shared Experiences in Contemporary Sports and Video Games", place: { en: "Master's thesis, University of Vienna", de: "Masterarbeit, Universität Wien" }, detail: "" },
        { period: "2023", title: "An Enactivist Perspective on Experience and Sense-making in Games and Beyond", place: "MEi:CogSci Conference Proceedings, Vol. 17", detail: "" },
        { period: "2022", title: "Promoting Epistemic Disagreement in Digital Spaces", place: "MEi:CogSci Conference Proceedings, Vol. 16", detail: "" },
      ],
    },
  ],
};
