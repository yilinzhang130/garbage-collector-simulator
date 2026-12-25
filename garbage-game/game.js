// Screens, controls, sound and the day clock.
{
const app = document.getElementById('app'), $ = s => app.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEY = 'garbage-collector-test-1';
const money = x => (x < 0 ? '-$' : '$') + Math.abs(x).toFixed(2);
const clean = () => ({ scr: 'start', slot: '', day: 1, cash: 0, parts: {}, kind: {}, done: [], cur: 0, q: [], log: [], found: [], left: 0, full: 1, muted: false, fit: [], tier: 0, paint: 'sun', name: 'KEEP IT CLEAN', req: null, today: [0, 1, 2, 3], seen: {}, curb: [], lic: 0, strikes: 0, clinic: null, met: 0, crew: [], know: {}, board: [], extra: [], hand: {}, pile: {}, jobs: {}, undone: {}, metJobs: 0, two: 0, fit2: [], paint2: 'sea', driver: '', routes: [], r2: 0, asked: [], t2: null, plant: null, goose: 0, city: 'sh', port: 0, sfd: 0, plans: null, mk: null, box: 0, store: {}, tales: newTales(), tale: {}, kip: 0, shift: 0, told: 0, metLu: 0, asks: 0, gift: 0 });
let G = clean(), busy = 0, held = false, after = null, toastT = 0;

// New games meet one new thing a day. Older saves and the head start already know everything: their days count as OLD days later.
const OLD = 5, D = () => G.day + (G.shift || 0), when = u => u - (G.shift || 0), mkt = () => G.mk && D() >= DAY.market;
// Two saves: your own game, and the head start. mem keeps them if the browser refuses to store anything.
const keyOf = slot => KEY + (slot ? '-' + slot : ''), mem = {};
const save = () => { const x = mem[G.slot] = JSON.stringify({ day: G.day, cash: G.cash, parts: G.parts, kind: G.kind, muted: G.muted, fit: G.fit, tier: G.tier, paint: G.paint, name: G.name, req: G.req, today: G.today, seen: G.seen, lic: G.lic, strikes: G.strikes, clinic: G.clinic, met: G.met, crew: G.crew, know: G.know, board: G.board, extra: G.extra, jobs: G.jobs, metJobs: G.metJobs, two: G.two, fit2: G.fit2, paint2: G.paint2, driver: G.driver, routes: G.routes, r2: G.r2, asked: G.asked, plant: G.plant, goose: G.goose, city: G.city, port: G.port, sfd: G.sfd, plans: G.plans, mk: G.mk, box: G.box, store: G.store, tales: G.tales, shift: G.shift, told: G.told, metLu: G.metLu, gift: G.gift }); try { localStorage.setItem(keyOf(G.slot), x); } catch { } };
const load = (slot = '') => { let x; try { x = localStorage.getItem(keyOf(slot)); } catch { } try { return renew(JSON.parse(x || mem[slot]) || {}, slot); } catch { return {}; } };
// A save from before the gentle start. On day 2 with nothing bought it simply joins the new way, with enough money for one part. Later ones keep everything open.
const renew = (g, slot) => {
  if (!(g.day > 1) || g.shift === 0 || slot === 'head' && g.shift) return g;
  const bare = !slot && g.day === 2 && !['route', 'drive', 'sort'].includes(g.scr) && !Object.keys(g.parts || {}).length && !g.tier && !g.box && !(g.crew || []).length && !Object.keys((g.tales || {}).done || {}).length;
  if (!bare) g.shift = OLD;
  else Object.assign(g, { shift: 0, told: 0, metLu: 0, cash: Math.max(g.cash, 75), gift: g.cash < 75 ? 1 : 0, req: {}, extra: [], plans: null, clinic: null, tales: newTales() });
  return g;
};
const forget = slot => { delete mem[slot]; try { localStorage.removeItem(keyOf(slot)); } catch { } };
const headStart = () => { const g = { ...clean(), shift: OLD, slot: 'head', scr: 'garage', day: 8, cash: 1500, tier: 1, parts: { hose: 1, cage: 1, crane: 1, xray: 1 }, fit: ['hose', 'cage', 'crane'], fit2: ['xray'], two: 1, driver: 'mei', crew: ['kevin'], plant: newPlant(), port: 1, box: 1, store: { metal: { n: 14, v: 46, sp: 14 }, glass: { n: 8, v: 18, sp: 8 } } }; orders(g.day, g.plant); return g; };

/* sound: short bursts of filtered noise and tones */
let ac;
const tone = (f, t, d, type = 'sine', v = .12) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, ac.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + t + d); o.connect(g).connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + d); };
const hiss = (f, t, d, v = .3) => { const n = ac.sampleRate * d | 0, b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; g.gain.value = v; s.connect(q).connect(g).connect(ac.destination); s.start(ac.currentTime + t); };
const SND = {
  soft: () => [0, .14, .28].forEach(t => hiss(900, t, .08, .12)),
  slosh: () => [0, .16, .32, .46].forEach((t, i) => hiss(300 + i % 2 * 180, t, .2, .6)),
  rattle: () => [0, .07, .15, .22, .31, .39].forEach(t => { hiss(2600, t, .04, .5); tone(190, t, .05, 'square', .06); }),
  thunk: () => { tone(110, 0, .16, 'triangle', .3); hiss(500, 0, .1, .4); },
  open: () => hiss(1700, 0, .22, .25), wash: () => hiss(3200, 0, has('hose') ? .3 : 1.3, .25),
  tune1: () => { tone(1900, 0, .4, 'sine', .09); tone(2600, 0, .25, 'sine', .05); },
  tune: () => [523, 523, 587, 523, 698, 659].forEach((f, i) => tone(f, i * .13, .16, 'square', .05)), fix: () => [0, .35, .7, 1.05].forEach(t => { tone(700, t, .08, 'square', .06); hiss(3000, t, .06, .4); }),
  cash: () => [880, 1175, 1568].forEach((f, i) => tone(f, i * .08, .25, 'sine', .14)),
  scan: () => [0, .2, .4, .6].forEach(t => tone(1200 + t * 600, t, .1, 'sine', .07)), ouch: () => { tone(320, 0, .3, 'sawtooth', .1); tone(180, .15, .35, 'sawtooth', .1); },
  radio: () => { hiss(1800, 0, .25, .25); tone(900, .22, .08, 'square', .05); tone(1200, .32, .1, 'square', .05); },
  belt: () => { hiss(420, 0, .35, .16); tone(70, 0, .3, 'triangle', .08); }, make: () => { [0, .12, .24].forEach(t => hiss(1400, t, .08, .25)); tone(660, .36, .16, 'triangle', .14); },
  drop: () => { tone(150, 0, .1, 'triangle', .12); hiss(600, 0, .07, .14); },
  squawk: () => { [0, .16].forEach(t => { tone(1500, t, .1, 'sawtooth', .06); tone(900, t + .06, .1, 'sawtooth', .06); }); },
  horn: () => { tone(220, 0, .35, 'sawtooth', .07); tone(277, 0, .35, 'sawtooth', .07); },
};
const play = k => { if (G.muted) return; try { ac = ac || new AudioContext(); ac.resume(); SND[k](); } catch { } };

// What the finished stories give you every day.
const perk = (id, x) => G.tales.done[id] === x, shipCost = () => CITY.sf.ship - (perk('post', 'a') ? 15 : 0), payOf = w => perk('king', 'a') ? w * .85 : w;
const has = k => G.fit.includes(k), hatches = () => ORDER.filter(k => k === 'E' ? has('cage') : k === 'F' ? has('crane') : k === 'M' ? canMed() : true);
const route2Ok = r => G.routes.includes(r) && (!ROUTES[r].med || G.lic && G.fit2.includes('medbox') && G.driver && CREW[G.driver].med);
const abroad = () => G.city === 'sf', canMed = () => !!(has('medbox') && G.lic && !abroad()), stops = () => G.day === 1 ? G.today : [...G.today, ...G.extra.slice(0, G.crew.length), ...(canMed() && G.clinic != null ? [G.clinic] : [])];
const weak = id => CREW[id].weak + (id === 'fang' && G.city === 'sf' ? ' Here, that is the rule.' : G.know[id] && G.know[id].t > 2 ? ' Almost cured.' : '');
const seats = () => G.tier + 1, info = id => G.know[id] = G.know[id] || { t: 0, known: 0, days: 0 }, workers = () => [...G.crew, ...(G.plant && G.plant.man ? [G.plant.man] : [])], wages = () => payOf(workers().reduce((a, id) => a + CREW[id].w, 0)), away = () => [...workers(), G.driver];
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const bedUsed = () => G.log.reduce((a, l) => a + (l.box === 'F' ? ITEMS[l.d].s || 0 : 0), 0);
const isLesson = () => G.scr === 'sort' && (G.day === 1 && G.cur === 0 || abroad() && !G.sfd && !G.done.length), lessonOf = () => abroad() ? SF_LESSON : LESSON;
const it = () => G.q[0];

/* ---------- screens ---------- */
const langPick = () => `<div class="lang" role="group" aria-label="Language">${[['en', 'English'], ['zh', '中文']].map(([k, n]) => `<button data-l="${k}" lang="${k}" aria-pressed="${LANG === k}">${n}</button>`).join('')}</div>`;
langPick.on = (f = show) => app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => whenAll(() => { setLang(b.dataset.l); play('soft'); f(); $(`[data-l=${LANG}]`).focus({ preventScroll: true }); }));
function show() {
  held = false; busy = 0; G.scr === 'sort' || (toastT = clearTimeout(toastT));
  const c = PAINTS[G.paint] || PAINTS.sun; document.documentElement.style.setProperty('--t1', c[0]); document.documentElement.style.setProperty('--t2', c[1]);
  ({ start, garage, exam, route, drive, sort, station, visit, belt, plant })[G.scr]();
}
const road = (cls, inner) => `<div class="road ${cls}"><div class="strip">${street()}${street()}</div>${truckSide(G)}${inner}</div>`;

