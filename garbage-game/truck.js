// The truck: three lengths, any paint, your own name on the side, and every fitted part visible.
const PAINTS = { sun: ['#ffc62e', '#e39f12', '#c9830a'], tomato: ['#ee5a3f', '#c23c25', '#992a17'], sea: ['#2fa9b8', '#1c7e8c', '#125f6a'], plum: ['#9a6bd1', '#7447a8', '#553082'], cream: ['#f6eeda', '#d8caa9', '#b8a87f'], rose: ['#f48fb0', '#d0638a', '#a94369'] };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const truckSide = ({ fit = [], tier = 0, paint = 'sun', name = 'KEEP IT CLEAN', crew = [], drv = '', goose = 0, tales = null } = {}) => {
  const p = k => fit.includes(k), [a, b, c] = PAINTS[paint] || PAINTS.sun, dx = tier * 74, end = 282 + dx, R = 182 + dx, left = p('crane') ? 150 : 0;
  const wheels = [86, 148, ...(tier > 0 ? [210] : []), ...(tier > 1 ? [272] : []), 360 + dx], mid = (62 + end) / 2, w = 182 + dx * .8, wide = [...name].reduce((n, c) => n + (c > '\u2e80' ? 1.7 : 1), 0), size = Math.min(26, w / Math.max(6, wide) * 1.5);
  return `<svg class="side" viewBox="${-left} 0 ${460 + dx + left} 230" aria-hidden="true">
${crew.slice(1).map((id, i) => `<g transform="translate(${280 + i * 72} 4) scale(.38)">${FACE[id]()}</g>`).join('')}
${E(225 + dx / 2, 212, 205 + dx / 2, 12, '#1d2b33', 'opacity=".3"')}
${p('crane') ? E(-72, 212, 76, 9, '#1d2b33', 'opacity=".3"') + L('M-10 176H30', '#4b4f57', 8) + B(-144, 160, 140, 14, 3, b) + B(-144, 170, 140, 6, 2, '#4b4f57') + L('M-140 160v-34M-96 160v-34M-140 136h44', '#8a5a34', 5) + L('M-22 160V58L-84 34', '#4b4f57', 11) + L('M-22 160V58L-84 34', '#ff7a1a', 6) + L('M-82 36v44', '#4b4f57', 3) + P('M-90 80h16v10l-8 10-8-10z', '#4b4f57') + `<g transform="translate(-86 92) scale(.62)">${ART.chair()}</g>` + [-112, -56].map(x => wheel(x, 192, 20)).join('') : ''}
${P(`M28 62q0-22 22-22h${end - 50}v136H28z`, a)}${P(`M28 134h${end - 28}v42H28z`, b)}${P('M28 62q0-22 22-22h22L56 176H28z', c)}
${[100, 148, 196, 244, 292, 340, 388].filter(x => x < end - 14).map(x => L(`M${x} 48v120`, b, 5, 'opacity=".55"')).join('')}
${B(mid - w / 2 + 6, 76, w, 44, 6, '#fff8e4')}${W(mid + 6, 98 + size * .36, size, '#0f5b66', esc(name))}
<g transform="translate(${dx} 0)">${P('M290 74q0-10 10-10h64q12 0 20 12l28 48q6 8 6 18v34H290z', '#f8f6ee')}${P('M290 144h128v32H290z', '#d6d2c4')}${P('M334 78h28q8 0 12 8l20 38h-60z', '#7fcbd8')}${P('M352 78h10q8 0 12 8l20 38h-14z', '#b5e6ee')}
${drv === 'none' ? '' : drv ? `<g transform="translate(335 87) scale(.3)">${FACE[drv]()}</g>` : E(352, 108, 11, 12, '#f0c49b') + P('M340 102q2-14 24-8l6 4-18 2z', '#d92d2d')}${tales && tales.done.nibbles === 'b' ? `<g transform="translate(374 112) scale(.5)">${pet()}</g>` : ''}${B(302, 82, 22, 34, 4, '#7fcbd8')}${crew[0] ? `<g transform="translate(300 84) scale(.22)">${FACE[crew[0]]()}</g>` : ''}${L('M300 134h14', '#8a8678', 4)}${B(408, 144, 14, 14, 4, '#fff2a8')}${B(400, 166, 26, 12, 4, '#4b4f57')}${B(318, 54, 26, 11, 5, '#ff7a1a')}${goose ? `<g transform="translate(346 26)">${E(12, 28, 15, 10, '#e8a90c')}${P('M-6 24q-8-2-9-9 8 4 14 3z', '#c9830a')}${L('M22 26q8-8 3-18', '#e8a90c', 7)}${E(25, 7, 6, 5.5, '#e8a90c')}${P('M30 5l10 3-10 3z', '#e2553d')}${E(26, 6, 1.4, 1.4, '#20303a')}${P('M4 26q8 8 16 0-4 10-16 0z', '#c9830a')}</g>` : ''}</g>
${B(20, 168, 390 + dx, 12, 4, '#4b4f57')}${B(20, 140, 10, 20, 3, '#d92d2d')}${B(60, 30, 22, 12, 5, '#ff7a1a')}
${p('baler') ? B(4, 62, 28, 16, 4, '#8a969f') + B(-6, 66, 14, 8, 2, '#dfe6ea') + B(4, 96, 28, 16, 4, '#8a969f') + B(-6, 100, 14, 8, 2, '#dfe6ea') + B(-12, 58, 8, 58, 3, '#4b4f57') : ''}
${p('nose') ? B(38, 126, 30, 24, 5, '#0f7c8a') + L('M43 133h20M43 139h20M43 145h13', '#aee6ea', 2) : ''}
${p('xray') ? B(108, 18, 60, 23, 6, '#3c3f4a') + B(116, 24, 44, 11, 3, '#63f0d8') : ''}
${p('lamp') ? L('M200 40V20', '#4b4f57', 5) + B(184, 6, 34, 16, 5, '#4b4f57') + B(188, 10, 26, 8, 3, '#fff2a8') : ''}
${p('magnet') ? L('M250 40V16', '#4b4f57', 6) + L('M236 34V20q0-14 14-14t14 14v14', '#d92d2d', 9, 'stroke-linecap="butt"') + L('M236 34v-7M264 34v-7', '#e9eef1', 9, 'stroke-linecap="butt"') : ''}
${p('cage') ? B(R, 126, 44, 42, 4, '#6d4bc0') + L(`M${R + 11} 130v34M${R + 22} 130v34M${R + 33} 130v34M${R + 4} 140h36M${R + 4} 153h36`, '#cbb8f2', 2.5) : ''}
${p('bench') ? B(R + 48, 126, 30, 42, 3, '#a8692c') + B(R + 51, 130, 24, 15, 2, '#c98a4a') + B(R + 51, 149, 24, 15, 2, '#c98a4a') + B(R + 59, 136, 8, 3, 1, '#5a3418') + B(R + 59, 155, 8, 3, 1, '#5a3418') : ''}
${p('medbox') ? B(228 + dx, 45, 46, 27, 4, '#fff', 'stroke="#c2257a" stroke-width="3"') + P(`M${247 + dx} 49h8v6h6v7h-6v6h-8v-6h-6v-7h6z`, '#c2257a') : ''}
${tales ? thanks(tales.done, end) : ''}
${p('hose') ? E(R + 91, 146, 12, 12, '#d92d2d') + E(R + 91, 146, 6, 6, '#8f1616') + L(`M${R + 91} 158q-3 12 8 14`, '#d92d2d', 4) : ''}
${wheels.map(x => wheel(x, 184, 29)).join('')}</svg>`;
};
const wheel = (x, y, r) => `<g class="wheel">${E(x, y, r, r, '#26282e')}${E(x, y, r * .48, r * .48, '#c3ccd3')}${E(x, y, r * .17, r * .17, '#4b4f57')}${L(`M${x} ${y - r * .38}v${r * .76}M${x - r * .38} ${y}h${r * .76}`, '#7f8b93', 3)}</g>`;
