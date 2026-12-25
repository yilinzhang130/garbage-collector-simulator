// Stories: six favours, three chapters each. In every chapter one of three lookalikes is the right one, always version 0.
const tale = (d, n, t, p, why, V, x = {}) => { ITEMS[d] = { n, tale: 1, ...x, V: V.map(v => ({ w: 1, t, p, why, ...v })) }; };
tale('letter', 'Cream envelope', 'R', 1.5, 'Letters are paper, so recycle.', [
  { sm: 'Jasmine, very faint.', op: 'Thin blue paper. “Meet me under the ginkgo tree on Sunday. W.”' },
  { sm: 'Printer ink.', op: 'A water bill. It was paid in time, of course.' },
  { sm: 'Cheap perfume.', op: '“You have won a cruise!” Nobody has ever won this cruise.' }], { paper: 1 });
tale('oldphoto', 'Faded photo', 'N', .5, 'Photos look like paper, but they have a plastic coating. Normal trash.', [
  { op: 'You turn it over. “Wei and his bicycle. The chain broke again.”' },
  { op: 'You turn it over. “Hair show, second place.”' },
  { op: 'You turn it over. “My cousin’s dog. He is also called Wei.”' }], { paper: 1 });
tale('leaftin', 'Small tin', 'R', 2, 'A tin is metal, so recycle.', [
  { sh: 'Something very light whispers.', op: 'Forty yellow ginkgo leaves. One for every autumn.' },
  { sh: 'A heavy rattle.', snd: 'rattle', op: 'Screws, sorted by size.' },
  { sh: 'Click, click.', snd: 'rattle', op: 'Buttons. No two are the same.' }]);
tale('chewed', 'Ragged homework', 'R', 1, 'Homework is paper, so recycle.', [
  { op: 'Tiny tooth marks along the edge, and one very small footprint in blue paint.' },
  { op: 'Torn by hand. The grade was a D.' },
  { op: 'Cut with scissors. It was going to be a snowflake.' }], { paper: 1 });
tale('nest', 'Ball of paper strips', 'R', 1, 'Shredded paper is recycle.', [
  { sh: 'A seed rolls around inside.', op: 'Soft, and still warm. In it: one sunflower seed and half a business card.' },
  { op: 'Cold strips. This was somebody’s secret budget.' },
  { sh: 'A tiny clink.', op: 'Cold strips, and a whole family of paper clips.' }], { paper: 1 });
tale('crackers', 'Cracker box', 'R', 2, 'A clean cracker box is recycle.', [
  { alive: 1, sh: 'It squeaks back. Angrily.', sm: 'Warm fur and sunflower seeds.', op: 'Two black eyes. He is holding a cracker, and he looks busy.' },
  { sh: 'Crumbs.', sm: 'Salt.', op: 'Crumbs, and a note: “Who ate my crackers?”' },
  { sh: 'Something soft.', sm: 'Feet.', op: 'A sock. Why is there always a sock?' }]);
tale('recipe', 'Crumpled napkin', 'N', .5, 'Used napkins are normal trash.', [
  { sm: 'Chilli, garlic, and something like oranges.', op: 'A list in small writing. Number eleven: dried orange peel.' },
  { sm: 'Lipstick.', op: 'A phone number and a heart.' },
  { sm: 'Only chilli.', op: 'A crayfish with a crown. He drew himself.' }], { paper: 1 });
tale('payslip', 'Folded slip of paper', 'R', 1, 'Plain paper is recycle.', [
  { op: '“Crayfish Emperor. Eight hours. Thank you! Your boss, Bao.”' },
  { op: '“Crayfish King. Two portions, extra garlic.”' },
  { op: '“Library. Four books. Eleven months late.”' }], { paper: 1 });
tale('unclenote', 'Folded letter', 'R', 1, 'Plain paper is recycle.', [
  { op: '“Uncle, you never let me cook. The orange peel was my idea. I was nine.”' },
  { op: '“Buy ice. Buy more ice. Where does the ice go?”' },
  { op: '“Table six wants to marry table four.”' }], { paper: 1 });
tale('ticket', 'Small paper ticket', 'R', 1, 'A paper ticket is recycle.', [
  { op: '“Pearl and the Parrots. One night only. Row one.” One corner is chewed.' },
  { op: '“Parking. You owe the city $85.”' },
  { op: '“Laundry. Nine green shirts.”' }], { paper: 1 });
tale('cassette', 'Old music tape', 'N', .5, 'A music tape is plastic, metal and film in one. Normal trash.', [
  { sh: 'A soft rattle.', snd: 'rattle', op: 'The label says: “Pearl, last show. Never throw away!”' },
  { sh: 'A soft rattle.', snd: 'rattle', op: 'The label says: “Whale sounds for bread.”' },
  { sh: 'A soft rattle.', snd: 'rattle', op: 'The label says: “Learn French while you bake.”' }]);
tale('tophat', 'Tiny top hat', 'N', .5, 'Too small for any head, and glued together. Normal trash.', [
  { op: 'Silk. Inside, in gold thread: “Kipling”.' },
  { sm: 'Dog.', op: 'Felt. Inside: “Property of Mister Waffles, poodle”.' },
  { op: 'Paper. Inside: “Happy New Year”.' }]);
tale('pwnote', 'Yellow note', 'R', .5, 'Sticky notes are recycle here, glue and all.', [
  { op: '“Password: pineapple-on-pizza-7”' },
  { op: '“Buy milk. Also: more milk.”' },
  { op: '“Idea: an app for people with too many apps.”' }], { paper: 1 });