function start() {
  const own = load(''), head = load('head'), back = own.day > 1, ahead = head.day > 1;
  app.innerHTML = road('', `<div class="card first">${langPick()}<h1>Garbage Collector Simulator</h1>
    <div class="how" aria-hidden="true">${SACK}${GLYPH.to}${pic1('pizza', 1, 1)}${GLYPH.to}<span class="hats">${['R', 'K', 'N', 'H'].map(hat).join('')}</span>${GLYPH.to}${COIN}</div>
    <div class="row"><button class="go" id="begin">${back ? `Go to day ${own.day}` : 'Start'}</button>${back ? `<b class="num" style="font-size:24px">${money(own.cash)}</b><button class="sub" data-wipe="">Start over</button>` : ''}</div>
    <div class="row ahead"><button class="sub ink" id="head">${ahead ? `Head start, day ${head.day}` : 'Head start on day 8'}</button>${ahead ? `<b class="num" style="font-size:20px">${money(head.cash)}</b><button class="sub" data-wipe="head">Start over</button>` : `<span class="peek" aria-hidden="true">${face('kevin')}${partPic('crane')}${factory(1)}${cityView('sf')}</span>`}</div></div>`);
  langPick.on();
  $('#begin').onclick = () => { use(''); if (back) { G.scr = 'garage'; return show(); } play('horn'); newDay(); };
  $('#head').onclick = () => {
    if (ahead) { use('head'); G.scr = 'garage'; return show(); }
    G = headStart(); settleIn(); save(); play('horn'); show();
    dialog(`<h2>All of this is yours</h2><div class="lot small">${truckSide(G)}</div><div class="peek big">${face('kevin')}${face('mei')}${factory(1)}${cityView('sf')}</div><div class="row"><button class="go" data-x>Look around</button><b class="num" style="font-size:30px;color:var(--teal)">${money(G.cash)}</b></div>`);
  };
  app.querySelectorAll('[data-wipe]').forEach(b => b.onclick = () => {
    const slot = b.dataset.wipe, g = slot ? head : own;
    dialog(`<h2>Start over?</h2><div class="lot small">${truckSide({ ...g, name: g.name || '' })}</div><p style="margin-top:10px"><b>Day ${g.day}, ${money(g.cash)}.</b> All of it will be gone.</p><div class="row"><button class="go" data-x="">Keep my game</button><button class="sub" data-x="yes">Erase it</button></div>`, x => { if (x !== 'yes') return; forget(slot); use(''); show(); });
  });
}
function newDay() {
  const n = G.day === 1 ? 3 : stops().length - Math.min(G.extra.length, G.crew.length);
  G.full = G.left = (n * gentle(G.day).sec + (has('lamp') ? 45 : 0) + (perk('chen', 'a') ? 20 : 0)) * 1000; G.tale = {}; G.kip = 0; G.asks = gentle(G.day).hints;
  if (G.plant) G.plant.orders = G.plant.orders.filter(o => o.due >= G.day);
  G.done = []; G.log = []; G.found = []; G.q = []; G.hand = {}; G.pile = {}; G.undone = {}; G.lost = {};
  G.curb = G.day === 1 ? [] : stops().flatMap(h => G.req && G.req[h] || []).filter(d => !has(boxFor(d) === 'E' ? 'cage' : 'crane'));
  G.t2 = null;
  if (G.day === 1) return arrive(0);
  if (G.two && G.driver && route2Ok(G.r2)) G.t2 = { id: G.driver, r: G.r2, fit: [...G.fit2], calls: callsFor(G.r2, G.asked), ...roundTrip(G.driver, G.r2, G.fit2, info(G.driver).t, info(G.driver).sf || 0) };
  G.scr = 'route'; show();
}
function route() {
  app.innerHTML = road('', `<div class="card way"><header><h2>Day ${G.day}</h2><span class="tag">${GLYPH.clock}<b>${clockText()}</b></span>${G.crew.map(id => `<span class="fc" title="${CREW[id].n}">${face(id)}</span>`).join('')}${G.t2 ? `<span class="tag two">${face(G.t2.id)}${GLYPH.truck}<b>2</b></span>` : ''}</header>
    <div class="stops">${stops().map(i => { const h = HOUSES[i], x = specials(i), f = taleAt(G, i); return G.done.includes(i) ? '' : `<button data-h="${i}" style="--h:${h.c}"><h3>${h.n}</h3><span class="wins">${known(h.pool)}</span>${f || x.length || isClinic(i) ? `<span class="also">${f ? `<span class="fv" title="Favour">${face(STORIES[f].f)}</span>` : ''}${isClinic(i) ? hat('M') : ''}${x.map(d => `<span>${pic1(d)}</span>`).join('')}</span>` : ''}</button>`; }).join('')}</div>
    ${G.log.length ? '<div class="row"><button class="sub" id="sell">To the station</button></div>' : ''}</div>`);
  app.querySelectorAll('[data-h]').forEach(b => b.onclick = () => arrive(+b.dataset.h));
  if ($('#sell')) $('#sell').onclick = toStation;
  const call = G.t2 && G.t2.calls.find(c => !c.a && G.done.length >= c.at); if (call) radio(call);
}
function radio(call) {
  const [d, v, text] = call.c, K = ['R', 'K', 'N', 'H', ...(ROUTES[G.t2.r].med ? ['M'] : [])];
  play('radio');
  dialog(`<div class="call"><span>${face(G.t2.id)}</span><p class="say">${text}</p></div><div class="pic">${sprite(ITEMS[d].art || d, ITEMS[d].o || 0, v)}</div><div class="ans" style="--n:${K.length}">${K.map(k => `<button data-x="${k}" style="--c:${TYPES[k].c};--d:${TYPES[k].d}">${ICON[k]}${TYPES[k].n}</button>`).join('')}</div>`, k => { answerCall(G.t2, call, k); play('thunk'); });
}
const specials = h => (G.day > 1 && G.req && G.req[h] || []).filter(d => has(boxFor(d) === 'E' ? 'cage' : 'crane'));
function arrive(h) { G.cur = h; G.scr = 'drive'; show(); }
function drive() {
  play('horn');
  app.innerHTML = road('driving', `<div class="sign num">${G.cur < 0 ? 'To the selling station' : HOUSES[G.cur].n}</div>`);
  clearTimeout(after);
  after = setTimeout(() => {
    if (G.scr !== 'drive') return;
    if (G.cur < 0) return finish();
    const lesson = G.day === 1 && G.cur === 0 || abroad() && !G.sfd && !G.done.length;
    G.q = lesson ? lessonOf().map(l => make(l[0], l[1])) : fillBag(G.cur, G.kind[G.cur], G.crew.filter(works).length * EXTRA_BAG, gentle(G.day));
    if (G.day > 1) G.q.forEach(x => { if (x.d === 'catlitter') x.v = 0; }); // the ring is only lost once
    for (const d of specials(G.cur)) G.q.splice(lesson ? G.q.length : Math.random() * (G.q.length + 1) | 0, 0, pick(d));
    const id = taleAt(G, G.cur);
    if (id) { // three lookalikes take the place of two normal things
      G.tale[id] = { x: null };
      for (let n = 0; n < 2 && !lesson; n++) { const i = G.q.findIndex(x => !ITEMS[x.d].s && boxFor(x.d) !== 'E'); if (i >= 0) G.q.splice(i, 1); }
      for (const v of shuffle([0, 1, 2])) G.q.splice(lesson ? G.q.length : 1 + (Math.random() * G.q.length | 0), 0, { ...make(STORIES[id].ch[G.tales.on[id].ch].d, v), tale: id, mine: 1 });
    }
    fresh = []; if (!lesson) { share(G.q); refill(); } G.scr = 'sort'; show();
  }, calm ? 900 : 2400);
}
const toStation = () => { finishPiles(); G.cur = -1; G.scr = 'drive'; show(); };
const mmss = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`, clockText = () => mmss(Math.max(0, Math.ceil(G.left / 1000)));

function sort() {
  app.innerHTML = `<div class="sort">${street()}
    <div class="hud"><div class="who">${HOUSES[G.cur].n}<span>Day ${G.day}</span></div>
      <div class="clock">${GLYPH.clock}<div><b id="time"></b><i><i id="sun"></i></i></div></div>
      ${taleAt(G, G.cur) ? `<button class="fav" id="fav" aria-label="Favour">${face(STORIES[taleAt(G, G.cur)].f)}<span></span></button>` : ''}<button class="sub ic" id="rules" aria-label="Rules" title="Rules">${GLYPH.rules}</button><button class="sub ic" id="mute"></button></div>
    <div class="work ${hatches().length > 4 ? 'six' : ''}"><div class="truck ${hatches().length > 4 ? 'wide' : ''} ${hatches().length > 6 ? 'seven' : ''}" style="--h:${hatches().length}">${hatches().map((k, i) => `<button class="hatch" data-b="${k}" style="--c:${TYPES[k].c};--d:${TYPES[k].d}">${ICON[k]}${TYPES[k].n}<small></small>${G.crew.filter(id => jobsOf(id).includes(k)).map(id => `<span class="fc">${face(id)}</span>`).join('')}</button>`).join('')}</div>
      <div class="table ${G.crew.length ? 'with' : ''}">${G.crew.length ? `<div class="crew">${G.crew.map((id, i) => `<button class="mate" data-m="${id}"><span class="fc">${face(id)}</span><span class="jb"></span><span class="hd"></span><em></em><u></u></button>`).join('')}</div>` : ''}<div class="sack">${SACK}<span id="n"></span></div>
        <div id="item"></div><div class="note" aria-live="polite" id="note"></div></div></div>
    <div class="tools" style="--k:${4 + !!has('bench') + isClinic(G.cur)}">${[['open', 'Open', 'Q'], ['shake', 'Shake', 'W'], ['smell', 'Smell', 'E'], ['rinse', 'Rinse', 'R'], ...(has('bench') ? [['fix', 'Fix', 'T']] : []), ...(isClinic(G.cur) ? [['scan', 'Scan', 'Y']] : [])].map(t => `<button data-t="${t[0]}" title="${t[2]}">${GLYPH[t[0]]}<span>${t[1]}</span></button>`).join('')}</div>
    <div id="toast" role="status"></div></div>`;
  app.querySelectorAll('[data-b]').forEach(b => b.onclick = () => toss(b.dataset.b));
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => tool(b.dataset.t));
  app.querySelectorAll('[data-m]').forEach(b => { b.onclick = () => jobTalk(b.dataset.m); chip(b.dataset.m); });
  $('#rules').onclick = book; if ($('#fav')) $('#fav').onclick = () => favour(1); pocket();
  $('#mute').onclick = () => { G.muted = !G.muted; save(); muteText(); };
  muteText(); dragging(); tick(0); draw(true);
  if (isLesson() && abroad() && it() && !it().ms && G.log.length === 0) dialog(`<h2>San Francisco has other rules</h2><div class="egs">${eg('bigbone', 'K')}${eg('pizza', 'K', 1, 1)}${eg('coffeecup', 'R', 0, 1)}${eg('sneakers', 'N')}</div><div class="row"><button class="go" data-x>Open the first bag</button></div>`, hello);
  else if (isClinic(G.cur) && !G.met) { G.met = 1; save(); dialog(`<h2>Always scan first</h2><div class="egs"><span class="eg">${pic1('needle')}${GLYPH.to}<i class="hat" style="--c:#c2257a">${GLYPH.scan}</i>${GLYPH.to}${hat('M')}</span></div><p style="margin-top:12px">Needles hurt you if you touch them before the scan.</p><div class="row"><button class="go" data-x>Put on the gloves</button></div>`); }
  else if (G.crew.length && !G.metJobs && !isLesson()) { G.metJobs = 1; save(); const id = G.crew[0]; dialog(`<h2>Everybody has their own boxes</h2><div class="split"><div><span class="fc">${face(id)}</span>${jobsOf(id).map(hat).join('')}<b>The easy trash</b></div><div><span class="fc">${face('me')}</span>${hatches().filter(k => !lookedAfter(k)).map(hat).join('')}<i class="hat" style="--c:#52646e">${GLYPH.what}</i><b>The rest, and everything tricky</b></div></div><p style="margin-top:12px">Tap your helper to give them other boxes.</p><div class="row"><button class="go" data-x>Start working</button></div>`, hello); }
  else { hello(); handOut(); }
}
/* in the first days, the station boss answers a few questions */
const canAsk = x => G.asks > 0 && !isLesson() && !x.tale && !x.asked;
function ask() {
  const x = it(); if (!x || busy || held || G.scr !== 'sort' || !canAsk(x)) return;
  x.asked = 1; G.asks--; x.clues.push(['Auntie Lu', luSays(x)]); play('radio'); draw();
}
/* a favour: three lookalikes, and you keep one of them */
const hello = () => { const id = taleAt(G, G.cur), t = id && G.tale[id]; if (t && !t.hi) { t.hi = 1; favour(); } };
function favour(full) {
  const id = taleAt(G, G.cur); if (!id || held && full) return; const S = STORIES[id], C = S.ch[G.tales.on[id].ch], I = ITEMS[C.d];
  dialog(`<div class="call"><span>${face(S.f)}</span><p class="say">${full ? C.ask : C.clue}</p></div><div class="trio">${[0, 1, 2].map(() => `<span>${sprite(C.d, 0, 0)}<b>?</b></span>`).join('')}</div>${full ? `<p class="look">${GLYPH.eye}<b>${C.clue}</b></p>` : '<p class="look"><b>Three look the same. Keep the right one.</b></p>'}<div class="row"><button class="go" data-x>Open the bag</button></div>`);
}
function pocket() { const id = taleAt(G, G.cur), t = id && G.tale[id], e = $('#fav span'); if (e) e.innerHTML = t && t.x ? sprite(t.x.d, t.x.o, t.x.v) : ''; }
function keep() {
  const x = it(); if (!x || !x.tale || busy || held || G.scr !== 'sort') return;
  const t = G.tale[x.tale], was = t.x; G.q.shift(); t.x = x; G.seen[x.d] = 1; play('soft'); pocket();
  if (was) G.q.splice(Math.min(1, G.q.length), 0, was);
  toast(true, was ? 'Swapped.' : 'In your pocket.');
  onward();
}
const muteText = () => { const b = $('#mute'); b.innerHTML = G.muted ? GLYPH.mute : GLYPH.sound; b.title = G.muted ? 'Unmute' : 'Mute'; b.setAttribute('aria-label', b.title); };
const CLUE = { Open: 'open', Shake: 'shake', Smell: 'smell', Sniffer: 'smell', Rinse: 'rinse', Scan: 'scan', Workbench: 'fix', 'X-ray': 'eye', Throw: 'cross' };
const clueRow = ([n, s]) => { const who = n === 'Auntie Lu' ? 'lu' : Object.keys(CREW).find(id => CREW[id].n === n); return `<li title="${n}"><i>${who ? face(who) : n === 'Nibbles' ? `<svg viewBox="-16 -18 32 34">${pet()}</svg>` : GLYPH[CLUE[n]] || GLYPH.what}</i><span>${s}</span></li>`; };

function draw(fresh) {
  const x = it(); if (!x) return;
  const D = ITEMS[x.d], box = $('#item');
  if (fresh && !x.seen) {
    x.seen = 1;
    if (has('nose') && !x.clues.some(c => c[0] === 'Smell')) x.clues.push(['Sniffer', ver(x).sm || PLAIN.sm]);
    const v = ver(x);
    if (has('xray') && (v.hz || v.find || v.need === 'open' || v.whole && v.kids)) x.clues.push(['X-ray', 'Something is hidden inside.']);
    else if (perk('nibbles', 'b') && !isLesson() && (v.hz || v.find || v.need === 'open' || v.whole && v.kids)) x.clues.push(['Nibbles', 'Something is hidden inside.']);
    if (has('magnet') && x.d === 'can' && v.good && !isLesson()) setTimeout(() => { if (it() === x && !busy && !held) toss('R'); }, calm ? 200 : 420);
  }
  box.innerHTML = sprite(D.art || x.d, x.o, x.v, x.r, x.f && ver(x).fp);
  box.className = fresh ? 'in' : '';
  box.setAttribute('aria-label', D.n);
  const tip = isLesson() && lessonOf().find(l => l[0] === x.d && l[1] === x.v), did = tip && tip[3] && x.clues.length;
  $('#note').innerHTML = `<h2>${D.n}</h2>${x.clues.length ? `<ul>${x.clues.map(clueRow).join('')}</ul>` : ''}${tip && !did ? `<p class="tip">${tip[3] ? GLYPH[tip[3]] : ''}<span>${tip[2]}</span></p>` : ''}${D.s ? '<button class="sub" id="curb">Leave it here</button>' : ''}${canAsk(x) ? `<button class="sub lu" id="ask" title="H">${face('lu')}<span>Ask Auntie Lu</span>${dots(G.asks, G.asks)}</button>` : ''}${x.tale ? `<button class="sub ink" id="keep" title="K">${GLYPH.keep}<span>${G.tale[x.tale].x ? 'Keep this one instead' : 'Keep this one'}</span></button>` : ''}`;
  app.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('hint', !!tip && !did && tip[3] === b.dataset.t));
  $('.truck').classList.toggle('hint', !!tip && !tip[3]);
  if (x.tale) $('#keep').onclick = keep; if ($('#ask')) $('#ask').onclick = ask;
  if (D.s) $('#curb').onclick = () => { if (busy || held) return; G.q.shift(); onward(); };
  $('#note').scrollTop = 1e4;
  counts();
}
function counts() {
  $('#n').textContent = G.q.length; $('#n').setAttribute('aria-label', `${G.q.length} left`);
  hatches().forEach(k => { $(`[data-b=${k}] small`).textContent = k === 'F' ? `${bedUsed()}/${TRUCKS[G.tier].bed}` : G.log.filter(l => l.box === k).length; });
}

/* ---------- helpers at the table: everybody has their own boxes and their own pile ---------- */
const works = id => !isClinic(G.cur) || CREW[id].med, pileOf = id => G.pile[id] = G.pile[id] || [];
const lookedAfter = k => G.crew.some(id => jobsOf(id).includes(k));
// The boxes a helper looks after today: what you chose, or a good start that nobody else has yet.
const jobsOf = id => { const H = hatches(); if (!G.jobs[id]) { const taken = G.crew.filter(x => x !== id).flatMap(x => G.jobs[x] || []); G.jobs[id] = [...new Set([...STARTS[id], ...'RKNHFE'])].filter(k => H.includes(k) && canDo(id, k) && !taken.includes(k)).slice(0, JOBS); } return G.jobs[id].filter(k => H.includes(k) && canDo(id, k)); };
// Tap a box to give it or take it away. A third box pushes out the oldest one.
const swapJob = (id, k) => { const J = jobsOf(id); G.jobs[id] = J.includes(k) ? J.filter(x => x !== k) : [...J, k].slice(-JOBS); };
const jobPick = id => `<div class="jobs" role="group" aria-label="Boxes">${hatches().map(k => `<button data-job="${id}:${k}" aria-pressed="${jobsOf(id).includes(k)}" ${canDo(id, k) ? '' : 'disabled'} style="--c:${TYPES[k].c}" title="${TYPES[k].n}" aria-label="${TYPES[k].n}">${ICON[k]}</button>`).join('')}</div>`;
// Easy things go straight to the helper who looks after that box. Returns what is left for you.
function takers(x) { return G.crew.filter(id => works(id) && takes(id, x, jobsOf(id), { t: info(id).t, boxes: hatches(), bench: has('bench'), sf: info(id).sf || 0 })).sort((a, b) => pileOf(a).length - pileOf(b).length)[0]; }
let fresh = [];
function share(q) {
  if (!G.crew.length) return;
  const mine = q.filter(x => { const id = takers(x); if (!id) return true; x.p = x.ps[id]; pileOf(id).push(x); fresh.push([id, x]); return false; });
  q.splice(0, q.length, ...mine);
}
// With helpers there is more trash, so your own bag never gets too small: at least eight things that nobody else takes.
const MINE = 8;
function refill() {
  const P = HOUSES[G.cur].pool.filter(d => d !== 'catlitter'); if (!G.crew.length) return;
  for (let i = 0; i < 80 && G.q.length < MINE; i++) { const x = pick(some(P), G.kind[G.cur]); if (!takers(x)) G.q.splice(Math.random() * (G.q.length + 1) | 0, 0, x); }
  if (!G.q.length) G.q.push({ ...pick(some(P)), mine: 1 });
}
// Show the easy things flying from the bag to the helpers.
function handOut() {
  if (held) return; // a dialog is open: closing it calls this again
  const L = fresh.splice(0); if (calm) return;
  L.slice(0, 14).forEach(([id, x], i) => setTimeout(() => { const a = $('.sack'), b = $(`[data-m=${id}] .fc`); if (G.scr === 'sort' && a && b) send(sprite(ITEMS[x.d].art || x.d, x.o, x.v, x.r), a.getBoundingClientRect(), b.getBoundingClientRect(), 420); }, 120 + i * 90));
}
const onward = () => G.q.length ? draw(true) : leave();
function chip(id) {
  const b = $(`[data-m=${id}]`), h = G.hand[id] || {}, x = h.x, n = pileOf(id).length + (x ? 1 : 0), J = jobsOf(id); if (!b) return;
  b.classList.toggle('on', !!x);
  b.querySelector('.jb').innerHTML = J.map(k => `<i class="hat ${x && x.p.k === k ? 'now' : ''}" style="--c:${TYPES[k].c}">${ICON[k]}</i>`).join('');
  b.querySelector('.hd').innerHTML = x ? sprite(ITEMS[x.d].art || x.d, x.o, x.v, x.r) : n ? '' : `<i class="ok">${GLYPH.check}</i>`;
  b.querySelector('em').textContent = n || ''; b.title = CREW[id].n;
  b.setAttribute('aria-label', `${CREW[id].n}: ${J.map(k => TYPES[k].n).join(', ')}`);
  if (!x) b.querySelector('u').style.transform = 'scaleX(0)';
}
function mates(dt) {
  for (const id of G.crew) {
    const h = G.hand[id] = G.hand[id] || { w: 700 + Math.random() * 600 };
    if (h.x) {
      h.t -= dt;
      const u = $(`[data-m=${id}] u`); if (u) u.style.transform = `scaleX(${Math.max(0, h.t / h.full)})`;
      if (h.t <= 0) mateDone(id, h.x, 1);
      continue;
    }
    if ((h.w -= dt) > 0 || !pileOf(id).length) continue;
    const full = CREW[id].sp * 1000 * (.8 + Math.random() * .4); G.hand[id] = { x: pileOf(id).shift(), t: full, full }; chip(id);
  }
}
function mateDone(id, x, show) {
  const p = x.p; G.hand[id] = { w: 350 }; delete x.p; delete x.ps;
  if (p.pocket) x.took = 1;
  if (p.pocket || p.lose) G.lost[id] = (G.lost[id] || 0) + 1;
  if (!p.lose && !(p.k === 'F' && bedUsed() + (ITEMS[x.d].s || 0) > TRUCKS[G.tier].bed)) {
    for (const k of ['o', 'r', 'f']) if (p[k] != null) x[k] = p[k];
    G.seen[x.d] = 1; G.log.push({ ...judge(x, p.k), by: id });
    if (show) { play('drop'); if (!calm) fly(p.k, $(`[data-m=${id}] .hd`)); }
  }
  if (show) { chip(id); counts(); }
}
// The day is over for you: they finish their piles in the time that is left.
function finishPiles() {
  const time = Math.max(0, G.left);
  for (const id of G.crew) {
    let t = 0; const h = G.hand[id] || {}, P = pileOf(id); if (h.x) { P.unshift(h.x); t = -(h.full - h.t); }
    while (P.length && (t += CREW[id].sp * 1000 * (.8 + Math.random() * .4)) <= time) mateDone(id, P.shift());
    G.undone[id] = P.length; G.pile[id] = []; G.hand[id] = {};
  }
}
// Tap a helper: a short talk about their boxes. The clock waits.
function jobTalk(id) {
  if (held || busy || G.scr !== 'sort') return;
  play('soft');
  dialog(`<div class="call"><span>${face(id)}</span><div><h2>${CREW[id].n}</h2><p>Which two boxes?</p>${jobPick(id)}</div></div><div class="row"><button class="go" data-x>Back to work</button></div>`, () => {
    // Things for a box they no longer have come back to your bag, and new easy things go over to them.
    const back = pileOf(id).filter(x => !jobsOf(id).includes(x.p.k)); G.pile[id] = pileOf(id).filter(x => !back.includes(x)); back.forEach(x => { delete x.p; });
    const top = G.q.shift(), rest = [...G.q, ...back]; share(rest); G.q = top ? [top, ...rest] : rest; save(); show();
  });
  const wire = () => document.querySelectorAll('.dlg [data-job]').forEach(b => b.onclick = () => { swapJob(id, b.dataset.job.split(':')[1]); play('thunk'); const f = b.dataset.job; $('.dlg .jobs').outerHTML = jobPick(id); wire(); $(`.dlg [data-job="${f}"]`).focus(); });
  wire();
}

/* ---------- tools ---------- */
const TIME = { open: 700, shake: 560, smell: 450, rinse: 1400, fix: 2200, scan: 900 };
function tool(t) {
  const x = it(); if (!x || busy || held || G.scr !== 'sort' || t === 'fix' && !has('bench') || t === 'scan' && !isClinic(G.cur)) return;
  const v = ver(x), D = ITEMS[x.d], ms = t === 'rinse' && has('hose') ? 250 : t === 'open' && v.slow && !x.o ? 1500 : TIME[t], btn = $(`[data-t=${t}]`), box = $('#item');
  busy = 1; btn.style.setProperty('--t', ms + 'ms'); btn.classList.add('busy');
  if (t === 'shake') { box.className = 'shake'; play(v.snd && !(v.need === 'open' && x.o) && !x.took ? v.snd : 'soft'); }
  if (t === 'rinse') { box.className = 'wash'; play('wash'); if (!calm) box.insertAdjacentHTML('beforeend', [22, 38, 52, 66, 80].map((l, i) => `<i class="drop" style="left:${l}%;animation-delay:${i * -.13}s"></i>`).join('')); }
  if (t === 'open') play('open');
  if (t === 'fix') { box.className = 'wash'; play('fix'); }
  if (t === 'scan') { play('scan'); if (!calm) box.insertAdjacentHTML('beforeend', '<i class="beam"></i>'); }
  setTimeout(() => {
    busy = 0; if (G.scr !== 'sort' || it() !== x) return;
    btn.classList.remove('busy');
    const say = (n, s) => { x.clues = x.clues.filter(c => c[0] !== n).concat([[n, s]]); };
    if (t === 'scan') { x.sc = 1; say('Scan', v.sc || 'Clean. Nothing sharp.'); }
    if (!x.sc && !x.hurt && (v.sharp && (t === 'open' || t === 'shake') || v.sick && (t === 'open' || t === 'smell'))) hurt(x, v);
    if (t === 'smell') say('Smell', v.sm || PLAIN.sm);
    if (t === 'shake') {
      say('Shake', x.took ? 'Nothing else in there.' : v.need === 'open' && x.o ? 'Empty now.' : v.sh || PLAIN.sh);
      if (v.find && !x.took) { x.took = 1; if (v.find === 'cash') { G.found.push({ n: 'Cash in a book', x: 10, s: '' }); } else if (v.find === 'gold') G.found.push({ n: 'Gold crown', x: 30, s: '' }); else if (v.find === 'mattress') G.found.push({ n: 'Cash in a mattress', x: 40, s: '' }); else { draw(); return ring(); } }
    }
    if (t === 'open') {
      if (v.kids) { G.seen[x.d] = 1; say('Open', v.op); const kids = v.kids.map(k => pick(k)); kids.forEach(k => { k.ms = x.ms / 2; k.clues = [['Open', v.op]]; }); if (!isLesson()) share(kids); G.q.splice(0, 1, ...kids); G.crew.forEach(chip); handOut(); return onward(); }
      const again = v.need === 'open' && x.o;
      if (v.op) x.o = 1;
      say('Open', x.r && v.need === 'rinse' ? 'Clean inside.' : again ? 'Empty.' : v.op || PLAIN.op);
    }
    if (t === 'fix') {
      say('Workbench', v.kids && v.whole ? 'Open it first, then repair it.' : v.fx || PLAIN.fx);
      if (v.fx && !v.kids && !x.f) { x.f = 1; if (v.ev === 'phone') { draw(); return photos(); } }
    }
    if (t === 'rinse') {
      if (x.tale) say('Rinse', 'You stop. Somebody may still want this.');
      else if (D.paper && !x.ruin) { x.ruin = 1; say('Rinse', abroad() ? 'Oh no, now it is pulp. Compost.' : 'Oh no, now it is pulp. Normal trash.'); }
      else { const was = x.r; x.r = 1; say('Rinse', v.need === 'rinse' && !was ? 'Clean and shiny.' : v.need === 'open' && !x.o ? 'Clean outside. Still something inside.' : 'Wet. Nothing changed.'); }
    }
    draw();
  }, ms);
}

function hurt(x, v) {
  x.hurt = 1; const c = v.sharp ? 30 : 20, sec = v.sharp ? 12 : 8;
  G.left -= sec * 1000; play('ouch');
  const f = G.found.find(y => y.n === 'Doctor visits'); if (f) { f.x -= c; f.k++; } else G.found.push({ n: 'Doctor visits', x: -c, k: 1, s: '' });
  toast(false, `${v.sharp ? 'Ouch, a needle!' : 'You feel sick.'} Scan first! -$${c}`);
}
function toss(k) {
  const x = it(); if (!x || busy || held || G.scr !== 'sort') return;
  if (!hatches().includes(k)) return;
  if (k === 'F' && bedUsed() + (ITEMS[x.d].s || 0) > TRUCKS[G.tier].bed) return toast(false, 'The flatbed is full.');
  if (ver(x).alive) { x.clues = x.clues.filter(c => c[0] !== 'Throw').concat([['Throw', 'The box squeaks, and jumps back onto the table.']]); play('ouch'); return draw(); }
  const res = judge(x, k), lesson = isLesson();
  if (!res.ok && !lesson && perk('pearl', 'a') && !G.kip) { G.kip = 1; play('squawk'); return toast(false, 'Kipling: NOT IN THERE!'); }
  G.seen[x.d] = 1;
  if (!calm) fly(k);
  play('thunk'); G.log.push({ ...res, h: G.cur }); G.q.shift();
  if (lesson) toast(res.ok, res.ok ? res.T.why : res.T.bad || res.T.why, res.ok ? '' : TYPES[res.T.t].n + '! ');
  onward();
}
function leave() {
  const lesson = isLesson(); G.done.push(G.cur);
  if (G.done.length === stops().length) return toStation();
  if (lesson) return dialog(`<h2>First bag done</h2><div class="egs"><span class="eg">${GLYPH.clock}<b>The clock runs now.</b></span><span class="eg">${GLYPH.what}${GLYPH.to}${factory(1)}<b>Tonight you see your mistakes.</b></span>${G.asks ? `<span class="eg"><span class="fc">${face('lu')}</span><b>Stuck? Ask me.</b>${dots(G.asks, G.asks)}</span>` : `<span class="eg">${GLYPH.rules}<b>The rules are in the book.</b></span>`}</div><div class="row"><button class="go" data-x>Next house</button></div>`, () => { G.scr = 'route'; show(); });
  G.scr = 'route'; show();
}
function send(pic, a, b, ms) {
  const f = document.createElement('div'); f.className = 'fly'; f.innerHTML = pic; Object.assign(f.style, { left: a.left + a.width / 2 - 28 + 'px', top: a.top + a.height / 2 - 28 + 'px', width: '56px' }); document.body.append(f);
  const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
  f.animate([{ transform: 'scale(.5)' }, { transform: `translate(${dx * .5}px,${dy * .5 - 50}px) scale(1)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.4)`, opacity: .5 }], { duration: ms, easing: 'ease-in-out' }).onfinish = () => f.remove(); setTimeout(() => f.remove(), ms + 300);
}
function fly(k, from = $('#item')) {
  const a = from.getBoundingClientRect(), b = $(`[data-b=${k}]`).getBoundingClientRect(), f = document.createElement('div');
  f.className = 'fly'; f.innerHTML = from.innerHTML; const s = Math.min(a.width, a.height);
  Object.assign(f.style, { left: a.left + (a.width - s) / 2 + 'px', top: a.top + (a.height - s) / 2 + 'px', width: s + 'px' });
  document.body.append(f);
  const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
  f.animate([{ transform: 'none' }, { transform: `translate(${dx * .6}px,${dy - 40}px) rotate(90deg) scale(.6)`, offset: .6 }, { transform: `translate(${dx}px,${dy}px) rotate(160deg) scale(.15)`, opacity: .4 }], { duration: 330, easing: 'ease-in' }).onfinish = () => f.remove();
  setTimeout(() => f.remove(), 600);
}
function toast(ok, s, pre) {
  const t = $('#toast'); if (!t) return; t.className = ok ? '' : 'no'; t.innerHTML = `${ok ? GLYPH.check : GLYPH.cross}<span></span>`; t.lastChild.textContent = (pre || '') + s;
  clearTimeout(toastT); toastT = setTimeout(() => { t.textContent = ''; }, 4200);
}

function dragging() {
  const box = $('#item'); let p = null;
  const over = e => [...app.querySelectorAll('.hatch')].find(h => { const r = h.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top - 30 && e.clientY < r.bottom; });
  const mark = h => app.querySelectorAll('.hatch').forEach(x => x.classList.toggle('on', x === h));
  box.onpointerdown = e => { if (busy || held || !it()) return; p = [e.clientX, e.clientY]; try { box.setPointerCapture(e.pointerId); } catch { } box.className = 'drag'; $('.table').style.clipPath = 'none'; };
  box.onpointermove = e => { if (!p) return; box.style.transform = `translate(${e.clientX - p[0]}px,${e.clientY - p[1]}px) scale(.8)`; mark(over(e)); };
  const end = e => { if (!p) return; p = null; const h = e.type === 'pointerup' && over(e); mark(null); if (h) toss(h.dataset.b); if ($('#item') === box) { box.style.transform = ''; box.classList.remove('drag'); $('.table').style.clipPath = ''; } };
  box.onpointerup = end; box.onpointercancel = end;
}

/* ---------- dialogs ---------- */
function dialog(html, done) {
  held = true;
  const d = document.createElement('div'), prev = document.activeElement; d.className = 'dlg'; d.innerHTML = `<div role="dialog" aria-modal="true">${html}</div>`; app.append(d);
  d.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { d.remove(); held = false; prev?.focus?.(); done?.(b.dataset.x); if (G.scr === 'sort') handOut(); });
  d.querySelector('[data-x]').focus();
}
function book() {
  if (held) return;
  dialog(`<h2>${CITY[G.city].n}</h2><div class="book">${hatches().map(k => { const [s, list] = SHOW[G.city][k]; return `<div style="--c:${TYPES[k].c}"><h3>${ICON[k]}${TYPES[k].n}</h3><p>${s}</p><div>${list.split(' ').map(d => pic1(d, ['can', 'water', 'jar', 'coffeecup'].includes(d) ? 1 : 0, 0, 1)).join('')}</div></div>`; }).join('')}</div><div class="row"><button class="go" data-x>Back to the bag</button></div>`);
}
function photos() {
  const h = HOUSES[G.cur].n.split(',')[0], x = it();
  dialog(`<h2>It works, and it is full of family photos</h2><div class="pic">${pic1(x.d, x.o, x.v, x.r, 1)}</div><div class="row"><button class="go" data-x="back">Give it back</button><button class="sub" data-x="sell">Sell it for $${ver(x).fp}</button></div>`, c => {
    if (c === 'back') { G.kind[G.cur] = 1; G.seen[x.d] = 1; G.found.push({ n: `Thank-you from ${h}`, x: 20, s: '' }); if (it() === x) G.q.shift(); }
    save(); if (G.scr === 'sort') onward();
  });
}
function ring() {
  play('cash');
  const h = HOUSES[G.cur].n.split(',')[0];
  dialog(`<h2>A gold wedding ring!</h2><div class="pic">${RING}</div><div class="row"><button class="go" data-x="back">Give it back</button><button class="sub" data-x="sell">Sell it for $25</button></div>`, c => {
    if (c === 'sell') G.found.push({ n: 'Gold ring', x: 25, s: '' });
    else { G.kind[G.cur] = 1; G.found.push({ n: `Thank-you from ${h}`, x: 5, s: '' }); }
    save(); if (G.scr === 'sort') draw();
  });
}

/* ---------- selling station ---------- */
function finish() {
  if (perk('nibbles', 'a')) G.found.push({ n: 'Paper from Class 3B', x: 12, s: '' });
  const pl = G.plant, keep = pl ? pl.m : null, opt = { baler: has('baler'), fuel: TRUCKS[G.tier].fuel, wages: wages(), who: list(workers().map(id => CREW[id].n)), keep, power: pl ? PLANT.power : 0, px: mkt() ? { ...G.mk[G.city].px } : null, ...(({ soft, mild, train, quick }) => ({ soft, mild, train, quick }))(gentle(G.day)), ...(abroad() ? { rate: CITY.sf.rate, dump: CITY.sf.dump, ship: shipCost() + (G.t2 ? CITY.sf.ship2 : 0) } : {}) }, S = settle(G.log, G.found, opt), t2 = G.t2;
  let S2 = { total: 0, medWrong: 0, kept: [], mk: {} };
  if (t2) {
    for (const c of t2.calls) if (!c.a) { c.own = 1; answerCall(t2, c, Math.random() < .5 ? c.c[3] : some(['R', 'N', 'K'].filter(k => k !== c.c[3]))); }
    t2.opt = { baler: t2.fit.includes('baler'), fuel: TRUCK2.fuel, wages: payOf(CREW[t2.id].w), who: CREW[t2.id].n, keep, rate: opt.rate, dump: opt.dump, px: opt.px }; S2 = settle(t2.log, t2.found, t2.opt); t2.total = S2.total;
    for (const l of t2.log) G.seen[l.d] = 1;
  }
  const all = t2 ? [...G.log, ...t2.log] : G.log, medWrong = S.medWrong + S2.medWrong, sum = S.total + S2.total, broke = !!(workers().length || t2) && G.cash + sum < 0;
  const team = [...G.crew.map(id => [id]), ...(t2 ? [[t2.id, 1]] : [])].map(([id, two]) => { const L = all.filter(l => l.by === id && !l.ask), lost = two ? t2.lost : (G.lost || {})[id] || 0; if (lost || L.some(l => !l.ok) || CREW[id].hb === 'slow') info(id).known = 1; info(id).days++; if (abroad()) info(id).sf = (info(id).sf || 0) + 1; 
    // What they brought in: their own things, and what you sorted at the extra place that only a bigger crew can visit.
    const free = { ...opt, keep: null }, i = G.crew.indexOf(id), more = !two && G.day > 1 && G.done.includes(G.extra[i]) ? G.extra[i] : null, got = two ? S2.total + t2.opt.wages : settle(G.log, [], free).total - settle(G.log.filter(l => l.by !== id && (l.by || more == null || l.h !== more)), [], free).total, w = payOf(CREW[id].w); info(id).last = got - w;
    return { id, lost, two, got, w, more, undone: two ? 0 : (G.undone || {})[id] || 0, jobs: two ? null : jobsOf(id) }; });
  G.cash = Math.max(0, G.cash + sum); const warn = !all.some(l => l.T.t === 'M') ? '' : medWrong ? (++G.strikes >= 3 ? 'lost' : `Licence warning: ${G.strikes} of 3.`) : G.strikes ? (G.strikes--, `Clean clinic day! Warnings left: ${G.strikes}.`) : '';
  const blame = medWrong && !S.medWrong ? `${CREW[t2.id].n} made a mistake. ` : '';
  const sold = {}; for (const s of [S.mk, S2.mk]) for (const m in s) addPile(sold, m, s[m]);
  G.last = { mk: mkt() && sold, mk0: mkt() && Object.fromEntries(Object.entries(sold).map(([m, s]) => [m, s.v])), rum: mkt() && ['sh', ...(G.port ? ['sf'] : [])].map(c => [c, G.mk[c].rum]), city: G.city, day: G.day, log: G.log, found: G.found, opt, curb: G.curb, boxes: hatches(), team, broke, t2, warn: warn === 'lost' ? blame + 'Third warning. Your licence is gone.' : warn && blame + warn };
  if (warn === 'lost') { G.lic = 0; G.strikes = 0; }
  if (pl) {
    const kept = [...S.kept, ...S2.kept], R = kept.filter(x => x.box === 'R'), n = kept.length - R.length, box = all.filter(l => l.box === 'R');
    pl.sold = {}; pl.rep = { got: n ? { compost: n } : {}, right: 0, total: 0, wrong: [], by: pl.man }; if (n) pl.pile.compost = (pl.pile.compost || 0) + n;
    pl.belt = makeBelt(R, box.filter(l => !l.ok), box.filter(l => l.ok && MAT[l.d] && !pl.m.includes(MAT[l.d])));
    if (pl.man) { info(pl.man).days++; if (pl.belt) helperBelt(pl, pl.man, info(pl.man).t); }
  }
  if (broke) { G.crew = []; G.driver = ''; if (pl) pl.man = ''; }
  endTales(G); if (abroad()) G.sfd++; G.day++; G.tab = ''; roll(); if (pl) orders(G.day, pl); G.scr = 'station'; save(); play(sum > 0 ? 'cash' : 'thunk'); show();
}
// Both cities get their own places every morning, so changing the city in the garage never rolls new ones.
const toCity = c => { G.city = c; setCity(c); Object.assign(G, G.plans[c]); if (!route2Ok(G.r2)) G.r2 = G.routes.find(route2Ok) ?? G.routes[0]; };
// The first market morning starts without old rumours, and with something worth selling.
const firstMarket = () => { let k; do { k = newMarket(); for (const c in k) newPrices(k, c); } while (k.sh.big || !k.sh.ev.some(e => e.up) || Object.values(k.sh.px).reduce((a, b) => a + b, 0) < 8); return k; };
function roll() {
  G.plans = { sh: cityDay('sh', D()), sf: cityDay('sf', D()) }; G.mk = !G.shift && G.day === DAY.market ? firstMarket() : G.mk || newMarket(); if (G.day !== DAY.market || G.shift) for (const c in G.mk) newPrices(G.mk, c); G.board = board(away()); openTales(G); placeTales(G); toCity(G.city);
}
function station() {
  const { log, found, day, opt, curb, boxes, warn, team = [], broke, taught, t2 } = G.last, S = settle(log, found, opt), bad = log.filter(x => !x.ok), lazy = log.filter(x => x.ok && x.T.lazy);
  let i = 0; const w = () => (taught ? 0 : i++ * Math.min(.06, 3 / (log.length || 1))).toFixed(2) + 's';
  const pic = x => sprite(ITEMS[x.d].art || x.d, x.o, x.v, x.r, x.f), once = L => { const s = new Set(); return L.filter(x => { const k = x.d + x.box + x.by; return !s.has(k) && s.add(k); }); };
  const miss = once(bad), oops = x => `<li><span class="eg">${pic(x)}<i class="hat off" style="--c:${TYPES[x.box].c}" title="${TYPES[x.box].n}">${ICON[x.box]}</i>${GLYPH.to}${hat(x.T.t)}${x.by && !x.ask ? `<span class="fc">${face(x.by)}</span>` : ''}</span><div><b>${ITEMS[x.d].n}</b>${x.T.bad || x.T.why}</div></li>`;
  const mateCard = ({ id, lost, two, got, w, more, undone, jobs }) => { const c = CREW[id], L = (two ? t2.log : log).filter(l => l.by === id && !l.ask), ok = L.filter(l => l.ok).length, k = info(id), can = !broke && c.learn && k.t < 3 && (lost || ok < L.length); return `<div><span>${face(id)}</span><div><b class="nm">${c.n}${jobs ? jobs.map(hat).join('') : ''}${more != null ? `<span class="tag" title="One more place">+1${GLYPH.home}</span>` : ''}</b>${got == null ? '' : `<span class="sum3"><span>${COIN}<b>${money(got)}</b><small>Brought in</small></span><span><b>-${money(w)}</b><small>Wage</small></span><span class="${got < w ? 'dn' : 'up'}"><b>${got < w ? '' : '+'}${money(got - w)}</b><small>For you</small></span></span>`}<span class="score">${GLYPH.check}<b>${ok}/${L.length}</b>${lost ? `${GLYPH.what}<b>-${lost}</b>` : ''}${undone ? `${GLYPH.clock}<b>${undone} not done</b>` : ''}</span>${k.known ? `<p>${weak(id)}</p>` : ''}${taught === id ? `<p class="tip">${c.learn}</p>` : ''}${can && !taught ? `<button class="sub" data-teach="${id}">Teach ${dots(k.t, 3)}</button>` : dots(k.t, 3)}</div></div>`; };
  const table = team.filter(m => !m.two);
  const row = (g, n, x) => `<li>${g}<div>${n}</div><strong class="${x < 0 ? 'dn' : ''}">${money(x)}</strong></li>`;
  const payList = (S, end) => `<ul>${row(COIN, 'Sold', ORDER.reduce((a, k) => a + S.box[k].pay, 0))}${S.lines.map(l => row(l.n === 'Safety fines' ? hat('H') : l.n === 'Medical fines' ? hat('M') : GLYPH[PAYPIC[l.n] || 'star'], l.n, l.x)).join('')}${end}</ul>`;
  const adj = !G.last.mk ? 0 : Object.keys(WARES).reduce((a, m) => a + (((G.last.mk[m] || {}).v || 0) - (G.last.mk0[m] || 0)) * opt.px[m] * (opt.rate || 1), 0), moved = Math.abs(adj) < .005 ? '' : row(boxPic(1, G.store), 'Container', adj);
  const load = (S, k, minis) => { const b = S.box[k], sorted = k === 'R' || k === 'K', kept = S.kept.filter(x => x.box === k).length; return `<section class="load" style="--c:${TYPES[k].c}"><header>${ICON[k]}<h2>${TYPES[k].n}</h2><span class="num">${money(b.pay)}</span></header>${sorted && b.L.length ? `<div class="pure" title="${b.word}"><i><i style="width:${Math.round(b.pure * 100)}%"></i></i><b>${b.g ? `${b.g >= 1 ? '' : ''}${Math.round(b.g * 100)}% price` : 'Rejected'}</b>${kept ? `<b>${GLYPH.plant}${kept}</b>` : ''}</div>` : ''}${minis}</section>`; };
  const second = () => {
    const S2 = settle(t2.log, t2.found, t2.opt), M = once(t2.log.filter(l => !l.ok && !l.ask));
    return `<div class="two"><section class="slip"><h2>${GLYPH.truck} Truck 2</h2><div class="team">${mateCard(team.find(m => m.two))}</div>
      <ul class="oops">${t2.calls.map(c => { const [d, v, , r] = c.c, ok = c.a === r, o = ver({ d, v }); return `<li><span class="eg">${sprite(ITEMS[d].art || d, ITEMS[d].o || 0, v)}${ok ? hat(r) : `<i class="hat off" style="--c:${TYPES[c.a].c}">${ICON[c.a]}</i>${GLYPH.to}${hat(r)}`}<i class="ok ${ok ? '' : 'no'}">${ok ? GLYPH.check : GLYPH.cross}</i></span><div><b>${ITEMS[d].n}</b>${ok ? o.why : o.bad || o.why}</div></li>`; }).join('')}${M.slice(0, 3).map(oops).join('')}</ul></section>
      <section class="slip pay"><h2>${money(S2.total)}</h2>${payList(S2, '')}</section></div>`;
  };
  app.innerHTML = `<div class="station"><div class="in">
    <div class="top"><div><h1>${S.right} of ${log.length} right</h1><p class="score big">${GLYPH.flame}<b>${S.best}</b>${log.length && !bad.length ? '<span>A perfect day!</span>' : ''}</p></div><div class="num">${money(S.total + (t2 ? t2.total : 0) + adj)}</div></div>
    ${warn ? `<p class="warn">${warn}</p>` : ''}<div class="loads">${boxes.map(k => load(S, k, `<div class="minis">${S.box[k].L.map(x => `<div class="mini ${x.ok ? '' : 'bad'}" style="--w:${w()}" title="${ITEMS[x.d].n}">${pic(x)}</div>`).join('')}</div>`)).join('')}</div>
    ${G.last.mk ? sellOrStore() : ''}
    ${broke ? '<p class="warn">You could not pay your people. They left.</p>' : ''}
    ${table.length ? `<section class="slip" style="margin-top:12px"><h2>Crew</h2><div class="team">${table.map(mateCard).join('')}</div></section>` : ''}
    <div class="two"><section class="slip"><h2>${miss.length ? 'What fooled you' : 'Nothing fooled you'}</h2><ul class="oops">${miss.map(oops).join('')}</ul>${lazy.length ? `<h3>Clean or open these for more money</h3><div class="mins">${once(lazy).slice(0, 8).map(x => `<span title="${ITEMS[x.d].n}">${pic(x)}</span>`).join('')}</div>` : ''}${curb.length ? `<h3>Left on the street</h3><div class="mins">${curb.map(d => `<span class="lk" title="${ITEMS[d].n}">${pic1(d)}${GLYPH.lock}</span>`).join('')}</div>` : ''}</section>
      <section class="slip pay"><h2>Your pay</h2>${payList(S, `${t2 ? row(GLYPH.truck, 'Truck 2', t2.total) : ''}${moved}<li class="sum">${GLYPH.keep}<div>In your pocket</div><strong>${money(G.cash)}</strong></li>`)}</section></div>
    ${t2 ? second() : ''}
    <div class="bar"><button class="go" id="next">${G.tales.eve.length ? 'Somebody is waiting' : G.plant ? 'To the plant' : 'To the garage'}</button>${G.tales.eve.length ? `<span class="fc">${face(STORIES[G.tales.eve[0].id].f)}</span>` : ''}</div></div></div>`;
  app.querySelectorAll('[data-teach]').forEach(b => b.onclick = () => { const id = b.dataset.teach, y = $('.station').scrollTop; G.last.taught = id; info(id).t++; save(); play('cash'); show(); $('.station').scrollTop = y; });
  const deal = (sel, f) => app.querySelectorAll(`[${sel}]`).forEach(b => b.onclick = () => { const v = b.getAttribute(sel), y = $('.station').scrollTop; f(v); save(); show(); $('.station').scrollTop = y; const e = $(`[data-keep="${v}"],[data-cash="${v}"]`); if (e) e.focus({ preventScroll: true }); });
  const rate = m => opt.px[m] * (opt.rate || 1);
  deal('data-keep', m => { const s = G.last.mk[m]; if (!G.box || !s || G.cash < s.v * rate(m) - .001) return; const k = movePile(G.last.mk, G.store, m, BOXES[G.box].cap - roomUsed(G.store)); if (k) { G.cash = Math.max(0, G.cash - k.v * rate(m)); play('thunk'); } });
  deal('data-cash', m => { const k = movePile(G.store, G.last.mk, m); if (k) { G.cash += k.v * rate(m); play('cash'); } });
  $('#next').onclick = toPlant;
  if (!G.metLu && !G.shift && day === 1) { G.metLu = 1; save(); dialog(`<div class="call"><span>${face('lu')}</span><div><h2>${log.length && bad.length < log.length / 3 ? 'Not bad for a first day' : 'Everybody starts like this'}</h2></div></div><div class="egs"><span class="eg"><span class="mini bad">${pic1('napkins')}</span><b>Red is a mistake.</b></span><span class="eg">${GLYPH.what}${GLYPH.to}${hat('N')}<b>Not sure? Normal is safe.</b></span></div><div class="row"><button class="go" data-x>Show me my pay</button></div>`); }
}
const rumour = (c, r) => `<p class="rum" title="Rumour for tomorrow"><b>${r.w}:</b> ${G.port ? `<span class="flag">${cityView(c)}</span>` : ''}${pic1(WARES[r.m].e, 1, 0, 1)}<span class="${r.up ? 'up' : 'dn'}">${r.up ? GLYPH.up : GLYPH.down}</span>${perk('dev', 'a') ? `<i class="ok ${r.ok ? '' : 'no'}">${r.ok ? GLYPH.check : GLYPH.cross}</i>` : GLYPH.what}</p>`;
// The evening market: every good you brought or stored, tonight's price, and what to do with it.
const goods = m => m === 'food' && abroad() ? 'Compost' : WARES[m].n;
function sellOrStore() {
  const { mk, opt, rum } = G.last, cap = G.box ? BOXES[G.box].cap : 0, used = roomUsed(G.store), rows = Object.keys(WARES).filter(m => mk[m] || G.store[m]);
  return `<section class="slip" style="margin-top:12px"><h2>${G.box ? 'Sell or store' : 'Market tonight'}${G.box ? `<span class="tag">${used}/${cap}</span>` : ''}</h2>
    <div class="deals">${rows.map(m => { const s = mk[m], k = G.store[m], f = opt.px[m], r = f * (opt.rate || 1), room = s ? Math.min(s.n, Math.floor((cap - used) / (s.sp / s.n) + 1e-9)) : 0, poor = s && G.cash < s.v * r - .001;
      return `<div class="deal"><span>${sprite(WARES[m].e, 0, 0, 1)}</span><div><b>${goods(m)} <i class="${pctCls(f)}">${pct(f)}</i></b>${s ? `<strong>${money(s.v * r)}</strong>` : ''}</div>${G.box && !WARES[m].rot ? `<div class="duo"><button data-keep="${m}" ${room && !poor ? '' : 'disabled'}>${s && poor ? 'No money' : s && !room ? 'Full' : `Store ${room || ''}`}</button><button data-cash="${m}" ${k ? '' : 'disabled'}>${k ? `Sell ${k.n}` : 'Sell'}</button></div>` : ''}</div>`; }).join('')}</div>
    ${rum.map(([c, r]) => rumour(c, r)).join('')}</section>`;
}
/* ---------- the evening visit: was it the right thing? ---------- */
function visit() {
  const e = G.tales.eve[0]; if (!e) return toPlant();
  const S = STORIES[e.id], C = S.ch[e.ch], ask = e.ok && e.ch > 1 && !e.pick, end = e.pick && S[e.pick], next = e.ok && S.ch[e.ch + 1];
  const [h, s] = end ? [end.h, end.s] : e.ok ? C.win : e.d ? ['Not the right one', C.no[e.v]] : ['Empty hands', 'It must still be in there somewhere.'];
  const at = end || ask ? null : next ? next.at : C.at;
  app.innerHTML = road('eve', `<div class="card tale"><div class="call"><span>${face(S.f)}</span><div>${dots(e.ok ? e.ch + 1 : e.ch, 3)}<h2>${h}</h2></div></div>
    <div class="tb">${e.d && !end ? `<span>${sprite(e.d, /photo|pic|card/.test(e.d) ? 0 : 1, e.v)}</span>` : ''}<p>${s}</p></div>${at == null ? '' : `<p class="look">${GLYPH.to}<b>${e.ok ? 'Next:' : 'Try again:'}</b> <span class="wins">${known(HOUSES[at].pool)}</span><b>${HOUSES[at].n}</b>${G.port ? `<span class="flag">${cityView(cityOf(at))}</span>` : ''}</p>`}${end ? `<p class="tip"><svg viewBox="-14 -14 28 28" aria-hidden="true">${E(0, 0, 12.5, 12.5, '#fff8e4', 'stroke="#20303a" stroke-width="1.5"') + STICKER[e.id]()}</svg><span>${end.p}</span></p>` : ''}
    <div class="row">${ask ? `<button class="go" data-pick="a">${S.a.l}</button><button class="go" data-pick="b">${S.b.l}</button>` : `<button class="go" id="next">${G.tales.eve.length > 1 ? 'Next visitor' : 'Good night'}</button>`}</div></div>`);
  app.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { e.pick = b.dataset.pick; G.tales.done[e.id] = e.pick; delete G.tales.on[e.id]; const x = S[e.pick].x || 0; G.cash += x; play(x ? 'cash' : 'tune'); save(); show(); });
  if ($('#next')) $('#next').onclick = () => { G.tales.eve.shift(); toPlant(); };
  if (e.ok && !e.rung) { e.rung = 1; play('cash'); } $('.tale .go').focus({ preventScroll: true });
}
const toPlant = () => { G.scr = G.tales.eve.length ? 'visit' : !G.plant ? 'garage' : G.plant.belt ? 'belt' : 'plant'; save(); show(); };

/* ---------- recycling plant: the belt ---------- */
const mats = () => [...G.plant.m.filter(m => m !== 'compost'), ''];
function belt() {
  const first = !G.plant.nights, K = mats();
  app.innerHTML = `<div class="belt"><div class="hud"><div class="who">What is it made of?</div><b class="num" id="bn"></b></div>
    <div class="hall"><div class="kit">${G.plant.m.filter(m => m !== 'compost').map(m => machine(m)).join('')}</div><div class="lane"><div id="run"></div></div><div class="rubber ${first || calm ? 'still' : ''}"></div></div>
    <div class="feet"><div class="note" id="note" aria-live="polite"></div><div class="ans">${K.map((m, i) => `<button data-m2="${m}" title="${i + 1}" style="--c:${m ? MATS[m].c : '#35404a'};--d:${m ? MATS[m].d : '#20272e'}">${m ? sprite(MATS[m].e) : GLYPH.to}<span>${m ? MATS[m].n : 'Let it pass'}</span></button>`).join('')}<button id="knock" title="Q" style="--c:#fff;--d:#c9bd9f;color:var(--ink)"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 34V20q0-5 5-5t5 5v-6q0-5 5-5t5 5v5q0-5 5-5t5 5v6q0-4 4-4t4 4v12q0 17-19 17-19 0-19-15z" fill="#f0c49b" stroke="#20303a" stroke-width="3"/></svg><span>Knock</span></button></div></div><div id="toast" role="status"></div></div>`;
  app.querySelectorAll('[data-m2]').forEach(b => b.onclick = () => put(b.dataset.m2));
  $('#knock').onclick = knock; beltItem();
}
const onBelt = () => G.plant.belt && G.plant.belt.q[G.plant.belt.a.length];
function beltItem() {
  const b = G.plant.belt, x = onBelt(); b.t = 0; busy = 0;
  $('#bn').textContent = `${b.a.length + 1}/${b.q.length}`;
  $('#run').innerHTML = sprite(ITEMS[x.d].art || x.d, x.o, x.v, x.r); $('#run').setAttribute('aria-label', ITEMS[x.d].n);
  $('#note').innerHTML = `<h2>${ITEMS[x.d].n}</h2><p></p>`; beltTick(0); play('belt');
}
function knock() {
  const x = onBelt(); if (!x || busy || held) return;
  $('#note p').innerHTML = beltKnock(x); play(x.m === 'metal' || x.m === 'glass' ? 'tune1' : 'drop');
}
function put(m) {
  const b = G.plant.belt, x = onBelt(); if (!x || busy || held) return;
  busy = 1; b.a.push(m); play(m ? 'thunk' : 'drop');
  if (!G.plant.nights) toast(m === x.m, m === x.m && !m ? `Not for your machines. ${beltWhy(x)}` : beltWhy(x));
  $('#run').innerHTML = '';
  setTimeout(() => { if (G.scr !== 'belt') return; if (onBelt()) return beltItem(); runBelt(G.plant); G.scr = 'plant'; save(); show(); }, G.plant.nights ? 160 : b.a.length === b.q.length ? 1800 : 500);
}
function beltTick(dt) {
  const b = G.plant.belt, r = $('#run'); if (!b || !r || busy) return;
  if (G.plant.nights) b.t += dt;
  const k = b.t / PLANT.sec / 1000; r.style.left = !G.plant.nights || calm ? '50%' : `${104 - k * 108}%`;
  if (k >= 1) put('');
}

