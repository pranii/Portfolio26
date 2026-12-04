/**
 * CREATIVE TECHNOLOGY — Installationen, Interaktion und Prototypen.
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
  slug: 'creative-technology',
  title: 'Creative Technology',
  lead: 'Installationen, Interaktion und Prototypen.',
  /**
   * "So gehe ich vor" — erscheint unter dem Karussell. Vier Schritte
   * sind ideal, mehr oder weniger geht auch.
   */
  vorgehen: [
    // TODO: eigene Formulierung
    {
      title: 'Eine Frage finden',
      text: 'Erst die Beobachtung, dann das Werkzeug.',
    },
    {
      title: 'Schnell bauen',
      text: 'Billige Prototypen aus Papier, Kreide oder Raspberry Pi.',
    },
    {
      title: 'Mit Menschen testen',
      text: 'Andere ausprobieren lassen und zuschauen.',
    },
    {
      title: 'Den Raum gestalten',
      text: 'Licht, Ton und Wege plane ich so genau wie die Technik.',
    },
  ],
  /**
   * Software, die du in diesem Bereich beherrschst. Zu jedem Eintrag zeigt
   * die Seite, in wie vielen Projekten er unter `tools` vorkommt.
   */
  software: [
    'TouchDesigner',
    'Python',
    'JavaScript',
    'React',
    'Flask',
    'Raspberry Pi',
    'Web Audio API',
    'Logic Pro',
    'Figma',
    'Polycam',
  ], // TODO: pruefen
};

