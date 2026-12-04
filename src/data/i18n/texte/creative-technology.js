/**
 * Bereich Creative Technology in Englisch und Albanisch.
 * Was hier fehlt, erscheint auf Deutsch.
 */

export const creativeTechnology = {
  slug: 'creative-technology',

  en: {
    kategorie: {
      title: 'Creative Technology',
      kurz: 'Installations, interaction and prototypes.',
      lead: 'Installations, interaction and prototypes.',
      schritte: [
        {
          title: 'Find a question',
          text: 'First the observation, then the tool.',
        },
        {
          title: 'Build fast',
          text: 'Cheap prototypes from paper, chalk or a Raspberry Pi.',
        },
        {
          title: 'Test with people',
          text: 'Let others try it and watch.',
        },
        {
          title: 'Shape the space',
          text: 'I plan light, sound and routes as carefully as the technology.',
        },
      ],
    },
    projekte: {
      rreth: {
        subtitle: 'Take It All Off // Break the Silence',
        description:
          'Since 2020: first a magazine, then a walk-through video installation about complex PTSD. An exhibition follows in 2028.',
        role: 'Concept, research, direction, editing, sound design, installation',
        pull: 'The sudden silence is almost louder than the noise.',
      },
      'in-lakech': {
        subtitle: 'An encounter machine for public space',
        description:
          'A machine for two strangers. It only goes on when both press at the same time.',
        role: 'Concept, design, programming, wiring, testing',
        pull: 'Through you I become myself.',
      },
      nostalgia: {
        subtitle: 'Interactive video installation',
        description:
          'The camera splits you into dream world and reality. Where you stand decides which layer wins.',
        role: 'Concept, design',
        kontext: 'Städtische Galerie Villingen-Schwenningen, March–April 2026',
        client: 'Julia Mamani and Cara Brüggendieck',
        pull: 'What remains when appearances deceive?',
      },
      'shepard-tone': {
        subtitle: 'Audiovisual installation',
        description: 'A tone that rises forever, in a lecture hall. Walking down changes it.',
        role: 'Concept, spatial design, sound',
        pull: 'Can I trust my senses at all?',
      },
      interaktionsdesign: {
        title: 'Inner Flow',
        subtitle: 'Multimodal visualisation of emotional states',
        description:
          'Reads face, voice and pulse during therapy. A basis for conversation, not a diagnosis.',
        role: 'Expert interviews, video and audio analysis, prototype, evaluation',
        kontext: 'MA Design of Interactive Media, supervised by Prof. Dr.-Ing. Thomas Schlegel',
        pull: 'A technical tool must not get in the way of building trust.',
      },
      zodizine: {
        subtitle: 'A machine that prints zines',
        description: 'Enter your date of birth, take home a personal zine.',
        role: 'Concept, technical realisation',
        pull: 'A date of birth turns into a booklet.',
      },
      kamamuta: {
        subtitle: 'Table for two',
        description: 'Two strangers, a laid table, thirty minutes.',
        role: 'Concept, staging, design, realisation',
        kontext: 'Performance in public space, Stuttgart, planned for summer 2027',
        pull: 'Through you I become myself.',
      },
    },
  },

  sq: {
    kategorie: {
      title: 'Creative Technology',
      kurz: 'Instalime, ndërveprim dhe prototipe.',
      lead: 'Instalime, ndërveprim dhe prototipe — punë ku teknologjia bëhet material.',
      schritte: [
        {
          title: 'Të gjesh një pyetje',
          text: 'Në fillim është një ndjesi ose një vëzhgim, jo teknologjia. Vetëm kur bëhet e qartë çfarë duhet të përjetojë dikush, kërkoj mjetin.',
        },
        {
          title: 'Të ndërtosh shpejt',
          text: 'Prototipe të lira me Raspberry Pi, TouchDesigner ose karton — më mirë dhjetë përpjekje të vrazhda se një e përsosur.',
        },
        {
          title: 'Të testosh me njerëz',
          text: 'I lë të tjerët të provojnë dhe shikoj. Ajo që bëjnë thotë më shumë se ajo që thonë për të.',
        },
        {
          title: 'Të formësosh hapësirën',
          text: 'Drita, zëri, shtigjet dhe rrjedha vendosin nëse teknologjia zhduket dhe mbetet vetëm përjetimi.',
        },
      ],
    },
    projekte: {
      rreth: {
        subtitle: 'Take It All Off // Break the Silence',
        description:
          'Rreth ecën që nga viti 2020: filloi me një revistë të vogël, u bë një instalim ' +
          'video ku hyn brenda, për çrregullimin kompleks të stresit post-traumatik, dhe në ' +
          'vitin 2028 bëhet një ekspozitë që i bashkon të dyja.',
        role: 'Koncept, kërkim, regji, montazh, dizajn zëri, instalim hapësinor',
        pull: 'Heshtja e papritur është gati më e zhurmshme se zhurma.',
      },
      'in-lakech': {
        subtitle: 'Një automat takimesh për hapësirën publike',
        description:
          '„In Lak’ech" është një përshëndetje e majave: unë jam një ti tjetër. Një automat ' +
          'që bashkon dy të panjohur — një videolojë në pamjen e Nokia 3310 në një Raspberry ' +
          'Pi, me dy butona arcade. Vazhdon vetëm kur shtypin të dy njëkohësisht.',
        role: 'Koncept, dizajn, programim',
        pull: 'Përmes teje bëhem unë.',
      },
      nostalgia: {
        subtitle: 'Instalim video ndërveprues',
        role: 'Koncept, dizajn, ndërveprim',
        client: 'Städtische Galerie Villingen-Schwenningen, mars–prill 2026',
        pull: 'Çfarë mbetet kur pamja gënjen?',
      },
      'shepard-tone': {
        subtitle: 'Instalim audioviziv në hapësirë',
        role: 'Koncept, dizajn hapësinor, zë',
        pull: 'A mund t’u besoj fare shqisave të mia?',
      },
      interaktionsdesign: {
        title: 'Inner Flow',
        subtitle: 'Vizualizim multimodal i gjendjeve emocionale',
        role: 'Koncept, kërkim, prototip',
        client: 'Universiteti i Furtwangenit, Prof. Dr.-Ing. Thomas Schlegel',
      },
      zodizine: {
        subtitle: 'Një send banal — një automat fletushkash',
        description:
          'Një stacion ku vizitorët shkruajnë datëlindjen dhe marrin të shtypur një fletushkë ' +
          'personale — e llogaritur nga zodiaku kinez, indian dhe keltik. Gjithçka funksionon ' +
          'offline në një Raspberry Pi.',
        role: 'Koncept, realizim teknik',
        pull: 'Banaliteti si input, ndërveprimi si përforcues, emocioni si synim.',
      },
    },
  },
};
