// The second truck: its own driver, route, parts and radio calls.
const TRUCK2 = { c: 700, u: 6, b: 4, fuel: 10, bed: 6, bag: 36, sec: 215 };
const ROUTES = [
  { n: 'Night market', s: 'Food stalls until two in the morning.', e: 'Leftovers, shells, oily cups', c: '#e0785e', pay: 60, h: [2, 1], add: ['bigbone', 'bigbone', 'clams', 'clams', 'chickenbones', 'crab', 'foamcup', 'chopsticks', 'napkins', 'cornhusk', 'coconut', 'oldfood', 'dumplings', 'watermelon', 'rice'] },
  { n: 'Old lanes', s: 'Grandparents who keep everything.', e: 'Medicine, toys, hidden batteries', c: '#e7a968', pay: 15, h: [0, 3], add: ['toy', 'medicine', 'torch', 'teddy', 'card', 'bag', 'tealeaves', 'thermo'] },
  { n: 'School road', s: 'Two schools and a print shop.', e: 'Paper, drinks, glitter', c: '#eec24f', pay: 45, h: [5, 6], add: ['officepaper', 'officepaper', 'magazine', 'textbook', 'cup', 'crisps', 'papertube', 'milkcarton'] },
  { n: 'Repair street', s: 'Garages, barbers and one angry goose.', e: 'Oil, paint, bulbs, metal', c: '#83b6c4', pay: 0, h: [7, 4], add: ['oil', 'paint', 'bulb', 'battery', 'spray', 'kettle', 'pan', 'keys', 'tube'] },
  { n: 'Clinic round', s: 'All four clinics before lunch.', e: 'Needles, gloves, swabs', c: '#e39ac0', h: [8, 9, 10, 11], add: [], pay: 0, bag: 26, med: 1 },
];
const pickRoutes = () => shuffle([0, 1, 2, 3]).slice(0, 3).sort();

// The driver works the whole route alone, with the same talents and bad habits as at the table.
function roundTrip(id, r, fit, t = 0, sf = 0) {
  const R = ROUTES[r], on = k => fit.includes(k), c = CREW[id], log = [], found = R.pay ? [{ n: 'City fee', x: R.pay, s: `For driving ${R.n}` }] : [], boxes = ['R', 'K', 'N', 'H', ...(on('cage') ? ['E'] : []), ...(on('crane') ? ['F'] : []), ...(on('medbox') ? ['M'] : [])];
  const pool = [...R.h.flatMap(h => HOUSES[h].pool), ...R.add].filter(d => ITEMS[d] && d !== 'catlitter');
  const q = shuffle(pool).slice(0, R.bag || TRUCK2.bag).map(d => pick(d)), big = k => shuffle([...new Set(R.h.flatMap(h => HOUSES[h][k]))]).slice(0, 2).map(d => pick(d));
  if (on('cage')) q.splice(6, 0, ...big('E')); if (on('crane')) q.splice(3, 0, ...big('F'));
  let time = TRUCK2.sec + (on('lamp') ? 35 : 0), lost = 0, bed = 0;
  const per = c.sp * 1.25 * (on('hose') ? .92 : 1) * (on('magnet') ? .92 : 1);
  while (q.length && time > 0) {
    const x = q.shift(), v = ver(x), hid = v.hz || v.find || v.need === 'open'; time -= per * (.8 + Math.random() * .4);
    const skill = Math.min(3, t + (on('xray') && hid ? 2 : 0) + (on('nose') && ITEMS[x.d].V.length > 1 ? 1 : 0));
    let p = plan(id, x, { t: skill, boxes, bench: on('bench'), sf });
    if (p.give && v.find) { x.took = 1; found.push(v.find === 'gold' ? { n: 'Gold crown', x: 30, s: `${c.n} handed it in` } : { n: 'Cash in the trash', x: v.find === 'mattress' ? 40 : 10, s: `${c.n} handed it in` }); p = plan(id, x, { t: skill, boxes, bench: on('bench'), sf }); }
    if (p.split) { q.unshift(...v.kids.map(k => pick(k))); continue; }
    if (p.pocket) x.took = 1;
    if (p.pocket || p.lose) lost++;
    if (p.lose) continue;
    for (const k of ['o', 'r', 'f']) if (p[k] != null) x[k] = p[k];
    const k = p.k || 'N';
    if (k === 'F') { if (bed + (ITEMS[x.d].s || 0) > TRUCK2.bed) continue; bed += ITEMS[x.d].s || 0; }
    log.push({ ...judge(x, k), by: id });
  }
  return { log, found, lost, left: q.length, boxes };
}