/* ---------- recycling plant: machines and orders ---------- */
const shopPx = () => G.mk && G.mk.sh.px;
function plant() {
  const pl = G.plant, r = pl.rep, mat = (m, x) => `<span class="mat" style="--c:${MATS[m].c}">${pic1(MATS[m].e, 1, 0, 1)}<b>${x}</b></span>`;
  const got = r ? Object.entries(r.got).filter(x => x[1] > 0) : [], can = r && r.by && r.wrong.length && CREW[r.by].learn && info(r.by).t < 3 && pl.man === r.by && G.last, jobs = Object.entries(r && r.jam || {});
  app.innerHTML = `<div class="station plantv"><div class="in">
    <div class="top"><div><h1>Recycling plant</h1><p class="score big">${GLYPH.check}<b>${pl.done}/${Math.max(PLANT.goal, pl.done)}</b>${GLYPH.gift}</p></div><div class="num">${money(G.cash)}</div></div>
    ${r && (got.length || r.total) ? `<section class="slip" style="margin-top:14px"><h2>${r.by ? `<span class="fc">${face(r.by)}</span>` : ''}${r.total ? `${r.right} of ${r.total} right` : 'New tonight'}</h2><div class="mats">${got.map(([m, x]) => mat(m, '+' + x)).join('')}${jobs.map(([m, x]) => `<span class="mat bad">${machine(m)}<b>-${x}</b></span>`).join('')}</div>
      ${r.wrong.length ? `<ul class="oops">${r.wrong.map(x => `<li><span class="eg">${sprite(ITEMS[x.d].art || x.d, x.o, x.v, x.r)}${x.a ? `<i class="hat off" style="--c:${MATS[x.a].c}">${pic1(MATS[x.a].e, 1, 0, 1)}</i>` : ''}${GLYPH.to}${x.m ? `<i class="hat" style="--c:${MATS[x.m].c}">${pic1(MATS[x.m].e, 1, 0, 1)}</i>` : `<i class="hat" style="--c:#35404a">${GLYPH.to}</i>`}</span><div><b>${ITEMS[x.d].n}</b>${beltWhy(x)}</div></li>`).join('')}</ul>` : ''}
      ${can && !G.last.taught ? `<button class="sub ink" id="teach" style="margin-top:12px">Teach ${dots(info(r.by).t, 3)}</button>` : ''}</section>` : ''}
    <section class="slip" style="margin-top:12px"><h2>Orders</h2><div class="shop">${pl.orders.map((o, i) => { const h = Math.min(o.n, pl.shelf[o.p] || 0), own = pl.m.includes(GOODS[o.p].m); return `<div class="part order ${h >= o.n ? 'fit' : ''}"><b>${o.w}<span>Until day ${o.due}</span></b><div class="need">${[...Array(o.n)].map((_, j) => `<span class="${j < h ? '' : 'un'}" title="${GOODS[o.p].n}">${sprite(o.p)}</span>`).join('')}${own ? '' : `<span class="lk">${machine(GOODS[o.p].m, 0)}${GLYPH.lock}</span>`}</div><button data-o="${i}" ${h >= o.n ? '' : 'disabled'}>Deliver for $${o.x}</button></div>`; }).join('')}</div></section>
    <section class="slip" style="margin-top:12px"><h2>Machines</h2><div class="shop">${Object.keys(MACHINES).map(m => { const M = MACHINES[m], own = pl.m.includes(m), x = pl.pile[m] || 0, mine = Object.keys(GOODS).filter(p => GOODS[p].m === m); return `<div class="part mach ${own ? '' : 'own2'}"><div class="cv"><span>${machine(m, own)}</span><div><b>${M.n}</b>${own ? mat(m, x) : `<div class="need">${mine.map(p => `<span title="${GOODS[p].n}">${sprite(p)}</span>`).join('')}</div>`}</div></div>${own ? mine.map(p => { const g = GOODS[p], sh = pl.shelf[p] || 0; return `<div class="good"><span class="eg">${mat(m, g.u)}${GLYPH.to}${sprite(p)}<b>${sh}</b></span><div class="duo"><button data-make="${p}" title="${g.n}" ${x >= g.u ? '' : 'disabled'}>Make</button><button data-sell="${p}" title="${g.n}" ${sh ? '' : 'disabled'}>Sell $${shopPrice(pl, p, shopPx())}</button></div></div>`; }).join('') : `<button data-mach="${m}" ${G.cash < M.c ? 'disabled' : ''}>Buy for $${M.c}</button>`}</div>`; }).join('')}</div></section>
    <div class="bar"><button class="go" id="next">To the garage</button></div></div></div>`;
  const again = () => { const y = $('.station').scrollTop; save(); show(); $('.station').scrollTop = y; }, on = (sel, snd, f) => app.querySelectorAll(`[${sel}]`).forEach(b => b.onclick = () => { const v = b.getAttribute(sel); f(v); play(snd); again(); const e = $(`[${sel}="${v}"]`); if (e && !e.disabled) e.focus({ preventScroll: true }); });
  on('data-make', 'make', p => { const g = GOODS[p]; if ((pl.pile[g.m] || 0) >= g.u) { pl.pile[g.m] -= g.u; pl.shelf[p] = (pl.shelf[p] || 0) + 1; } });
  on('data-sell', 'cash', p => { if (pl.shelf[p]) { G.cash += shopPrice(pl, p, shopPx()); pl.shelf[p]--; pl.sold[p] = (pl.sold[p] || 0) + 1; } });
  on('data-mach', 'horn', m => { if (G.cash >= MACHINES[m].c && !pl.m.includes(m)) { G.cash -= MACHINES[m].c; pl.m.push(m); } });
  app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
    const o = pl.orders[b.dataset.o]; if ((pl.shelf[o.p] || 0) < o.n) return;
    pl.shelf[o.p] -= o.n; G.cash += o.x; pl.done++; pl.orders.splice(b.dataset.o, 1); play('cash');
    const win = pl.done >= PLANT.goal && !G.goose; if (win) G.goose = 1; again();
    if (win) { play('horn'); dialog(`<h2>A golden goose from the mayor!</h2><div class="lot small" style="margin-top:12px">${truckSide(G)}</div><div class="row"><button class="go" data-x>Thank you</button></div>`); }
  });
  if ($('#teach')) $('#teach').onclick = () => { G.last.taught = r.by; info(r.by).t++; play('cash'); again(); };
  $('#next').onclick = () => { G.scr = 'garage'; save(); show(); };
}
const TILE = {
  parts: ['Parts', '#ffc62e', () => partPic('tools')], tales: ['Favours', '#f7b0c2', () => face(taleFace())], big: ['Big things', '#c9b8f0', () => sprite('laptop')], crew: ['Crew', '#a9d3f5', () => face(G.crew[0] || G.board[0] || 'mei')],
  trucks: ['Trucks', '#ffd98a', () => truckSide({ tier: 1, paint: G.paint, name: '' })], market: ['Market', '#a8dcc0', () => partPic('chart')], clinic: ['Clinic', '#f3bfd9', () => partPic('medbox')], two: ['Truck 2', '#ffd98a', () => truckSide({ paint: G.paint2, name: '2', drv: G.driver || 'none' })],
  city: ['City', '#9fd3ea', () => cityView('sf')], plant: ['Plant', '#bcdcc6', () => factory(1)], paint: ['Paint', '#ffb59e', () => partPic('paint')], book: ['Collection', '#e6d9bb', () => partPic('book')],
};
const taleFace = () => STORIES[(G.tales.eve[0] || {}).id || Object.keys(G.tales.on)[0] || 'chen'].f;

