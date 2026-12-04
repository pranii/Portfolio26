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
  lead: 'Installationen, Interaktion und Prototypen. Zum Beispiel ein Automat, an dem zwei Fremde gleichzeitig drücken müssen, oder ein Hörsaal, in dem ein Ton endlos steigt.',
  /**
   * "So gehe ich vor" — erscheint unter dem Karussell. Vier Schritte
   * sind ideal, mehr oder weniger geht auch.
   */
  vorgehen: [
    // TODO: eigene Formulierung
    {
      title: 'Eine Frage finden',
      text: 'Ich fange mit einer Beobachtung an, etwa damit, wie misstrauisch sich zwei Fremde auf einer Treppe begegnen. Das Werkzeug suche ich erst, wenn klar ist, was jemand erleben soll.',
    },
    {
      title: 'Schnell bauen',
      text: 'Die ersten Versuche kosten fast nichts: Papier, Kreide, ein Raspberry Pi, eine Szene in TouchDesigner. Bei In Lak’ech hat Kreide auf Asphalt kaum jemanden angehalten, und das wollte ich früh wissen.',
    },
    {
      title: 'Mit Menschen testen',
      text: 'Ich lasse andere ausprobieren und schaue zu, statt sie hinterher zu befragen. Bei Inner Flow hat erst eine Testsitzung gezeigt, dass Ampelfarben Gefühle in richtig und falsch sortieren.',
    },
    {
      title: 'Den Raum gestalten',
      text: 'Licht, Ton und Wegführung plane ich so genau wie die Technik. Bei Multi Shepard führt nur ein Weg durch den Hörsaal, also hört jeder denselben Ton auf derselben Strecke.',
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
      'Rreth heißt auf Albanisch Kreis. Das Projekt läuft seit 2020: Erst war es ein kleines ' +
      'Magazin, dann eine begehbare Videoinstallation über die komplexe posttraumatische ' +
      'Belastungsstörung. 2028 soll eine Ausstellung beides zusammenbringen.',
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
        text:
          'Die komplexe posttraumatische Belastungsstörung steht erst seit der ICD-11 als ' +
          'eigene Diagnose im Katalog, und wer betroffen ist, hat selten ein Wort dafür. ' +
          '„Take It All Off // Break the Silence" baut deshalb einen Raum, in dem Schweigen ' +
          'offenlegt, statt zu schützen. Meine These: Verbindung zwischen Menschen entsteht ' +
          'erst, wenn wir aufhören, unsere Gefühle zu verstecken. Darüber aufzuklären reicht ' +
          'mir nicht, man soll es im Raum spüren.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Das Magazin',
        text:
          'Das Heft führt durch die Modelle hinter der Arbeit: Freuds Instanzenmodell, die ' +
          'vier Reaktionstypen Fight, Flight, Freeze und Fawn, die Polyvagal-Theorie und ' +
          'den Trauma-Response-Zyklus. Dazu Shadowwork zum Mitmachen und am Ende ' +
          'Anlaufstellen. Der Satz, auf den alles hinausläuft: Jede dieser Strategien hat ' +
          'einmal funktioniert. Sie war nie ein Charakterfehler.',
        files: [],
        prototypHier: true,
      },
      {
        title: 'Vier Akte',
        text:
          'Die Bachelorarbeit von 2021 bis 2023. Vier Akte mit albanischen Namen, verteilt ' +
          'auf vier Projektionsebenen: „Themeli" (Grundstein) zeigt die Reaktionsmuster aus ' +
          'der Kindheit, „Shprehje Emocionale" übersetzt in Tanz, was ein Trigger auslöst, ' +
          '„Metamorfoza" ist der Wendepunkt, „Çlirim" die Katharsis, in der zum ersten Mal ' +
          'Farbe ins Bild kommt. Die ersten drei Akte sind streng schwarzweiß. Getanzt von ' +
          'Carina Borgards, gebaut aus Rotoskopie, EbSynth und einem Soundtrack aus 42 ' +
          'Spuren.',
        files: ['vision-board'],
        layout: 'track',
        aufbau: 'rreth',
        embed: 'https://youtu.be/i9AlftZ5PIk',
      },
      {
        title: 'Ausgestellt',
        text:
          'Im Juli 2023 war die Arbeit einen Tag lang in der Städtischen Galerie ' +
          'Villingen-Schwenningen zu sehen.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Projektpitch',
        text:
          '2025 im Master noch einmal angefasst, zu dritt mit Cara Brüggendieck und Laura ' +
          'Zahn. Daraus wurde ein anderer Entwurf: nicht mehr ein Video im Raum, sondern ein ' +
          'Weg durch fünf Phasen. Drei Minuten absolute Dunkelheit mit Theta-Wellen, dann ' +
          'fünfzehn Minuten auf drei Flächen: Shadow, Pain, Ignite, Break, Light. Danach ' +
          'eine einzige Minute Stille, in der man den eigenen Herzschlag hört; ohne diese ' +
          'Pause keine Katharsis. Dann 10.000 Lux, fast schmerzhaft hell, und Glaskabinen ' +
          'mit offenem Mikrofon: Wer will, erzählt anonym, wer nicht will, hört zu. Am Ende ' +
          'gibt es die Magazine mit auf den Weg. Vorbereitet haben wir viel, aber für die ' +
          'Umsetzung fehlte im Semester die Zeit.',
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
        text:
          'Die Instagram-Kampagne läuft im Vorfeld: kurze Videos, selbst aufgenommen und mit ' +
          'KI weiterbearbeitet, Captions in der ersten Person. Jeder Post trägt den Namen ' +
          'eines Musters statt eines Titels: Suppressing, Self Sabotage, Self Destruction. ' +
          '2028 soll die Installation in der Halle 93 in Stuttgart stehen.',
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
      'Ein Automat für zwei Fremde: Weiter geht es nur, wenn beide gleichzeitig drücken. Am ' +
      'Ende löst eine Kamera aus, und ein Bondrucker gibt die Begegnung auf einem Kassenbon ' +
      'aus. Der Name ist ein Gruß der Maya und heißt: Ich bin ein anderes Du.',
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
        text:
          'Das Modul „Interaktionsdesign" stellte uns vor die Herausforderung, fremde ' +
          'Personen im öffentlichen Raum ungefragt zur Interaktion zu bewegen. Ich habe ' +
          'zuerst Kinderspiele aufgeschrieben, die viele noch aus ihrer Kindheit kennen, und ' +
          'bin durch meine Stadt gelaufen, um Orte für erste Tests zu finden. Papier und ' +
          'Kreide auf Asphalt hat kaum jemand beachtet. Mit offenen Fragen kamen die Leute ' +
          'dagegen gut ins Gespräch. Also habe ich es auf einer Treppe versucht: Zwei ' +
          'Personen starten an den beiden Enden und bekommen auf dem Weg zur Mitte Fragen ' +
          'gestellt. Die Fragen waren aber zu persönlich, und niemand wollte mitmachen. Der ' +
          'Einstieg musste leichter werden. Hinter dem Projekt steht ein Gedanke, der mich ' +
          'schon länger beschäftigt: Jeder Mensch ist auch ein Spiegel seines Gegenübers. ' +
          'Der Maya-Gruß „In Lak’ech" sagt genau das, deshalb trägt der Automat seinen ' +
          'Namen. Ich wollte zeigen, wie misstrauisch wir Fremden auf den ersten Blick ' +
          'begegnen, und dass wir uns deshalb oft nicht ganz fair verhalten. Das Gegenüber ' +
          'spiegelt dieses Verhalten dann zurück.',
        files: ['spielidee', 'test'],
        layout: 'track',
      },
      {
        title: 'Eingrenzung',
        text:
          'Als Idee und Thema standen, habe ich an der User Journey gearbeitet. Ich wollte ' +
          'etwas technisch Interaktives bauen und kam schnell auf einen Raspberry Pi. Prof. ' +
          'Kuschmirz hat mir ein Kameramodul geliehen, das sich direkt an den Raspberry ' +
          'anschließen ließ. Ein Bondrucker sollte den Moment der Begegnung festhalten. ' +
          'Thermopapier habe ich zuerst wegen der Kosten gewählt. Dann gefiel mir der Look, ' +
          'und weil die Bons mit der Zeit ausbleichen, erzählen sie selbst etwas über ' +
          'Vergangenheit.',
        files: ['wireframe'],
        layout: 'track',
      },
      {
        title: 'Das Videospiel',
        text:
          'Das Herzstück der Installation ist das Videospiel, das läuft, bevor die Kamera ' +
          'auslöst. Die Idee kam aus einer Collage, die ich aus dem Buch „Feuerwaffen" vom ' +
          'Ariel Verlag gemacht habe, einer Dokumentation verschiedener Kampfwaffen. Die ' +
          'Figuren habe ich dem Buch entnommen, und Julien Trübiger hat sie im 8-Bit-Stil ' +
          'animiert. Danach habe ich den technischen Aufbau des Automaten gezeichnet und die ' +
          'Teile besorgt. Das Spiel ist noch ein Prototyp und soll bis Sommer 2027 ' +
          'überarbeitet werden.',
        files: ['collage', 'animation'],
        layout: 'track',
      },
      {
        title: 'Technischer Aufbau',
        text:
          'Zwei Arcade-Knöpfe, ein Raspberry Pi, ein Display und ein Bondrucker. Jeder Knopf gehört zu ' +
          'einer Figur und leuchtet nur, wenn sie spricht. Am Ende löst die Kamera aus und der ' +
          'Bondrucker gibt die Begegnung durchnummeriert aus.',
        files: [],
        aufbau: 'in-lakech',
      },
      {
        title: 'Automat in Aktion',
        text:
          'Die beiden Figuren heißen Taiyo und Tsuki, Sonne und Mond. Sie streiten sich im ' +
          'Pokémon-Stil durch ein Duell, bis die Frage steht: to die or to live together? Am ' +
          'Ende kommt der Vertrauenstest: „Kann ich dir vertrauen?", „Das hat weh getan", „Ich hab ' +
          'dich trotzdem lieb." Weiter geht es nur, wenn beide gleichzeitig drücken.',
        files: ['in-benutzung'],
        layout: 'wide',
        embed: { url: 'https://youtube.com/shorts/W-grDBfjafc', stumm: true },
      },
      {
        title: 'Kassenzettel',
        text: 'Ein paar Bons von echten Begegnungen am Automaten.',
        files: ['begegnung'],
        layout: 'track',
      },
      {
        title: 'Zukunftsausblick',
        text:
          'Im Sommer 2027 soll der Automat in der Innenstadt von Regensburg stehen, dort, wo die ' +
          'Leute ohnehin aneinander vorbeigehen.',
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
      'Wer vor die Kamera tritt, sieht sich in zwei Ebenen zerlegt: hinten eine weiche ' +
      'Traumwelt, vorne harte, kantige Glitches. Je weiter man aus der Mitte geht, desto ' +
      'stärker kippt das Verhältnis. Eine Videoinstallation über Heimat, wenn man ' +
      'ursprünglich aus einem anderen Land kommt.',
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
        text:
          'Die Hochschule Furtwangen hat zusammen mit der Städtischen Galerie in der ' +
          'Ausstellung „LIMINALITÄT" einen Tag lang studentische Projekte gezeigt. Julia, Cara ' +
          'und ich haben uns dafür zusammengetan und über den Begriff Liminalität gesprochen. ' +
          'Julia und ich kommen ursprünglich aus anderen Ländern, deshalb landeten wir schnell ' +
          'beim Thema Heimat. Wir haben die Facetten in einzelne Stränge zerlegt und daraus ' +
          'ein erstes Konzept gebaut. Den Titel habe ich bei Likana Cana gefunden. Er ist mir ' +
          'im Kopf geblieben und passte zum Thema, also haben wir ihn übernommen. Nach langen ' +
          'Gesprächen stand fest, worum es gehen soll: um die Dissonanz zwischen ' +
          'Selbstaufopferung und Selbstbestimmung, erzählt über Erinnerung und Handlung.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Technischer Aufbau',
        text:
          'Eine Kamera erfasst die Position im Raum. TouchDesigner spaltet das Bild in zwei ' +
          'Ebenen und legt jeweils verschiedene Filter auf die Mattes. Je weiter man sich ' +
          'aus der Mitte bewegt, desto stärker verschiebt sich das Verhältnis zwischen ' +
          'Vorder- und Hintergrundebene. Über Googles MediaPipe haben wir außerdem eine ' +
          'Handerkennung eingebaut: Mit einer Handbewegung wird Verdecktes sichtbar.',
        files: [],
        aufbau: 'nostalgia',
      },
      {
        title: 'Die Steuerung',
        text:
          'Zwei Tafeln erklären Bedienung und Bedeutung. Die erste beschreibt die Ebenen: ' +
          'Hinten liegen fließende, geschwungene Störeffekte, eine Traumwelt, schön, aber ' +
          'nicht zu greifen. Vorne liegen kantige, harte Glitches, der Zusammenstoß mit der ' +
          'Realität. Die zweite Tafel zeigt die Hände. Eine Bewegung nach links lässt einen ' +
          'Text Wort für Wort erscheinen, eine nach rechts zieht ihn zurück ins Dunkel.',
        files: ['final'],
        layout: 'grid',
      },
      {
        title: 'Die Installation',
        text: 'Ein kurzes Video zeigt die Installation in Benutzung.',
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
    description:
      'Der Shepard-Ton ist eine Hörtäuschung: Die Tonhöhe scheint endlos zu steigen und ' +
      'kommt nie an. Multi Shepard baut ihn in einen Hörsaal. Der Ton läuft schon, bevor ' +
      'jemand hereinkommt, und wer den Weg nach unten geht, verändert ihn mit jedem Schritt.',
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
        text:
          'Die Aufgabe war, eine Mensch-Computer-Interaktion zu gestalten. Wir wollten, dass ' +
          'Wahrnehmung und Realität auseinanderlaufen. Cara kam auf den Shepard-Ton, weil er ' +
          'das Gehör täuscht. Offen blieb, wie man einen Ton räumlich inszeniert. Wir haben ' +
          'Actionfilme durchgesehen und sind bei der „Laser-Szene" aus Ocean’s Twelve hängen ' +
          'geblieben. An ihrer Ästhetik haben wir uns orientiert und einen Hörsaal zur ' +
          'begehbaren Installation umgebaut.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Technischer Aufbau',
        text:
          'Geplant war eine Installation mit Positionstracking. Prof. Norbert Schnell hat uns ' +
          'geraten, stark zu vereinfachen, also blieben drei Parameter: Geschwindigkeit, ' +
          'Richtung und Lautstärke.',
        files: [],
        aufbau: 'shepard-tone',
      },
      {
        title: 'Elf Oszillatoren',
        text:
          'Elf Oszillatoren decken 20 Hz bis 20.480 Hz in Oktaven ab, und eine Hüllkurve macht ' +
          'die Ränder unhörbar. Deshalb merkt man nicht, wann ein Ton oben verschwindet und ' +
          'unten wieder auftaucht. Für die Augen gibt es eine projizierte optische Täuschung.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Der Weg nach unten',
        text:
          'Nur ein Weg führt links durch den Hörsaal, alles andere versperren die Sitzreihen. ' +
          'Jeder geht also dieselbe Strecke, und wer den Ton hören will, muss sie gehen. Von ' +
          'außen zuschauen ist nicht vorgesehen. Oben auf der Seite lässt sich der Saal mit ' +
          'demselben Klang durchlaufen.',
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
    description:
      'Zwei Fremde setzen sich an einen gedeckten Tisch mitten in der Stadt. Auf dem ' +
      'Silbertablett kommt ein Gipsballon, und den müssen sie gemeinsam aufbrechen.',
    year: '2026',
    role: 'Konzept, Inszenierung, Gestaltung, Umsetzung',
    kontext: 'Performance im öffentlichen Raum, Stuttgart, geplant für Sommer 2027',
    tools: ['Raspberry Pi', 'InDesign', 'Photoshop', 'After Effects'],
    tags: ['Performance', 'Öffentlicher Raum', 'Partizipation', 'Editorial'],
    pull: 'Der Mensch wird am Du zum Ich.',
    chapters: [
      {
        title: 'Table for two',
        text:
          'Kama Muta ist ein Begriff aus dem Sanskrit und bedeutet so viel wie „von Liebe ' +
          'bewegt" und meint das Gefühl, wenn einem Nähe plötzlich unter die Haut geht. Mitten ' +
          'im öffentlichen Raum steht ein gedeckter Tisch. Wer sich ' +
          'setzt, begegnet einer fremden Person, die unabhängig davon ebenfalls Platz genommen ' +
          'hat. Ein Kellner serviert und schweigt. Im Hintergrund steht ein Security Guard, ' +
          'dazu läuft eine eigens komponierte Soundkulisse. Die Karte auf dem Tisch gibt die ' +
          'erste Anweisung: „please feel welcome. I cannot hear you. ' +
          'you are being watched. act accordingly."',
        files: [],
        textOnly: true,
      },
      {
        title: 'Der Ablauf',
        text:
          'Dreißig Minuten in sieben Schritten. Der Host greift nie ein. Er deckt, wartet, ' +
          'serviert und tritt zurück. Serviert wird ein Gipsballon auf einem Silbertablett, ohne ' +
          'ein Wort dazu. Nach dem Prinzip einer Piñata müssen die beiden ihn gemeinsam ' +
          'aufbrechen; heraus fallen zwei Zines. Darin stehen die Fragen, die sie sich ' +
          'gegenseitig stellen.',
        files: [],
        aufbau: 'kamamuta-ablauf',
      },
      {
        title: 'Technischer Aufbau',
        text:
          'Am Ende stellt der Host eine Photobooth auf den Tisch. Ein Raspberry Pi mit ' +
          'Kamera und Bondrucker. Heraus kommt das gemeinsame Foto, das auf Seite zwei des ' +
          'Zines geklebt wird, und die Rechnung: „A new connection. 2 Servings. Price: 30 ' +
          'minutes. Bill has been covered. Invite the next person to this experience."',
        files: [],
        aufbau: 'kamamuta',
      },
      {
        title: 'Der Fragenkatalog',
        text:
          'Grundlage ist der bekannte Katalog, mit dem sich zwei Menschen in 36 Fragen ' +
          'näherkommen, auseinandergenommen und auf drei Gänge verteilt. Erst das Leichte, ' +
          'dann das, was man sonst nicht erzählt. Die Regeln stehen auf dem Zine selbst, ' +
          'damit kein Erklärer daneben stehen muss. Das Design wird noch überarbeitet.',
        files: ['fragenkatalog'],
        layout: 'track',
      },
      {
        title: 'Zukunftsausblick',
        text:
          'Dasselbe Setup an zwei verschiedenen Orten, um zu sehen, was der Ort ändert: ' +
          'Regensburg und der Pavillon am Schlossplatz in Stuttgart. Zum ' +
          'Vergleich lag Marina Abramović’ „The Artist Is Present" auf dem Tisch: reine ' +
          'Präsenz, offen, Scheitern erlaubt. Kama Muta dreht das um, mit dreißig festen ' +
          'Minuten, drei Gängen, Wärme und einem Geschenk. Bei Abramović hält man den anderen ' +
          'aus. Hier soll man am Du zum Ich werden.',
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
      'Viele Klient:innen finden in der Therapie keine Worte für ihr Befinden. Inner Flow ' +
      'liest während der Sitzung Mimik, Stimme und Puls mit und zeichnet daraus einen ' +
      'Verlauf. Therapeut:innen sollen darüber ins Gespräch kommen, eine Diagnose stellt ' +
      'das System nicht.',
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
        text:
          'Viele Klient:innen erinnern Erlebtes ungenau, finden keine Worte für ihr Befinden oder ' +
          'passen ihr Verhalten an, aus Scham oder aus Angst vor Bewertung. Daraus entstand ' +
          'unsere Frage: Wie kann eine multimodale Visualisierung emotionaler Zustände ' +
          'Therapeut:innen helfen, Reaktionen besser zu erfassen und einzuordnen?',
        files: [],
        textOnly: true,
      },
      {
        title: 'Interviews',
        text:
          'Ich habe drei angehende Psycholog:innen interviewt. Ihre Antworten haben das Projekt ' +
          'gedreht. Von konkreten Emotionslabels hielten sie wenig. Emotionen ließen sich ' +
          'ohnehin schwer trennen. Was zählt, sind Tendenzen und Muster im Verlauf. Und ein Satz ' +
          'blieb hängen: Ein technisches Werkzeug darf den Vertrauensaufbau nicht stören.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Technischer Aufbau',
        text:
          'Drei Eingänge. Alle lokal: Die Kamera liest über OpenCV und DeepFace die Mimik, das ' +
          'Mikrofon über librosa die Stimme (Lautstärke, Tonhöhe, Sprechtempo, Pausen), ein Wearable ' +
          'den Puls. Jede Messung landet auf den drei Achsen des PAD-Modells (Valenz, Arousal, ' +
          'Dominanz) und mit Zeitstempel in einer SQLite-Datenbank, aus der das Dashboard sie liest. ' +
          'Gespeichert werden nur abstrahierte Werte, keine Rohbilder, und nichts geht in eine ' +
          'Cloud. Den Puls mussten wir simulieren: An ' +
          'der Hochschule war kein Wearable aufzutreiben.',
        files: [],
        aufbau: 'interaktionsdesign',
      },
      {
        title: 'Zwei Fenster',
        text:
          'Hier laufen die beiden Messungen im Browser, nach demselben Prinzip wie im ' +
          'Prototyp: oben der Eingang, darunter eine Liste, die alle 0,4 Sekunden notiert und ' +
          'nur die letzten beiden Einträge zeigt. Beim Ton gibt es eine Stilleschwelle. Die ' +
          'brauchte es auch im Projekt: Das Modell war auf einem Datensatz ohne Pausen ' +
          'trainiert und hat jede Stille als „happy" gelesen.',
        files: [],
        prototypHier: true,
      },
      {
        title: 'Testsitzung',
        text:
          'Zwei Probanden haben eine Therapiesitzung nachgeahmt. Einer als Klient mit Kamera und ' +
          'Mikrofon, einer als Therapeut. Aus den Messwerten wurde ein Dashboard gebaut und einer ' +
          'angehenden Psychologin vorgelegt. Ihre wichtigste Kritik: Grün, Gelb und Rot liest man ' +
          'als Ampel, und damit werden Gefühle ungewollt richtig oder falsch. Und weil nirgends eine ' +
          'Konfidenz stand, wirkten die Werte eindeutiger, als sie sind.',
        files: [],
        textOnly: true,
      },
      {
        title: 'Zukunftsausblick',
        text:
          'Die Farbcodierung müsste raus aus der Bewertung, die Unsicherheit sichtbar ' +
          'werden: Konfidenzbereiche je Modalität, erklärende Texte, Notizen mit ' +
          'Zeitstempel für den Kontext. Technisch fehlen definierte ' +
          'Synchronisationsfenster, die Audioanalyse hängt drei bis fünf Sekunden hinterher, ' +
          'und der simulierte Puls müsste einem echten Sensor weichen.',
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
    description:
      'Eine Station, an der Besucher ihr Geburtsdatum eingeben und ein persönliches Zine gedruckt ' +
      'bekommen.',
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
        text:
          'Ein Touchscreen nimmt Tag, Monat und Jahr. Ein Raspberry Pi im Kiosk-Modus ' +
          'rechnet daraus die Zeichen aus drei Tierkreisen, setzt sie mit ReportLab zu einem ' +
          'A4-Bogen und schickt ihn an den Drucker. Acht Seiten auf einem Blatt, gefaltet ' +
          'wird von Hand. Alles läuft offline.',
        files: [],
        aufbau: 'zodizine',
      },
      {
        title: 'Das warme Papier',
        text:
          'Für die Inszenierung haben wir uns an Wahrsagersalons orientiert: Tücher verdecken ' +
          'die Umgebung, der nüchterne Automat wird zum rituellen Ort. Die Berührung des ' +
          'Touchscreens, das Warten, während die Mechanik arbeitet, die Übergabe des noch ' +
          'warmen Papiers. Falten muss man selbst, und jedes Zine ist ein Unikat. Oben auf ' +
          'dieser Seite lässt sich der ' +
          'Automat bedienen.',
        files: [],
        embed: 'https://youtu.be/Ivilxs3Gcxg',
      },
    ],
  },
];
