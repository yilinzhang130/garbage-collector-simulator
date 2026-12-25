// The recycling plant: a belt where you name the material, machines, products and customer orders.
const PLANT = { c: 900, u: 8, power: 15, belt: 12, sec: 7, goal: 10 };
const MATS = {
  paper: { n: 'Paper', c: '#b9781d', d: '#8c5810', e: 'officepaper', k: 'No sound. It tears at the edge.' },
  metal: { n: 'Metal', c: '#5d6a78', d: '#434e59', e: 'can', k: 'Ting! It rings.' },
  glass: { n: 'Glass', c: '#1f8a6b', d: '#14644d', e: 'glass', k: 'Clink. Cold and hard.' },
  plastic: { n: 'Plastic', c: '#c8416f', d: '#962c50', e: 'water', k: 'Tock. Light, and it bends back.' },
  cloth: { n: 'Cloth', c: '#6a55b5', d: '#4c3b8a', e: 'tshirt', k: 'Not a sound. It just folds.' },
  compost: { n: 'Compost', c: '#6f5230', d: '#4f3a20', e: 'peel', k: 'Squish.' },
};
const MADE = {
  paper: 'newspaper cardboard pizza textbook medicine milkcarton magazine redenvelope eggcarton papertube officepaper giftbox0 card card0',
  metal: 'can tuna pan keys hangers kettle stapler cookietin cookietin0 frame mooncake1 capsules0 torch torch0 dish crutches',
  glass: 'glass perfume jar wine lollyjar', plastic: 'water yogurt shampoo detergent bleach ivbag', cloth: 'tshirt sneakers jeans teddy teddy0',
};
const MAT = {}; for (const m in MADE) for (const d of MADE[m].split(' ')) MAT[d] = m;
const matOf = (d, box) => box === 'K' ? 'compost' : MAT[d] || '';
// Things that look like one material and are another, with what you hear when you knock.
const KNOCK = { capsules0: 'A tiny ting. Thin, and it stays bent.', milkcarton: 'A dull pat. It tears, and it has a shiny skin.', perfume: 'Clink. Heavy for its size.', giftbox0: 'No sound. The gold is only printed on.', torch: 'Ting. The paint is chipped, and it shines below.', torch0: 'Ting. The paint is chipped, and it shines below.', ivbag: 'Pff. It bends and bounces back.', crutches: 'Ting! Light, but it rings.', mooncake1: 'Ting! It only looks like a jewel box.', stapler: 'Clack. Heavy, with a spring inside.', medicine: 'No sound. It folds flat.', cookietin0: 'Bong! Like a drum.', cookietin: 'Bong! Like a drum.', sneakers: 'Flop. Cloth and laces.', lollyjar: 'Clink. Cold, and very clean.', bleach: 'Tock. The handle bends.' };
const STOW = {
  mirror: 'Clink, but there is silver paint on the back.', plate: 'Clunk. It is fired clay, not glass.', pot: 'Clunk. Dusty red clay.', photos: 'No sound. It will not tear, it has a plastic skin.', receipt: 'No sound. Slippery, and a nail leaves a black line.', foamcup: 'Squeak. Still oily inside.', napkins: 'Soft and a bit wet.', painting: 'Crunch. That is the glitter.', toothpaste: 'It folds and stays folded, with plastic on top.', cup: 'Pat. There is a shiny film inside.',
};
const HARD = new Set([...Object.keys(KNOCK), 'frame', 'card', 'teddy', 'dish', 'keys']);

