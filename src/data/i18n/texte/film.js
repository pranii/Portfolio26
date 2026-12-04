/**
 * Bereich Film in Englisch und Albanisch.
 * Was hier fehlt, erscheint auf Deutsch.
 */

export const film = {
  slug: 'film',

  en: {
    kategorie: {
      title: 'Film',
      kurz: 'Short film, music video, animation and brand film.',
      lead: 'Short film, music video, commercial, trailer and animation.',
      schritte: [
        {
          title: 'Idea and research',
          text: 'Collect images, music and references.',
        },
        {
          title: 'Storyboard',
          text: 'Every shot is drawn beforehand.',
        },
        {
          title: 'Shoot',
          text: 'Camera, light and direction.',
        },
        {
          title: 'Edit and sound',
          text: 'Rhythm, colour and sound design.',
        },
      ],
    },
    projekte: {
      love: {
        subtitle: 'Short film: what love prompts us to do',
        description:
          'Short film about the faces of love. Frankfurt, February 2025, with Dardan Shala.',
        role: 'Concept, direction, edit',
        pull: 'a story of perspective on love',
      },
      improtheater: {
        subtitle: 'Trailer for an improv theatre show',
        description: 'An improv theatre show at the Landestheater Tübingen, cut into a trailer.',
        role: 'Camera, edit',
        pull: 'There is no second take.',
      },
      musikvideos: {
        title: 'Music videos',
        subtitle: 'Videos for Ereza and Jeriko',
        description: 'Direction, camera and edit for Ereza, VFX for Jeriko.',
        pull: 'We talk ideas through long before a camera is in the room.',
        role: 'Direction, camera, edit',
      },
      huginn: {
        subtitle: 'Two commercials for bar and breakfast',
        description: 'Two commercials for Huginn Lounge & Arts: bar and breakfast.',
        role: 'Concept, storyboard, camera',
        pull: 'A bar on one floor, an event space on the next.',
      },
      'art-of-peace': {
        subtitle: 'Anime pilot about aikido',
        description: 'Storyboard and animation for the pilot of an anime series about aikido.',
        role: 'Storyboard, animation',
        client: 'Team project at Furtwangen University',
        pull: 'Conflicts dissolve through harmony, not through force.',
      },
    },
  },

  sq: {
    kategorie: {
      title: 'Film',
      kurz: 'Film i shkurtër, videoklip, animacion dhe film imazhi.',
      lead: 'Filma të shkurtër, videoklipe, animacion dhe filma imazhi — nga storyboard-i te montazhi.',
      schritte: [
        {
          title: 'Ideja dhe kërkimi',
          text: 'Për çfarë bëhet fjalë në të vërtetë? Mbledh imazhe, muzikë dhe referenca derisa atmosfera e filmit bëhet e qartë.',
        },
        {
          title: 'Storyboard',
          text: 'Çdo kuadër vizatohet paraprakisht. Kështu të gjithë në xhirim e dinë çfarë duhet dhe dita mbetet e planifikueshme.',
        },
        {
          title: 'Xhirimi',
          text: 'Kamera, drita dhe regjia — me hapësirë për atë që ndodh pa plan në xhirim.',
        },
        {
          title: 'Montazhi dhe zëri',
          text: 'Ritmi lind në montazh. Ngjyra dhe dizajni i zërit i japin filmit karakterin në fund.',
        },
      ],
    },
    projekte: {
      love: {
        subtitle: 'LOVE — what love prompts us to do',
        description:
          'Një film i shkurtër për fytyrat e ndryshme të dashurisë, me casting të hapur përmes ' +
          'Instagramit. Xhiruar në Frankfurt, shkurt 2025. Konceptuar, xhiruar dhe montuar ' +
          'bashkë me Dardan Shalën.',
        role: 'Koncept, regji, dizajn, dizajn zëri',
        pull: 'a story of perspective on love',
      },
      improtheater: {
        subtitle: 'Staatstheater Tübingen',
        description:
          'Një shfaqje teatri improvizimi në Staatstheater në Tübingen — e xhiruar, e montuar dhe ' +
          'e përmbledhur në një trailer. Improvizimi për kamerën do të thotë: askush nuk e di ku shkon ' +
          'skena, nuk ka xhirim të dytë dhe as plan për t’u kapur. Xhiruar bashkë me Joscha ' +
          'Reuther dhe Jan Bangert.',
        role: 'Kamera, montazh',
      },
      musikvideos: {
        title: 'Videoklipe',
        subtitle: 'EREZA — a kishe guxu',
        description:
          'Ereza tashmë është mike, me të cilën bisedoj me kënaqësi ide për videoklipe dhe me të ' +
          'cilën kam punuar ngushtë disa herë — ndër të tjera për xhirimin e „A kishe guxu?".',
        role: 'Regji, kamera, montazh',
      },
      huginn: {
        subtitle: 'Qiradhënie hapësirash, faqe interneti dhe film imazhi',
        description:
          'Huginn është kafene, bar, hapësirë eventesh dhe co-working në një ndërtesë. Detyra ' +
          'ishte ta tregosh këtë larmi pa u bërë i çfarëdoshëm — korbi si shenjë e mban ' +
          'gjithçka bashkë.',
        role: 'Dizajn, storyboard, fotografi',
        pull: 'Gjashtëmbëdhjetë kuadro që e tregojnë filmin para se të ndizet kamera.',
      },
      'art-of-peace': {
        subtitle: 'Episod pilot anime për aikidon',
        description:
          'Një episod pilot për aikidon: konflikti si diçka që shpërbëhet, jo që fitohet.',
        role: 'Storyboard, animacion',
        client: 'Projekt ekipor në Universitetin e Furtwangenit',
        pull: 'Konfliktet zgjidhen me harmoni, jo me dhunë.',
      },
    },
  },
};
