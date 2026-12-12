/* ============================================================
   THE MAGPIE PAPERS · Exhibit detail pages (3-page pilot)
   ------------------------------------------------------------
   EDIT THIS FILE IN VS CODE to change any detail-page text.
   No build step, no framework. Plain JavaScript object.

   Each key = a page, reachable at  #/exhibit/<key>
     plate      : filename inside assets/ (full-bleed crimson plate)
     caption    : small typewriter caption under the illustration
     eyebrow    : chapter label
     title      : big headline (plain text, keep it short)
     subtitle   : one italic line
     org, date  : footer of the record
     notes      : full resume bullets (HTML allowed: <b>, <i>, <em>)
     facts      : big numbers, { n, l }
     demo       : one of 'film' | 'receipt' | 'postcard'

   To add a 4th page later: copy one block, give it a new key,
   and add the same key to EXHIBIT_ORDER below.
   ============================================================ */

window.EXHIBIT_ORDER = ['film', 'receipt', 'postcard'];

window.DOSSIER_PAGES = {

  /* 01 ------------------------------------------------------ */
  film: {
    plate: 'bg-storyboard.jpg',
    caption: 'PLATE I — THE STORYBOARD DESK',
    eyebrow: '02 Education',
    title: 'The Film-School Years',
    subtitle: 'Four years of drawing, editing and storytelling — and a master’s still in progress.',
    org: 'Lingnan University · Guangdong Neusoft University',
    date: '2022 — NOW',
    notes: [
      '<b>Lingnan University</b> — MSc in Arts Technology &amp; Business, <i>in progress</i>.',
      '<b>Guangdong Neusoft University</b> — BFA in Animation, Sept 2022 – Jun 2026.',
      'Digital Film &amp; Post-Production — <b>95 / 100</b>.',
      'Original Animation Design — <b>91 / 100</b>.'
    ],
    facts: [
      { n: '95 / 100', l: 'Digital film & post-production' },
      { n: '91 / 100', l: 'Original animation design' },
      { n: '4 years', l: 'BFA in animation' }
    ],
    demo: 'film'
  },

  /* 04 ------------------------------------------------------ */
  receipt: {
    plate: 'bg-catcafe.jpg',
    caption: 'PLATE IV — AFTER CLOSING TIME',
    eyebrow: '05 Entrepreneurship',
    title: 'Receipts from Cat Island Café',
    subtitle: 'A student-run café where every yuan of profit leaves the till for animal rescue.',
    org: 'Cat Island Café · Campus Creative Space',
    date: '2024 — 2026',
    notes: [
      "I founded Cat Island Café, designed its brand identity and developed around 12 drinks.",
      "I managed the supply chain and daily operations, from sourcing ingredients to serving customers.",
      "I ran eight community groups with about 600 members in total. One themed event drew more than 200 people."
    ],
    facts: [
      { n: '≈12', l: 'Drinks' }, { n: '≈600', l: 'Group members' }, { n: '200+', l: 'Event attendance' }
    ],
    demo: 'receipt'
  },

  /* 07 ------------------------------------------------------ */
  postcard: {
    plate: 'bg-arcade.jpg',
    caption: 'PLATE VII — THE ARCADE AT DUSK',
    eyebrow: 'CITY & CULTURE',
    title: 'A Map of Foshan',
    subtitle: 'Two talent-district launches, a CityWalk campaign, and a city worth writing home about.',
    org: 'Foshan Talent Service District Launch Events',
    date: 'JUN — NOV 2023',
    notes: [
      'Attended the <b>Zhongxin Community Talent Service Street</b> and <b>Meitao Bay Talent District</b> launch events as a youth-entrepreneur representative.',
      'Introduced talent-policy positioning and startup-support programmes to young audiences.',
      'Took part in media coverage of the district’s <b>CityWalk</b> promotion campaigns.'
    ],
    facts: [
      { n: '2', l: 'Talent-district launches' },
      { n: '1', l: 'Youth-entrepreneur voice' },
      { n: 'CITYWALK', l: 'Media coverage' }
    ],
    demo: 'postcard'
  }
};