/* ---------- garage: design the truck ---------- */
function garage() {
  const first = !G.shift && FIRSTS[G.day], soon = !G.shift && FIRSTS[G.day + 1], T = TRUCKS[G.tier], used = baysUsed(G.fit), free = T.b - used, free2 = TRUCK2.b - baysUsed(G.fit2);
  const req = stops().flatMap(h => (G.req && G.req[h] || []).map(d => [h, d])), kinds = Object.keys(ITEMS), found = kinds.filter(k => G.seen[k]).length, d = D();
  const open = { parts: 1, tales: d >= DAY.tales, big: d >= DAY.big, crew: d >= DAY.crew, trucks: d >= DAY.long, market: mkt(), clinic: d >= DAY.clinic, two: G.two, city: d >= DAY.city || G.port, plant: d >= DAY.plant || G.plant, paint: 1, book: 1 };
  const badge = { crew: `${G.crew.length}/${seats()}`, big: d >= DAY.big && req.length || '', tales: G.tales.eve.length || Object.values(G.tales.on).filter(o => o.ch < 3).length || '', plant: G.plant && G.plant.orders.length || '', two: G.two && !G.driver ? '!' : '', clinic: G.lic ? GLYPH.check : '', book: found };
  if (!open[G.tab]) G.tab = G.tales.eve.length ? 'tales' : first ? first.at : 'parts';
  const part = k => { const p = PARTS[k], own = G.parts[k], on = has(k), on2 = G.fit2.includes(k), later = !own && d < p.u; return `<div class="part pk ${on || on2 ? 'fit' : own ? 'own' : later ? 'later' : ''}">${partPic(k)}<b>${p.n}<span class="sq">${'<i></i>'.repeat(p.b)}</span></b><p>${p.s}</p>${later ? `<span class="tag">${GLYPH.lock}Day ${when(p.u)}</span>` : own && G.two ? `<div class="duo"><button data-p="${k}" aria-pressed="${on}" ${on || p.b <= free ? '' : 'disabled'}>Truck 1</button><button data-p2="${k}" aria-pressed="${on2}" ${on2 || p.b <= free2 ? '' : 'disabled'}>Truck 2</button></div>` : `<button data-p="${k}" ${own ? (on || p.b <= free ? '' : 'disabled') : G.cash < p.c ? 'disabled' : ''}>${on ? 'Take off' : own ? (p.b <= free ? 'Fit it' : 'No free bay') : `$${p.c}`}</button>`}</div>`; };
  const person = id => { const c = CREW[id], k = info(id), on = G.crew.includes(id), dr = G.driver === id, pm = G.plant && G.plant.man === id, full = !on && G.crew.length >= seats(); return `<div class="part who2 ${on || dr || pm ? 'fit' : ''}"><div class="cv"><span>${face(id)}</span><div><b>${c.n}<span>$${c.w}</span></b><span class="stat">${GLYPH.power}${dots(speed(c.sp), 5)}</span><span class="stat">${GOOD_AT[id].length ? GLYPH.star + GOOD_AT[id].map(hat).join('') : ''}</span></div></div>${on ? jobPick(id) : ''}${k.last != null ? `<p class="earn ${k.last < 0 ? 'dn' : 'up'}">${COIN}<b>${k.last < 0 ? '' : '+'}${money(k.last)}</b>Last day</p>` : ''}<p class="bad">${GLYPH.cross}${k.known ? weak(id) : 'Bad habit: ?'}${k.t ? dots(k.t, 3) : ''}</p>${G.two || G.plant ? `<div class="duo"><button data-hire="${id}" aria-pressed="${on}" ${full ? 'disabled' : ''}>${GLYPH.people}With you</button>${G.two ? `<button data-drive="${id}" aria-pressed="${dr}">${GLYPH.truck}Truck 2</button>` : ''}${G.plant ? `<button data-man="${id}" aria-pressed="${pm}">${GLYPH.plant}Plant</button>` : ''}</div>` : `<button data-hire="${id}" ${full ? 'disabled' : ''}>${on ? 'Let go' : full ? 'No free seat' : 'Hire'}</button>`}</div>`; };
  const paints = (sel, now) => Object.entries(PAINTS).map(([k, c]) => `<button ${sel}="${k}" aria-label="Paint ${k}" aria-pressed="${k === now}" style="background:${c[0]}"></button>`).join('');
  const lorry = (t, i) => `<div class="part pk ${i === G.tier ? 'fit' : i < G.tier ? 'own' : d < t.u ? 'later' : ''}"><div class="lot mini2">${truckSide({ tier: i, paint: G.paint, name: '' })}</div><b>${t.n}<span class="sq">${'<i></i>'.repeat(t.b)}</span></b><p class="score">${GLYPH.seat}<b>${i + 1}</b>${GLYPH.fuel}<b>$${t.fuel}</b></p>${i === G.tier ? `<span class="tag">${GLYPH.check}</span>` : i < G.tier ? '' : d < t.u ? `<span class="tag">${GLYPH.lock}Day ${when(t.u)}</span>` : `<button data-t2="${i}" ${G.cash < t.c ? 'disabled' : ''}>$${t.c}</button>`}</div>`;
  const PANE = {
    parts: () => `<div class="shop">${Object.keys(PARTS).filter(k => G.parts[k] || PARTS[k].u <= d + 1).map(part).join('')}</div>`,
    tales: favours, market,
    big: () => `<div class="reqs">${req.map(([h, x]) => { const e = boxFor(x) === 'E', ok = has(e ? 'cage' : 'crane'); return `<div class="${ok ? '' : 'no'}" title="${HOUSES[h].n}">${pic1(x)}<b>${ITEMS[x].n}</b>${ok ? `<i class="ok">${GLYPH.check}</i>` : `<span class="lk">${partPic(e ? 'cage' : 'crane')}${GLYPH.lock}</span>`}</div>`; }).join('')}</div>`,
    crew: () => `<div class="whos">${hatches().map(k => { const W = G.crew.filter(id => jobsOf(id).includes(k)); return `<div style="--c:${TYPES[k].c}" title="${TYPES[k].n}">${ICON[k]}<span>${(W.length ? W : ['me']).map(id => `<span class="fc">${face(id)}</span>`).join('')}</span></div>`; }).join('')}<div style="--c:#52646e" title="Tricky things">${GLYPH.what}<span><span class="fc">${face('me')}</span></span></div></div>${G.crew.length ? '' : '<p class="tip2">You do everything alone today.</p>'}<div class="shop">${[...away().filter(Boolean), ...G.board.filter(id => !away().includes(id))].map(person).join('')}</div>`,
    trucks: () => `<div class="shop">${TRUCKS.map(lorry).join('')}<div class="part pk ${G.two ? 'fit' : d < TRUCK2.u ? 'later' : ''}"><div class="lot mini2">${truckSide({ paint: G.paint2, name: '2', drv: 'mei' })}</div><b>Second truck<span class="sq">${'<i></i>'.repeat(TRUCK2.b)}</span></b><p>A helper drives it.</p>${G.two ? `<span class="tag">${GLYPH.check}</span>` : d < TRUCK2.u ? `<span class="tag">${GLYPH.lock}Day ${when(TRUCK2.u)}</span>` : `<button id="buy2" ${G.cash < TRUCK2.c ? 'disabled' : ''}>$${TRUCK2.c}</button>`}</div></div>`,
    clinic: () => `<div class="steps"><div class="${G.lic ? 'yes' : ''}">${licence(G.lic)}${G.lic ? `<span class="stat">${dots(G.strikes, 3)}</span>` : abroad() ? '<b>Only in Shanghai</b>' : `<button class="go" id="exam" ${G.cash < EXAM.fee ? 'disabled' : ''}>Exam, $${EXAM.fee}</button>`}</div>${GLYPH.to}<div class="${has('medbox') ? 'yes' : ''}">${partPic('medbox')}${has('medbox') ? `<i class="ok">${GLYPH.check}</i>` : `<button class="sub ink" data-tab="parts">${G.parts.medbox ? 'Fit it' : `$${PARTS.medbox.c}`}</button>`}</div>${GLYPH.to}<div class="${canMed() ? 'yes' : ''}">${G.clinic == null ? COIN : `<span class="wins">${known(HOUSES[G.clinic].pool)}</span><b>${HOUSES[G.clinic].n}</b>`}</div></div>`,
    two: () => `<div class="lot small">${truckSide({ fit: G.fit2, tier: 0, paint: G.paint2, name: G.name ? G.name.slice(0, 14) + ' 2' : '2', drv: G.driver || 'none' })}</div><div class="bays">${G.fit2.map(k => `<i class="full" title="${PARTS[k].n}" style="grid-column:span ${PARTS[k].b}">${partPic(k)}</i>`).join('')}${'<i></i>'.repeat(Math.max(0, free2))}</div>
      <h3>Driver</h3><div class="faces">${[...new Set([G.driver, ...away(), ...G.board])].filter(Boolean).map(id => `<button data-drive="${id}" aria-pressed="${G.driver === id}" title="${CREW[id].n}">${face(id)}<b>$${CREW[id].w}</b></button>`).join('')}</div>
      <h3>Route</h3><div class="stops">${G.routes.map(r => { const R = ROUTES[r], ok = route2Ok(r); return r === 4 && !G.lic ? '' : `<button data-r="${r}" aria-pressed="${r === G.r2}" ${ok ? '' : 'disabled'} style="--h:${R.c}"><h3>${R.n}</h3><span class="wins">${known(R.med ? ['needle', 'gloves', 'swabs'] : R.add)}</span><span class="also">${R.pay ? `<b>+$${R.pay}</b>` : ''}${ok ? '' : `<span>${partPic('medbox')}</span><span>${face('ana')}</span>`}</span></button>`; }).join('')}</div>`,
    city: () => `<div class="cities">${['sh', 'sf'].map(c => `<button data-city="${c}" aria-pressed="${G.city === c}" ${c === 'sf' && !G.port ? 'disabled' : ''}>${cityView(c)}<b>${CITY[c].n}</b><span class="score">${c === 'sf' ? `${COIN}<b>+50%</b>${GLYPH.ship}<b>$${shipCost() + (G.two ? CITY.sf.ship2 : 0)}</b>` : ''}${G.mk && (G.port || c === 'sh') ? topWares(c) : ''}</span></button>`).join('')}</div>
      ${G.port ? '' : `<div class="egs">${eg('bigbone', 'K')}${eg('sneakers', 'N')}</div><div class="row"><button class="go" id="permit" ${G.cash < CITY.sf.c ? 'disabled' : ''}>City permit, $${CITY.sf.c}</button></div>`}`,
    plant: () => `<div class="lic">${factory(G.plant)}<div>${G.plant ? `<div class="faces">${G.plant.man ? `<span class="fc">${face(G.plant.man)}</span>` : ''}${G.plant.orders.map(o => `<span class="fc" title="${o.w}">${sprite(o.p)}<b>${o.n}</b></span>`).join('')}</div><button class="go" id="goplant">${G.plant.belt ? 'Run the belt' : 'Visit the plant'}</button>` : `<div class="egs"><span class="eg">${pic1('newspaper')}${GLYPH.to}${sprite('lantern')}</span><span class="eg">${pic1('wine', 1, 0, 1)}${GLYPH.to}${sprite('lamp')}</span></div><button class="go" id="buyplant" ${G.cash < PLANT.c ? 'disabled' : ''}>Buy it for $${PLANT.c}</button>`}</div></div>`,
    paint: () => `<div class="paint"><label for="tname">Name<input id="tname" maxlength="16" autocomplete="off" value="${esc(tr(G.name))}"></label>${paints('data-c', G.paint)}</div>${G.two ? `<h3>Truck 2</h3><div class="paint">${paints('data-c2', G.paint2)}</div>` : ''}`,
    book: () => `<div class="album">${album()}</div>`,
  };
  app.innerHTML = `<div class="station gar"><div class="in">
    <div class="top"><div><h1>Day ${G.day}</h1></div><div class="tools2">${langPick()}<button class="sub ic" id="home" aria-label="First screen" title="First screen">${GLYPH.home}</button></div><div class="num">${money(G.cash)}</div></div>
    <div class="lot">${truckSide(G)}</div>
    <div class="bays">${G.fit.map(k => `<i class="full" title="${PARTS[k].n}" style="grid-column:span ${PARTS[k].b}">${partPic(k)}</i>`).join('')}${'<i></i>'.repeat(Math.max(0, free))}</div>
    <div class="tiles">${Object.keys(TILE).filter(k => open[k]).map(k => `<button data-tab="${k}" aria-pressed="${k === G.tab}" style="--c:${TILE[k][1]}"><span>${TILE[k][2]()}</span><b>${TILE[k][0]}</b>${first && first.at === k ? '<em class="new">New</em>' : badge[k] ? `<em>${badge[k]}</em>` : ''}</button>`).join('')}</div>
    <section class="slip" data-sec="${G.tab}" style="--c:${TILE[G.tab][1]}"><h2>${G.tab === 'book' ? `${found} of ${kinds.length}` : TILE[G.tab][0]}</h2>${PANE[G.tab]()}</section>
    <div class="bar"><button class="go" id="next">${G.tales.eve.length ? 'Open the door first' : G.plant && G.plant.belt ? 'Run the belt first' : `Start day ${G.day}`}</button>${G.two && !G.driver ? '<span>Truck 2 has no driver</span>' : free > 0 && Object.keys(G.parts).some(k => !has(k) && !G.fit2.includes(k) && PARTS[k].b <= free) ? '<span>A part still fits</span>' : soon ? `<span class="soon"><b>Tomorrow</b><i style="--c:${TILE[soon.at][1]}">${soon.pic ? soon.pic() : TILE[soon.at][2]()}</i></span>` : ''}</div></div></div>`;
  const again = () => { const y = $('.station').scrollTop; save(); show(); $('.station').scrollTop = y; };
  langPick.on(again);
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { G.tab = b.dataset.tab; play('soft'); again(); $(`.tiles [data-tab=${G.tab}]`).focus({ preventScroll: true }); const s = $('.slip'), r = s.getBoundingClientRect(); if (r.top > innerHeight * .6) s.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); });
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
    const k = b.dataset.p, p = PARTS[k], room = T.b - baysUsed(G.fit) >= p.b;
    if (has(k)) G.fit = G.fit.filter(x => x !== k);
    else if (G.parts[k]) { if (room) { G.fit.push(k); G.fit2 = G.fit2.filter(x => x !== k); } }
    else if (G.cash >= p.c && D() >= p.u) { G.cash -= p.c; G.parts[k] = 1; if (room) G.fit.push(k); play('cash'); }
    play('thunk'); again(); $(`[data-p=${k}]`)?.focus({ preventScroll: true });
  });
  app.querySelectorAll('[data-t2]').forEach(b => b.onclick = () => { const i = +b.dataset.t2; if (G.cash < TRUCKS[i].c || D() < TRUCKS[i].u) return; G.cash -= TRUCKS[i].c; G.tier = i; play('horn'); again(); $('.station').scrollTop = 0; });
  app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { G.paint = b.dataset.c; again(); $(`[data-c=${G.paint}]`).focus({ preventScroll: true }); });
  const act = (sel, f) => app.querySelectorAll(`[${sel}]`).forEach(b => b.onclick = () => { const v = b.getAttribute(sel); f(v); if (!route2Ok(G.r2)) G.r2 = G.routes.find(route2Ok) ?? G.routes[0]; play('thunk'); again(); $(`[${sel}="${v}"]`)?.focus({ preventScroll: true }); });
  act('data-city', c => { if (c === 'sf' && !G.port || c === G.city) return; toCity(c); });
  if ($('#permit')) $('#permit').onclick = () => { if (G.cash < CITY.sf.c || D() < CITY.sf.u) return; G.cash -= CITY.sf.c; G.port = 1; toCity('sf'); play('horn'); again(); };
  app.querySelectorAll('[data-box]').forEach(b => b.onclick = () => { const i = +b.dataset.box; if (G.cash < BOXES[i].c || D() < BOXES[i].u || i !== G.box + 1) return; G.cash -= BOXES[i].c; G.box = i; play('horn'); again(); });
  act('data-p2', k => { if (G.fit2.includes(k)) G.fit2 = G.fit2.filter(x => x !== k); else if (PARTS[k].b <= TRUCK2.b - baysUsed(G.fit2)) { G.fit2.push(k); G.fit = G.fit.filter(x => x !== k); } });
  act('data-r', r => { if (route2Ok(+r)) G.r2 = +r; });
  act('data-c2', c => { G.paint2 = c; });
  const job = id => G.crew.includes(id) ? 'table' : G.driver === id ? 'drive' : G.plant && G.plant.man === id ? 'man' : '';
  const setJob = (id, j) => {
    const was = job(id), off = x => { if (x && !G.board.includes(x)) G.board.push(x); }; if (j === 'table' && was !== j && G.crew.length >= seats()) return;
    G.crew = G.crew.filter(x => x !== id); if (was === 'drive') G.driver = ''; if (was === 'man') G.plant.man = '';
    if (was === j) return off(id);
    if (j === 'table') G.crew.push(id); if (j === 'drive') { off(G.driver); G.driver = id; } if (j === 'man') { off(G.plant.man); G.plant.man = id; }
  };
  act('data-job', v => { const [id, k] = v.split(':'); swapJob(id, k); });
  act('data-drive', id => setJob(id, 'drive')); act('data-man', id => setJob(id, 'man')); act('data-hire', id => setJob(id, 'table'));
  if ($('#goplant')) $('#goplant').onclick = toPlant;
  $('#home').onclick = () => { save(); use(''); show(); };
  if ($('#buyplant')) $('#buyplant').onclick = () => { if (G.cash < PLANT.c || D() < PLANT.u) return; G.cash -= PLANT.c; G.plant = newPlant(); orders(G.day, G.plant); play('horn'); toPlant(); };
  if ($('#buy2')) $('#buy2').onclick = () => { if (G.cash < TRUCK2.c || D() < TRUCK2.u) return; G.cash -= TRUCK2.c; G.two = 1; G.tab = 'two'; if (!route2Ok(G.r2)) G.r2 = G.routes[0]; play('horn'); again(); };
  if ($('#tname')) $('#tname').oninput = e => { G.name = e.target.value; save(); $('.lot').innerHTML = truckSide(G); };
  $('#next').onclick = () => { if (G.tales.eve.length || G.plant && G.plant.belt) return toPlant(); play('horn'); newDay(); };
  if ($('#door')) $('#door').onclick = toPlant;
  if (first && G.told < G.day && !G.tales.eve.length) { G.told = G.day; G.tab = first.at; save(); show(); return lesson1(first); }
  if ($('#exam')) $('#exam').onclick = () => { if (G.cash < EXAM.fee) return; G.cash -= EXAM.fee; G.ex = { q: EXAM.Q.map((_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).slice(0, EXAM.ask).map(x => x[1]), a: [] }; G.scr = 'exam'; save(); show(); };
}
/* one new thing each morning, explained by the station boss */
function lesson1(F) {
  const p = F.pic ? F.pic() : TILE[F.at][2]();
  dialog(`<div class="call"><span>${face('lu')}</span><div><h2>${F.h}</h2><p>${G.gift ? 'My scales were wrong on day 1, so here is a bit more money. ' : ''}${F.s}</p></div></div><div class="show" style="--c:${TILE[F.at][1]}">${p}</div><div class="row"><button class="go" data-x>Show me</button></div>`, () => { const e = $('[data-sec]'); if (!e) return; $('.tiles').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); e.classList.add('glow'); });
  G.metLu = 1; G.gift = 0; save();
}
/* the people on your route: running stories and finished ones */
function favours() {
  const T = G.tales, on = Object.keys(T.on).filter(id => T.on[id].ch < 3), done = Object.keys(T.done);
  return `${T.eve.length ? `<div class="lic"><span class="fc big">${face(STORIES[T.eve[0].id].f)}</span><div><button class="go" id="door">Open the door</button></div></div>` : on.length ? `<div class="team">${on.map(id => { const S = STORIES[id], o = T.on[id], C = S.ch[o.ch], c = cityOf(C.at); return `<div><span>${face(S.f)}</span><div>${dots(o.ch, 3)}<p class="say">${C.ask}</p><p class="look">${GLYPH.eye}<b>${C.clue}</b></p><p class="look">${GLYPH.home}<b>${HOUSES[C.at].n}</b>${G.port ? `<span class="flag ${c === G.city ? '' : 'un'}">${cityView(c)}</span>` : ''}</p></div></div>`; }).join('')}</div>` : '<p>Nobody needs help today.</p>'}
    ${done.length ? `<ul class="ends">${done.map(id => `<li><svg viewBox="-14 -14 28 28" aria-hidden="true">${E(0, 0, 12.5, 12.5, '#fff8e4', 'stroke="#20303a" stroke-width="1.5"') + STICKER[id]()}</svg><div><b>${STORIES[id].n}</b>${STORIES[id][T.done[id]].p}</div></li>`).join('')}</ul>` : ''}`;
}
/* the morning market: news, prices in both cities and the container */
const topWares = c => Object.keys(WARES).filter(m => G.mk[c].px[m] >= 1.1).sort((a, b) => G.mk[c].px[b] - G.mk[c].px[a]).slice(0, 2).map(m => `<span class="tw">${sprite(WARES[m].e, 0, 0, 1)}<i class="up">${GLYPH.up}</i></span>`).join('');
function market() {
  const cs = G.port ? ['sh', 'sf'] : ['sh'], cap = G.box ? BOXES[G.box].cap : 0, next = BOXES[G.box + 1];
  const paper = c => { const M = G.mk[c]; return `<div class="news"><h3>${PRESS[c]}</h3><ul>${M.big ? `<li class="all"><span class="${M.big.up ? 'up' : 'dn'}">${M.big.up ? GLYPH.up : GLYPH.down}</span><b>${M.big.s}</b></li>` : ''}${M.ev.map(e => `<li>${sprite(WARES[e.m].e, 0, 0, 1)}<span class="${e.up ? 'up' : 'dn'}">${e.up ? GLYPH.up : GLYPH.down}</span><b>${e.s}</b></li>`).join('')}</ul>${rumour(c, M.rum)}</div>`; };
  return `<div class="papers">${cs.map(paper).join('')}</div>
    <div class="pxs ${cs.length > 1 ? 'both' : ''}">${Object.keys(WARES).map(m => `<div class="px" title="${WARES[m].n}"><span>${sprite(WARES[m].e, 0, 0, 1)}${G.box && G.store[m] ? `<em>${G.store[m].n}</em>` : ''}</span>${cs.map(c => { const f = G.mk[c].px[m]; return `<b class="${pctCls(f)}">${cs.length > 1 ? `<span class="flag" title="${CITY[c].n}">${cityView(c)}</span>` : ''}$${(WARES[m].p * priceIn(G.mk, c, m)).toFixed(1)}${pctCls(f) === 'up' ? GLYPH.up : pctCls(f) === 'dn' ? GLYPH.down : ''}</b>`; }).join('')}</div>`).join('')}</div>
    <div class="lic boxes">${boxPic(G.box, G.store)}<div>${G.box ? `<b>${BOXES[G.box].n}: ${roomUsed(G.store)}/${cap}</b>` : '<b>Wait for a better price</b>'}${next ? D() < next.u ? `<span class="tag">${GLYPH.lock}Day ${when(next.u)}</span>` : `<button class="${G.box ? 'sub ink' : 'go'}" data-box="${G.box + 1}" ${G.cash < next.c ? 'disabled' : ''}>${next.n}, $${next.c}</button>` : ''}</div></div>`;
}

