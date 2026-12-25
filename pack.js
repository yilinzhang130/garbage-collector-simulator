// Packs garbage-game/ into one page, index.html, so the play link needs one download instead of twenty.
// Run "node pack.js" after every change in garbage-game/.
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'garbage-game'), out = path.join(__dirname, 'index.html'), read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const url = 'https://yilinzhang130.github.io/garbage-collector-simulator/', text = 'Drive a garbage truck, open people’s bags and find out what each thing really is. Free, in English and Chinese.';
const card = `<!-- Made by pack.js from garbage-game/. Change the files there, not this one. -->
<meta name="description" content="${text}">
<meta property="og:title" content="Garbage Collector Simulator">
<meta property="og:description" content="${text}">
<meta property="og:image" content="${url}pictures/sorting.png">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">`;
let page = read('index.html'), n = 0;
page = page.replace(/<meta name="claude:search"[^>]*>/, () => card).replaceAll('url(fonts/', 'url(garbage-game/fonts/');
page = page.replace(/<script src="([\w-]+\.js)"><\/script>/g, (_, f) => {
  const code = read(f).replace(/^\s*\/\/.*\n/gm, '').trim();
  if (/<\/script|<!--/i.test(code)) throw new Error(f + ' cannot be placed inside a page');
  new Function(code); n++;
  return `<script>\n${code}\n</script>`;
});
if (!n || /<script src=|url\(fonts/.test(page)) throw new Error('something was not packed');
fs.writeFileSync(out, page);
console.log(`${n} files packed, ${Math.round(page.length / 1024)} KB, ${Math.round(require('zlib').gzipSync(page).length / 1024)} KB to download`);
