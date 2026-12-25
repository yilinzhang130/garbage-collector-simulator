// Helpers you hire each morning. sp: seconds per item. sk: chance of being right by type. hb: the bad habit.
// med: may work at clinics. ef: takes electronics and furniture. fix: repairs things if you have the workbench.
const CREW_DAY = 3, EXTRA_BAG = 5; // a bigger crew gets bigger bags and one more place each, but no extra time
const SK = (R, K, N, H, E, F, M) => ({ R, K, N, H, E, F, M });
const CREW = {
  kevin: { n: 'Kevin', job: 'Student from the flat. Very fast thumbs.', w: 48, sp: 3.4, sk: SK(.95, .92, .92, .92, .98, .9, .5), ef: 1, hb: 'dirty', good: 'Fast. Knows electronics', weak: 'Never rinses or empties anything.', learn: 'Kevin promises to look inside bottles.' },
  fang: { n: 'Auntie Fang', job: 'Ran a restaurant kitchen for thirty years.', w: 56, sp: 4.6, sk: SK(.95, .99, .95, .93, .8, .8, .5), hb: 'food', good: 'Kitchen waste, splits leftovers', weak: 'Thinks big bones and nut shells are kitchen waste.', learn: 'Auntie Fang writes down: big bones are normal trash.' },
  bo: { n: 'Big Bo', job: 'Carries pianos upstairs for fun.', w: 52, sp: 5, sk: SK(.93, .9, .97, .93, .97, .99, .5), ef: 1, fix: 1, hb: 'bin', good: 'Furniture. Repairs things at your workbench', weak: 'Throws small things into Normal when bored.', learn: 'Big Bo says small things matter too.' },
  ana: { n: 'Nurse Ana', job: 'Does nights at the clinic and days with you.', w: 60, sp: 4.8, sk: SK(.96, .96, .96, .99, .85, .85, .98), med: 1, hb: 'careful', good: 'Hazard and medical. Not afraid of clinics', weak: 'Calls every soap and candle a hazard.', learn: 'Nurse Ana agrees that shampoo is not poison.' },
  lin: { n: 'Professor Lin', job: 'Wrote the city rulebook. Reads every label.', w: 62, sp: 8.5, sk: SK(.99, .99, .99, .99, .99, .99, .6), ef: 1, hb: 'slow', good: 'Almost never wrong. Best where nobody hurries him', weak: 'Very slow. Tells the story of every bottle.', learn: '' },
  lou: { n: 'Lucky Lou', job: 'Please do not ask about his last job.', w: 44, sp: 3.2, sk: SK(.95, .93, .94, .94, .97, .95, .5), ef: 1, hb: 'pocket', good: 'Cheap and fast', weak: 'Valuable things end up in his pockets.', learn: 'Lou empties his pockets. Mostly.' },
  mei: { n: 'Mei', job: 'Wants to save the planet, all of it, today.', w: 48, sp: 3.8, sk: SK(.98, .95, .97, .95, .85, .8, .5), hb: 'green', good: 'Paper, clothes, bottles. Rinses everything', weak: 'Recycles dirty paper and plastic bags too.', learn: 'Mei accepts that greasy paper is lost.' },
  gu: { n: 'Mr. Gu', job: 'Worked in a battery factory. Lost his glasses.', w: 46, sp: 4.4, sk: SK(.95, .94, .95, .99, .92, .85, .5), ef: 1, hb: 'blind', good: 'Paint, oil, batteries', weak: 'Never sees what is hidden inside.', learn: 'Mr. Gu will shake things before he throws them.' },
};
const LOOKS = {
  food: ['bigbone', 'coconut', 'walnut', 'cornhusk', 'clams'],
  green: ['newspaper', 'pizza', 'cup', 'dirtybox', 'napkins', 'receipt', 'bag', 'plate', 'eggcarton', 'officepaper', 'foamcup', 'photos', 'mirror', 'toothpaste', 'balloons', 'crisps', 'wrap', 'tshirt', 'pens'],
  careful: ['shampoo', 'perfume', 'detergent', 'toothpaste', 'candles', 'pens', 'painting', 'ashtray', 'tape', 'medicine', 'bulb', 'pot', 'sponge'],
  worth: ['pan', 'kettle', 'keys', 'perfume', 'textbook', 'crutches', 'sneakers'],
};
const SLIP = [1, .45, .18, .05], some = a => a[Math.random() * a.length | 0];
const bigThing = x => { const v = ver(x), t = v.whole ? v.whole.t : v.t; return t === 'E' || t === 'F'; };

