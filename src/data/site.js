/**
 * Globale Angaben. Hier zuerst deinen Namen und die Kontaktdaten eintragen.
 */

export const site = {
  name: 'PREJNI', // steht gross auf der Startseite
  role: 'Creative Director · Creative Coding · Installationen', // steht unter dem Namen
  intro:
    'Creative Director mit Schwerpunkt auf Creative Coding und Installationen. Ich baue ' +
    'Dinge, die man betritt, bedient oder in die Hand nimmt: einen Automaten, an dem zwei ' +
    'Fremde gleichzeitig drücken müssen, oder ein Heft, das man selbst faltet.',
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
    text:
      'Ich baue Installationen, die man betritt, Hefte, die man faltet, und Automaten, an ' +
      'denen zwei Fremde gemeinsam drücken müssen. Konzept, Code und Verkabelung mache ich ' +
      'oft selbst. Am Ende stehe ich daneben und schaue zu, was die Leute damit anstellen.',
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
        text:
          'Mit Kundschaft oder Team lege ich zuerst einen groben Styleguide und ein Ziel fest. ' +
          'Wenn später zwei Entwürfe konkurrieren, entscheidet dieses Ziel und nicht, wem ' +
          'welcher besser gefällt.',
      },
      {
        title: 'Brainstorm',
        text:
          'Dann wird das Projekt konkret: eine offene Runde mit vielen Richtungen. Übrig ' +
          'bleibt eine Idee, die sich in einem Satz erklären lässt und in den Rahmen passt.',
      },
      {
        title: 'Aufgaben verteilen',
        text:
          'Jede Aufgabe bekommt einen Namen und ein Datum. So sieht jeder, wer wofür ' +
          'zuständig ist, und die Abstimmungen bleiben kurz.',
      },
      {
        title: 'Distribution',
        text:
          'Zum Schluss klären wir, wo die Arbeit landet: Druckdaten, Kanäle, Formate, ' +
          'Ausspielung. Fertig ist ein Entwurf erst, wenn er an diesem Ort funktioniert.',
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
