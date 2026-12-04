/**
 * Bereich Game in Englisch und Albanisch.
 *
 * Aufbau jeder Bereichsdatei:
 *   kategorie  Titel, Lead, Kurzbeschreibung im Menue und die Schritte
 *              unter "So gehe ich vor"
 *   projekte   je Projekt die uebersetzten Felder; `kapitel` folgt der
 *              Reihenfolge der Kapitel in der deutschen Datendatei
 *
 * Was hier fehlt, erscheint auf Deutsch.
 */

export const game = {
  slug: 'game',

  en: {
    kategorie: {
      title: 'Game',
      kurz: 'Games and game design.',
      lead: 'Two games, both playable here in the browser: a 3D game from a four-day game jam and a story game from a seminar.',
      schritte: [
        {
          title: 'Define the feel',
          text: 'Before anything gets built, we decide how the game should feel. For Botlnick that meant empty rooms, reverb and silence.',
        },
        {
          title: 'Build the world',
          text: 'The world gets built in Blender. Our own assets come before bought ones, as far as time allows.',
        },
        {
          title: 'Make it playable',
          text: 'Godot adds controls, logic and interaction. Even a grey prototype has to be fun.',
        },
        {
          title: 'Test and refine',
          text: 'Let others play, watch and fix things until difficulty and pace feel right.',
        },
      ],
    },
    projekte: {
      'botlnick-gamejam': {
        subtitle: 'An exploration game in Godot, built in a four-day game jam',
        description:
          'Nick collects deposit bottles in an empty building and uses them to unlock ' +
          'abilities until he finds the way out. What everyone else treats as rubbish is the ' +
          'currency here.',
        role: 'Game design, 3D, level design, documentation',
        pull: 'What others throw away is what the player needs.',
      },
      umakeitgram: {
        subtitle: 'A game in 166 steps',
        description:
          'A video game about an AI assistant “supporting” someone fresh out of school in ' +
          'building a social media career. At every fork you decide, and the bar along the ' +
          'bottom keeps count.',
        role: 'Concept, story, game design',
        client: 'Furtwangen University, course “Media Counter-Cultures”',
        pull: 'You are the result of the experiment.',
      },
    },
  },

  sq: {
    kategorie: {
      title: 'Lojëra',
      kurz: 'Lojëra dhe dizajn lojërash.',
      lead: 'Lojëra nga game jam-e dhe seminare — Botlnick luhet drejtpërdrejt në shfletues.',
      schritte: [
        {
          title: 'Të përcaktohet ndjesia',
          text: 'Para se të ndërtohet çfarëdo gjëje, duhet të jetë e qartë si duhet të ndihet loja — e frikshme, lozonjare, e qetë.',
        },
        {
          title: 'Të ndërtohet bota',
          text: 'Bota ndërtohet në Blender — me asete tona në vend të të blerëve, aq sa lejon koha.',
        },
        {
          title: 'Të bëhet e luajtshme',
          text: 'Në Godot vijnë kontrollet, logjika dhe ndërveprimi. Edhe një prototip gri duhet të jetë kënaqësi.',
        },
        {
          title: 'Të testohet dhe të lëmohet',
          text: 'T’i lësh të tjerët të luajnë, t’i vëzhgosh, të përmirësosh — derisa vështirësia dhe ritmi të jenë në rregull.',
        },
      ],
    },
    projekte: {
      'botlnick-gamejam': {
        subtitle: 'Katër ditë game jam — një lojë eksplorimi në Godot',
        description:
          'Nick mbledh shishe depozite në një ndërtesë të zbraztë dhe me to zhbllokon aftësi, ' +
          'derisa gjen rrugën për të dalë. Lindi në game jam me Prof. Christoph Müller dhe ' +
          'Julien Trübiger.',
        role: 'Dizajn loje, 3D, dizajn nivelesh, dokumentim',
        pull: 'Ajo që të tjerët e hedhin, për lojëtarin ka vlerë.',
      },
      umakeitgram: {
        subtitle: 'Videolojë — punim përfundimtar „Kundërkultura mediatike"',
        description:
          'Një videolojë për një asistent me inteligjencë artificiale që „ndihmon" dikë sapo ' +
          'dalë nga shkolla të ndërtojë një karrierë në rrjete sociale. Në çdo udhëkryq vendos ' +
          'vetë — dhe shiriti poshtë numëron.',
        role: 'Koncept, histori, dizajn loje',
        client: 'Universiteti i Furtwangenit, lënda „Kundërkultura mediatike"',
        pull: 'Ti je rezultati i eksperimentit.',
      },
    },
  },
};