// What does this helper do with this item? The item itself is only changed when they finish.
// sf: how many days this helper has worked in San Francisco. New people still follow Shanghai's rules now and then.
const OLD_RULES = [.55, .3, .12];
function plan(id, x, { t = 0, boxes, bench, sf = 0, sure } = {}) {
  const c = CREW[id], v = ver(x), y = { ...x }, off = SLIP[t], slip = r => Math.random() < r * off;
  if (v.find && !x.took) {
    if (c.hb === 'pocket' && slip(1)) return { k: truth(x).t, pocket: 1 };
    if (c.hb !== 'blind' || !slip(.9)) return { give: 1 };
  }
  if (c.hb === 'pocket' && (bigThing(x) || LOOKS.worth.includes(x.d)) && slip(.22)) return { k: v.whole ? v.whole.t : v.t, lose: 1 };
  if (v.kids) {
    if (v.hz && c.hb === 'blind' && slip(.9)) return { k: (ITEMS[x.d].V.find(z => !z.hz && z.t) || { t: 'N' }).t };
    if (v.hz && (v.t || 'H') === 'M' && !c.med) return { give: 1 };
    return { split: 1 };
  }
  if (v.hz && c.hb === 'blind' && slip(.9)) return { k: (ITEMS[x.d].V.find(z => !z.hz && z.t) || { t: 'N' }).t };
  const dirty = v.need === 'open' && !x.o || v.need === 'rinse' && !x.r;
  if (dirty && c.hb === 'dirty' && slip(.85)) return { k: v.t };
  if (dirty && c.hb === 'blind' && v.need === 'open' && slip(.6)) return { k: v.t };
  if (v.need === 'open' || v.raw) y.o = 1;
  if (v.need === 'rinse') y.r = 1;
  if (c.fix && bench && v.fx && v.ev !== 'phone') y.f = 1;
  const T = truth(y).t, prep = { o: y.o, r: y.r, f: y.f };
  if (PLACE.c === 'sf' && Math.random() < (OLD_RULES[sf] || 0)) { const o = truthIn('sh', y).t; if (o !== T && !(T === 'K' && c.hb === 'food' && LOOKS.food.includes(x.d))) return { k: o, ...prep }; }
  if (T === 'N' && c.hb === 'food' && LOOKS.food.includes(x.d) && slip(.95)) return { k: 'K', ...prep };
  if (T === 'N' && c.hb === 'green' && LOOKS.green.includes(x.d) && slip(.6)) return { k: 'R', ...prep };
  if (T !== 'H' && c.hb === 'careful' && LOOKS.careful.includes(x.d) && slip(.85)) return { k: 'H', ...prep };
  if ('RKH'.includes(T) && c.hb === 'bin' && slip(.22)) return { k: 'N', ...prep };
  if (!sure && Math.random() > 1 - (1 - c.sk[T]) * off) return { k: some(['R', 'K', 'N'].filter(b => b !== T)), ...prep };
  return { k: boxes && !boxes.includes(T) ? 'N' : T, ...prep };
}
// Everybody at the table looks after up to two boxes. Easy things for those boxes go straight to their own pile.
// Anything with something hidden in it, and everything for the other boxes, stays with you.
// Here people only take what they feel sure about, so their mistakes all come from the bad habit.
// STARTS: a safe first pair for everybody. The habit shows when the player gives them a box where it hurts.
const JOBS = 2, STARTS = { kevin: ['E', 'N'], fang: ['K', 'R'], bo: ['F', 'R'], ana: ['H', 'N'], lin: ['R', 'H'], lou: ['R', 'N'], mei: ['K', 'N'], gu: ['H', 'K'] };
const canDo = (id, b) => (b !== 'M' || !!CREW[id].med) && (!'EF'.includes(b) || !!CREW[id].ef);
const takes = (id, x, jobs, o) => {
  if (x.tale || x.mine || bigThing(x) && !CREW[id].ef) return false;
  const p = (x.ps = x.ps || {})[id] = x.ps[id] || plan(id, x, { ...o, sure: 1 }); if (p.split || p.give || !jobs.includes(p.k)) return false;
  x.p = p; return true;
};
// Three people on the board each morning, and the extra places that a bigger crew can visit.
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const board = hired => shuffle(Object.keys(CREW).filter(id => !hired.includes(id))).slice(0, 3);
const extras = today => shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter(h => !today.includes(h))).slice(0, 3);
const extraReq = (day, ex) => Object.fromEntries(ex.map(h => [h, [some(HOUSES[h][Math.random() < .5 ? 'E' : 'F'])]]));