tale('sketch', 'Rolled-up drawing', 'R', 1.5, 'Drawings are paper, so recycle.', [
  { op: 'A trash can with a friendly face. It says: “Not in here, please!”' },
  { op: 'A chair with one short leg, for steep streets.' },
  { op: 'A birdhouse with a garage.' }], { paper: 1 });
tale('deal', 'Used paper plate', 'K', 1.5, 'Paper that touched food is compost here.', [
  { sm: 'Salsa.', op: '“We share everything. Half Dev, half June.” And some salsa.' },
  { sm: 'Salsa.', op: '“Order 44. No beans. He means it.”' },
  { sm: 'Salsa.', op: 'Somebody played noughts and crosses. Nobody won.' }], { paper: 1 });
tale('seabottle', 'Old green bottle', 'R', 2, 'A glass bottle is recycle.', [
  { sh: 'Paper slides up and down.', op: 'A drawing of a house with a crooked chimney, and an address in Shanghai.' },
  { sh: 'Sand.', op: 'Half the beach.' },
  { sh: 'Something small clicks.', snd: 'rattle', op: 'A shell. If you listen, you can hear the sea.' }]);
tale('childpic', 'Child’s drawing', 'R', 1, 'Drawings are paper, so recycle.', [
  { op: 'You turn it over. “Today I wrote to the sea.”' },
  { op: 'You turn it over. “For Mum. It is a horse.”' },
  { op: 'You turn it over. “By Ming, age 5.”' }], { paper: 1 });
tale('postcard', 'Postcard', 'R', 1, 'Postcards are paper, so recycle.', [
  { op: '“Dear Lili, yes. Somebody is here. Come and see the waves. The beach house.”' },
  { op: '“Dear Mom, I am fine. Please send money.”' },
  { op: '“Dear Lily, the wedding is off. Keep the toaster.”' }], { paper: 1 });

