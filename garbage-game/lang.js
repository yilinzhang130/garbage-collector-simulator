// Languages. The game writes English; in Chinese, every new piece of text is swapped before it is painted.
// zh.js fills ZH: { English: Chinese }. PAT holds texts with a number or a name inside.
const LANG_KEY = 'garbage-collector-lang', ZH = {}, PAT = [];
let LANG = 'en';
try { LANG = localStorage.getItem(LANG_KEY) || (/^zh/i.test(navigator.language || '') ? 'zh' : 'en'); } catch { }
const LATIN = /[A-Za-z]/, known1 = {};
// One whole text: the dictionary first, then the patterns. Null means: not known.
const zh1 = s => {
  if (!LATIN.test(s)) return s;
  if (Object.hasOwn(ZH, s)) return ZH[s];
  for (const [re, f] of PAT) { const m = s.match(re); if (m) return typeof f === 'string' ? f.replace(/\$(\d)/g, (_, i) => zh(m[i] || '')) : f(...m.slice(1)); }
  return null;
};
// Several sentences in a row: take the longest piece that is known, then go on.
const zh = s => {
  if (!LATIN.test(s)) return s;
  if (Object.hasOwn(known1, s)) return known1[s];
  let r = zh1(s);
  if (r == null) {
    const a = s.split(/(?<=[.!?:”])\s+/); r = '';
    for (let i = 0; i < a.length;) {
      let j = a.length, t = null;
      for (; j > i; j--) if ((t = zh1(a.slice(i, j).join(' '))) != null) break;
      if (t == null) { t = a[i]; j = i + 1; }
      r += t; i = j;
    }
  }
  return known1[s] = r;
};
const tr = s => LANG === 'zh' ? zh(s) : s;
const swap = s => { const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/); return m[1] + zh(m[2].replace(/\s+/g, ' ')) + m[3]; };
const swapText = n => { if (!LATIN.test(n.data)) return; const t = swap(n.data); if (t !== n.data) n.data = t; };
const swapTips = e => { for (const k of ['title', 'aria-label']) { const v = e.getAttribute(k); if (v && LATIN.test(v)) { const t = swap(v); if (t !== v) e.setAttribute(k, t); } } };
const swapAll = n => {
  if (n.nodeType === 3) return swapText(n);
  if (n.nodeType !== 1 || n.closest('[data-l]')) return;
  swapTips(n); n.querySelectorAll('[title],[aria-label]').forEach(swapTips);
  const w = document.createTreeWalker(n, 4); while (w.nextNode()) if (!w.currentNode.parentElement.closest('[data-l]')) swapText(w.currentNode);
};
const setLang = (l, keep = 1) => {
  LANG = l; if (keep) try { localStorage.setItem(LANG_KEY, l); } catch { }
  document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en'; document.title = tr('Garbage Collector Simulator');
};
// zh.js comes last in the download, so English players never wait for it. Whatever needs it waits here.
const whenAll = f => document.readyState === 'loading' ? addEventListener('DOMContentLoaded', f, { once: true }) : f();
const watchTexts = () => typeof MutationObserver !== 'undefined' && new MutationObserver(L => {
  if (LANG !== 'zh') return;
  for (const m of L) if (m.type === 'childList') m.addedNodes.forEach(swapAll); else if (m.type === 'attributes') swapTips(m.target); else swapText(m.target);
}).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'aria-label'] });