// Faces, 120 by 120.
const man = (skin, dark, shirt, back = '') => back + P('M14 120q2-34 32-36h28q30 2 32 36z', shirt) + P('M50 76h20v14q-10 9-20 0z', dark) + E(33, 56, 6, 8, dark) + E(87, 56, 6, 8, dark) + P('M34 46q0-28 26-28t26 28v14q0 28-26 28T34 60z', skin);
const eyes = (y = 54, c = '#26282e') => E(49, y, 3.6, 4.4, c) + E(71, y, 3.6, 4.4, c);
const smile = (c = '#7a2d20') => L('M50 71q10 8 20 0', c, 3.5);
const FACE = {
  kevin: () => man('#f2c79c', '#dba877', '#6d4bc0') + P('M30 48q-2-34 30-36 34 0 30 36-6-12-12-16l-8 8-6-9-10 9-7-8q-12 4-17 16z', '#26222c') + eyes() + smile() + L('M31 50q0-42 29-42t29 42', '#d5302c', 6) + B(24, 46, 12, 22, 6, '#d5302c') + B(84, 46, 12, 22, 6, '#d5302c'),
  fang: () => man('#efc096', '#d39c6c', '#7fb6d6', E(60, 14, 17, 14, '#5b5660')) + P('M31 50q-2-32 29-34 31 2 29 34-8-16-29-17-21 1-29 17z', '#5b5660') + P('M30 36q30-20 60 0v9q-30-18-60 0z', '#d5302c') + eyes(56) + L('M43 47q6-4 11 0M66 47q6-4 11 0', '#5b5660', 3) + smile() + E(42, 66, 5, 3, '#e89a80') + E(78, 66, 5, 3, '#e89a80') + P('M42 90h36l4 30H38z', '#fff'),
  bo: () => man('#b97a4e', '#96603a', '#ff7a1a') + P('M34 58q2 34 26 34t26-34q-4 10-12 8-14-6-28 0-8 2-12-8z', '#2d1d14') + P('M32 40q0-26 28-26t28 26z', '#2d6fb5') + P('M56 36h42q4 6-2 8H56z', '#1f5188') + eyes(52) + L('M52 74q8 5 16 0', '#f7e4d4', 3.5) + L('M24 104h72', '#ffe08a', 7),
  ana: () => man('#c98d62', '#a86f47', '#4fb0a4', P('M28 50q0-36 32-36t32 36v32q-32 14-64 0z', '#3a2219')) + P('M33 50q4-26 27-27 23 1 27 27-14-6-20-16-12 14-34 16z', '#3a2219') + P('M36 24q24-18 48 0l-4 12q-20-12-40 0z', '#fff') + P('M57 14h6v5h5v6h-5v5h-6v-5h-5v-6h5z', '#c2257a') + eyes(56) + smile(),
  lin: () => man('#f3d0ab', '#d8ac80', '#5a4a3a') + P('M30 54q-6-14 4-24 10-14 26-13t26 13q10 10 4 24-4-10-8-18-22-8-44 0-4 8-8 18z', '#d9dde0') + eyes(56) + L('M40 56a10 10 0 1 0 20 0a10 10 0 1 0-20 0M61 56a10 10 0 1 0 20 0a10 10 0 1 0-20 0', '#26282e', 3) + L('M53 74h14', '#7a2d20', 3.5) + P('M60 98l-14-8v16zM60 98l14-8v16z', '#d5302c'),
  lou: () => man('#eab98d', '#c99263', '#3c3f4a') + eyes(56) + L('M43 48l11 3M77 48l-11 3', '#2d1d14', 3.5) + P('M44 70q8-8 16-2 8-6 16 2-8 5-16 1-8 4-16-1z', '#2d1d14') + L('M52 77q8 5 16-1', '#7a2d20', 3) + B(62, 75, 5, 5, 1, '#ffc62e') + P('M36 34l5-22q19-10 38 0l5 22z', '#5a4a6d') + B(20, 32, 80, 9, 4, '#44375a') + P('M37 27h46l1 7H36z', '#ffc62e'),
  mei: () => man('#f6d2ae', '#deab80', '#3fa65a', E(24, 66, 11, 20, '#2a2326') + E(96, 66, 11, 20, '#2a2326')) + P('M31 52q-2-36 29-37 31 1 29 37-4-12-10-18-19 6-38 0-6 6-10 18z', '#2a2326') + eyes(56) + smile() + E(42, 66, 5, 3, '#f0a08c') + E(78, 66, 5, 3, '#f0a08c') + P('M72 22q4-16 22-14-2 18-22 14z', '#5fc26e') + L('M74 21l12-8', '#2f7d3f', 2) + B(18, 50, 12, 6, 3, '#ffc62e') + B(90, 50, 12, 6, 3, '#ffc62e'),
  gu: () => man('#e8b98f', '#c79064', '#2d6fb5') + P('M31 60q-4-8 1-16h6v16zM89 60q4-8-1-16h-6v16z', '#e9ecef') + P('M32 42q0-28 28-28t28 28z', '#ffc62e') + B(26, 38, 68, 8, 4, '#d9960f') + B(55, 12, 10, 28, 4, '#ffe08a') + L('M43 57q6-5 12 0M65 57q6-5 12 0', '#26282e', 3.5) + P('M42 70q9-8 18-3 9-5 18 3-9 7-18 3-9 4-18-3z', '#e9ecef') + L('M54 78q6 3 12 0', '#7a2d20', 3),
};
FACE.me = () => man('#f0bd92', '#d0966a', '#ff7a1a') + P('M32 44q0-26 28-26t28 26z', '#d5302c') + P('M54 38h46q4 7-3 9H54z', '#a72320') + eyes(57) + smile() + P('M24 104h72v7H24z', '#ffe08a');
const face = id => `<svg viewBox="0 0 120 120" aria-hidden="true">${FACE[id]()}</svg>`;