// at: the place. win and no: what happens in the evening. no[1] and no[2] belong to the two lookalikes.
const STORIES = {
  chen: { n: 'The letter from W', f: 'chen', u: 2, ch: [
    { at: 0, d: 'letter', clue: 'It smells of jasmine.', ask: 'I threw away an old letter by mistake. Please do not read it. Well. Read a little.',
      win: ['Forty years in a drawer', '“I waited under that tree until dark. W never came.” The barber took pictures of everyone back then.'],
      no: ['', '“My water bill. Thank you. I was not going to cry about this one.”', '“A cruise? Give me that. But it is not the letter.”'] },
    { at: 4, d: 'oldphoto', clue: 'W had a broken bicycle.', ask: 'The barber is throwing out his old photos. One of them must show W.',
      win: ['Wei!', '“Look at his hands. Oil, even then. He could fix anything.” You know a man like that.'],
      no: ['', '“Second place? That haircut should have come last.”', '“A very handsome dog. But I did not write to a dog.”'] },
    { at: 7, d: 'leaftin', clue: 'Something forty years old, in a small tin.', ask: 'Old Zhao. His first name is Wei! If he kept something, it is in a small tin.',
      win: ['Forty yellow leaves', '“One for every autumn. So he did come to the tree.”'],
      no: ['', '“Screws, sorted by size. Yes, that is him. Look again, please.”', 'One button fits her coat. “That is not nothing. But it is not what I hoped for.”'] }],
    a: { l: 'Drive her to him', h: 'One hour late', s: '“The chain broke,” says Old Zhao. “I was one hour late.” “Forty years,” says Mrs. Chen, “and one hour.”', p: 'Tea from Mrs. Chen: 20 more seconds every day.' },
    b: { l: 'Sell the story for $150', x: 150, h: 'Page one', s: 'The newspaper prints everything. She still waves at your truck. A bit less.', p: 'You sold her story.' } },
  nibbles: { n: 'Professor Nibbles', f: 'kid', u: 4, ch: [
    { at: 5, d: 'chewed', clue: 'Look for tooth marks.', ask: 'Our hamster ran away! He ate my homework from left to right. Please find him!',
      win: ['A blue footprint', '“Blue paint! They just painted the office blue!” Professor Nibbles is looking for a job.'],
      no: ['', '“That is mine,” says a boy. “I would like it to stay lost.”', '“That is a snowflake. Obviously.”'] },
    { at: 6, d: 'nest', clue: 'His nest is still warm.', ask: 'He is in the office! Maybe he is the boss now. Look for his paper nest.',
      win: ['He was here', 'There are cracker crumbs in it. “The students eat crackers all night!”'],
      no: ['', 'It is a secret budget. The teacher puts it quietly into her bag.', '“A family of paper clips!” All of them get names. But no hamster slept here.'] },
    { at: 1, d: 'crackers', clue: 'Listen to every box.', ask: 'The students say there is a ghost in the kitchen. Ghosts do not eat crackers! Do not squash him!',
      win: ['Professor Nibbles!', 'He is fatter now. He looks at you like a very small boss.'],
      no: ['', '“He ate them all!” Maybe. But he is not in this box.', '“Is he in the sock?” Everybody looks. Everybody is sorry.'] }],
    a: { l: 'Back to class', h: 'Thirty children, no sound', s: 'He climbs back into his wheel. Now the class collects clean paper for you.', p: 'Paper from Class 3B: $12 every evening.' },
    b: { l: 'Let him ride with you', h: 'Thirty to zero', s: 'The class votes: he may go, if he writes. He sits on your dashboard now.', p: 'Nibbles squeaks when something is hidden inside.' } },
  king: { n: 'The crayfish spy', f: 'king', u: 6, ch: [
    { at: 2, d: 'recipe', clue: 'A list that smells of the sauce.', ask: 'My secret sauce was on a napkin, and my nephew wiped a table with it! Find it!',
      win: ['Number eleven', '“Orange peel! But the night market has the same sauce now. There is a spy in my kitchen!”'],
      no: ['', '“That is an old number.” He puts it into his pocket, very carefully.', '“I look good there. But you cannot cook with it.”'] },
    { at: 1, d: 'payslip', clue: 'A payslip with the name of the boss.', ask: 'He calls himself the Crayfish Emperor! The students work there at night. Who is he?',
      win: ['The boss is called Bao', '“Bao is my nephew. I taught him how to hold a spoon.” He closes early, for the first time ever.'],
      no: ['', '“That is my own bill. And they did not leave a tip!”', '“Eleven months late! Criminals. But not my criminals.”'] },
    { at: 2, d: 'unclenote', clue: 'Something Bao never dared to say.', ask: 'Bao never said that he was unhappy. If he wrote it down, it is in my trash.',
      win: ['He was nine', '“The orange peel was his idea. He was nine. And I wrote it down as mine.”'],
      no: ['', '“Where does the ice go? A good question. But it is not the one that hurts.”', '“They are married now. Two children. But this is not from Bao.”'] }],
    a: { l: 'Bring them together', h: 'King and Emperor', s: 'They shout for an hour. Then they cook for three. Your people eat there for free.', p: 'Free dinner for your people: wages are 15% lower.' },
    b: { l: 'Sell the recipe for $250', x: 250, h: 'Now in every supermarket', s: 'The sauce is in every shop, and it tastes of nothing. King and Emperor agree at last: it is your fault.', p: 'You sold the secret sauce.' } },
  pearl: { n: 'The silent parrot', f: 'pearl', u: 8, ch: [
    { at: 12, d: 'ticket', clue: 'A ticket from a very special night.', ask: 'Kipling has not said a word since I cleaned his cage, darling. I threw away his treasure.',
      win: ['One word', '“Sourdough,” says Kipling. “The baker!” says Miss Pearl. “He recorded all my shows.”'],
      no: ['', '“Eighty-five dollars! Kipling, say something.” Kipling says nothing.', '“Nine green shirts. So that is where they are. But no, darling.”'] },
    { at: 13, d: 'cassette', clue: 'Her last show, recorded by the baker.', ask: 'The baker is throwing out his old tapes. Please save my last show. I was wonderful.',
      win: ['Press play', 'All three parrots dance. “Encore,” says Kipling. Now he wants his hat back.'],
      no: ['', '“It is beautiful,” says Miss Pearl. “But that is a whale.”', '“Bonjour,” says the second parrot, and does not stop for an hour.'] },
    { at: 18, d: 'tophat', clue: 'Silk, with his name inside.', ask: 'His little silk hat went to the dog salon nine years ago. They are cleaning up today!',
      win: ['The hat fits', 'Kipling bows to you, to Miss Pearl, and to himself in the mirror.'],
      no: ['', '“Since when does Mister Waffles have a hat?” Kipling turns his back to you.', 'Kipling eats a piece of it. He is not angry. He is disappointed.'] }],
    a: { l: 'Ask for one more show', h: 'One night only, again', s: 'Miss Pearl sings, and the baker cries into his flour. The next morning, Kipling sits on your truck.', p: 'Once a day, Kipling shouts before you make a mistake.' },
    b: { l: 'Sell the tape for $250', x: 250, h: 'A collector calls', s: 'A man in a white suit buys it. Kipling is down to one word again. It is your name.', p: 'You sold her last show.' } },
  post: { n: 'Bottle post', f: 'moss', u: 9, ch: [
    { at: 17, d: 'seabottle', clue: 'There is a letter inside.', ask: 'The sea brought us a bottle with a letter. Then Big Tony did the recycling. He never does the recycling!',
      win: ['I am six', '“My name is Lili Wu, from Shanghai. Is anybody there?” You have to find her.'],
      no: ['', '“Nice. That is our beach,” says Moss. “Put it back when you can.”', '“Whoa. I can hear the sea.” You are both standing next to the sea.'] },
    { at: 3, d: 'childpic', clue: 'A house with one crooked chimney.', ask: 'The Wu family in Shanghai is moving out. Find a drawing by the same kid!',
      win: ['She is twenty-six now', '“I went to the river every day for a month,” says Lili. “Nobody was there.”'],
      no: ['', '“It was always a horse,” says Mrs. Wu, and hangs it up again.', '“My cousin Ming. He builds bridges now. Very straight ones.”'] },
    { at: 17, d: 'postcard', clue: 'It starts with “Dear Lili”. Check the spelling.', ask: 'We wrote back! And then Big Tony did the recycling again. I think he likes it now.',
      win: ['Somebody is here', 'There is sand under the stamp. “We could also send it in a bottle,” says Moss.'],
      no: ['', '“Oh. That one is mine,” says Moss. “She did not send money.”', '“That is another Lily. We do not talk about the toaster.”'] }],
    a: { l: 'Bring it to Lili', h: 'The answer', s: 'She reads the word “yes” many times. She works at the port, and now your ticket is cheaper.', p: 'A friend at the port: the ship costs $15 less.' },
    b: { l: 'Give it to the sea', x: 200, h: 'Maybe in twenty years', s: 'You throw it as far as you can. Then Big Tony gives you a surfboard, and you sell it for $200.', p: 'The answer is somewhere in the sea.' } },
  dev: { n: 'Four million dollars', f: 'dev', u: 10, ch: [
    { at: 14, d: 'pwnote', clue: 'The password has a fruit in it.', ask: 'We have four million dollars, and I threw away the password. It was on a yellow note!',
      win: ['We are in', 'No money, only a message: “You threw away the best idea first. June.” June makes chairs now.'],
      no: ['', '“Milk,” types Dev. “No. More milk. No.”', '“Wait, this is good,” says Dev, and forgets the money for an hour.'] },
    { at: 19, d: 'sketch', clue: 'The first idea was about trash.', ask: 'June does not pick up the phone, and I get why. Maybe she still has our first drawing.',
      win: ['The can that talks', '“A trash can that tells people what goes where. And I said it was too simple.”'],
      no: ['', '“It is a really good chair,” says Dev. “That makes it worse.”', '“The bird has a garage. We have a garage. Is she laughing at us?”'] },
    { at: 16, d: 'deal', clue: 'A contract with two names on it.', ask: 'We signed our first contract on a paper plate, at Burrito Palace. Without it, June gets nothing.',
      win: ['Half and half', 'Two names, and some salsa. Outside, a lawyer in a grey car would pay a lot for that plate.'],
      no: ['', '“Order 44. I respect him. But that is not a contract.”', '“I remember that game,” says Dev. “June let me not lose.”'] }],
    a: { l: 'Take it to June', h: 'Half June', s: 'June laughs until she has to sit down. The first talking trash can is yours. It never lies.', p: 'The talking trash can knows if a rumour is true.' },
    b: { l: 'Sell it for $300', x: 300, h: 'No plate, no problem', s: 'June makes you a chair anyway. One leg is too short. That is not an accident.', p: 'You sold the plate.' } },
};
const cityOf = h => h >= CITY.sf.first ? 'sf' : 'sh';
Object.entries({ paper: 'letter chewed nest crackers payslip unclenote ticket pwnote sketch childpic postcard', metal: 'leaftin', glass: 'seabottle' }).forEach(([m, s]) => s.split(' ').forEach(d => { MAT[d] = m; }));
const newTales = () => ({ on: {}, done: {}, eve: [] });
// A new story starts in the morning, one a day, two at a time, and if possible one in each city.
function openTales(g) {
  const T = g.tales, on = Object.keys(T.on); if (on.length > 1) return;
  const free = Object.keys(STORIES).filter(id => !T.on[id] && !(id in T.done) && STORIES[id].u <= g.day + (g.shift || 0) && (g.port || cityOf(STORIES[id].ch[0].at) === 'sh'));
  const busy = on.filter(id => T.on[id].ch < 3).map(id => cityOf(STORIES[id].ch[T.on[id].ch].at)), id = free.find(id => !busy.includes(cityOf(STORIES[id].ch[0].at))) || free[0];
  if (id) T.on[id] = { ch: 0, miss: 0 };
}
const taleAt = (g, h) => Object.keys(g.tales ? g.tales.on : {}).find(id => { const o = g.tales.on[id]; return o.ch < 3 && STORIES[id].ch[o.ch].at === h; });
// The place of every running chapter must be on today's list. It takes the spot of another place, and that place's big things.
function placeTales(g) {
  for (const id in g.tales.on) {
    const o = g.tales.on[id]; if (o.ch > 2) continue;
    const at = STORIES[id].ch[o.ch].at, P = g.plans[cityOf(at)]; if (P.today.includes(at)) continue;
    const out = [...P.today].reverse().find(h => !taleAt(g, h)), was = P.extra.includes(at), req = { ...P.req };
    if (!was && req[out]) { req[at] = [...(req[at] || []), ...req[out]]; delete req[out]; }
    P.today = P.today.map(h => h === out ? at : h).sort((a, b) => a - b); P.extra = P.extra.map(h => h === at ? out : h); P.req = req;
  }
}
// In the evening: was it the right thing?
function endTales(g) {
  for (const id in g.tale || {}) {
    const o = g.tales.on[id], x = g.tale[id].x; if (!o || o.ch > 2) continue;
    const d = STORIES[id].ch[o.ch].d, ok = !!x && x.d === d && x.v === 0, gone = (g.log.find(l => l.d === d && l.v === 0) || {}).box || '';
    g.tales.eve.push({ id, ch: o.ch, ok, d: x ? x.d : '', v: x ? x.v : 0, gone });
    if (ok) o.ch++; else o.miss++;
  }
  g.tale = {};
}

