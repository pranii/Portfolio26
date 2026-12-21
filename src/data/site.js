/**
 * Globale Angaben. Hier zuerst deinen Namen und die Kontaktdaten eintragen.
 */

export const site = {
  name: 'PREJNI', // steht gross auf der Startseite
  role: 'Creative Director · Creative Coding · Installationen', // steht unter dem Namen
  intro: 'Creative Director für Creative Coding und Installationen.',
  // Adresse ohne Unterverzeichnis (das steht in vite.config.js). Fuer sitemap.xml.
  domain: 'https://pranii.github.io',
  email: 'pranverapelaj@outlook.de',
  links: [
    { label: 'E-Mail', href: 'mailto:pranverapelaj@outlook.de' },
    { label: 'Instagram', href: 'https://www.instagram.com/prejni.design/' },
  ],

  /**
   * Die Seite ueber mich — aufgebaut wie ein Kontakteintrag im Telefon.
   * `felder` erscheinen als Liste, `vorgehen` darunter als Schritte.
   */
  ueber: {
    name: 'Pranvera Pelaj',
    kuerzel: 'PREJNI',
    rolle: 'Creative Director',
    ort: 'Regensburg',
    abschluesse: ['B.Sc. Online Medien', 'M.A. Design Interaktiver Medien'],
    sprachen: ['Deutsch', 'Englisch', 'Albanisch'],
    instagram: { label: '@prejni.design', href: 'https://www.instagram.com/prejni.design/' },
    kernkompetenz: 'Creative Coding und Installationen',
    text: 'Ich baue Installationen, Hefte und Automaten, vom Konzept bis zur Verkabelung.',
    /**
     * Wofuer ich welches Programm benutze. Die Uebersicht auf der Seite
     * baut sich aus den Projekten selbst — hier steht nur, in welches
     * Feld ein Programm gehoert. Was fehlt, erscheint unter "Weiteres".
     */
    werkzeuge: [
      {
        titel: 'Gestaltung',
        werkzeuge: ['InDesign', 'Illustrator', 'Photoshop', 'Figma'],
      },
      {
        titel: 'Bewegtbild und Ton',
        werkzeuge: [
          'Premiere Pro',
          'After Effects',
          'DaVinci Resolve',
          'EbSynth',
          'RunwayML',
          'Storyboarder',
          'Celtx',
          'Logic Pro',
        ],
      },
      {
        titel: 'Maschinelles Sehen und Hören',
        werkzeuge: ['DeepFace', 'OpenCV', 'librosa', 'scikit-learn'],
      },
      {
        titel: 'Code und Interaktion',
        werkzeuge: [
          'TouchDesigner',
          'Python',
          'Pygame',
          'JavaScript',
          'TypeScript',
          'Angular',
          'React',
          'Flask',
          'SCSS',
          'Web Audio API',
          'ReportLab',
          'FastAPI',
          'SQLite',
          'Streamlit',
          'Wordpress',
        ],
      },
      {
        titel: '3D und Spiel',
        werkzeuge: ['Blender', 'Godot', 'Polycam'],
      },
      {
        titel: 'Hardware',
        werkzeuge: ['Raspberry Pi', 'CRT-Monitore'],
      },
    ],

    vorgehen: [
      {
        title: 'Rahmen setzen',
        text: 'Zuerst Styleguide und Ziel festlegen.',
      },
      {
        title: 'Brainstorm',
        text: 'Viele Richtungen, am Ende eine Idee in einem Satz.',
      },
      {
        title: 'Aufgaben verteilen',
        text: 'Jede Aufgabe bekommt einen Namen und ein Datum.',
      },
      {
        title: 'Distribution',
        text: 'Fertig ist es erst dort, wo es hinsoll.',
      },
    ],
  },

  ort: 'Furtwangen, Schwarzwald',
  koordinaten: 'N 48° 3\' 5" E 8° 12\' 33"',
  version: 'v1.0',
};

export const categories = [
  {
    slug: 'creative-technology',
    href: 'creative-technology.html',
    title: 'Creative Technology',
    description: 'Installationen, Interaktion und Prototypen.',
  },
  {
    slug: 'film',
    href: 'film.html',
    title: 'Film',
    description: 'Kurzfilm, Musikvideo, Animation und Imagefilm.',
  },
  {
    slug: 'game',
    href: 'game.html',
    title: 'Game',
    description: 'Spiele und Game Design.',
  },
  {
    slug: 'kommunikationsdesign',
    href: 'kommunikationsdesign.html',
    title: 'Kommunikations­design', // ­: unsichtbare Trennstelle fuer schmale Bildschirme
    description: 'Corporate Design, Kampagnen und Editorial.',
  },
];

/**
 * Der Godot-Export, der im Projektfenster von Botlnick laeuft.
 * Neu bauen mit `npm run export:spiel`.
 */
export const spiel = {
  slug: 'botlnick',
  title: 'BOTLNICK',
  untertitel: 'Sammle Pfandflaschen und finde hinaus',
  beschreibung: 'In vier Tagen beim Game Jam entstanden. Läuft ohne Download im Browser.',
  steuerung: [
    ['W A S D', 'Bewegen'],
    ['Maus', 'Umsehen'],
    ['Leertaste', 'Springen'],
    ['E', 'Aufheben / Benutzen'],
    ['Esc', 'Maus freigeben'],
  ],
  /** Pfad zum Godot-Web-Export unter public/. null = noch kein Build. */
  build: '/spiel/botlnick/index.html',
  /** Wird dem Besucher vor dem Start angezeigt. */
  groesseMB: 91,
  groesseGepacktMB: 46,
};