/* ---------- licence exam ---------- */
function exam() {
  const { q, a } = G.ex, i = a.length, box = ['R', 'N', 'H', 'M'];
  if (i < q.length) {
    const [d, v, text] = EXAM.Q[q[i]];
    app.innerHTML = `<div class="station"><div class="in exam"><h1>${dots(i, q.length)}</h1><div class="slip"><div class="pic">${sprite(ITEMS[d].art || d, 0, v)}</div><h2>${text}</h2></div><div class="ans">${box.map(k => `<button data-a="${k}" style="--c:${TYPES[k].c};--d:${TYPES[k].d}">${ICON[k]}${TYPES[k].n}</button>`).join('')}</div></div></div>`;
    app.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { a.push(b.dataset.a); play('thunk'); show(); });
    return $('[data-a]').focus();
  }
  const right = q.filter((n, j) => EXAM.Q[n][3] === a[j]).length, ok = right >= EXAM.pass;
  if (ok && !G.lic) { G.lic = 1; G.strikes = 0; } if (!G.ex.told) { G.ex.told = 1; play(ok ? 'cash' : 'ouch'); } save();
  app.innerHTML = `<div class="station"><div class="in exam"><h1>${ok ? 'You passed' : 'Not this time'}</h1><p class="score big">${GLYPH.check}<b>${right}/${q.length}</b></p>${ok ? licence(G.lic) : ''}<div class="slip"><ul class="oops">${q.map((n, j) => { const [d, v, text, r, why] = EXAM.Q[n], good = a[j] === r; return `<li><span class="eg">${sprite(ITEMS[d].art || d, 0, v)}${good ? hat(r) : `<i class="hat off" style="--c:${TYPES[a[j]].c}">${ICON[a[j]]}</i>${GLYPH.to}${hat(r)}`}<i class="ok ${good ? '' : 'no'}">${good ? GLYPH.check : GLYPH.cross}</i></span><div>${why}</div></li>`; }).join('')}</ul></div><div class="row"><button class="go" id="next">To the garage</button></div></div></div>`;
  $('#next').onclick = () => { G.scr = 'garage'; show(); };
}
const album = () => Object.keys(ITEMS).map(k => `<div class="${G.seen[k] ? '' : 'un'}" title="${G.seen[k] ? ITEMS[k].n : 'Not found yet'}">${sprite(ITEMS[k].art || k, ITEMS[k].o || 0)}</div>`).join('');

