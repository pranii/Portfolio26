/**
 * FILM — Kurzfilm, Musikvideo, Animation und Imagefilm.
 *
 * Jedes Projekt hat `chapters`: einzelne Schritte, die nacheinander erscheinen.
 * Pro Kapitel:
 *   title   Ueberschrift des Schritts
 *   text    1-2 Saetze darueber, warum oder wie du den Schritt gemacht hast
 *   files   Dateinamen-Anfaenge, die in dieses Kapitel gehoeren
 *   layout  'track' (waagerecht) | 'grid' (Raster) | 'stack' (grosse Bloecke)
 *
 * Die Bilder bleiben in ihren alten Ordnern unter public/media/arbeit|freizeit|uni/.
 * Die Seite findet sie ueber den `slug` — verschiebt man ein Projekt in einen
 * anderen Bereich, muss man an den Medien nichts aendern.
 * Ueberall dort, wo TODO steht, bitte deine eigene Formulierung einsetzen.
 */
export const category = {
  slug: 'film',
  title: 'Film',
  lead: 'Kurzfilm, Musikvideo, Werbefilm, Trailer und Animation.',
  /**
   * "So gehe ich vor" — erscheint unter dem Karussell. Vier Schritte
   * sind ideal, mehr oder weniger geht auch.
   */
  vorgehen: [
    {
      title: 'Idee und Recherche',
      text: 'Bilder, Musik und Referenzen sammeln.',
    },
    {
      title: 'Storyboard',
      text: 'Jede Einstellung wird vorher gezeichnet.',
    },
    {
      title: 'Dreh',
      text: 'Kamera, Licht und Regie.',
    },
    {
      title: 'Schnitt und Ton',
      text: 'Rhythmus, Farbe und Sounddesign.',
    },
  ],
  /**
   * Software, die du in diesem Bereich beherrschst. Zu jedem Eintrag zeigt
   * die Seite, in wie vielen Projekten er unter `tools` vorkommt.
   */
  software: [
    'Premiere Pro',
    'DaVinci Resolve',
    'After Effects',
    'Photoshop',
    'Blender',
    'Storyboarder',
    'Celtx',
    'EbSynth',
  ], // TODO: pruefen
};