// Radio calls: [item, version, what the driver says, right hatch]. Your answer decides where all three go.
const CALLS = [
  ['pizza', 1, 'Three pizza boxes. Nice and flat. Now my fingers are shiny.', 'N'],
  ['pizza', 0, 'Three pizza boxes. They used a tray, so not one spot of cheese.', 'R'],
  ['newspaper', 1, 'Three stacks of newspaper. They stood in the rain and smell like a cellar.', 'N'],
  ['bigbone', 0, 'Three big soup bones. I could knock a door down with one.', 'N'],
  ['chickenbones', 0, 'Bones again, but tiny ones. Fried chicken, three buckets.', 'K'],
  ['clams', 0, 'Three bowls of clam shells. Hard as stones. They smell of garlic.', 'N'],
  ['crab', 0, 'Crab shells, thin ones. They break when I look at them.', 'K'],
  ['cornhusk', 0, 'Three bags of corn husks. Green and fresh, like a salad.', 'N'],
  ['receipt', 0, 'Shop receipts, a whole roll of them. The paper feels slippery.', 'N'],
  ['photos', 0, 'Three envelopes of old photos. That is paper, right?', 'N'],
  ['mirror', 0, 'Three broken mirrors. Glass is glass, boss?', 'N'],
  ['plate', 0, 'A broken dinner set. It is white, hard and very sharp.', 'N'],
  ['bulb', 0, 'Three light bulbs. The glass is twisted like a spring.', 'H'],
  ['bulb', 1, 'Three light bulbs. Round, plastic, and the box says LED.', 'N'],
  ['medicine', 1, 'Three medicine boxes. I shook them. Nothing inside, only paper.', 'R'],
  ['eyedrops', 0, 'Three tiny bottles of eye drops. Almost empty, two years old.', 'H'],
  ['hairdye', 0, 'Three tubes. They look like toothpaste, but the picture shows purple hair.', 'H'],
  ['toothpaste', 0, 'Three empty tubes. They smell of mint.', 'N'],
  ['powerbank', 0, 'Three flat black things. Heavy. One small hole for a cable, no screen.', 'H'],
  ['toy', 0, 'Three toy robots. When I shake them, something heavy moves in the belly.', 'H'],
  ['toy', 1, 'Three toy robots. The battery box is open and empty.', 'N'],
  ['teddy', 1, 'Three teddy bears. Clean, soft, and they say nothing at all.', 'R'],
  ['tshirt', 1, 'Three old shirts. Nice colour. Grey spots inside, and I had to sneeze.', 'N'],
  ['catfood', 0, 'Three bags of dry cat food. Hard little stones. The cat is gone.', 'K'],
  ['tealeaves', 0, 'Three pots of old tea leaves. Wet and brown.', 'K'],
  ['firecrackers', 0, 'Three strings of red firecrackers from last New Year.', 'H'],
  ['eggcarton', 1, 'Three egg cartons. One egg broke in each. They are glued shut.', 'N'],
  ['papertube', 0, 'A bag of cardboard tubes from wrapping paper.', 'R'],
  ['mask', 0, 'Face masks from a family. Used, but nobody was sick.', 'N'],
  ['cup', 0, 'Three paper cups. Milk tea, empty, shiny on the inside.', 'N'],
];
const MED_CALLS = [
  ['bandage', 0, 'Three bandages from the clinic. Red spots.', 'M'],
  ['bandage', 1, 'Three bandages from the clinic. Still closed in their paper.', 'N'],
  ['clinicmask', 0, 'Three masks. The nurse wore them all morning.', 'M'],
  ['ampoules', 0, 'Little glass bottles of old medicine from the doctor.', 'M'],
  ['xrayfilm', 0, 'Three old X-ray pictures. Somebody swallowed a coin.', 'H'],
  ['ivbag', 1, 'Three drip bags. Clean, empty, no line and no needle.', 'R'],
  ['dish', 0, 'Three steel bowls, shining clean.', 'R'],
  ['dentures', 0, 'Three sets of false teeth. They are smiling at me.', 'N'],
];
const callsFor = (r, asked) => {
  const L = ROUTES[r].med ? MED_CALLS : ROUTES[r].sf ? SF_CALLS : CALLS, key = c => c[0] + c[1]; let free = L.filter(c => !asked.includes(key(c)));
  if (free.length < 2) { free = L; asked.length = 0; }
  return shuffle(free).slice(0, 2).map((c, i) => { asked.push(key(c)); return { c, at: 1 + i * 2, a: null }; });
};
const answerCall = (t2, call, box) => {
  const [d, v] = call.c; call.a = box;
  for (let i = 0; i < 3; i++) t2.log.push({ ...judge({ ...make(d, v), o: 1, r: ver({ d, v }).need === 'rinse' ? 1 : 0, took: 1 }, box), by: t2.id, ask: 1 });
};
