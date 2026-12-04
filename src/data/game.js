/**
 * GAME — Spiele und Game Design.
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
  slug: 'game',
  title: 'Game',
  lead: 'Zwei Spiele, beide im Browser spielbar.',
  /**
   * "So gehe ich vor" — erscheint unter dem Karussell. Vier Schritte
   * sind ideal, mehr oder weniger geht auch.
   */
  vorgehen: [
    {
      title: 'Spielgefühl festlegen',
      text: 'Bei Botlnick: leere Räume, Hall und Stille.',
    },
    {
      title: 'Welt bauen',
      text: 'In Blender, möglichst mit eigenen Assets.',
    },
    {
      title: 'Spielbar machen',
      text: 'In Godot. Schon der graue Prototyp muss Spaß machen.',
    },
    {
      title: 'Testen und feilen',
      text: 'Andere spielen lassen und nachbessern.',
    },
  ],
  /**
   * Software, die du in diesem Bereich beherrschst. Zu jedem Eintrag zeigt
   * die Seite, in wie vielen Projekten er unter `tools` vorkommt.
   */
  software: ['Godot', 'Blender', 'Polycam', 'Photoshop'], // TODO: pruefen
};

export const projects = [
  {
    slug: 'botlnick-gamejam',
    title: 'Botlnick',
    subtitle: 'Ein Exploration-Spiel in Godot, gebaut in vier Tagen Game Jam',
    cover: 'header',
    description:
      'Nick sammelt Pfandflaschen, schaltet damit Fähigkeiten frei und sucht den Ausgang.',
    kontext:
      'Game Jam im Sommersemester 2026 bei Prof. Christoph Müller und Julien Trübiger, ' +
      'HFU School of Design and Media',
    client: 'Sebastiana Augenstein, Cara Brüggendieck, Tobias Moser',
    year: '2026',
    role: 'Game Design, 3D, Level Design, Dokumentation',
    tools: ['Godot', 'Blender', 'BlendKit', 'Polycam', 'Photoshop'],
    tags: ['Game Design', 'Level Design', '3D', 'Liminal Space', 'Game Jam'],
    pull: 'Was andere wegwerfen, hat für den Spieler Wert.',
    /** Zeigt oben auf der Projektseite einen Knopf zum Spielen. */
    prototyp: { art: 'botlnick', titel: 'Die Garage betreten' },
    chapters: [
      {
        title: 'Vier Tage',
        text: 'Idee, Welt, Technik und Assets in vier Tagen. Oben spielbar mit WASD und Maus.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Nick und die Flaschen',
        text: 'Beim Roboter Walbert gibt es für Flaschen neue Fähigkeiten: werfen, schrumpfen, kleben, schweben. Jede öffnet einen neuen Teil des Gebäudes.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Vier Säulen',
        text: 'Ein Sammelobjekt, neue Fähigkeiten statt größerer Zahlen, der Weg nach oben, leere Räume.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Was unterwegs wegfiel',
        text: 'Die eingescannten Räume haben wir mitten im Jam gestrichen, um mehr Zeit für die Mechanik zu haben.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Game Design Document',
        text: 'Die Dokumentation des Jams.',
        files: ['botlnick-dokumentation'],
        layout: 'track',
      },
    ],
  },
  {
    slug: 'umakeitgram',
    title: 'uMakeItGram',
    subtitle: 'Ein Spiel in 166 Schritten',
    cover: 'header',
    description: 'Eine KI hilft dir zur Social-Media-Karriere. Der Balken unten zählt mit.',
    year: '2023',
    role: 'Konzept, Story, Game Design', // TODO
    kontext: 'Hochschule Furtwangen, Fach „Mediale Gegenkulturen“', // TODO: pruefen
    tools: ['Angular', 'TypeScript', 'SCSS'],
    tags: ['Videospiel', 'Narrative Design', 'Social-Media-Kritik', 'Interaktion'],
    pull: 'Du bist das Ergebnis des Experiments.',
    // Das Spiel laeuft direkt in der Seite: Story und Bilder kommen aus dem
    // Angular-Projekt, der Ablauf aus lib/umakeitgram.js.
    prototyp: { art: 'umakeitgram', titel: 'Spielen' },
    // Die Kapitel erzaehlen die Story; die Bilder stecken im Spiel selbst.
    chapters: [
      {
        title: 'ELIZA',
        text: 'Abgabe für „Mediale Gegenkulturen“: ein Assistent, dem man Schritt für Schritt selbst zustimmt.',
        files: [],
        textOnly: true,
      },
      {
        title: 'PRÄMISSE',
        text: 'Abi geschafft, ELIZA übernimmt Profil, PC und Kontakte. 166 Schritte, 40 Gabelungen.',
        files: [],
        textOnly: true,
      },
      {
        title: 'FUNKTIONEN',
        text: 'Am Ende hast du Ruhm und kennst niemanden. Der Balken hat deinen Egoismus gemessen.',
        files: [],
        textOnly: true,
      },
    ],
  },
];