const MACHINES = {
  paper: { n: 'Paper mill', c: 0, s: 'Boils old paper and rolls it flat again.' },
  compost: { n: 'Compost tank', c: 0, s: 'Turns kitchen waste into black soil.' },
  plastic: { n: 'Plastic press', c: 320, s: 'Melts bottles and presses them into shape.' },
  cloth: { n: 'Sewing room', c: 320, s: 'Cuts, sews and never asks where it came from.' },
  glass: { n: 'Glass furnace', c: 380, s: 'Very hot. Very pretty.' },
  metal: { n: 'Smelter', c: 450, s: 'Cans go in. Almost anything comes out.' },
};
const GOODS = {
  notebook: { n: 'Notebook', m: 'paper', u: 3, p: 18 }, lantern: { n: 'Paper lantern', m: 'paper', u: 7, p: 48 },
  soil: { n: 'Bag of soil', m: 'compost', u: 4, p: 16 }, roses: { n: 'Rose bush', m: 'compost', u: 9, p: 42 },
  flowerpot: { n: 'Flowerpot', m: 'plastic', u: 2, p: 14 }, bench: { n: 'Park bench', m: 'plastic', u: 7, p: 56 },
  tote: { n: 'Shopping bag', m: 'cloth', u: 2, p: 18 }, quilt: { n: 'Patchwork quilt', m: 'cloth', u: 5, p: 54 },
  tumbler: { n: 'Drinking glass', m: 'glass', u: 2, p: 14 }, lamp: { n: 'Glass lamp', m: 'glass', u: 6, p: 48 },
  bell: { n: 'Bicycle bell', m: 'metal', u: 3, p: 27 }, rooster: { n: 'Roof rooster', m: 'metal', u: 7, p: 70 },
};
const WANT = {
  notebook: [['Class 3B', 'The old ones are full of goose drawings.'], ['Sunrise Office', 'The boss wants to write things down.']],
  lantern: [['Crayfish King', 'For the terrace. They must survive garlic.'], ['The Wu family', 'Our new flat has no lights yet.']],
  soil: [['Mrs. Chen', 'The cat dug up my last bag.'], ['Class 3B', 'We are growing one bean each.']],
  roses: [['Golden Scissors', 'For the window. Customers wait a long time.'], ['The mayor', 'I forgot an anniversary. Please hurry.']],
  flowerpot: [['Mrs. Chen', 'Seven plants, six pots. You see the problem.'], ['Sunrise Office', 'The plant on floor nine needs a home.']],
  bench: [['The mayor', 'The park has many pigeons and nowhere to sit.'], ['Golden Scissors', 'The queue goes around the corner.']],
  tote: [['The student flat', 'We carry everything in our hoods now.'], ['Night market', 'For customers who buy too many dumplings.']],
  quilt: [['Golden Years home', 'Grandma Li says the nights are cold.'], ['The Wu family', 'We packed all our blankets. Somewhere.']],
  tumbler: [['The student flat', 'We drink from bowls. Please help.'], ['Crayfish King', 'Three broke last night. It was a birthday.']],
  lamp: [['Old Zhao\'s workshop', 'I can fix lamps. I cannot make a pretty one.'], ['Mrs. Chen', 'I read at night. So does the cat.']],
  bell: [['Class 3B', 'We want to be heard from very far away.'], ['Old Zhao\'s workshop', 'Eleven bicycles, no bell.']],
  rooster: [['The mayor', 'The town hall roof looks lonely.'], ['Golden Years home', 'It must point north. The last one pointed at lunch.']],
};
// How well each helper runs the belt alone. Lessons close the gap.
const BELT_SK = { kevin: .8, fang: .87, bo: .84, ana: .9, lin: .99, lou: .9, mei: .93, gu: .92 };
const newPlant = () => ({ m: ['paper', 'compost'], pile: {}, shelf: {}, sold: {}, orders: [], done: 0, man: '', belt: null, rep: null, nights: 0 });

