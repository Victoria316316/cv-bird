/* ============================================================
   THE MAGPIE PAPERS · Exhibit detail pages
   ------------------------------------------------------------
   EDIT THIS FILE IN VS CODE to change the long-form exhibit text.
   No build step, no framework. Plain JavaScript object.
   ============================================================ */

window.EXHIBIT_ORDER = ['film', 'receipt', 'postcard', 'creative'];

window.DOSSIER_PAGES = {
  film: {
    plate: 'plate-film.png',
    caption: 'PLATE I — THE PROJECTION ROOM',
    eyebrow: 'EXHIBIT 01 · EDUCATION',
    title: 'The Film-School Years',
    subtitle: 'Four years of animation training, now carried into an MSc at the intersection of art, technology and business.',
    org: 'Lingnan University · Guangdong Neusoft University',
    date: '2022 — NOW',
    notes: [
      'Lingnan University — MSc in Arts Technology & Business, in progress.',
      'Guangdong Neusoft University — BFA in Animation, completed June 2026.',
      'Digital Film & Post-Production — 95 / 100; Original Animation Design — 91 / 100.',
      'Short Video Operation — 88 / 100; Commercial Comic Creation — 87 / 100; 3D Modelling & Rendering — 89 / 100.'
    ],
    facts: [
      { n: '95 / 100', l: 'Digital film & post-production' },
      { n: '91 / 100', l: 'Original animation design' },
      { n: '4 years', l: 'BFA in animation' }
    ],
    demo: 'film'
  },

  receipt: {
    plate: 'plate-catcafe.png',
    caption: 'PLATE IV — AFTER CLOSING TIME',
    eyebrow: 'EXHIBIT 04 · SOCIAL ENTERPRISE',
    title: 'Receipts from Cat Island Café',
    subtitle: 'A campus venture built around cats, tea, light meals and a community that gives back.',
    org: 'Cat Island Café / MaoYu · Campus Creative Space',
    date: 'FOUNDED 2024',
    notes: [
      'Founded the campus’s first cat-companionship, tea and light-meal concept space; developed around 12 signature drinks.',
      'Created the MaoYu brand IP and visual materials; themed events drew 200+ participants each.',
      'Built 8 student communities with around 600 members while managing staffing, suppliers, daily operations and food-safety routines.',
      'All profits were directed to animal rescue and adoption programmes.'
    ],
    facts: [
      { n: '~600', l: 'Community members' },
      { n: '~12', l: 'Signature drinks' },
      { n: '100%', l: 'Profit to animal rescue' }
    ],
    demo: 'receipt'
  },

  postcard: {
    plate: 'plate-city.png',
    caption: 'PLATE VII — THE STREET AT DUSK',
    eyebrow: 'EXHIBIT 07 · CITY & CULTURE',
    title: 'A Map of Foshan',
    subtitle: 'Two talent-district launches, a CityWalk campaign, and a city worth writing home about.',
    org: 'Foshan Talent Service District Launch Events',
    date: 'JUN — NOV 2023',
    notes: [
      'Attended the Zhongxin Community Talent Service Street and Meitao Bay Talent District launch events as a youth-entrepreneur representative.',
      'Introduced talent-policy positioning and startup-support programmes to young audiences.',
      'Took part in media coverage of the district’s CityWalk promotion campaigns.'
    ],
    facts: [
      { n: '2', l: 'Talent-district launches' },
      { n: '1', l: 'Youth-entrepreneur voice' },
      { n: 'CITYWALK', l: 'Media coverage' }
    ],
    demo: 'postcard'
  },

  creative: {
    plate: 'plate-tools.png',
    caption: 'PLATE X — THE WORKBENCH',
    eyebrow: 'EXHIBIT 10 · SELECTED CREATIVE WORK',
    title: 'Stories Made Visible',
    subtitle: 'A selection of projects across documentary post-production, advertising concepts and campus storytelling.',
    org: 'Selected Creative Projects · Chen Jingyi',
    date: '2023 — 2025',
    notes: [
      'Super School Leader System documentary (May–June 2025) — post-production lead; completed the final edit, sound design, narrative restructuring, title sequence, visual effects and subtitles.',
      'National College Advertising Art Competition (April–June 2024) — project lead; coordinated concept development, copywriting, poster design, campaign proposal and final submission. Awarded Provincial Third Prize in September 2024.',
      'Campus Welcome Carnival (September–October 2023) — planning team member; coordinated with 8 clubs, organised display materials from 88 clubs and designed a stamp-collection reward mechanic. The official article passed 2,000 reads.',
      'Community film production (May–August 2023) — assistant director on 12 promotional videos for Nanhai District community volunteer teams; also contributed to hospital summer-camp documentary coverage and appeared on camera for the Meitao Bay–Zhongxin Community project.'
    ],
    facts: [
      { n: '12', l: 'Community promotional videos' },
      { n: '2,000+', l: 'Carnival article reads' },
      { n: '3RD', l: 'Provincial competition prize' }
    ],
    demo: 'creative'
  }
};