export const projects = [
  {
    slug: 'rreth',
    title: 'Rreth',
    subtitle: 'Take It All Off // Break the Silence',
    cover: 'header',
    description:
      'Seit 2020: erst ein Magazin, dann eine begehbare Videoinstallation über komplexe PTBS.',
    year: '2020–2025',
    role: 'Konzeption, Recherche, Regie, Videoschnitt, Sounddesign, Rauminstallation',
    kontext:
      'Bachelorthesis 2023, Online Medien, fortgeführt 2025 im Master Design Interaktiver ' +
      'Medien, Hochschule Furtwangen',
    tools: [
      'Premiere Pro',
      'After Effects',
      'EbSynth',
      'RunwayML',
      'Logic Pro',
      'Photoshop',
      'InDesign',
    ],
    tags: ['Rauminstallation', 'Film', 'Partizipation', 'Editorial'],
    prototyp: {
      art: 'magazin',
      titel: 'Das Magazin durchblättern',
      label: 'Magazin blättern',
      quelle: 'rreth02',
    },
    pull: 'Die plötzliche Stille ist fast lauter als der Lärm.',
    chapters: [
      {
        title: 'Meine These',
        text: 'Komplexe PTBS ist erst seit der ICD-11 eine eigene Diagnose, und Betroffenen fehlt oft das Wort dafür. Die Installation soll sie spürbar machen.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Das Magazin',
        text: 'Freuds Instanzenmodell, Fight, Flight, Freeze und Fawn, die Polyvagal-Theorie, Shadowwork und Anlaufstellen.',
        files: [],
        prototypHier: true,
      },
      {
        title: 'Vier Akte',
        text: 'Bachelorarbeit 2021 bis 2023: vier Akte auf vier Projektionsflächen, getanzt von Carina Borgards. Erst im letzten Akt kommt Farbe ins Bild.',
        files: ['vision-board'],
        layout: 'track',
        aufbau: 'rreth',
        embed: 'https://youtu.be/i9AlftZ5PIk',
      },
      {
        title: 'Ausgestellt',
        text: 'Juli 2023, einen Tag lang in der Städtischen Galerie Villingen-Schwenningen.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Projektpitch',
        text: '2025 im Master mit Cara Brüggendieck und Laura Zahn neu gedacht: Dunkelheit, fünf Phasen auf drei Flächen, eine Minute Stille, dann 10.000 Lux und offene Mikrofone.',
        files: ['pitch-version-1'],
        layout: 'track',
        aufbau: 'rreth-pitch',
      },
      {
        title: 'Erster Einblick',
        text:
          'Drehbuch, Regie und Schnitt: Pranvera Pelaj, Cara Brüggendieck, Laura Zahn. ' +
          'Kamera und Licht: Joscha Reuther, Jan Borghart.',
        files: [],
        embed: 'https://youtu.be/21GWCYnf_ww',
      },
      {
        title: 'Kampagne und Zukunftsausblick',
        text: 'Vorab läuft eine Instagram-Kampagne. 2028 soll die Installation in der Halle 93 in Stuttgart stehen.',
        files: ['rreth-kampagne'],
        layout: 'track',
      },
    ],
  },
  {
    slug: 'in-lakech',
    title: 'In Lak’ech',
    subtitle: 'Ein Begegnungsautomat für den öffentlichen Raum',
    cover: 'header',
    description:
      'Ein Automat für zwei Fremde. Weiter geht es nur, wenn beide gleichzeitig drücken.',
    year: '2026',
    kontext: 'Masterprojekt, angeleitet von Prof. Gregor Kuschmirz',
    role: 'Konzept, Gestaltung, Programmierung, Verkabelung, Testing',
    client: 'Julien Trübiger (Animation)',
    tools: ['Python', 'Pygame', 'Raspberry Pi', 'Photoshop'],
    tags: ['Installation', 'Game', 'Partizipation', 'Raspberry Pi', 'Public Space'],
    prototyp: { art: 'in-lakech', titel: 'Das Duell im Browser', label: 'Prototyp spielen' },
    // Der Automat in Benutzung — ohne Ton, der Ton kommt aus dem Prototypen.
    pull: 'Ich werde an dir zu mir.',
    chapters: [
      {
        title: 'Ideenfindung',
        text: 'Aufgabe: Fremde im öffentlichen Raum zur Interaktion bringen. Kreide auf Asphalt hat niemand beachtet, zu persönliche Fragen wollte niemand beantworten. Der Einstieg musste leichter werden.',
        files: ['spielidee', 'test'],
        layout: 'track',
      },
      {
        title: 'Eingrenzung',
        text: 'Raspberry Pi, ein geliehenes Kameramodul und ein Bondrucker. Das Thermopapier bleicht mit der Zeit aus.',
        files: ['wireframe'],
        layout: 'track',
      },
      {
        title: 'Das Videospiel',
        text: 'Die Figuren stammen aus einer Collage zum Buch „Feuerwaffen“, animiert von Julien Trübiger im 8-Bit-Stil. Überarbeitung bis Sommer 2027.',
        files: ['collage', 'animation'],
        layout: 'track',
      },
      {
        title: 'Technischer Aufbau',
        text: 'Zwei Arcade-Knöpfe, Raspberry Pi, Display, Bondrucker. Am Ende löst die Kamera aus.',
        files: [],
        aufbau: 'in-lakech',
      },
      {
        title: 'Automat in Aktion',
        text: 'Taiyo und Tsuki, Sonne und Mond, duellieren sich. Am Ende steht ein Vertrauenstest.',
        files: ['in-benutzung'],
        layout: 'wide',
        embed: { url: 'https://youtube.com/shorts/W-grDBfjafc', stumm: true },
      },
      {
        title: 'Kassenzettel',
        text: 'Bons von echten Begegnungen.',
        files: ['begegnung'],
        layout: 'track',
      },
      {
        title: 'Zukunftsausblick',
        text: 'Ab Sommer 2027 in der Regensburger Innenstadt.',
        files: [],
        textOnly: true,
      },
    ],
  },
  {
    slug: 'nostalgia',
    title: 'Nostalgia is a Portal',
    subtitle: 'Interaktive Videoinstallation',
    cover: 'header',
    description:
      'Die Kamera zerlegt dich in Traumwelt und Realität. Wo du stehst, entscheidet, welche Ebene überwiegt.',
    year: '2026',
    role: 'Konzept, Gestaltung',
    kontext: 'Städtische Galerie Villingen-Schwenningen, März–April 2026',
    client: 'Julia Mamani und Cara Brüggendieck',
    tools: ['TouchDesigner', 'Photoshop', 'CRT-Monitore'],
    tags: ['Installation', 'Interaktionsdesign', 'TouchDesigner', 'Liminalität'],
    pull: 'Was bleibt, wenn der Schein trügt?',
    // Video statt Titelbild oben auf der Seite.
    // Aehnliche Erkennung wie in der Galerie, nur mit MediaPipe statt
    // TouchDesigner: ein Schirm und der Satz unter dem Nebel.
    prototyp: { art: 'nostalgia', titel: 'Selbst ins Bild treten' },
    chapters: [
      {
        title: 'Ideenfindung',
        text: 'Für die Ausstellung „LIMINALITÄT“ mit Julia Mamani und Cara Brüggendieck. Thema: Heimat, zwischen Selbstaufopferung und Selbstbestimmung. Den Titel habe ich zuerst bei Likana Cana gelesen.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Technischer Aufbau',
        text: 'TouchDesigner trennt das Kamerabild in zwei Ebenen. Über MediaPipe macht eine Handbewegung Verdecktes sichtbar.',
        files: [],
        aufbau: 'nostalgia',
      },
      {
        title: 'Die Steuerung',
        text: 'Zwei Tafeln erklären die Ebenen und die Handgesten.',
        files: ['final'],
        layout: 'grid',
      },
      {
        title: 'Die Installation',
        text: 'Die Installation in Benutzung.',
        files: [],
        embed: 'https://youtu.be/RwLj7i3BUq4',
      },
    ],
  },
  {
    slug: 'shepard-tone',
    title: 'Multi Shepard',
    subtitle: 'Audiovisuelle Rauminstallation',
    cover: 'header',
    description: 'Ein Ton, der endlos steigt, in einem Hörsaal. Wer hinuntergeht, verändert ihn.',
    year: 'Januar 2026',
    role: 'Konzept, Raumgestaltung, Sound',
    kontext: 'Hochschule Furtwangen, betreut von Prof. Norbert Schnell und Peter Kirschenbauer',
    client: 'Cara Brüggendieck und Kathrin Krell',
    tools: ['Web Audio API', 'JavaScript', 'Polycam', 'InDesign'],
    tags: ['Klanginstallation', 'Raum', 'Wahrnehmung', 'Interaktion'],
    pull: 'Kann ich meinen Sinnen überhaupt trauen?',
    // Der Hoersaal als Grundriss zum Durchlaufen — mit demselben Klang
    // und denselben drei Parametern wie die Installation.
    prototyp: { art: 'shepard', titel: 'Den Raum durchlaufen' },
    chapters: [
      {
        title: 'Ideenfindung',
        text: 'Wahrnehmung und Realität sollten auseinanderlaufen. Vorbild für den Raum war die Laser-Szene aus Ocean’s Twelve.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Technischer Aufbau',
        text: 'Drei Parameter: Geschwindigkeit, Richtung, Lautstärke.',
        files: [],
        aufbau: 'shepard-tone',
      },
      {
        title: 'Elf Oszillatoren',
        text: '20 Hz bis 20.480 Hz in Oktaven, die Ränder unhörbar.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Der Weg nach unten',
        text: 'Nur ein Weg führt durch den Saal. Oben lässt er sich nachlaufen.',
        files: [],
        textOnly: true,
      },
    ],
  },
  {
    slug: 'kamamuta',
    title: 'Kama Muta',
    subtitle: 'Table for two',
    cover: 'header',
    description: 'Zwei Fremde, ein gedeckter Tisch, dreißig Minuten.',
    year: '2026',
    role: 'Konzept, Inszenierung, Gestaltung, Umsetzung',
    kontext: 'Performance im öffentlichen Raum, Stuttgart, geplant für Sommer 2027',
    tools: ['Raspberry Pi', 'InDesign', 'Photoshop', 'After Effects'],
    tags: ['Performance', 'Öffentlicher Raum', 'Partizipation', 'Editorial'],
    pull: 'Der Mensch wird am Du zum Ich.',
    chapters: [
      {
        title: 'Table for two',
        text: 'Kama Muta heißt „von Liebe bewegt“. Ein Kellner serviert und schweigt, ein Security Guard schaut zu.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Der Ablauf',
        text: 'Serviert wird ein Gipsballon. Die beiden brechen ihn gemeinsam auf und finden zwei Zines mit Fragen.',
        files: [],
        aufbau: 'kamamuta-ablauf',
      },
      {
        title: 'Technischer Aufbau',
        text: 'Eine Photobooth druckt das gemeinsame Foto und die Rechnung: „Price: 30 minutes.“',
        files: [],
        aufbau: 'kamamuta',
      },
      {
        title: 'Der Fragenkatalog',
        text: 'Die bekannten 36 Fragen, verteilt auf drei Gänge.',
        files: ['fragenkatalog'],
        layout: 'track',
      },
      {
        title: 'Zukunftsausblick',
        text: 'Geplant in Regensburg und am Schlossplatz in Stuttgart.',
        files: [],
        textOnly: true,
      },
    ],
  },
  {
    slug: 'interaktionsdesign',
    title: 'Inner Flow',
    subtitle: 'Multimodale Visualisierung emotionaler Zustände',
    cover: 'header',
    description:
      'Liest in der Therapie Mimik, Stimme und Puls mit. Eine Gesprächsgrundlage, keine Diagnose.',
    year: '2026',
    role: 'Experteninterviews, Video- und Audioanalyse, Prototyp, Evaluation',
    kontext: 'Master Design Interaktiver Medien, angeleitet von Prof. Dr.-Ing. Thomas Schlegel',
    client: 'Rosa Stark, Johannes Merschroth und Marla Speth',
    tools: [
      'Python',
      'DeepFace',
      'OpenCV',
      'librosa',
      'scikit-learn',
      'FastAPI',
      'SQLite',
      'Streamlit',
      'Figma',
      'InDesign',
    ],
    tags: ['Interaktionsdesign', 'UX-Research', 'Prototyp', 'Datenvisualisierung'],
    pull: 'Ein technisches Werkzeug darf den Vertrauensaufbau nicht stören.',
    prototyp: { art: 'innerflow', titel: 'Selbst messen lassen' },
    chapters: [
      {
        title: 'These',
        text: 'Klient:innen fehlen oft die Worte. Kann eine Visualisierung Therapeut:innen helfen?',
        files: [],
        textOnly: true,
      },
      {
        title: 'Interviews',
        text: 'Drei angehende Psycholog:innen sagten: Muster statt Labels, und das Werkzeug darf das Vertrauen nicht stören.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Technischer Aufbau',
        text: 'Kamera, Mikrofon und Puls, alles lokal. Gespeichert werden nur abstrahierte Werte.',
        files: [],
        aufbau: 'interaktionsdesign',
      },
      {
        title: 'Zwei Fenster',
        text: 'Beide Messungen im Browser. Ohne Stilleschwelle las das Modell jede Pause als „happy“.',
        files: [],
        prototypHier: true,
      },
      {
        title: 'Testsitzung',
        text: 'Kritik: Ampelfarben bewerten Gefühle, und ohne Konfidenz wirken die Werte zu eindeutig.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Zukunftsausblick',
        text: 'Neutrale Farben, sichtbare Unsicherheit, ein echter Pulssensor.',
        files: [],
        textOnly: true,
      },
    ],
  },
  {
    slug: 'zodizine',
    title: 'ZodiZine',
    subtitle: 'Ein Automat, der Zines druckt',
    cover: 'header',
    description: 'Geburtsdatum eingeben, ein persönliches Zine mitnehmen.',
    year: '2026',
    role: 'Konzept, technische Umsetzung',
    kontext:
      'Modul „Inszenierung Interaktiver Medien“ bei Prof. Regina Reusch, Master Design ' +
      'Interaktiver Medien',
    client: 'Cara Brüggendieck',
    tools: ['React', 'Flask', 'Raspberry Pi', 'ReportLab', 'InDesign'],
    tags: ['Interaktion', 'Zine', 'Prototyp', 'Generative Gestaltung'],
    prototyp: { art: 'zodizine', titel: 'Der Automat im Browser', label: 'Automat ausprobieren' },
    pull: 'Aus einem Geburtsdatum wird ein Heft.',
    chapters: [
      {
        title: 'Technischer Aufbau',
        text: 'Touchscreen, Raspberry Pi, Drucker. Drei Tierkreise, acht Seiten auf einem A4-Bogen, alles offline.',
        files: [],
        aufbau: 'zodizine',
      },
      {
        title: 'Das warme Papier',
        text: 'Inszeniert wie ein Wahrsagersalon. Gefaltet wird von Hand. Oben lässt sich der Automat ausprobieren.',
        files: [],
        embed: 'https://youtu.be/Ivilxs3Gcxg',
      },
    ],
  },
];
