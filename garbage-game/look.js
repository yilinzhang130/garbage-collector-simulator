// Pictures for the screens: icons, truck parts, tiles and little "this goes there" examples. The game shows these in place of text.
const gl = (s, box = 48) => `<svg class="gl" viewBox="0 0 ${box} ${box}" aria-hidden="true">${s}</svg>`, CC = 'currentColor';
const GLYPH = {
  open: gl(P('M9 24h30v17H9z', CC) + L('M9 23L3 13l17 5M39 23l6-10-17 5', CC, 4) + L('M24 14V5M17 8l7-5 7 5', CC, 3.5)),
  shake: gl(B(16, 9, 16, 30, 4, CC) + L('M9 14v20M3 19v10M39 14v20M45 19v10', CC, 4)),
  smell: gl(L('M25 5q-1 15-10 23-6 7 1 12 7 3 12-3 5 3 8-1 2-5-3-8', CC, 4.5) + L('M36 8q5 4 0 8t0 8M44 8q5 4 0 8t0 8', CC, 3)),
  rinse: gl(P('M24 4q15 18 15 27a15 13 0 0 1-30 0Q9 22 24 4z', CC) + L('M16 31q1 7 8 8', '#ffffffb0', 4)),
  fix: gl(L('M10 42l17-19', CC, 7) + P('M19 13l13-9 13 14-7 7-6-6-6 5z', CC)),
  scan: gl(L('M5 15V6h9M34 6h9v9M43 33v9h-9M14 42H5v-9', CC, 4) + L('M6 24h36', '#ff3d9a', 5)),
  clock: gl(E(24, 24, 19, 19, 'none', `stroke="${CC}" stroke-width="5"`) + L('M24 13v11l8 5', CC, 4.5)),
  lock: gl(B(9, 21, 30, 22, 5, CC) + L('M15 21v-6q0-9 9-9t9 9v6', CC, 5)),
  rules: gl(P('M4 9q12-5 19 2v30q-8-6-19-2zM44 9q-12-5-19 2v30q8-6 19-2z', CC)),
  sound: gl(P('M5 17h9L26 7v34L14 31H5z', CC) + L('M33 17q5 7 0 14M39 11q10 13 0 26', CC, 4)),
  mute: gl(P('M5 17h9L26 7v34L14 31H5z', CC) + L('M33 18l11 12M44 18L33 30', CC, 4)),
  keep: gl(P('M8 10h32v17q0 14-16 16Q8 41 8 27z', CC) + L('M9 19h30', '#ffffffb0', 3, 'stroke-dasharray="4 5"')),
  home: gl(P('M24 5l21 18h-6v19H28V30h-8v12H9V23H3z', CC)),
  truck: gl(P('M2 12h27v24H2z', CC) + P('M31 18h8l7 9v9H31z', CC) + E(12, 37, 5.5, 5.5, CC, 'stroke="#fff" stroke-width="2.5"') + E(37, 37, 5.5, 5.5, CC, 'stroke="#fff" stroke-width="2.5"')),
  people: gl(E(17, 15, 8, 8, CC) + P('M3 41q0-16 14-16t14 16z', CC) + E(34, 17, 6, 6, CC) + P('M34 26q11 0 11 15H34q0-9-4-14z', CC)),
  fuel: gl(P('M8 6h20v36H8z', CC) + B(12, 11, 12, 9, 1, '#fff') + L('M30 20h5v14q0 4 4 4t4-4V17l-7-7', CC, 3.5)),
  dump: gl(P('M2 41q6-16 14-15 4-14 13-9 6-5 9 7 7 2 8 17z', CC) + L('M31 5l4 6M40 7l-1 6', CC, 3)),
  ship: gl(P('M3 28h42l-7 14H10z', CC) + B(12, 17, 9, 9, 1, CC) + B(23, 17, 9, 9, 1, CC) + B(23, 6, 9, 9, 1, CC)),
  power: gl(P('M28 3L9 28h12l-3 17 20-26H26z', CC)),
  star: gl(P('M24 4l6 13 14 2-10 10 3 15-13-7-13 7 3-15L4 19l14-2z', CC)),
  flame: gl(P('M25 3q3 9 10 15 6 7 3 16-4 10-14 10T10 34q-3-9 6-17 1 5 5 6 0-12 4-20z', CC)),
  gift: gl(B(6, 20, 36, 23, 3, CC) + B(3, 13, 42, 9, 2, CC) + L('M24 13v30M24 12q-14 0-10-7 6-3 10 7 4-10 10-7 4 7-10 7', '#ffffffc0', 3)),
  bag: gl(P('M13 15q11-7 22 0 13 14 7 25-18 7-36 0-6-11 7-25z', CC) + P('M12 13q3-9 9-7 4-4 9 0 6-1 7 7-12 5-25 0z', CC)),
  brush: gl(L('M42 5L25 24', CC, 7) + P('M24 22q8 4 4 12-7 11-24 9 7-3 7-11 3-11 13-10z', CC)),
  check: gl(L('M8 25l11 12L41 11', CC, 8)), cross: gl(L('M10 10l28 28M38 10L10 38', CC, 8)), to: gl(L('M5 24h34M27 11l14 13-14 13', CC, 6)),
  up: gl(P('M24 5l19 21H31v17H17V26H5z', CC)), down: gl(P('M24 43L5 22h12V5h14v17h12z', CC)),
  plant: gl(P('M3 42V22l12 7v-7l12 7V8h8v14l10 6v14z', CC)), seat: gl(E(24, 14, 10, 10, CC) + P('M6 44q0-19 18-19t18 19z', CC)),
  eye: gl(P('M2 24Q24 0 46 24 24 48 2 24z', CC) + E(24, 24, 8, 8, '#fff') + E(24, 24, 4, 4, CC)), what: gl(L('M15 16q0-10 9-10t9 9q0 6-9 10v5', CC, 6) + E(24, 40, 4, 4, CC)),
};
// Truck parts, big enough to know them at a glance.
const PARTPIC = {
  hose: () => E(52, 44, 32, 32, '#d92d2d') + E(52, 44, 23, 23, '#a81f1f') + [18, 13].map(r => E(52, 44, r, r, 'none', 'stroke="#ff8a7a" stroke-width="3"')).join('') + E(52, 44, 6, 6, '#4b4f57') + L('M82 52q14 4 14-12V26', '#d92d2d', 7) + P('M88 8h16l-3 20H91z', '#4b4f57') + L('M112 6l6-4M114 14h6M112 22l6 4', '#4aa8e0', 4),
  nose: () => B(16, 24, 60, 50, 9, '#0f7c8a') + B(16, 60, 60, 14, 7, '#0a5963') + L('M26 36h40M26 45h40M26 54h28', '#aee6ea', 4) + L('M86 24q8 7 0 14t0 14M98 24q8 7 0 14t0 14M110 24q8 7 0 14t0 14', '#8fc26a', 5),
  lamp: () => P('M44 34L6 78h64L96 40z', '#fff2a8', 'opacity=".75"') + L('M76 84V46', '#4b4f57', 7) + `<g transform="rotate(-18 72 26)">${B(40, 12, 62, 28, 9, '#4b4f57') + B(46, 18, 50, 16, 5, '#ffe36b')}</g>` + B(60, 80, 34, 8, 3, '#35383f'),
  cage: () => B(18, 12, 84, 68, 8, '#6d4bc0') + B(25, 19, 70, 54, 4, '#cbb8f2') + `<g transform="translate(32 22) scale(.46)">${ART.laptop ? ART.laptop(0, 0, 0, 0) : ''}</g>` + L('M37 19v54M50 19v54M63 19v54M76 19v54M87 19v54M25 37h70M25 55h70', '#6d4bc0', 3.5),
  xray: () => B(10, 10, 100, 62, 10, '#3c3f4a') + B(18, 18, 84, 46, 5, '#123f3e') + P('M44 26h32l4 32H40z', 'none', 'stroke="#63f0d8" stroke-width="3"') + B(52, 34, 12, 20, 3, '#63f0d8') + B(55, 30, 6, 5, 1, '#63f0d8') + B(50, 72, 20, 10, 2, '#2a2d36') + B(38, 81, 44, 6, 3, '#2a2d36'),
  crane: () => B(8, 70, 104, 14, 4, '#4b4f57') + L('M94 70V16L38 6', '#4b4f57', 13) + L('M94 70V16L38 6', '#ff7a1a', 8) + L('M40 8v22', '#4b4f57', 3) + P('M30 28h20v7l-10 9-10-9z', '#4b4f57') + `<g transform="translate(16 36) scale(.36)">${ART.chair ? ART.chair(0, 0, 0, 0) : ''}</g>`,
  bench: () => B(8, 38, 104, 12, 4, '#c98a4a') + B(8, 46, 104, 5, 2, '#a8692c') + L('M20 52v32M100 52v32', '#8a5a34', 9) + B(34, 56, 52, 18, 2, '#a8692c') + B(54, 62, 12, 4, 2, '#5a3418') + L('M34 34l22-22', '#8a5a34', 6) + P('M48 6l14-2 10 12-6 6-7-6-6 3z', '#6b7680') + P('M78 36V20h22v16z', '#d92d2d') + L('M84 20v-7h10v7', '#8f1616', 4),
  baler: () => B(6, 14, 20, 62, 4, '#4b4f57') + B(24, 32, 26, 24, 4, '#8a969f') + B(48, 22, 9, 44, 3, '#dfe6ea') + B(60, 16, 50, 56, 5, '#1f6fd1') + B(60, 58, 50, 14, 5, '#154f99') + L('M76 16v56M94 16v56', '#fff', 4) + P('M66 26h8v8h-8zM80 40h9v9h-9zM98 28h8v10h-8z', '#8fb9ee'),
  magnet: () => `<g transform="rotate(180 60 44)">${L('M32 14v24q0 28 28 28t28-28V14', '#d92d2d', 20, 'stroke-linecap="butt"') + L('M32 14v12M88 14v12', '#e9eef1', 20, 'stroke-linecap="butt"')}</g>` + [[40, 86], [66, 88]].map(([x, y]) => B(x, y - 14, 14, 16, 3, '#e8503a') + B(x, y - 14, 14, 4, 2, '#e9eef1')).join('') + L('M20 88l-6 6M104 88l6 6', '#ffc62e', 4),
  medbox: () => B(14, 26, 92, 54, 9, '#fff', 'stroke="#c2257a" stroke-width="6"') + L('M44 26v-9h32v9', '#c2257a', 6) + P('M53 34h14v11h11v14H67v11H53V59H42V45h11z', '#c2257a'),
  tools: () => L('M40 30V14h40v16', '#8f1816', 7) + B(10, 30, 100, 50, 7, '#d5302c') + B(10, 30, 100, 16, 7, '#ee5a3f') + B(50, 40, 20, 14, 3, '#ffc62e') + L('M10 54h100', '#a72320', 4),
  chart: () => B(10, 8, 100, 74, 8, '#fff') + L('M24 22v46h74', '#20303a', 4) + L('M32 58l16-14 14 8 28-28', '#1d7d4a', 7) + P('M80 18l18-2-2 18z', '#1d7d4a'),
  paint: () => B(18, 34, 46, 46, 6, '#2fa9b8') + E(41, 34, 23, 8, '#7fd3dc') + P('M24 36v18q6 8 8-2V38z', '#7fd3dc') + L('M106 8L82 40', '#8a5a34', 8) + P('M84 34q10 4 6 14-6 14-20 14 5-6 3-14 1-14 11-14z', '#ee5a3f'),
  book: () => P('M8 18q28-10 50 2v58Q34 68 8 76zM112 18Q84 8 62 20v58q24-10 50-2z', '#c9803a') + P('M14 16q24-8 44 4v52q-20-10-44-4zM106 16q-24-8-44 4v52q20-10 44-4z', '#fff8e8') + [[22, 26], [38, 28], [70, 28], [86, 26]].map(([x, y], i) => B(x, y, 13, 13, 3, ['#1f6fd1', '#d5302c', '#93602f', '#6d4bc0'][i]) + B(x, y + 18, 13, 13, 3, '#dcd2b8')).join(''),
};
const partPic = k => `<svg class="pp" viewBox="0 0 120 92" aria-hidden="true">${PARTPIC[k]()}</svg>`;
const SACK = `<svg viewBox="0 0 120 110" aria-hidden="true">${E(60, 100, 48, 8, '#20303a', 'opacity=".2"')}${P('M30 34q30-16 60 0 26 30 20 58-50 18-100 0-6-30 20-58z', '#3a3d47')}${P('M76 28q10 2 14 6 26 30 20 58-14 6-34 8 20-34 0-72z', '#25272f')}${P('M24 36q8-22 20-18 14-10 26 0 18-6 26 18-36 14-72 0z', '#555966')}${E(60, 34, 28, 8, '#17181d')}${L('M34 52q-12 18-12 34', '#6d7180', 4)}</svg>`;
const COIN = `<svg viewBox="0 0 120 110" aria-hidden="true">${[[44, 82], [44, 68], [84, 84], [44, 54], [84, 70]].map(([x, y]) => E(x, y + 5, 30, 12, '#c9830a') + E(x, y, 30, 12, '#ffc62e') + E(x, y, 20, 7, '#ffe07a')).join('')}</svg>`;
const RING = `<svg viewBox="0 0 120 110" aria-hidden="true">${E(60, 98, 34, 6, '#20303a', 'opacity=".2"') + E(60, 66, 32, 30, 'none', 'stroke="#d99a14" stroke-width="13"') + E(60, 64, 32, 30, 'none', 'stroke="#ffc62e" stroke-width="9"') + P('M60 6l16 14-16 18-16-18z', '#b5e6ee') + P('M60 6l16 14H44z', '#e6fafd') + L('M94 24l8-8M100 38h11M26 24l-8-8', '#ffc62e', 5)}</svg>`;

