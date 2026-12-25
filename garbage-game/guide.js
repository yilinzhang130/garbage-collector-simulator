// Auntie Lu, the station boss. She explains one new thing every morning for ten days.
FACE.lu = () => man('#e9b48a', '#c98f64', '#ff7a1a', E(60, 40, 38, 32, '#8d2f2f')) + [[30, 26], [44, 14], [60, 10], [76, 14], [90, 26], [26, 44], [94, 44]].map(([x, y]) => E(x, y, 11, 11, '#a63a35')).join('') + P('M33 48q4-24 27-24t27 24q-10-10-27-10T33 48z', '#a63a35') + eyes(56) + L('M42 47q7-5 13-1M65 46q7-4 13 1', '#6b2320', 3.5) + L('M49 70q12 10 23-1', '#7a2d20', 3.5) + E(42, 67, 5, 3, '#d98a70') + E(78, 67, 5, 3, '#d98a70') + P('M26 104h68v7H26z', '#ffe08a') + L('M88 40l13-13', '#ffc62e', 6) + P('M98 24l6 6 4-8z', '#20303a');

// The order in which things appear. Everything that has a day of its own is set here.
const DAY = { parts: 2, tales: 3, big: 4, crew: 5, long: 6, market: 7, clinic: 8, two: 9, city: 10, plant: 11 };
Object.entries({ hose: 2, nose: 2, lamp: 2, xray: 3, cage: 4, crane: 4, bench: 6, baler: 6, magnet: 7, medbox: 8 }).forEach(([k, u]) => { PARTS[k].u = u; });
TRUCKS[1].u = DAY.long; TRUCKS[2].u = 10; TRUCK2.u = DAY.two; PLANT.u = DAY.plant; CITY.sf.u = DAY.city; BOXES[1].u = DAY.market; BOXES[2].u = 9;
Object.entries({ chen: 3, nibbles: 5, king: 7, pearl: 10, post: 11, dev: 12 }).forEach(([id, u]) => { STORIES[id].u = u; });
// at: the garage tile that opens. pic: what the picture shows.
const go = (...a) => `<span class="eg">${a.join(GLYPH.to)}</span>`;
const FIRSTS = {
  2: { at: 'parts', h: 'This garage is yours', s: 'Buy your first part. There are four bays.', pic: () => partPic('hose') + partPic('lamp') + partPic('nose') },
  3: { at: 'tales', h: 'Somebody needs you', s: 'Three things look the same. Keep the right one for Mrs. Chen.', pic: () => face('chen') + pic1('letter') },
  4: { at: 'big', h: 'Now the big stuff', s: 'A cage takes electronics. A crane takes furniture.', pic: () => go(pic1('laptop'), partPic('cage')) + go(pic1('chair'), partPic('crane')) },
  5: { at: 'crew', h: 'Hire a helper', s: 'Give them two boxes. They clear the easy trash, and you keep the tricky things.', pic: () => `<div class="split"><div><span class="fc">${face('mei')}</span>${hat('R')}${hat('K')}</div><div><span class="fc">${face('me')}</span>${hat('N')}${hat('H')}<i class="hat" style="--c:#52646e">${GLYPH.what}</i></div></div>` },
  6: { at: 'trucks', h: 'A longer truck', s: 'Six bays and a second seat.', pic: () => `<div class="lot mini2">${truckSide({ tier: 1, paint: 'sun', name: '' })}</div>` },
  7: { at: 'market', h: 'Prices move now', s: 'Read the news. With a container you can wait.', pic: () => partPic('chart') + boxPic(1, {}) },
  8: { at: 'clinic', h: 'Clinics pay the most', s: 'Pass the exam, buy the box, and always scan first.', pic: () => licence() + partPic('medbox') },
  9: { at: 'trucks', h: 'A second truck', s: 'A helper drives it and calls you on the radio.', pic: () => `<div class="lot mini2">${truckSide({ paint: 'sea', name: '2', drv: 'mei' })}</div>` },
  10: { at: 'city', h: 'The night ship', s: 'San Francisco pays 50% more. But the rules change.', pic: () => cityView('sf') },
  11: { at: 'plant', h: 'Your own plant', s: 'Turn trash into lamps and benches. This was my last lesson.', pic: () => go(pic1('newspaper'), sprite('lantern')) + factory(1) },
};
// What she says about one thing on the table. She never decides for the people in the stories.
function luSays(x) {
  const v = ver(x), T = truth(x);
  if (x.ruin || v.hz) return `${TYPES[T.t].n}. ${T.why}`;
  if (v.kids) return 'There is more than one thing in there. Open it, and sort each piece.';
  if (v.need === 'open' && !x.o) return 'Not empty yet. Open it first.';
  if (v.need === 'rinse' && !x.r) return `Dirty. Rinse it, and then it is ${TYPES[v.t].n.toLowerCase()}.`;
  return `${TYPES[T.t].n}. ${T.why}`;
}
