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
      lead: 'Short films, music videos, commercials, trailers and animation. I often draw the storyboard first and cut the film myself at the end.',
      schritte: [
        {
          title: 'Idea and research',
          text: 'I collect images, music and references until it is clear how the film should feel.',
        },
        {
          title: 'Storyboard',
          text: 'Every shot is drawn beforehand. That way everyone on set knows what is needed and the shooting day stays plannable.',
        },
        {
          title: 'Shoot',
          text: 'Camera, light and direction. Whatever happens on set unplanned can stay if it helps the film.',
        },
        {
          title: 'Edit and sound',
          text: 'The rhythm is made in the edit. Colour and sound design give the film its character at the end.',
        },
      ],
    },
    projekte: {
      love: {
        subtitle: 'Short film: what love prompts us to do',
        description:
          'A short film about the many faces of love, cast openly through Instagram and ' +
          'TikTok. Shot in Frankfurt, February 2025. Conceived, filmed and edited together ' +
          'with Dardan Shala.',
        role: 'Concept, direction, edit',
        pull: 'a story of perspective on love',
      },
      improtheater: {
        subtitle: 'Trailer for an improv theatre show',
        description:
          'An improvised theatre show at the Landestheater Tübingen, filmed and cut into a ' +
          'trailer. Nobody knows where a scene is going, and the camera gets no second take. ' +
          'Shot together with Joscha Reuther and Jan Bangert.',
        role: 'Camera, edit',
        pull: 'There is no second take.',
      },
      musikvideos: {
        title: 'Music videos',
        subtitle: 'Videos for Ereza and Jeriko',
        description: 'For Ereza I direct, shoot and edit. On Jeriko’s video I did the VFX.',
        pull: 'We talk ideas through long before a camera is in the room.',
        role: 'Direction, camera, edit',
      },
      huginn: {
        subtitle: 'Two commercials for bar and breakfast',
        description:
          'For Huginn Lounge & Arts I developed two commercials, one for the bar and one for ' +
          'breakfast.',
        role: 'Concept, storyboard, camera',
        pull: 'A bar on one floor, an event space on the next.',
      },
      'art-of-peace': {
        subtitle: 'Anime pilot about aikido',
        description:
          'A team project meant to revive interest in aikido. It produced a VR game and the ' +
          'pilot episode of an anime series. My part was the storyboard and its animation.',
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