/* people */
Object.assign(FACE, {
  chen: () => man('#f0c9a4', '#d2a176', '#8d4a78', E(60, 13, 16, 13, '#c9ced3')) + P('M31 54q-4-34 29-36 33 2 29 36-6-18-20-22-20 10-38 22z', '#d9dde0') + eyes(56) + L('M39 56a10 10 0 1 0 20 0a10 10 0 1 0-20 0M61 56a10 10 0 1 0 20 0a10 10 0 1 0-20 0M59 55h2', '#7d2f63', 3) + smile() + L('M36 66l4 2M84 66l-4 2', '#d2a176', 3) + P('M44 90l16 14 16-14 4 8-20 16-20-16z', '#f2d5e6'),
  kid: () => man('#f6d2ae', '#deab80', '#2fa9b8', E(20, 44, 13, 11, '#2a2326') + E(100, 44, 13, 11, '#2a2326')) + P('M31 50q-2-34 29-35 31 1 29 35-8-14-29-14T31 50z', '#2a2326') + E(28, 44, 5, 5, '#d5302c') + E(92, 44, 5, 5, '#d5302c') + E(49, 56, 4.6, 5.6, '#26282e') + E(71, 56, 4.6, 5.6, '#26282e') + P('M47 69q13 3 26 0-3 13-13 13t-13-13z', '#7a2d20') + B(52, 69.5, 6, 5, 1, '#fff') + B(63, 69.5, 6, 5, 1, '#fff') + P('M44 90h32l-8 14H52z', '#fff') + P('M57 98h6l3 18-6 4-6-4z', '#d5302c'),
  king: () => man('#eab07e', '#c78a58', '#fff') + P('M34 58q2 32 26 32t26-32q-6 14-14 10-12-6-24 0-8 4-14-10z', '#3a2219') + P('M30 38l-4-28 17 13L60 4l17 19L94 10l-4 28q-30-10-60 0z', '#ffc62e') + P('M30 38q30-10 60 0v7q-30-10-60 0z', '#d9960f') + E(60, 26, 5, 5, '#d5302c') + E(40, 30, 3, 3, '#2fa9b8') + E(80, 30, 3, 3, '#2fa9b8') + eyes(54) + L('M42 46l12 3M78 46l-12 3', '#3a2219', 4) + L('M51 77q9 6 18 0', '#f7e4d4', 3.5) + E(42, 64, 5, 3, '#d9705c') + E(78, 64, 5, 3, '#d9705c') + L('M60 100v18', '#d5302c', 3, 'stroke-dasharray="2 7"'),
  pearl: () => man('#b9805a', '#8f5c3b', '#e0408a', E(60, 44, 44, 40, '#4a2a3a') + E(24, 66, 16, 18, '#4a2a3a') + E(96, 66, 16, 18, '#4a2a3a')) + P('M32 48q4-28 32-28 22 2 24 26-12-2-20-14-12 14-36 16z', '#4a2a3a') + eyes(56) + P('M42 47q7-6 13-1M65 46q7-5 13 1', 'none', 'stroke="#2fa9b8" stroke-width="5" stroke-linecap="round"') + P('M49 71q5-5 11-1 6-4 11 1-4 8-11 8t-11-8z', '#d5204a') + [38, 45, 52.5, 60, 67.5, 75, 82].map((x, i) => E(x, 94 + 6 * Math.sin((i + .0) / 6 * Math.PI), 4.4, 4.4, '#fff8ea')).join('') + E(31, 68, 4, 5, '#ffc62e') + E(89, 68, 4, 5, '#ffc62e') + P('M78 26q10-20 26-20-4 18-18 26z', '#3fae5a') + L('M82 28q8-10 18-18', '#2a7d3f', 2),
  moss: () => man('#e0a070', '#bb7a4c', '#ffcf5a', P('M22 98q-6-86 38-86t38 86q-14 8-20-6V46H42v46q-6 14-20 6z', '#e9c46a')) + P('M33 50q0-32 27-32 28 2 27 32-10-6-24-22-12 18-30 22z', '#f3d98b') + L('M44 55q5-4 10 0M66 55q5-4 10 0', '#26282e', 3.5) + P('M47 69q13 4 26 0-3 11-13 11t-13-11z', '#fff', 'stroke="#7a2d20" stroke-width="3"') + E(42, 65, 6, 3.4, '#e4805a') + E(78, 65, 6, 3.4, '#e4805a') + L('M44 92q16 14 32 0', '#7a4a26', 3) + P('M56 100h8l-4 10z', '#fff'),
  dev: () => man('#a8704a', '#85532f', '#4b4f7a', P('M22 104q0-34 38-34t38 34l-8 6q-30-20-60 0z', '#3a3d60')) + P('M32 46q-4-32 28-33 32 1 28 33-4-8-8-12-6 4-12 2-10 4-18-1-8 4-18 11z', '#1f1a1e') + P('M34 62q2 28 26 28t26-28q-4 8-10 8-6-5-16-5t-16 5q-6 0-10-8z', '#1f1a1e') + eyes(54) + L('M38 54h2M80 54h2M40 47h17v14H40zM63 47h17v14H63zM57 53h6', '#e9eef1', 3) + L('M52 75q8 3 16-1', '#f0c9a4', 3) + L('M52 96v14M68 96v14', '#dfe3f2', 3) + E(94, 60, 5, 7, '#fff'),
});