const pic1 = (d, o = 0, v = 0, r = 0, f = 0) => sprite(ITEMS[d].art || d, o, v, r, f);
const hat = k => `<i class="hat" style="--c:${TYPES[k].c}" title="${TYPES[k].n}">${ICON[k]}</i>`;
// "This thing goes there."
const eg = (d, k, o = 0, v = 0, r = 0) => `<span class="eg">${pic1(d, o, v, r)}${GLYPH.to}${hat(k)}</span>`;
const dots = (n, of) => `<span class="dots">${[...Array(of)].map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
// The three things a place is known for.
const known = pool => [...new Set(pool)].slice(0, 3).map(d => pic1(d, 0, 0)).join('');
const GOOD_AT = { kevin: ['E'], fang: ['K'], bo: ['F'], ana: ['H', 'M'], lin: ['R', 'K', 'N', 'H'], lou: [], mei: ['R'], gu: ['H'] };
const speed = sp => sp > 6 ? 1 : sp > 4.5 ? 3 : sp > 3.6 ? 4 : 5;
const PAYPIC = { 'Pickup fees': 'bag', 'Streak bonus': 'flame', 'Training pay': 'gift', 'Dumping cost': 'dump', Wages: 'people', 'Ship ticket': 'ship', 'Plant power': 'power', Fuel: 'fuel', 'Burning clean trash': 'flame' };
// The medical licence, with a stamp once you passed the exam.
const licence = ok => `<svg class="card2 ${ok ? '' : 'none'}" viewBox="0 0 200 124" aria-hidden="true">${B(2, 2, 196, 120, 12, '#fff', 'stroke="#c2257a" stroke-width="4"')}${B(2, 2, 196, 30, 10, '#c2257a')}${W(100, 24, 18, '#fff', 'MEDICAL LICENCE')}${B(14, 42, 52, 64, 4, '#a4d8d8')}${E(40, 70, 15, 17, '#f0c49b')}${P('M24 62q4-20 32-12l6 5-26 4z', '#d92d2d')}${P('M18 106q2-20 22-20t22 20z', '#2f9e8f')}${L('M78 52h100M78 66h70M78 80h84', '#c3ccd3', 6)}${ok ? `<g transform="rotate(-12 150 98)">${B(112, 84, 74, 26, 5, 'none', 'stroke="#1d7d4a" stroke-width="4"')}${W(149, 104, 18, '#1d7d4a', 'PASSED')}</g>` : ''}</svg>`;
// What stands on each page of the rulebook.
const SHOW = {
  sh: { R: ['Clean and empty', 'can water jar textbook cardboard kettle glass jeans'], K: ['Food that rots', 'peel eggs fishbone tealeaves crayfish watermelon chickenbones leaves'], N: ['Dirty, mixed or hard', 'napkins bigbone receipt nappy plate coconut clams toothbrush'], H: ['Dangerous', 'battery paint nail lighter tube oil thermo firecrackers'], E: ['Plug or screen', 'laptop printer phone cables'], F: ['Big things', 'chair fridge bicycle floorlamp'], M: ['Blood and needles', 'needle scalpel testtube vial'] },
  sf: { R: ['Empty and dry', 'can water jar textbook cardboard milkcarton coffeecup glass'], K: ['Food and greasy paper', 'bigbone clams coconut napkins peel avocado filter hair'], N: ['Everything else', 'plate mirror sneakers wineglass icepack nappy bag crisps'], H: ['Dangerous', 'battery paint lighter tube oil thermo'], E: ['Plug or screen', 'laptop printer phone cables'], F: ['Big things', 'chair fridge bicycle floorlamp'] },
};
