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
      lead: 'Two games, both playable in the browser.',
      schritte: [
        {
          title: 'Define the feel',
          text: 'For Botlnick: empty rooms, reverb and silence.',
        },
        {
          title: 'Build the world',
          text: 'In Blender, with our own assets where possible.',
        },
        {
          title: 'Make it playable',
          text: 'In Godot. Even the grey prototype has to be fun.',
        },
        {
          title: 'Test and refine',
          text: 'Let others play and fix what they find.',
        },
      ],
    },
    projekte: {
      'botlnick-gamejam': {
        subtitle: 'An exploration game in Godot, built in a four-day game jam',
        description:
          'Nick collects deposit bottles, unlocks abilities with them and looks for the exit.',
        role: 'Game design, 3D, level design, documentation',
        pull: 'What others throw away is what the player needs.',
      },
      umakeitgram: {
        subtitle: 'A game in 166 steps',
        description:
          'An AI helps you towards a social media career. The bar at the bottom keeps count.',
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