/* story items */
const lines = (x, y, w, n, c = '#7a869a', g = 8) => L([...Array(n)].map((_, i) => `M${x} ${y + i * g}h${i === n - 1 ? w * .55 : w}`).join(''), c, 2.5);
const sheet = (c = '#fffdf4', d = '#dcd6c4') => P('M28 8h56l12 12v88H28z', c) + P('M84 8l12 12H84z', d);
const slipOf = (o, n) => o ? P('M22 26h78v66H22z', '#fffdf4') + P('M22 26h78v8H22z', '#e8e2d0') + lines(32, 46, 56, n) + L('M22 59h78', '#e0d9c6', 2) : P('M22 44h76v36H22z', '#fffdf4') + P('M22 44l76 6v30H22z', '#e8e2d0') + L('M22 44l76 6', '#c9c1ab', 2.5);
Object.assign(ART, {
  letter: o => (o ? P('M22 40h76v30H22z', '#bcd6ec') + P('M22 16h76v40H22z', '#cfe3f4') + lines(32, 26, 54, 3, '#6d87a8') : '') + P('M10 40h100v62H10z', '#f4e6c2') + (o ? P('M10 40l50 34 50-34v62H10z', '#ead7a8') : P('M10 40l50 38 50-38z', '#ddc792') + L('M10 40l50 38 50-38', '#c4a96c', 3) + E(60, 72, 9, 9, '#a8323c')),
  oldphoto: o => `<g transform="rotate(-7 60 58)">${B(14, 16, 92, 82, 2, '#f6ecd6') + (o ? B(20, 22, 80, 70, 1, '#eadfc4') + lines(32, 44, 56, 3, '#6b5f8a', 13) : B(20, 22, 80, 58, 0, '#c9a878') + P('M20 66q40-14 80 0v14H20z', '#a8845a') + E(50, 42, 8, 9, '#8a6844') + P('M38 72q0-20 12-20t12 20z', '#7a5a3a') + E(74, 66, 10, 10, 'none', 'stroke="#7a5a3a" stroke-width="3"') + E(76, 48, 9, 12, '#b8936a') + B(20, 22, 80, 58, 0, '#f6ecd6', 'opacity=".28"'))}</g>`,
  leaftin: (o, v) => (o ? `<g transform="rotate(-18 92 30)">${B(66, 14, 50, 26, 6, '#1c7e8c') + B(70, 18, 42, 18, 4, '#2fa9b8')}</g>` : '') + B(18, 48, 84, 52, 8, '#1c7e8c') + B(18, 60, 84, 40, 8, '#2fa9b8') + (o ? B(24, 44, 72, 22, 6, '#0f4f58') + (v ? v === 1 ? [30, 44, 58, 72, 84].map((x, i) => B(x, 48 + i % 2 * 5, 9, 4, 1, '#c3ccd3') + L(`M${x + 4} ${52 + i % 2 * 5}v9`, '#8b98a2', 3)).join('') : [[34, 54, '#d5302c'], [48, 58, '#ffc62e'], [62, 53, '#fff'], [76, 58, '#6d4bc0'], [87, 53, '#3fae5a']].map(([x, y, c]) => E(x, y, 7, 5, c) + E(x - 2, y, 1, 1, '#20303a') + E(x + 2, y, 1, 1, '#20303a')).join('') : [[34, 52, -20], [50, 46, 10], [66, 52, -6], [82, 46, 24], [58, 36, 4]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})">${P(`M${x} ${y + 12}q-20-6-15-22 8-6 15 2 7-8 15-2 5 16-15 22z`, '#ffc62e') + L(`M${x} ${y + 12}v8`, '#c9830a', 2.5)}</g>`).join('')) : B(14, 42, 92, 18, 7, '#4cc0cd') + B(48, 38, 24, 7, 3, '#1c7e8c')) + E(60, 82, 11, 9, '#fff8ea') + P('M54 82h12M60 77v10', 'none', 'stroke="#d5302c" stroke-width="3"'),
  chewed: (o, v) => P('M24 14l14-4 10 6 12-7 14 6 12-5 8 8-4 18 6 16-7 14 5 18-6 18-14 3-10-5-14 6-14-6-12 4-4-20 5-16-6-16z', '#fffdf4') + L('M34 34h50M34 46h50M34 58h38M34 70h48M34 82h30', '#a9c4e0', 2.5) + L('M44 18v84', '#f0a0a0', 2) + (o ? v ? v === 1 ? W(78, 34, 26, '#d5302c', 'D') : P('M60 58l10-10 4 12 12-2-8 10 8 8-12 0-4 12-8-10-12 4 6-12-8-8z', '#e8f2fa') : [16, 28, 40, 52, 64, 76, 88].map(y => E(92 - y % 3 * 2, y + 6, 6, 5, '#f6dfb2')).join('') + E(56, 88, 5, 4, '#2d6fb5') + [[50, 81], [55, 79], [60, 80], [63, 84]].map(([x, y]) => E(x, y, 1.8, 1.8, '#2d6fb5')).join('') : ''),
  nest: () => E(60, 68, 46, 36, '#d9d3c0') + E(60, 60, 42, 28, '#f1ecdd') + [...Array(16)].map((_, i) => { const a = i * .4, x = 60 + Math.cos(a) * 36, y = 64 + Math.sin(a) * 26; return L(`M${x.toFixed(0)} ${y.toFixed(0)}q${i % 2 ? 14 : -12} ${i % 3 ? -10 : 12} ${i % 2 ? -8 : 20} ${i % 3 ? 14 : -8}`, ['#fff', '#c5bda4', '#a9c4d6', '#e8dfc8'][i % 4], 4.5); }).join('') + E(60, 60, 20, 11, '#c5bda4') + E(60, 62, 15, 7, '#a89f86'),
  crackers: (o, v) => P('M26 26h58v80H26z', '#d5302c') + P('M84 26l14-8v78l-14 10z', '#9d1f1c') + B(32, 60, 46, 26, 3, '#fff8ea') + W(55, 78, 12, '#9d1f1c', 'CRACKER') + B(44, 34, 24, 20, 2, '#f0c766') + [50, 56, 62].map(x => E(x, 40, 1.6, 1.6, '#b98449') + E(x, 48, 1.6, 1.6, '#b98449')).join('') + (o ? P('M26 26l14-8h58l-14 8z', '#5e1210') + (v ? v === 1 ? E(50, 23, 4, 2, '#f0c766') + E(66, 22, 5, 2, '#f0c766') : P('M50 26q-6-22 8-24t14 10l4 12z', '#6d9ad1') + B(52, 2, 20, 6, 3, '#fff') : E(46, 6, 6, 6, '#c98a4a') + E(74, 6, 6, 6, '#c98a4a') + P('M40 28q-4-28 20-28t20 28z', '#e8b06c') + P('M50 28q-2-16 10-16t10 16z', '#fff3da') + E(51, 12, 3.2, 3.8, '#20161a') + E(69, 12, 3.2, 3.8, '#20161a') + E(52, 11, 1, 1, '#fff') + E(70, 11, 1, 1, '#fff') + P('M57 16h6l-3 4z', '#e2708a') + B(52, 21, 16, 9, 1, '#f0c766') + E(50, 25, 3.5, 3, '#e8b06c') + E(70, 25, 3.5, 3, '#e8b06c')) + P('M26 26h58v8H26z', '#d5302c') : P('M26 26l14-8h58l-14 8z', '#ee5a4a')),
  recipe: o => ART.napkins() + (o ? lines(40, 60, 34, 4, '#8a5a34', 7) : ''),
  payslip: o => slipOf(o, 4), unclenote: o => slipOf(o, 5),
  ticket: () => `<g transform="rotate(-9 60 58)">${P('M10 34h100v14q-8 0-8 9t8 9v16H10V66q8 0 8-9t-8-9z', '#e2553d') + P('M78 34h32v14q-8 0-8 9t8 9v16H78z', '#b83a26') + L('M78 38v42', '#fff', 2.5, 'stroke-dasharray="3 5"') + B(26, 42, 44, 32, 2, '#fff3da') + lines(32, 52, 32, 3, '#b83a26') + E(92, 58, 7, 7, '#ffc62e')}</g>`,
  cassette: () => B(10, 26, 100, 66, 7, '#3a3d47') + B(18, 32, 84, 40, 4, '#ffcf5a') + B(18, 32, 84, 12, 3, '#fff8ea') + L('M26 38h56', '#8a8478', 2.5) + B(32, 50, 56, 18, 9, '#23252c') + E(43, 59, 7, 7, '#e9eef1') + E(77, 59, 7, 7, '#e9eef1') + E(43, 59, 3, 3, '#23252c') + E(77, 59, 3, 3, '#23252c') + P('M30 92l6-14h48l6 14z', '#565b68') + E(46, 86, 3, 3, '#23252c') + E(74, 86, 3, 3, '#23252c'),
  tophat: o => E(60, 88, 48, 14, '#20222a') + E(60, 85, 48, 13, '#3a3d4a') + P('M32 84l-4-58q32-12 64 0l-4 58q-28 10-56 0z', '#2b2d38') + P('M76 22q10 1 16 4l-4 58q-8 3-16 4z', '#1a1b22') + P('M31 66q29 11 58 0l-1 14q-28 10-56 0z', '#d5302c') + E(60, 26, 32, 8, '#454957') + (o ? E(60, 26, 26, 5.5, '#b9a3d9') + L('M50 26h20', '#ffc62e', 3) : ''),
  pwnote: o => `<g transform="rotate(5 60 58)">${B(20, 20, 78, 78, 1, '#ffe35a') + B(20, 20, 78, 14, 0, '#f0cc34') + P('M98 78L78 98h20z', '#d9b31f') + P('M78 98V78h20z', '#fff3a8') + (o ? lines(30, 48, 52, 3, '#5a4c14', 11) : L('M32 52q10-8 18 0t18 0 14-2M32 66q10-6 20 0', '#a8922c', 3))}</g>`,
  sketch: (o, v) => o ? P('M12 12h96v88H12z', '#eaf3fb') + P('M12 12h96v7H12z', '#c6d9ea') + P('M12 93h96v7H12z', '#c6d9ea') + (v ? v === 1 ? L('M44 28v58M44 56h32v22M44 40h4M76 56V30H44', '#2d6fb5', 5) : L('M36 88V52l24-20 24 20v36zM54 88V72h22v16', '#2d6fb5', 4) + E(60, 56, 6, 6, 'none', 'stroke="#2d6fb5" stroke-width="4"') : L('M40 40l5 48h30l5-48zM34 40h52M50 40v-8h20v8', '#2d6fb5', 4) + E(53, 58, 3.4, 4, '#2d6fb5') + E(67, 58, 3.4, 4, '#2d6fb5') + L('M52 70q8 8 16 0', '#2d6fb5', 4)) : `<g transform="rotate(-24 60 60)">${B(8, 44, 100, 30, 12, '#eaf3fb') + B(8, 60, 100, 14, 7, '#c6d9ea') + E(106, 59, 8, 15, '#d9e6f2') + E(106, 59, 4, 8, '#9db6cc') + B(50, 43, 9, 32, 0, '#d5302c')}</g>`,
  deal: o => E(60, 66, 52, 38, '#fff') + E(60, 66, 52, 38, 'none', 'stroke="#d9d3c6" stroke-width="3"') + E(60, 66, 38, 26, '#f3eee2') + lines(38, 56, 44, o ? 4 : 3, '#2d4f8a', 7) + P('M80 76q8-6 13 1-2 9-11 7-6-4-2-8z', '#d5302c', 'opacity=".85"') + E(90, 86, 3, 2, '#d5302c'),
  seabottle: o => (o ? `<g transform="rotate(30 100 26)">${B(92, 16, 14, 18, 3, '#c99a63')}</g>` : B(52, 2, 16, 14, 3, '#c99a63')) + P('M50 14h20v20q18 8 18 28v36q0 10-10 10H42q-10 0-10-10V62q0-20 18-28z', '#2f7d5a') + P('M70 34q18 8 18 28v36q0 10-10 10h-8q6-40 0-74z', '#1f5a40') + L('M42 58v38', '#8fd0b0', 5) + E(76, 94, 5, 4, '#d9e2d0') + E(70, 101, 4, 3, '#d9e2d0'),
  childpic: (o, v) => `<g transform="rotate(4 60 58)">${B(12, 14, 96, 84, 1, '#fffdf4') + (o ? lines(28, 48, 62, 3, '#6d87a8', 13) : E(92, 28, 9, 9, '#ffc62e') + L('M16 88q22-6 44 0t44 0', '#3fae5a', 6) + (v === 1 ? L('M34 86V58h42v28M46 86V60M66 86V60M76 58l12-18 8 6', '#a8672f', 7) + E(94, 46, 4, 3, '#a8672f') : L('M32 86V54h52v32z', '#d5302c', 5) + L('M26 54l32-28 32 28', '#2d6fb5', 6) + B(50, 66, 14, 20, 1, '#ffc62e') + (v === 2 ? L('M40 40V24M76 40V24', '#7a4a26', 8, 'stroke-linecap="butt"') : L('M74 42l6-10 12 2 2-12', '#7a4a26', 8))))}</g>`,
  postcard: o => `<g transform="rotate(-5 60 58)">${B(8, 24, 104, 70, 2, '#fff') + (o ? L('M62 32v54', '#c9c1ab', 2.5) + lines(16, 40, 38, 5) + lines(70, 66, 32, 3) + B(88, 30, 16, 20, 1, '#d5302c') : B(13, 29, 94, 60, 0, '#9cc0e0') + P('M13 72q30-14 50-6t44-6v29H13z', '#6d9a83') + L('M13 66h94', '#d94a2b', 4) + L('M34 70V36M86 70V36', '#d94a2b', 6) + P('M13 60Q24 56 34 38 60 72 86 38 96 56 107 60', 'none', 'stroke="#d94a2b" stroke-width="3"') + E(62, 74, 26, 5, '#fff', 'opacity=".8"'))}</g>`,
});
// Round stickers for the truck, one for each finished story.
const STICKER = {
  chen: () => P('M-6-3h11v5q0 5-5.5 5T-6 2z', '#0f6b78') + L('M5-1q4 0 3 3t-4 1M-3-6q-1-2 0-3M1-6q-1-2 0-3', '#0f6b78', 1.6),
  nibbles: () => E(-5, -5, 2.6, 2.6, '#c98a4a') + E(5, -5, 2.6, 2.6, '#c98a4a') + E(0, 1, 7, 6.5, '#e8b06c') + E(-2.6, 0, 1, 1.2, '#20161a') + E(2.6, 0, 1, 1.2, '#20161a') + E(0, 3, 1.2, .9, '#e2708a'),
  king: () => P('M-7 4l-1-9 4.5 4L0-7l3.5 6L8-5 7 4z', '#d5302c'),
  pearl: () => P('M-6 7Q-7-4 6-8 6 4-6 7z', '#3fae5a') + L('M-6 8Q-2 0 4-5', '#1d7d4a', 1.6),
  post: () => P('M-2-8h4v4q3 1 3 5v7h-10V1q0-4 3-5z', '#2f7d5a') + B(-2.5, -10, 5, 3, 1, '#c99a63') + B(-2.5, 1, 5, 5, .5, '#fff'),
  dev: () => P('M-5-4H5L4 8H-4z', '#565b68') + B(-7, -7, 14, 3, 1, '#3a3d47') + E(-2, 0, 1, 1.2, '#fff') + E(2, 0, 1, 1.2, '#fff') + L('M-2 4q2 2 4 0', '#fff', 1.2),
};
const parrot = () => P('M14 40Q-6 34 2 12 8-4 22 2q12 6 6 26l-4 22-8 2z', '#3fae5a') + P('M10 16q-10 12 0 28 10-8 6-26z', '#2a8a45') + P('M16 48l4 18 6-2-2-18z', '#d5302c') + E(18, 10, 8, 8, '#e9f5e0') + E(20, 9, 2.6, 2.6, '#20303a') + P('M26 8q10 0 8 12-6-2-10-4z', '#ffb02e') + P('M8 4L6-8h16l-1 9z', '#2b2d38') + L('M3 4q10-6 22-2', '#2b2d38', 4);
const pet = () => E(-9, -10, 5, 5, '#c98a4a') + E(9, -10, 5, 5, '#c98a4a') + E(0, 0, 14, 12, '#e8b06c') + E(0, 4, 8, 7, '#fff3da') + E(-5, -2, 2, 2.6, '#20161a') + E(5, -2, 2, 2.6, '#20161a') + E(0, 2, 2, 1.4, '#e2708a');
const talkcan = () => P('M-11-8h22l-3 26H-8z', '#8a969f') + P('M3-8h8L8 18H2z', '#6c7a84') + B(-14, -14, 28, 7, 3, '#4b4f57') + E(-4, 0, 2, 2.6, '#fff') + E(4, 0, 2, 2.6, '#fff') + L('M-4 8q4 4 8 0', '#fff', 2.4);
const thanks = (done, end) => Object.keys(done).map((id, i) => `<g transform="translate(${80 + i * 27} 59)">${E(0, 0, 12.5, 12.5, '#fff8e4', 'stroke="#20303a" stroke-width="1.5"') + STICKER[id]()}</g>`).join('') + (done.pearl === 'a' ? `<g transform="translate(84 6) scale(.62)">${parrot()}</g>` : '') + (done.dev === 'a' ? `<g transform="translate(${end + 21} 47) scale(.8)">${talkcan()}</g>` : '');
