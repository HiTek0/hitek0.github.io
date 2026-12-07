/* =============================================================================
   page-projects.js  —  the PROJECTS & WRITING page (writing.html)
   =============================================================================

   A list of essays, articles and published work. Each entry is one { ... } block.

   TO ADD A PROJECT:  copy one { ... } block below, paste it, and edit the text.
   TO REMOVE ONE:     delete its whole { ... } block (including the trailing comma).
   Keep the quotes and the commas. Set href to "" if there is no link.

   TWO LANGUAGES: only the page heading + intro below are translated as
   { de, en } pairs. The project items are left as plain strings on purpose —
   each shows the same in both languages (write each one in whatever language
   you like). See content/site-wide.js for the full note.
   ============================================================================= */

window.SITE = window.SITE || {};

window.SITE.writing = {
  heading: { en: "Projects & Writing", de: "Projekte & Texte" },
  // Image shown at the top of this page (same picture as the Projects card on the
  // home page). Set to "" to hide.
  headerImage: "assets/images/projects.jpg",
  intro: {
    en: "Selected essays, articles and published work. External links open the source.",
    de: "Ausgewählte Essays, Artikel und veröffentlichte Arbeiten. Externe Links öffnen die Quelle.",
  },
  // Publications (mirrors the CV's Publications section). To add the source link to
  // any entry, paste the URL into its href — the "View publication" button then appears.
  items: [
    {
      title: "A Critical Reading of the CrowS-Pairs benchmark",
      date: "2026",
      venue: "Jupyter Notebook",                    // where it appeared (optional, "" to hide)
      blurb: "This project takes a Science and Technology Studies (STS) perspective to critically assess the CrowS-Pairs benchmark by Nangia et al. It takes a look at a range of concrete sentence-pairs from the dataset, investigates their shortcomings and develops two lines of critique: one of methodological nature and one of conceptual nature…",
      href: "https://github.com/HiTek0/crowspairs-critical-reading/tree/main",  // "" hides the button
      linkText: "View publication",                 // text of the link button
    },
    {
      title: "‘Bringing Chaos to the Order’ — The Hackerspace as Enacting a Counter-Imaginary",
      date: "2025",
      venue: "Master's thesis, University of Vienna",
      blurb: "Current debates in academia and policy about the ongoing digital transformation are often critically approaching the increasing capacities of surveillance enabled through the spread of digital and information technologies and the willingness by state and commercial actors to exploit them (Zuboff 2019). Specifically, the focus of this work is on the analysis of hacking culture (Coleman 2013) and a hackerspace as representing a community of practice (Wenger-Trayner 2005) that actively works on alternative ways to engage with …",
      href: "https://utheses.univie.ac.at/detail/78605/",
      linkText: "View publication",
    },
    {
      title: "Play and Skillful Coping — Shared Experiences in Contemporary Sports and Video Games",
      date: "2025",
      venue: "Master's thesis, University of Vienna",
      blurb: "This thesis explores the contemporary media convergence in the domains of traditional sports and video games. Specifically, the focus of this work lies on the so-called flow experience as it emerges in both types of activities…",
      href: "https://utheses.univie.ac.at/detail/75653/",
      linkText: "View publication",
    },
    {
      title: "An Enactivist Perspective on Experience and Sense-making in Games and Beyond",
      date: "2023",
      venue: "MEi:CogSci Conference Proceedings, Vol. 17",
      blurb: "The study of games in (human) culture forms an interdisciplinary and heterogeneous field of research. One main reason for the broad interest in the phenomena attributed to playing games — particularly considering today's forms of technological mediation of our reality — is that game-playing enacts experiences and realities quite distinct from what I will, very naively, call 'ordinary life'…",
      href: "https://journals.phl.univie.ac.at/meicogsci/article/view/617",
      linkText: "View publication",
    },
    {
      title: "Promoting Epistemic Disagreement in Digital Spaces",
      date: "2022",
      venue: "MEi:CogSci Conference Proceedings, Vol. 16",
      blurb: "As with most forms of (new) technology, Artificial Intelligence (AI) — in most use-cases denoting concepts of Machine Learning (ML) — can be seen as providing opportunities for societal and individual benefits, but also as posing dangers to democratic values and societies, as well as reinforcing already existing, problematic power structures…",
      href: "https://journals.phl.univie.ac.at/meicogsci/article/view/440",
      linkText: "View publication",
    },
  ],
};