// kept: right things your machines want. wrong: things you put in Recycle by mistake. other: right things for machines you do not own.
function makeBelt(kept, wrong, other) {
  const paperlike = shuffle(kept).sort((a, b) => HARD.has(b.d) - HARD.has(a.d)), mix = paperlike.slice(0, 4), rest = shuffle(paperlike.slice(4));
  const mine = [...mix, ...rest.slice(0, 4)], easy = rest.slice(4), one = L => { const s = new Set(); return shuffle(L).filter(x => !s.has(x.d) && s.add(x.d)); };
  if (!mine.length) return null;
  const strange = [...one(wrong).slice(0, 2), ...one(other).sort((a, b) => HARD.has(b.d) - HARD.has(a.d)).slice(0, 1)];
  for (const d of shuffle(Object.keys(STOW))) if (strange.length < Math.min(4, mine.length) && !strange.some(x => x.d === d)) strange.push({ d, v: 0, o: ITEMS[d].o || 0 });
  const cut = x => ({ d: x.d, v: x.v, o: ITEMS[x.d].V.length > 1 ? 1 : x.o, r: x.r || 0 }), auto = {};
  for (const x of easy) auto[matOf(x.d)] = (auto[matOf(x.d)] || 0) + 1;
  return { q: shuffle([...mine.map(x => ({ ...cut(x), m: matOf(x.d) })), ...strange.map(x => ({ ...cut(x), m: '' }))]), a: [], auto, t: 0 };
}
const beltWhy = x => x.m ? `It is ${MATS[x.m].n.toLowerCase()}.` : MAT[x.d] && truthOf(x) ? `It is ${MATS[MAT[x.d]].n.toLowerCase()}. No machine for that yet.` : ver(x).bad || ver(x).why;
const beltKnock = x => { const v = ver(x); return x.m || MAT[x.d] && truthOf(x) ? KNOCK[x.d] || MATS[MAT[x.d]].k : STOW[x.d] || v.sh || v.op || v.sm || 'You turn it over twice. It does not feel right.'; };
const truthOf = x => truth({ ...make(x.d, x.v), o: x.o, r: x.r }).t === 'R';
// Put the belt's result into the piles. A wrong thing in a machine jams it and costs two pieces.
function runBelt(pl, by = '') {
  const b = pl.belt, got = { ...b.auto }, wrong = [], jam = {}; let right = 0;
  b.q.forEach((x, i) => { const a = b.a[i] || ''; if (a === x.m) { right++; if (a) got[a] = (got[a] || 0) + 1; } else { wrong.push({ ...x, a }); if (a) jam[a] = (jam[a] || 0) + 2; } });
  const clean = right === b.q.length; if (clean) for (const m of pl.m) if (m !== 'compost') got[m] = (got[m] || 0) + 1;
  for (const m of new Set([...Object.keys(got), ...Object.keys(jam)])) { const n = Math.max(0, (pl.pile[m] || 0) + (got[m] || 0) - (jam[m] || 0)); got[m] = n - (pl.pile[m] || 0); pl.pile[m] = n; }
  pl.rep = { right, total: b.q.length, wrong, got: { ...pl.rep?.got, ...got }, jam, clean, by }; pl.belt = null; pl.nights++;
}
const helperBelt = (pl, id, t = 0) => { const s = BELT_SK[id], p = s + (1 - s) * .28 * t; pl.belt.a = pl.belt.q.map(x => Math.random() < p ? x.m : some(['', ...pl.m.filter(m => m !== 'compost')].filter(m => m !== x.m))); runBelt(pl, id); };
const makeOrder = (day, pl) => {
  const used = pl.orders.map(o => o.p), all = Object.keys(GOODS).filter(p => !used.includes(p)), mine = all.filter(p => pl.m.includes(GOODS[p].m)), tease = pl.orders.some(o => !pl.m.includes(GOODS[o.p].m));
  const p = some(mine.length && (tease || pl.orders.length < 2 || Math.random() < .6) ? mine : all), g = GOODS[p], big = g.p > 30, n = big ? 1 + (Math.random() < .3) : 2 + (Math.random() * 2 | 0), w = some(WANT[p]);
  return { p, n, w: w[0], s: w[1], due: day + 2 + (Math.random() * 2 | 0) + (big ? 1 : 0), x: Math.round(n * g.p * 1.55 / 5) * 5 };
};
const orders = (day, pl) => { while (pl.orders.length < 3) pl.orders.push(makeOrder(day, pl)); };
// The shop follows half of what the market does to the material.
const shopPrice = (pl, p, px) => { const m = GOODS[p].m, f = px ? px[m === 'compost' ? 'food' : m] : 1; return Math.max(1, Math.round(GOODS[p].p * (1 + (f - 1) / 2) * .85 ** (pl.sold[p] || 0))); };