export const projects = [
  {
    slug: 'love',
    title: 'Love',
    subtitle: 'Kurzfilm: what love prompts us to do',
    cover: 'header',
    description:
      'Kurzfilm über die Gesichter der Liebe. Frankfurt, Februar 2025, mit Dardan Shala.',
    year: '2025',
    role: 'Konzept, Regie, Schnitt',
    kontext: 'Kurzfilm, Februar 2025. Besetzt über ein offenes Casting auf Instagram und TikTok',
    client: 'Dardan Shala',
    tools: ['Photoshop', 'Premiere Pro'],
    tags: ['Kurzfilm', 'Artwork', 'Casting'],
    pull: 'a story of perspective on love',
    chapters: [
      {
        title: 'Offenes Casting',
        text: '',
        files: ['love-03', 'love-01', 'love-02', 'love-04', 'love'],
        layout: 'track',
      },
      {
        title: 'Der Film',
        text: '',
        files: [],
        embed: 'https://youtu.be/kmN_JAU1OH8',
      },
    ],
  },
  {
    slug: 'improtheater',
    title: 'Improtheater',
    cover: 'header',
    subtitle: 'Trailer für ein Improvisationstheaterstück',
    description: 'Ein Improtheaterstück, gefilmt und zum Trailer geschnitten.',
    year: '2026',
    kontext: 'Landestheater Tübingen, Juli 2026',
    role: 'Kamera, Schnitt',
    client: 'Joscha Reuther, Jan Bangert',
    tools: ['Premiere Pro'],
    tags: ['Theater', 'Dokumentation', 'Kamera'],
    pull: 'Es gibt keinen zweiten Take.',
    chapters: [
      {
        title: 'Der Trailer',
        text: 'Landestheater Tübingen, Juli 2026, mit Joscha Reuther und Jan Bangert. Jede Szene gibt es nur einmal.',
        files: [],
        embed: 'https://vimeo.com/1227665449/8897decc48',
      },
    ],
  },
  {
    slug: 'musikvideos',
    title: 'Musikvideos',
    subtitle: 'Videos für Ereza und Jeriko',
    cover: 'header',
    description: 'Regie, Kamera und Schnitt für Ereza, VFX für Jeriko.',
    year: '2025',
    role: 'Regie, Kamera, Schnitt',
    kontext: 'Musikvideo, Visualizer und Promomaterial',
    client: 'Ereza, Jeriko',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    tags: ['Musikvideo', 'Regie', 'Schnitt'],
    pull: 'Wir besprechen Ideen lange, bevor eine Kamera im Raum steht.',
    extern: {
      href: 'https://www.youtube.com/watch?v=GhhHAptcLss',
      label: 'Video auf YouTube ansehen',
      note: '„A kishe guxu?“ von Ereza, offiziell veröffentlicht.',
    },
    chapters: [
      {
        title: 'Mit Ereza',
        text: 'Ereza ist eine Freundin. Ideen besprechen wir lange vor dem Dreh.',
        files: [],
        textOnly: true,
      },
      {
        title: 'A kishe guxu?',
        text: 'Offiziell veröffentlicht, dazu ein Visualizer für Instagram.',
        files: ['ereza'],
        layout: 'stack',
        embed: [
          'https://www.youtube.com/watch?v=GhhHAptcLss',
          'https://youtube.com/shorts/T42nvH19S1o',
        ],
      },
      {
        title: 'Jeriko: Pay Me',
        text: 'VFX für den Frankfurter Rapper Jeriko.',
        files: [],
        embed: 'https://www.instagram.com/reel/DEfoY2eo6Km/',
      },
    ],
  },
  {
    slug: 'huginn',
    title: 'Huginn',
    subtitle: 'Zwei Werbefilme für Bar und Frühstück',
    cover: 'header',
    description: 'Zwei Werbefilme für Huginn Lounge & Arts: Bar und Frühstück.',
    year: '2025', // TODO
    role: 'Konzept, Storyboard, Kamera',
    auftrag: 'Huginn Lounge & Arts',
    tools: ['Premiere Pro', 'Photoshop'],
    tags: ['Storyboard', 'Bewegtbild', 'Werbefilm'],
    pull: 'Bar auf einer Etage, Eventraum auf der nächsten.',
    chapters: [
      {
        title: 'The Perfect Martini',
        text: 'Nach Guy Buffets Serie: zwölf gemalte Bilder in Bewegung übersetzt, in Slow Shutter und normal.',
        files: ['guy-buffet'],
        layout: 'wide',
        embed: 'https://youtube.com/shorts/bi1_YXsKkaI',
      },
      {
        title: 'Breakfast at Jule’s',
        files: ['breakfast'],
        layout: 'track',
      },
    ],
  },
  {
    slug: 'art-of-peace',
    title: 'The Art of Peace',
    subtitle: 'Anime-Pilotfolge über Aikido',
    cover: 'header',
    description: 'Storyboard und Animation für die Pilotfolge einer Anime-Serie über Aikido.',
    role: 'Storyboard, Animation',
    year: '2022',
    kontext: 'Teamprojekt an der Hochschule Furtwangen',
    tools: ['Storyboarder', 'Photoshop', 'Blender', 'Celtx'],
    tags: ['Animation', 'Storyboard', 'Anime', 'Aikido', 'Auszeichnung'],
    pull: 'Konflikte lösen sich durch Harmonie, nicht durch Gewalt.',
    extern: {
      href: 'https://hs-furtwangen.github.io/TheArtOfPeace/',
      label: 'Projektdokumentation ansehen',
      note: 'Die vollständige Doku des Teams mit Research, Assets und Trailer.',
    },
    chapters: [
      {
        title: 'Ueshiba',
        text: 'Aikido will Konflikte auflösen statt gewinnen. Die Geschichte sollte genau das zeigen.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Dreiundzwanzig Szenen',
        text: 'Ein Schüler Ueshibas trifft im Zug auf einen Betrunkenen. 23 Szenen, Szene 13 habe ich in Blender animiert.',
        files: [],
        embed: 'https://player.vimeo.com/video/669799645',
      },
      {
        title: 'Medienpreis',
        text: 'Das animierte Storyboard hat den Medienpreis bekommen.',
        files: ['medienpreis-scan'],
        layout: 'wide',
      },
    ],
  },
];
