// The market: eight goods, two cities, new prices every morning, news, rumours and a container to wait in.
const WARES = {
  paper: { n: 'Paper', e: 'officepaper', p: 2.25 }, metal: { n: 'Metal', e: 'can', p: 3.5 }, glass: { n: 'Glass', e: 'glass', p: 2.25 }, plastic: { n: 'Plastic', e: 'water', p: 2.4 },
  cloth: { n: 'Cloth', e: 'tshirt', p: 3.4 }, food: { n: 'Food', e: 'peel', p: 2, rot: 1 }, elec: { n: 'Electronics', e: 'laptop', p: 17 }, furn: { n: 'Furniture', e: 'chair', p: 25 },
};
const PAPER_LIKE = { coffeecup: 1, icecream: 1 };
const wareOf = (d, box) => box === 'K' ? 'food' : box === 'E' ? 'elec' : box === 'F' ? 'furn' : box === 'R' ? MAT[d] || (PAPER_LIKE[d] ? 'paper' : '') : '';
// How much room one piece takes in the container.
const roomOf = (d, box) => box === 'E' ? 4 : box === 'F' ? 4 * (ITEMS[d].s || 1) : 1;
const BOXES = [null, { n: 'Container', c: 180, u: 3, cap: 60 }, { n: 'Long container', c: 480, u: 6, cap: 160 }];
const PRESS = { sh: 'The Shanghai Scrap', sf: 'The Foggy Times' };
// [any city, any city, Shanghai, San Francisco]
const NEWS = {
  paper: { up: ['Three newspapers print special issues. Paper is running out.', 'Schools order new notebooks, all on the same day.', 'Red envelopes sell out before the big weddings.', 'A start-up goes back to paper. It calls this an invention.'],
    down: ['An office cleans out forty years of files.', 'A printer gets stuck and prints all night.', 'Every parcel shop flattens its boxes at once.', 'The library gives away its old phone books.'] },
  metal: { up: ['A new bridge needs a lot of steel.', 'The can factory works day and night.', 'A bicycle maker buys every tin in town.', 'The big bridge gets repaired. Metal is in demand.'],
    down: ['A ship full of scrap metal arrives early.', 'The can factory closes for a holiday.', 'Old tram rails come out of the street, all of them.', 'Someone recycles an entire roller coaster.'] },
  glass: { up: ['Drink makers want bottles, not plastic.', 'A storm breaks many windows. Glass is needed.', 'A tower gets nine hundred new windows.', 'Wine makers in the valley run out of bottles.'],
    down: ['The glass furnace is broken. Nobody buys.', 'After the party weekend, bottles are everywhere.', 'A window factory sells its leftovers.', 'A museum returns ten thousand empty jars.'] },
  plastic: { up: ['Oil gets expensive, so old plastic is wanted.', 'A toy maker switches to recycled plastic.', 'A stool factory needs more plastic, now.', 'A surf shop builds boards from old bottles.'],
    down: ['A new law stops many plastic orders.', 'Oil is cheap today. So is plastic.', 'The bottle market is full to the roof.', 'The city bans plastic straws. Again.'] },
  cloth: { up: ['Patchwork jackets are in fashion this week.', 'A cold week. Everybody wants blankets.', 'A theatre sews two hundred costumes.', 'A famous singer wears a coat made of old socks.'],
    down: ['Everybody cleans out the wardrobe today.', 'Patchwork is out of fashion again.', 'A jeans factory sells its mistakes.', 'A warm week. Nobody wants a second jumper.'] },
  food: { up: ['Farmers need compost before the rain.', 'The gas plant is hungry for leftovers.', 'The parks plant ten thousand tulips.', 'The wine valley pays well for good compost.'],
    down: ['The compost heap is as tall as the town hall.', 'A food festival leaves mountains of leftovers.', 'Too much crayfish, too few farmers.', 'The crab season ends, and everybody noticed.'] },
  elec: { up: ['Chip makers want old gold and copper.', 'Repair shops are out of spare parts.', 'A robot contest needs a lot of old motors.', 'Old game machines are cool again.'],
    down: ['A new phone comes out. Old ones flood the market.', 'An office replaces every screen at once.', 'The electronics street has a clearance sale.', 'A start-up closes and sells ninety laptops.'] },
  furn: { up: ['Old furniture is on television tonight.', 'Students move in. They need chairs.', 'A film crew needs a room from the year 1950.', 'Everybody wants a sofa with a story.'],
    down: ['The furniture shop gives away free sofas.', 'Moving day. There are chairs on every corner.', 'A hotel throws out two hundred beds.', 'Three offices close. Desks for everyone.'] },
};
// Some days the whole city buys more, or almost nothing.
const BIG = { up: 1.45, dn: .55, chance: .5 };
const TIDE = {
  sh: { up: ['Trade fair in town. Buyers pay more for everything.', 'Three ships wait in the port, all empty. Everything sells.'], dn: ['The port is closed today. Buyers offer very little.', 'A national holiday. Most buyers stay at home.'] },
  sf: { up: ['A big conference is in town. Everything sells for more.', 'The harbour festival begins. Buyers are in a very good mood.'], dn: ['Thick fog. The buyers cannot find the station.', 'The bridge is closed. Hardly any buyers today.'] },
};
const SAYS = { sh: ['The dumpling lady', 'A taxi driver', 'The man who feeds the pigeons', 'Someone at the bus stop', 'The night guard at the port'], sf: ['The cable car driver', 'A surfer called Moss', 'A very sure seagull expert', 'The fortune cookie in your lunch', 'Somebody in the coffee queue'] };
const TRUE = .75, gauss = () => Math.random() + Math.random() + Math.random() + Math.random() - 2; // about .58 wide
const one8 = not => some(Object.keys(WARES).filter(m => !not.includes(m)));
const newMarket = () => ({ sh: { x: {} }, sf: { x: {} } });
// One new morning in one city. The rumour from yesterday comes true three times out of four.
function newPrices(mk, c) {
  const M = mk[c], r = M.rum, ev = [];
  if (r) M.was = { m: r.m, up: r.up, ok: r.ok };
  const push = (m, up) => ev.push({ m, up, s: (([a, b, sh, sf]) => some([a, b, c === 'sf' ? sf : sh, c === 'sf' ? sf : sh].filter(s => s !== M.last)))(NEWS[m][up ? 'up' : 'down']) });
  if (r && r.ok) push(r.m, r.up);
  while (ev.length < 2) push(one8([...ev.map(e => e.m), ...(r ? [r.m] : [])]), Math.random() < .5 ? 1 : 0);
  const big = Math.random() < BIG.chance ? Math.random() < .5 ? 'up' : 'dn' : '', tide = big ? BIG[big] : 1;
  M.px = {}; M.last = ev[0].s; M.ev = ev; M.big = big ? { up: big === 'up' ? 1 : 0, s: some(TIDE[c][big]) } : null;
  for (const m in WARES) {
    const e = ev.find(e => e.m === m), was = M.x[m] || 0; let x = was * .55 + gauss() * .24;
    if (e) x = e.up ? Math.max(x, 0) * .5 + .4 + Math.random() * .35 : Math.min(x, 0) * .5 - .4 - Math.random() * .35;
    if (r && !r.ok && r.m === m) x = r.up ? Math.min(x, was - .05) : Math.max(x, was + .05);
    M.x[m] = Math.max(-.85, Math.min(.85, x)); M.px[m] = Math.round(Math.exp(M.x[m]) * .94 * tide * 20) / 20;
  }
  // A rumour is always about something that could still move that way.
  const m = one8(ev.map(e => e.m)); M.rum = { m, up: M.x[m] > .25 ? 0 : M.x[m] < -.25 ? 1 : Math.random() < .5 ? 1 : 0, ok: Math.random() < TRUE ? 1 : 0, w: some(SAYS[c].filter(w => !r || w !== r.w)) };
}
const pct = f => { const k = Math.round((f - 1) * 100); return Math.abs(k) < 10 ? 'normal' : (k > 0 ? '+' : '-') + Math.abs(k) + '%'; };
const pctCls = f => pct(f)[0] === '+' ? 'up' : pct(f)[0] === '-' ? 'dn' : '';
const priceIn = (mk, c, m) => (mk ? mk[c].px[m] : 1) * (CITY[c].rate || 1);
const roomUsed = store => Object.values(store).reduce((a, s) => a + s.sp, 0);
const addPile = (to, m, s) => { const t = to[m] = to[m] || { n: 0, v: 0, sp: 0 }; t.n += s.n; t.v += s.v; t.sp += s.sp; };
// Move pieces of one good from one pile to another, as many as fit. Gives back what moved.
function movePile(from, to, m, room = Infinity) {
  const s = from[m]; if (!s || !s.n) return null;
  const n = Math.min(s.n, Math.floor(room / (s.sp / s.n) + 1e-9)); if (n < 1) return null;
  const part = { n, v: s.v * n / s.n, sp: s.sp * n / s.n };
  if (n === s.n) delete from[m]; else { s.n -= n; s.v -= part.v; s.sp -= part.sp; }
  addPile(to, m, part); return part;
}
const storeWorth = (mk, store, c) => Object.entries(store).reduce((a, [m, s]) => a + s.v * priceIn(mk, c, m), 0);
const boxPic = (lvl, store = {}) => { const L = lvl > 1, w = L ? 188 : 128, x = (200 - w) / 2, f = lvl ? roomUsed(store) / BOXES[lvl].cap : 0, c = lvl ? '#d4562f' : '#cfc4a8', d = lvl ? '#a53c1c' : '#b3a888', items = Object.keys(store).slice(0, L ? 5 : 3);
  return `<svg class="card2" viewBox="0 0 200 124" aria-hidden="true">${E(100, 112, w / 2 + 4, 7, '#20303a', 'opacity=".18"')}${B(x, 26, w, 82, 4, c)}${B(x + 8, 34, w - 16, 66, 2, lvl ? '#3a2018' : '#e9dfc8')}${f ? B(x + 8, 100 - 60 * Math.min(1, f), w - 16, 60 * Math.min(1, f), 2, '#e8a35c') : ''}${items.map((m, i) => `<svg x="${x + 12 + i * 34}" y="${Math.max(36, 72 - 40 * f)}" width="34" height="32" viewBox="0 0 120 110">${ART[WARES[m].e](0, 0, 1)}</svg>`).join('')}${[...Array(L ? 9 : 6)].map((_, i, a) => B(x + 4 + i * (w - 14) / (a.length - 1), 22, 6, 10, 1, d)).join('')}${B(x, 22, w, 8, 2, d)}${B(x, 102, w, 8, 2, d)}</svg>`; };