/* ---------- clock and keys ---------- */
let last = 0;
function tick(dt) {
  if (G.scr === 'belt') return beltTick(dt);
  if (G.scr !== 'sort' || !$('#time')) return;
  const lesson = isLesson();
  if (it()) it().ms += dt;
  if (!lesson) G.left -= dt;
  if (dt && G.crew.length && G.left > 0 && !(lesson && abroad())) { mates(dt); if (G.scr !== 'sort' || !$('#time')) return; }
  const txt = lesson ? 'Practice' : clockText();
  if ($('#time').textContent !== txt) $('#time').textContent = txt;
  $('#sun').style.transform = `scaleX(${Math.max(0, G.left / G.full)})`;
  $('.clock').classList.toggle('low', G.left < 30000);
  if (G.left <= 0) { G.q = []; dialog(`<h2>Time is up</h2><div class="egs"><span class="eg big">${GLYPH.clock}${GLYPH.to}${factory(1)}</span></div><div class="row"><button class="go" data-x>To the station</button></div>`, toStation); }
}
const loop = t => { const dt = last ? Math.min(1000, t - last) : 0; last = t; if (!held && !document.hidden) tick(dt); requestAnimationFrame(loop); };
addEventListener('keydown', e => {
  if (G.scr === 'belt' && !e.metaKey && !e.ctrlKey && !e.altKey && !held && !e.repeat) { const m = mats()[+e.key - 1]; if (e.key.toLowerCase() === 'q') knock(); else if (m != null) put(m); return; }
  if (e.metaKey || e.ctrlKey || e.altKey || G.scr !== 'sort' || held || e.repeat) return;
  const n = '1234567'.indexOf(e.key), t = { q: 'open', w: 'shake', e: 'smell', r: 'rinse', t: 'fix', y: 'scan' }[e.key.toLowerCase()], m = 'zxc'.indexOf(e.key.toLowerCase()); if (e.key.toLowerCase() === 'k') return keep(); if (e.key.toLowerCase() === 'h') return ask();
  if (n >= 0) { if (hatches()[n]) toss(hatches()[n]); } else if (t) tool(t); else if (m >= 0 && G.crew[m]) jobTalk(G.crew[m]);
});

