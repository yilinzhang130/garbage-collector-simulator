// test only
window.R = { log: [], errs: [], sleep: ms => new Promise(r => setTimeout(r, ms)) };
addEventListener('error', e => R.errs.push(e.message)); addEventListener('unhandledrejection', e => R.errs.push('' + e.reason));
R.q = s => document.querySelector(s);
R.close = () => { const b = R.q('.dlg [data-x]'); if (b) { R.log.push('D:' + (R.q('.dlg h2') || R.q('.dlg p') || {}).textContent); b.click(); return 1; } };
// mode: right, wrong (keeps lookalike 1), swap (keeps wrong, then swaps), none, trash (throws the right one away)
R.item = async mode => {
  const g = game.G, x = g.q[0]; if (!x) return R.sleep(30);
  if (x.tale) {
    const good = x.v === 0;
    if (!x.o) { game.tool('open'); await R.sleep(760); R.close(); if (game.G.q[0] !== x) return; }
    if (mode === 'right' && good || mode === 'wrong' && x.v === 1 || mode === 'swap' && (x.v === 1 && !g.tale[x.tale].x && !x.sw || good)) { if (mode === 'swap') x.sw = 1; R.q('#keep').click(); return; }
  }
  if (x.sw || 1) { const T = truth(x); const k = T.t === 'E' && !hatchesHas('E') || T.t === 'F' && !hatchesHas('F') ? 'N' : T.t; const n = g.q.length; game.toss(k); if (g.q[0] === x && g.q.length === n) { if (ver(x).alive) { R.log.push('ALIVE ' + (/squeaks|吱/.test(R.q('#note').textContent) ? 'ok' : 'BAD')); R.q('#keep').click(); } else { const c = R.q('#curb'); if (c) c.click(); else { R.log.push('stuck ' + x.d + ' ' + k); g.q.shift(); game.toss('N'); } } } }
};
const hatchesHas = k => !!R.q(`[data-b=${k}]`);
R.day = async (mode, only) => { // from the garage to the next garage; only: visit places with a favour, then go home
  const g = game.G; g.left = 9e9; const t0 = performance.now();
  if (game.G.scr === 'garage') R.q('#next').click(); await R.sleep(20);
  while (performance.now() - t0 < 24000) {
    const s = game.G.scr; if (R.close()) { await R.sleep(5); continue; }
    if (s === 'route') { const f = R.q('[data-h] .fv'); if (f) f.closest('button').click(); else if (only && R.q('#sell')) R.q('#sell').click(); else R.q('[data-h]').click(); }
    else if (s === 'sort') { game.G.left = 9e6; await R.item(mode); }
    else if (s === 'station') return 'station';
    await R.sleep(s === 'drive' ? 60 : 4);
  }
  return 'slow ' + game.G.scr;
};
R.night = async pick => { // station to garage
  for (let i = 0; i < 60; i++) {
    const s = game.G.scr; if (R.close()) continue;
    if (s === 'garage') return 'garage';
    if (s === 'visit') { R.log.push('V:' + R.q('.tale h2').textContent + ' | ' + R.q('.tale').innerText.replace(/\s+/g, ' ').slice(-70)); const p = R.q(`[data-pick=${pick}]`); (p || R.q('#next')).click(); }
    else if (s === 'belt') { const x = game.G.plant.belt.q[game.G.plant.belt.a.length]; if (x) { const b = R.q(`[data-m2="${x.m}"]`); if (b) b.click(); } await R.sleep(170); }
    else R.q('#next').click();
    await R.sleep(20);
  }
  return 'stuck ' + game.G.scr;
};
// Every text on the page that still has Latin words while the game is in Chinese.
R.left = {}; R.okLatin = /^(W|LED|X|Bonjour|T|[A-Z]|English)$/;
R.scan = () => { const add = (s, w) => { for (const m of s.match(/[A-Za-z]+/g) || []) if (!R.okLatin.test(m)) { R.left[s.trim().slice(0, 140)] = game.G.scr + ' ' + w; break; } };
  const w = document.createTreeWalker(document.body, 4); while (w.nextNode()) { const p = w.currentNode.parentElement; if (!p.closest('script,style,[data-l]')) add(w.currentNode.data, p.tagName); }
  document.querySelectorAll('[title],[aria-label]').forEach(e => { if (!e.closest('[data-l]')) for (const k of ['title', 'aria-label']) if (e.getAttribute(k)) add(e.getAttribute(k), k); }); };
new MutationObserver(() => { if (LANG === 'zh') queueMicrotask(R.scan); }).observe(document.body, { childList: true, subtree: true, characterData: true });