/* drawings: what the machines make */
Object.assign(ART, {
  notebook: () => B(26, 18, 68, 88, 6, '#b9781d') + B(34, 18, 60, 88, 6, '#e0a23c') + B(46, 34, 36, 22, 3, '#fff8e8') + L('M52 42h24M52 49h16', '#b9781d', 3) + [28, 44, 60, 76, 92].map(y => L(`M22 ${y}h14`, '#5d6a78', 4)).join(''),
  lantern: () => L('M60 2v14', '#7a4a18', 4) + B(44, 14, 32, 9, 3, '#7a4a18') + E(60, 54, 42, 34, '#e2553d') + E(60, 54, 27, 34, '#f0785a') + E(60, 54, 11, 34, '#ffc27a') + B(44, 84, 32, 8, 3, '#7a4a18') + L('M52 92v14M60 92v18M68 92v14', '#ffc62e', 4),
  soil: () => P('M28 26h64l8 78q-40 10-80 0z', '#7a5a34') + P('M28 26q32 14 64 0l-4-12q-28 8-56 0z', '#5c4123') + B(38, 50, 44, 34, 5, '#fff8e8') + L('M60 78V62', '#1d7d4a', 4) + P('M60 66q-14 0-14-12 14 0 14 12zM60 62q0-11 14-11 0 12-14 11z', '#2f9e5c'),
  roses: () => P('M38 78h44l-6 30H44z', '#c96a3a') + B(34, 72, 52, 11, 3, '#e07f4a') + E(60, 48, 38, 30, '#2f8a50') + E(44, 60, 18, 14, '#27733f') + [[40, 34], [66, 26], [82, 48], [54, 54]].map(([x, y]) => E(x, y, 11, 10, '#d93a5b') + E(x, y, 5, 4.5, '#ff7d95')).join(''),
  flowerpot: () => P('M32 42h56l-9 62H41z', '#c8416f') + B(26, 28, 68, 18, 5, '#e35a88') + P('M44 52h8l4 46h-7z', '#ffffff55'),
  bench: () => B(10, 26, 100, 12, 4, '#c8416f') + B(10, 44, 100, 12, 4, '#e35a88') + B(6, 66, 108, 13, 4, '#d44c79') + L('M22 26v80M98 26v80', '#434e59', 7) + L('M14 106h18M88 106h18', '#434e59', 6),
  tote: () => L('M42 40q0-32 18-32t18 32', '#4c3b8a', 6) + P('M26 38h68l6 68H20z', '#6a55b5') + P('M26 38h34v68H20z', '#7f6bcc') + P('M60 88q-20-14-16-24 6-10 16 0 10-10 16 0 4 10-16 24z', '#ffc62e'),
  quilt: () => [0, 1, 2].flatMap(r => [0, 1, 2].map(c => B(18 + c * 28, 18 + r * 28, 28, 28, 0, ['#6a55b5', '#ffc62e', '#2fa9b8', '#e2553d', '#fff8e8'][(r * 2 + c * 3) % 5]))).join('') + L('M18 46h84M18 74h84M46 18v84M74 18v84', '#fff', 2, 'stroke-dasharray="4 5"') + B(18, 18, 84, 84, 3, 'none', 'stroke="#4c3b8a" stroke-width="5"'),
  tumbler: () => P('M32 18h56l-8 88H40z', '#bfeadd', 'opacity=".9"') + P('M35 48h50l-5 58H40z', '#7fd0b8') + P('M42 24h9l5 74h-8z', '#fff', 'opacity=".7"') + E(60, 18, 28, 5, '#e4f8f1'),
  lamp: () => P('M36 14h48l20 42H16z', '#1f8a6b') + P('M46 14h12l-6 42H34z', '#ffc62e') + P('M62 14h12l12 42H68z', '#e2553d') + L('M36 14h48l20 42H16z', '#20303a', 4) + B(55, 56, 10, 40, 2, '#8c5810') + E(60, 100, 26, 8, '#8c5810'),
  bell: () => E(60, 66, 42, 34, '#8d9aa8') + P('M18 66q0-36 42-36t42 36z', '#b8c3cd') + P('M32 58q4-18 22-20', 'none', 'stroke="#fff" stroke-width="6" stroke-linecap="round"') + E(60, 32, 8, 7, '#5d6a78') + B(86, 74, 28, 9, 4, '#434e59') + B(40, 96, 40, 9, 3, '#434e59'),
  rooster: () => L('M60 74v34M34 88h52', '#434e59', 5) + W(30, 104, 15, '#434e59', 'W') + W(91, 104, 15, '#434e59', 'E') + P('M22 44q-8-26 10-34 0 24 20 26 14 2 20-16l10-2q8 0 8 8l10 5-11 4q0 36-30 36-28 0-37-27z', '#5d6a78') + P('M70 14q0-10 6-6 4-8 8 0 8-4 6 6z', '#d5302c') + P('M86 34q6 8 0 12-5-4 0-12z', '#d5302c') + E(82, 24, 2.6, 2.6, '#fff'),
});
const machine = (m, on = 1) => { const c = on ? MATS[m].c : '#b8b09a', d = on ? MATS[m].d : '#958d78', w = on ? '#fff8e8' : '#ddd5bf', f = on ? '#ffc62e' : '#cfc6ae', S = {
  paper: B(10, 40, 100, 50, 6, c) + E(34, 40, 18, 18, d) + E(34, 40, 8, 8, w) + E(86, 40, 18, 18, d) + E(86, 40, 8, 8, w) + P('M34 22h52v7H34z', w) + P('M104 40q18 2 14 30l-8 18V46z', w) + B(24, 66, 40, 12, 3, d),
  metal: P('M20 34h80l-12 52H32z', c) + B(14, 24, 92, 14, 5, d) + E(60, 30, 36, 6, on ? '#ff8a2a' : f) + P('M96 34q12 6 8 34', 'none', `stroke="${on ? '#ff8a2a' : f}" stroke-width="7" stroke-linecap="round"`) + B(38, 86, 44, 8, 2, d),
  glass: P('M16 92V52q0-36 44-36t44 36v40z', c) + P('M40 92V64q0-18 20-18t20 18v28z', '#20303a') + P('M46 92q-4-16 8-26 0 8 6 10 2-8 8-12-2 10 5 16 3 6 0 12z', on ? '#ff8a2a' : f) + B(82, 2, 14, 26, 2, d),
  plastic: B(16, 78, 88, 14, 4, d) + B(22, 8, 76, 16, 4, d) + L('M30 24v54M90 24v54', d, 7) + B(38, 24, 44, 20, 3, c) + L('M60 6v18', d, 10) + B(42, 60, 36, 18, 3, on ? '#ff9dbd' : f),
  cloth: B(12, 80, 96, 12, 4, d) + P('M20 80V40q0-12 12-12h62q10 0 10 10v18H84V50H46v30z', c) + L('M94 56v18', '#20303a', 3) + E(28, 26, 8, 8, f) + L('M28 26q40-22 66 30', f, 2) + P('M66 76h40v6H66z', on ? '#2fa9b8' : w) + E(100, 40, 8, 8, w),
  compost: B(18, 34, 84, 58, 10, c) + B(12, 26, 96, 14, 6, d) + B(40, 52, 40, 30, 4, '#3b2a16') + L('M60 26V10', '#2f9e5c', 4) + P('M60 16Q44 16 44 2q16 0 16 14zM60 12Q60 0 76 0q0 12-16 12z', '#2f9e5c') + (on ? E(50, 68, 4, 3, '#e07f4a') + E(66, 74, 4, 3, '#ffc62e') : '') }; return `<svg viewBox="0 0 124 96" aria-hidden="true">${S[m]}</svg>`; };
const factory = own => `<svg class="card2 ${own ? '' : 'none'}" viewBox="0 0 200 124" aria-hidden="true">${B(150, 14, 18, 60, 2, '#8c5810')}${B(147, 10, 24, 9, 3, '#6e440b')}${E(166, 4, 9, 5, '#fff', 'opacity=".8"')}${P('M14 116V60l34-22v22l34-22v22l34-22v22h70v56z', '#0f6b78')}${P('M14 60l34-22v10L14 70zM48 60l34-22v10L48 70zM82 60l34-22v10L82 70z', '#0a4a54')}${[26, 60, 94].map(x => B(x, 76, 20, 16, 2, '#ffdf8a')).join('')}${B(134, 78, 38, 38, 3, '#ffc62e')}${L('M134 88h38M134 98h38M134 108h38', '#c9830a', 2)}${L('M4 118h192', '#20303a', 5)}</svg>`;