// Fill in whatever an older save does not have yet.
const settleIn = () => {
  G.fit = G.fit.filter(k => PARTS[k]); if (!G.name) G.name = '';
  if (G.clinic == null && !abroad()) G.clinic = anyClinic(D());
  if (G.day > 1 && !G.req) { G.today = route4(G.day); G.req = requests(D(), G.today); }
  if (G.day > 1 && !G.extra.length) { G.extra = extras(G.today); G.board = board(away()); G.req = { ...extraReq(D(), G.extra), ...G.req }; }
  if (G.day > 1 && !G.plans) { const a = cityDay('sh', D()); G.plans = { sh: { today: G.today, extra: G.extra, clinic: G.clinic, req: G.req, routes: G.routes.length ? G.routes : a.routes }, sf: cityDay('sf', D()) }; }
  if (G.day > 1 && !G.mk) { G.mk = newMarket(); for (const c in G.mk) newPrices(G.mk, c); }
  if (!CITY[G.city]) G.city = 'sh';
  if (G.plans && !['route', 'drive', 'sort'].includes(G.scr)) { if (!Object.keys({ ...G.tales.on, ...G.tales.done }).length) { openTales(G); if (D() > 9) openTales(G); } placeTales(G); Object.assign(G, G.plans[G.city]); }
  if (G.plans) { const r = G.r2; setCity(G.city); if (!G.routes.length) G.routes = G.plans[G.city].routes; if (!G.routes.includes(r)) G.r2 = G.routes[0]; } else setCity('sh');
};
const use = slot => { const old = load(slot); if (old.parts && !old.fit) old.fit = Object.keys(old.parts).slice(0, 4); G = Object.assign(clean(), old, { slot }); settleIn(); };
const boot = d => {
  const live = d && d.scr && d.scr !== 'start', slot = live && d.slot || ''; use(slot);
  if (live) renew(d, slot);
  if (live && d.day >= G.day) { Object.assign(G, d, { slot }); settleIn(); } // a page that updates itself must never hide a newer saved game
  if (G.scr === 'sort' || G.scr === 'route') for (const id in G.hand || {}) if (G.hand[id].x) { if (G.hand[id].x.p) pileOf(id).unshift(G.hand[id].x); else G.q.push(G.hand[id].x); G.hand[id] = { w: 400 }; }
  if (G.scr === 'sort' && !it()) G.scr = 'route';
  if (G.scr === 'station' && !(G.last && G.last.boxes) || G.scr === 'exam' && !G.ex || G.scr === 'belt' && !(G.plant && G.plant.belt) || G.scr === 'visit' && !G.tales.eve.length) G.scr = 'garage'; show(); requestAnimationFrame(loop); };
const hot = window.claude?.hot;
hot?.snapshot?.(() => G);
const begin = () => { setLang(LANG, 0); watchTexts(); if (hot?.ready) hot.ready(boot); else boot(hot?.data); };
if (LANG === 'zh') whenAll(begin); else begin();
window.game = { get G() { return G; }, toss, tool, put };
}
