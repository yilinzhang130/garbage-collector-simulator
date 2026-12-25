// The third batch of garbage, and San Francisco. ITEMS holds Shanghai's answer, SF holds what San Francisco does differently.
// San Francisco's answers follow the city's own Recycle / Compost / Landfill poster (SF Environment and Recology).
const N5 = why => ({ t: 'N', p: .5, why }), Kk = (p, why) => ({ t: 'K', p, why }), Rr = (p, why, x) => ({ t: 'R', p, why, ...x });
// sh: Shanghai's versions. sf: San Francisco's answer for each version, or nothing when both cities agree.
const kind = (k, n, sh, sf, d = {}) => { ITEMS[k] = { n, ...d, V: sh.map(v => ({ w: 1, ...v })) }; if (sf) SF[k] = sf; };

/* things both cities know, with different answers */
kind('coffeecup', 'Paper coffee cup', [{ w: 4, ...N5('A paper cup has a plastic skin inside. Normal trash here.'), op: 'Half a cold latte.', sh: 'Slosh.', snd: 'slosh', sm: 'Yesterday.' }, { w: 6, good: 1, ...N5('A paper cup has a plastic skin inside. Normal trash here.'), op: 'Empty. The name on the cup is wrong.', sh: 'Light and empty.', sm: 'Coffee.' }],
  [Rr(2, 'Empty paper cups are recycle here, even with the lid on.', { need: 'open', op: 'You pour out half a cold latte.', bad: 'There was still coffee inside. Pour it out first.' }), Rr(2, 'Empty paper cups are recycle here, even with the lid on.')]);
kind('icecream', 'Ice cream tub', [{ ...N5('Coated, sticky paper is normal trash here.'), op: 'A pink puddle at the bottom.', sm: 'Strawberry.' }], [Rr(2, 'A rinsed paper ice cream tub is recycle here.', { need: 'rinse', bad: 'It was still sticky. Rinse it first.' })]);
kind('filter', 'Coffee filter', [{ ...N5('Wet paper is normal trash here.'), op: 'Brown and soggy.', sm: 'Strong coffee.' }], [Kk(2, 'Paper filters are compost here, with the coffee still inside.')], { paper: 1 });
kind('paperplate', 'Paper plate', [{ ...N5('Paper with food on it is normal trash here.'), op: 'Ketchup, both sides. How?', sm: 'Birthday party.' }], [Kk(2, 'A dirty paper plate is compost here.')], { paper: 1 });
kind('corks', 'Wine corks', [{ w: 7, ...N5('Corks are too small and too hard. Normal trash here.'), sh: 'Soft little knocks.', sm: 'Red wine.', op: 'It crumbles at the edge. It is bark.' }, { w: 3, ...N5('These corks are plastic. Normal trash.'), sh: 'They bounce like toys.', sm: 'Red wine.', op: 'Smooth and rubbery all the way through.' }], [Kk(3, 'Real cork comes from a tree. Compost here.'), N5('These corks are plastic, not tree. Landfill.')]);
kind('feathers', 'Bag of feathers', [{ w: 7, good: 1, ...N5('Feathers are normal trash here.'), op: 'White, grey, soft.', sm: 'Bird.' }, { w: 3, ...N5('Dyed party feathers are normal trash.'), op: 'Bright pink. No bird is this pink.', sm: 'Glue and glitter.' }], [Kk(2, 'Natural feathers are compost here.'), N5('Dyed feathers are not natural any more. Landfill.')]);
kind('sawdust', 'Bag of sawdust', [{ ...N5('Sawdust is normal trash here.'), op: 'Soft and yellow.', sm: 'A forest.' }], [Kk(2, 'Sawdust from plain wood is compost here.')]);
kind('woodbits', 'Wood scraps', [{ w: 6, good: 1, ...Rr(2, 'Plain wood is recycle here.'), sm: 'A forest.', op: 'Bare wood on every side.' }, { w: 4, ...N5('Painted wood cannot be used again. Normal trash.'), sm: 'Old paint.', op: 'Blue paint on the other side.' }], [Kk(3, 'Small pieces of plain wood are compost here.'), N5('Painted wood is landfill. Paint does not belong in soil.')]);
kind('avocado', 'Avocado stones', [{ ...N5('As hard as a golf ball. Normal trash here.'), sh: 'Clack. Like golf balls.', snd: 'rattle' }], [Kk(2, 'Fruit stones are compost here, all of them.')]);
kind('oyster', 'Oyster shells', [{ ...N5('Oyster shells are too hard to rot. Normal trash here.'), sh: 'Clack. Like stones.', snd: 'rattle', sm: 'The sea, last week.' }], [Kk(2, 'Shellfish is compost here, with the shells.')]);
kind('foil', 'Ball of foil', [{ ...N5('Thin foil that touched food is normal trash here.'), sm: 'Beans.', sh: 'A light crunch.', op: 'More foil.' }], [Rr(2, 'Foil is metal. Press it into a ball and recycle it.')]);
kind('paperbag', 'Paper bag', [{ w: 5, good: 1, ...Rr(2, 'A clean paper bag is recycle.'), op: 'Dry and clean.', sm: 'Just paper.' }, { w: 5, ...N5('A greasy paper bag is normal trash here.'), op: 'See-through spots of grease.', sm: 'Croissant.' }], [Rr(2, 'A clean paper bag is recycle.'), Kk(2, 'A greasy paper bag is compost here.')], { paper: 1 });
kind('clearcup', 'Clear cup', [{ w: 4, ...N5('Shanghai has no box for compostable plastic. Normal trash.'), op: 'The small print says: compostable.', sm: 'Iced tea.' }, { w: 3, ...N5('Biodegradable plastic is normal trash.'), op: 'The small print says: biodegradable.', sm: 'Iced tea.' }, { w: 3, good: 1, ...Rr(2, 'An empty plastic cup is recycle.'), op: 'No label. Just plastic.', sm: 'Iced tea.' }],
  [Kk(3, 'It says compostable, so it is compost here.'), N5('Biodegradable is not the same as compostable. Here it goes to landfill.'), Rr(2, 'An empty plastic cup is recycle.')]);
kind('greenbag', 'Green food bag', [{ w: 6, kids: ['oldfood', 'bag1'], op: 'Peels, rice and something grey. The bag says compostable.', sh: 'Soft and heavy.', sm: 'You step back.', bad: 'Food and bag together. Open it and split it.' }, { w: 4, kids: ['oldfood', 'bag1'], op: 'Peels and rice, in an ordinary plastic bag.', sh: 'Soft and heavy.', sm: 'You step back.', bad: 'That was an ordinary plastic bag. Open it and split it.' }], [{ kids: undefined, t: 'K', p: 5, why: 'The bag says compostable, so food and bag go in together here.', bad: undefined }]);
kind('takeout', 'Paper noodle box', [{ kids: ['noodles0', 'dirtybox'], op: 'Half the noodles are still in there.', sh: 'Something slides.', sm: 'Soy sauce.', bad: 'Food and box together. Open it and split it.' }], [{ kids: undefined, t: 'K', p: 4, why: 'Noodles and oily paper are both compost here. The whole box goes in.', bad: undefined }]);
kind('cuplids', 'Coffee cup lids', [{ ...N5('Small, thin lids are normal trash here.'), sh: 'Click, click.', sm: 'Coffee.' }], [Rr(1.5, 'Plastic cup lids are recycle here.')]);
kind('wineglass', 'Broken wine glass', [{ ...Rr(2, 'Broken drinking glass is recycle here.'), sh: 'Ting. Careful.', snd: 'rattle' }], [N5('Only bottles and jars are recycle here. Drinking glass goes to landfill.')]);
kind('window', 'Broken window', [{ ...Rr(3, 'Flat glass is recycle here.'), sh: 'Clink. Very careful.', snd: 'rattle' }], [N5('Only bottles and jars are recycle here. Window glass goes to landfill.')]);
kind('sticky', 'Sticky notes', [{ ...N5('The glue strip makes them normal trash here.'), op: 'They all say: call Dave.' }], [Rr(2, 'Sticky notes are recycle here, glue and all.')], { paper: 1 });
kind('waxbox', 'Waxed vegetable box', [{ ...N5('Waxed cardboard is normal trash here.'), op: 'It feels like a candle.', sm: 'Cabbage.' }], [Kk(3, 'Waxed cardboard is compost here.')]);
kind('crate', 'Wooden fruit crate', [{ ...Rr(4, 'A clean wooden crate is recycle here.'), sh: 'It creaks.', sm: 'Oranges.' }], [Kk(4, 'Wooden fruit crates are compost here, wire and all.')]);
kind('toothpicks', 'Toothpicks', [{ ...N5('Used toothpicks are normal trash here.'), sh: 'Tiny sticks. Tiny flags too.' }], [Kk(1.5, 'Wooden toothpicks are compost here.')]);
kind('cotton', 'Cotton balls', [{ ...N5('Used cotton is normal trash here.'), sm: 'Dog perfume.', op: 'Soft. A bit grey.' }], [Kk(1.5, 'Cotton is a plant. Compost here.')]);
kind('drypaint', 'Paint tin', [{ t: 'H', p: 8, sh: 'Nothing moves.', sm: 'Almost nothing.', op: 'Bone dry. A thin skin of colour.', why: 'Paint tins are hazard here, even dry ones.' }], [Rr(4, 'An empty, dry paint tin is plain metal here. Recycle.')], { art: 'paint' });
kind('emptyspray', 'Spray can', [{ t: 'H', p: 7, sh: 'Not even a whisper.', sm: 'Old flowers.', why: 'Spray cans are hazard here, even empty ones.' }], [Rr(3, 'An empty spray can is plain metal here. Recycle.')], { art: 'spray' });
kind('durian', 'Durian shell', [{ ...N5('Spiky and hard as wood. Normal trash here.'), sh: 'Ouch.', sm: 'Your eyes water.' }], [Kk(2, 'Fruit shells are compost here, even this one.')]);
kind('zongzi', 'Rice dumpling leaves', [{ ...N5('These leaves are too tough to rot fast. Normal trash here.'), sm: 'Sticky rice and pork.' }], [Kk(2, 'Leaves are plants. Compost here.')]);
kind('skewers', 'Bamboo skewers', [{ ...N5('Used bamboo sticks are normal trash here.'), sh: 'They poke through the bag.', sm: 'Cumin and smoke.' }], [Kk(1.5, 'Bamboo sticks are compost here.')]);
/* the same answer in both cities */
kind('juicebox', 'Juice box', [{ w: 6, t: 'R', p: 2, good: 1, op: 'Empty. The straw is chewed.', sh: 'Light and empty.', why: 'Empty juice boxes are recycle.' }, { w: 4, t: 'R', p: 2, need: 'open', op: 'You squeeze out the last apple juice.', sh: 'A small slosh.', snd: 'slosh', sm: 'Apple.', why: 'Empty juice boxes are recycle.', bad: 'There was still juice inside. Empty it first.' }]);
kind('teabags', 'Tea bags', [{ ...Kk(1.5, 'Tea bags are full of leaves. Kitchen waste.'), sm: 'Peppermint.', op: 'Wet leaves in thin paper.' }]);
kind('foiltray', 'Foil tray', [{ ...Rr(3, 'A rinsed foil tray is metal, so recycle.'), need: 'rinse', op: 'Butter in every corner. Rinse it.', sm: 'Garlic butter.', bad: 'It was full of butter. Rinse it first.' }]);
kind('partycup', 'Red party cup', [{ w: 6, t: 'R', p: 1.5, good: 1, op: 'Empty.', sh: 'Light and empty.', why: 'An empty plastic cup is recycle.' }, { w: 4, t: 'R', p: 1.5, need: 'open', op: 'You pour out something green.', sh: 'Slosh.', snd: 'slosh', sm: 'You do not want to know.', why: 'An empty plastic cup is recycle.', bad: 'There was still a drink inside. Pour it out first.' }]);
kind('icepack', 'Ice pack', [{ ...N5('Ice packs are full of gel. Normal trash.'), sh: 'It wobbles.', op: 'Blue jelly. Not food.' }]);
kind('rubberbands', 'Rubber bands', [{ ...N5('Rubber is normal trash.'), sh: 'Boing.' }]);
kind('milkjug', 'Milk jug', [{ ...Rr(3, 'A rinsed plastic jug is recycle.'), need: 'rinse', op: 'A white ring at the bottom. Rinse it.', sh: 'A small slosh.', snd: 'slosh', sm: 'Sour milk.', bad: 'There was sour milk inside. Rinse it first.' }]);
kind('cereal', 'Cereal box', [{ kids: ['liner', 'cereal0'], op: 'You pull out the plastic bag. No toy.', sh: 'A few last flakes.', snd: 'rattle', bad: 'There was a plastic bag inside. Open it and split it.' }]);
kind('liner', 'Cereal bag', [{ ...N5('Thin plastic bags are normal trash.'), op: 'Three flakes.' }]);
kind('cereal0', 'Empty cereal box', [{ ...Rr(2, 'A clean paper box is recycle.'), op: 'Empty.' }], null, { art: 'cereal', o: 1, paper: 1 });
kind('sourdough', 'Old sourdough loaf', [{ ...Kk(3, 'Old bread is kitchen waste, even when it is this hard.'), sh: 'Knock, knock. Like a door.', sm: 'Sour, but proud.' }]);
kind('fortune', 'Fortune cookies', [{ ...Kk(2, 'Cookies are kitchen waste, with their little paper.'), op: 'It says: you will sort many things.', sh: 'Crisp.', snd: 'rattle' }]);
kind('burrito', 'Half a burrito', [{ kids: ['burrito0', 'foil'], op: 'You peel off the foil.', sh: 'As heavy as a brick.', sm: 'Beans and lime.', bad: 'Food and foil together. Open it and split it.' }]);
kind('burrito0', 'Naked burrito', [{ ...Kk(3, 'Leftover food is kitchen waste.'), sm: 'Beans and lime.' }]);
kind('lemons', 'Squeezed lemons', [{ ...Kk(1.5, 'Fruit peel is kitchen waste.'), sm: 'Fresh! Finally.' }]);
kind('breadbowl', 'Soup bowl', [{ ...Kk(3, 'The bowl is made of bread. Kitchen waste, bowl and all.'), op: 'The bowl is made of bread.', sh: 'It does not sound like a bowl.', sm: 'Clams and cream.' }]);
kind('oldbulb', 'Round light bulb', [{ ...N5('An old glass bulb with a wire has no poison in it. Normal trash.'), sh: 'A thin wire rings.', op: 'A tiny wire inside. No powder.' }]);
kind('giftwrap', 'Wrapping paper', [{ w: 6, good: 1, ...Rr(2, 'Plain wrapping paper is recycle.'), op: 'It tears like paper.', sh: 'A soft rustle.' }, { w: 4, ...N5('Shiny metal paper is mostly plastic. Normal trash.'), op: 'It will not tear. It only stretches.', sh: 'It crackles.' }], null, { paper: 1 });
kind('shredded', 'Bag of paper strips', [{ ...Rr(2, 'Shredded paper is still paper. Recycle.'), op: 'Somebody had secrets.' }], null, { paper: 1 });
kind('envelope', 'Window envelope', [{ ...Rr(1.5, 'Envelopes are recycle. The little window is allowed.'), op: 'A bill. It was not paid.' }], null, { paper: 1 });
kind('plasticpot', 'Plastic flowerpot', [{ ...Rr(2, 'A plastic pot is recycle.'), sh: 'Light. A little soil.', sm: 'Dry soil.' }]);
kind('bucket', 'Plastic bucket', [{ ...Rr(4, 'A plastic bucket is recycle, metal handle and all.'), sh: 'Hollow. The handle squeaks.' }]);
kind('leaves', 'Bag of dry leaves', [{ ...Kk(2, 'Leaves are plants, so kitchen waste.'), sh: 'Crunch.', sm: 'Autumn.' }]);
kind('propane', 'Little gas bottle', [{ t: 'H', p: 12, sh: 'Something liquid moves inside.', snd: 'slosh', sm: 'Gas! Step back.', why: 'Gas bottles explode when crushed. Hazard.' }]);
kind('bbq', 'Barbecue', [{ kids: ['propane', 'bbq0'], whole: { t: 'F', p: 10 }, op: 'You unscrew the gas bottle.', sm: 'A hundred sausages.', bad: 'Barbecues go to furniture, with the gas bottle taken out.' }], null, { s: 2 });
kind('bbq0', 'Barbecue, no gas', [{ w: 6, t: 'F', p: 20, op: 'The gas is out.', fx: 'New wheels, clean grill. Who is hungry?', fp: 48, why: 'Barbecues go to furniture and big things.' }, { w: 4, t: 'F', p: 20, op: 'The gas is out.', fx: 'Rusted through. Metal price only.', why: 'Barbecues go to furniture and big things.' }], null, { art: 'bbq', o: 1, s: 2 });
kind('surfboard', 'Surfboard', [{ w: 6, t: 'F', p: 18, sh: 'Sand falls out.', sm: 'Coconut wax.', fx: 'One patch and fresh wax. It floats!', fp: 52, why: 'Surfboards go to furniture and big things.' }, { w: 4, t: 'F', p: 18, sh: 'It bends in the middle. It should not.', sm: 'Coconut wax.', fx: 'Something bit it. A wall decoration.', why: 'Surfboards go to furniture and big things.' }], null, { s: 2 });
kind('scooter', 'Electric scooter', [{ kids: ['scooterbat', 'scooter0'], whole: { t: 'E', p: 10 }, op: 'You unscrew a long, heavy battery.', sh: 'It beeps at you.', bad: 'Scooters go to electronics, with the battery taken out.' }]);
kind('scooterbat', 'Scooter battery', [{ t: 'H', p: 14, sh: 'Heavy as a stone.', why: 'A big battery is a big hazard.' }]);
kind('scooter0', 'Scooter, no battery', [{ w: 6, t: 'E', p: 18, op: 'The battery is out.', fx: 'New brake. It rolls downhill, at least.', fp: 42, why: 'Scooters have a motor, so electronics.' }, { w: 4, t: 'E', p: 18, op: 'The battery is out.', fx: 'It was in the bay for a month. Parts only.', why: 'Scooters have a motor, so electronics.' }], null, { art: 'scooter', o: 1 });
kind('vacuum', 'Robot vacuum', [{ kids: ['dustball', 'vacuum0'], whole: { t: 'E', p: 8 }, op: 'You pull out a ball of dust as big as a cat.', sh: 'It tries to clean your shoe.', bad: 'Robot vacuums go to electronics, with the dust taken out.' }]);
kind('dustball', 'Ball of dust', [{ ...N5('Dust is normal trash.'), sm: 'You sneeze.' }]);
kind('vacuum0', 'Robot vacuum, no dust', [{ w: 6, t: 'E', p: 15, op: 'Clean inside.', fx: 'It drives in circles, but happily.', fp: 34, why: 'Anything with a motor and a plug is electronics.' }, { w: 4, t: 'E', p: 15, op: 'Clean inside.', fx: 'It fell down the stairs. Parts only.', why: 'Anything with a motor and a plug is electronics.' }], null, { art: 'vacuum', o: 1 });
kind('record', 'Record player', [{ w: 6, t: 'E', p: 14, sh: 'The arm swings.', fx: 'New needle. It plays jazz.', fp: 46, why: 'It has a plug, so electronics.' }, { w: 4, t: 'E', p: 14, sh: 'The arm swings.', fx: 'The motor is dead. Parts only.', why: 'It has a plug, so electronics.' }]);
kind('vr', 'Virtual reality glasses', [{ w: 5, t: 'E', p: 16, op: 'You see a beach. Then nothing.', fx: 'New strap. You are on the moon!', fp: 44, why: 'It has a screen, so electronics.' }, { w: 5, t: 'E', p: 16, op: 'Black.', fx: 'Somebody ran into a wall with it. Parts only.', why: 'It has a screen, so electronics.' }]);
kind('keyboard', 'Computer keyboard', [{ w: 5, t: 'E', p: 7, sh: 'It rains crumbs.', snd: 'rattle', fx: 'Every key works. Even the sticky one.', fp: 18, why: 'It has a cable, so electronics.' }, { w: 5, t: 'E', p: 7, sh: 'It rains crumbs.', snd: 'rattle', fx: 'Soup got in. Parts only.', why: 'It has a cable, so electronics.' }]);
kind('tennis', 'Tennis balls', [{ ...N5('Rubber and cloth glued together. Normal trash.'), sh: 'Bouncy. Wet.', sm: 'Dog.' }]);
kind('kombucha', 'Jar with something alive', [{ kids: ['scoby', 'kombucha0'], op: 'You pull out something like a wet pancake.', sh: 'It moves on its own.', snd: 'slosh', sm: 'Vinegar and regret.', bad: 'There was something living inside. Open it and split it.' }]);
kind('scoby', 'Wet tea pancake', [{ ...Kk(3, 'It grew in tea. It is food, more or less. Kitchen waste.'), sh: 'Wobble.', sm: 'Vinegar.' }]);
kind('kombucha0', 'Empty tea jar', [{ ...Rr(2, 'A glass jar is recycle.'), op: 'Empty. It feels lonely.' }], null, { art: 'kombucha', o: 1 });
kind('yogamat', 'Yoga mat', [{ ...N5('Soft foam rubber is normal trash.'), sm: 'Feet.', op: 'It rolls back up by itself.' }]);
kind('candywrap', 'Candy wrappers', [{ ...N5('Shiny wrappers are normal trash.'), sh: 'It rustles. The whole street looks up.' }]);
kind('foam', 'White packing foam', [{ ...N5('Foam is mostly air. Normal trash.'), sh: 'Squeak. Your teeth hurt.', sm: 'New television.' }]);
kind('wetsuit', 'Old wetsuit', [{ ...N5('Rubber and cloth in one piece. Normal trash.'), sm: 'Low tide.', op: 'A small crab climbs out and leaves.' }]);
kind('hotpot', 'Cold hot pot soup', [{ ...Kk(3, 'Cold soup and tofu are kitchen waste.'), sh: 'Slosh.', snd: 'slosh', sm: 'Your nose burns.' }]);
kind('mahjong', 'Lost mahjong tiles', [{ ...N5('Hard little plastic bricks are normal trash.'), sh: 'Clack, clack. You know this sound.', snd: 'rattle' }]);
kind('soysauce', 'Soy sauce bottle', [{ ...Rr(2, 'A rinsed glass bottle is recycle.'), need: 'rinse', op: 'Black drops everywhere. Rinse it.', sm: 'Salty.', bad: 'There was still sauce inside. Rinse it first.' }]);
kind('bankcard', 'Old bank card', [{ ...N5('A plastic card with a chip is normal trash.'), op: 'Expired. Like the savings.' }]);
kind('incense', 'Incense ash', [{ ...N5('Ash is normal trash.'), sm: 'A temple.', op: 'Grey powder, cold.' }]);
kind('hotwater', 'Hot water bag', [{ ...N5('Rubber is normal trash.'), sh: 'Empty. It sighs.', sm: 'Rubber.' }]);
kind('beautymask', 'Paper face from the bathroom', [{ ...N5('A used beauty mask is wet cloth and cream. Normal trash.'), op: 'It looks back at you.', sm: 'Cucumber.' }]);
kind('thermos', 'Thermos flask', [{ ...Rr(5, 'Steel inside and outside, so recycle.'), sh: 'Hollow.', op: 'Tea leaves from last winter. Empty now.' }]);

// Old items that San Francisco sorts differently. The number is the version.
const rot = 'Bones, stones and shells are all compost here.';
Object.assign(SF, {
  bigbone: [Kk(2, `Even a big bone rots in this city's compost. ${rot}`)], coconut: [Kk(2, rot)], walnut: [Kk(2, 'Nut shells are compost here.')], cornhusk: [Kk(2, 'Corn husks are plants. Compost here.')], clams: [Kk(2, `Shellfish is compost here. ${rot}`)],
  napkins: [Kk(1.5, 'Used napkins are compost here.')], chopsticks: [Kk(1.5, 'Wooden chopsticks are compost here.')], dirtybox: [Kk(2, 'An oily paper box is compost here.')], hair: [Kk(2, 'Hair is compost here. It really is.')], fur: [Kk(2, 'Fur is compost here.')],
  pizza: { 1: Kk(2, 'A greasy pizza box is compost here.') }, newspaper: { 1: Kk(1.5, 'Wet, dirty paper is compost here.') }, eggcarton: { 1: Kk(2, 'Egg and paper both rot. Compost here.') }, officepaper: { 1: Kk(1.5, 'Paper with soup on it is compost here.') },
  sneakers: [N5('Shoes are landfill here, if nobody wants to wear them.'), N5('Rotten shoes are landfill.')], hangers: [N5('Wire hangers jam the machines here. Landfill.')],
  toy: { 1: Rr(3, 'A plastic toy without a battery is recycle here.') }, toyshell: [Rr(3, 'A plastic toy without a battery is recycle here.')],
});

// Some of the new things turn up in Shanghai too.
[['teabags', 'envelope', 'incense', 'hotwater', 'thermos', 'mahjong', 'leaves', 'soysauce'], ['coffeecup', 'burrito', 'keyboard', 'skewers', 'beautymask', 'juicebox', 'durian', 'bankcard'].filter(k => k !== 'keyboard'), ['durian', 'hotpot', 'hotpot', 'skewers', 'soysauce', 'zongzi', 'oyster', 'foiltray', 'lemons'], ['giftwrap', 'cereal', 'bucket', 'mahjong', 'window', 'drypaint', 'plasticpot', 'foam'],
 ['cotton', 'beautymask', 'wineglass', 'coffeecup'], ['juicebox', 'juicebox', 'sticky', 'candywrap', 'cereal', 'rubberbands', 'giftwrap'], ['sticky', 'sticky', 'coffeecup', 'coffeecup', 'shredded', 'envelope', 'bankcard', 'cuplids', 'icepack', 'teabags'], ['drypaint', 'emptyspray', 'woodbits', 'sawdust', 'rubberbands', 'oldbulb', 'bucket', 'window']].forEach((L, i) => HOUSES[i].pool.push(...L));
HOUSES[1].E.push('keyboard', 'vr'); HOUSES[6].E.push('keyboard', 'vacuum'); HOUSES[0].E.push('record'); HOUSES[3].E.push('scooter');
Object.entries({ food: 'avocado oyster durian zongzi', green: 'coffeecup icecream paperplate paperbag sticky filter foil clearcup giftwrap cuplids', careful: 'beautymask incense oldbulb icepack' }).forEach(([h, s]) => LOOKS[h].push(...s.split(' ')));

/* San Francisco: eight places, four truck 2 routes, radio calls, the first bag */
const CITY = {
  sh: { n: 'Shanghai', first: 0 },
  sf: { n: 'San Francisco', first: HOUSES.length, u: 8, c: 400, rate: 1.5, dump: 1.25, ship: 30, ship2: 15 },
};
HOUSES.push(
  { n: 'Miss Pearl', s: 'A pink house, three parrots, no quiet.', e: 'Feathers, corks, tea bags', c: '#f2a0b5',
    pool: 'feathers feathers feathers corks corks teabags teabags wine cardboard newspaper giftwrap envelope napkins flowers leaves candles wineglass wineglass mirror plate medicine eyedrops fortune lemons shredded photos plasticpot'.split(' '), E: ['record', 'radio', 'hairdryer', 'cables'], F: ['piano', 'floorlamp', 'chair'] },
  { n: 'Fog City Bakery', s: 'Open since four in the morning. So is the baker.', e: 'Bread, paper bags, coffee', c: '#f0c987',
    pool: 'sourdough sourdough breadbowl coffeecup coffeecup filter filter paperbag paperbag eggs eggcarton eggcarton milkcarton milkjug cuplids crate toothpicks napkins foiltray cake bleach coffee bucket rubberbands paperplate waxbox'.split(' '), E: ['toaster', 'radio', 'vacuum'], F: ['fridge', 'chair', 'washer'] },
  { n: 'The start-up garage', s: 'Nine people, one idea. It changed this morning.', e: 'Cups, sticky notes, ice packs', c: '#a9c4ec',
    pool: 'sticky sticky coffeecup coffeecup clearcup clearcup clearcup partycup icepack icepack takeout takeout kombucha powerbank can candywrap foam cardboard greenbag shredded pens aa envelope capsules juicebox cereal'.split(' '), E: ['laptop', 'phone', 'vr', 'vacuum', 'scooter', 'keyboard'], F: ['chair', 'bookshelf'] },
  { n: 'Pier 7 Crab Shack', s: 'The seagulls eat first.', e: 'Shells, lemons, foil trays', c: '#84c5cf',
    pool: 'crab crab oyster oyster clams clams breadbowl breadbowl lemons foiltray foiltray napkins paperplate fishbone glass wine corks toothpicks emptyspray spray greenbag coffeecup wineglass bag'.split(' '), E: ['toaster', 'radio', 'cables'], F: ['fridge', 'bbq', 'chair'] },
  { n: 'Burrito Palace', s: 'Each one weighs as much as a baby.', e: 'Foil, avocado, corn husks', c: '#e9a35c',
    pool: 'burrito burrito avocado avocado cornhusk cornhusk foil bigbone bigbone lemons juicebox can takeout napkins paperbag chickenbones jar detergent dirtybox milkcarton tuna rubberbands greenbag paperplate waxbox'.split(' '), E: ['cooker', 'toaster', 'radio'], F: ['fridge', 'chair', 'washer'] },
  { n: 'The beach house', s: 'Four surfers, one towel.', e: 'Cups, sand, old shoes', c: '#9fd6bd',
    pool: 'wetsuit sneakers sneakers juicebox water water icecream icecream pizza pizza yogamat foil icepack kombucha clearcup partycup partycup coconut tennis lighter crisps sock propane cereal'.split(' '), E: ['console', 'camera', 'phone', 'scooter'], F: ['surfboard', 'surfboard', 'bbq', 'mattress', 'bicycle'] },
  { n: 'Golden Paws', s: 'A hair salon for dogs. Poodles need an appointment.', e: 'Fur, tennis balls, knotted bags', c: '#d9b8e6',
    pool: 'fur fur hair poopbag poopbag tennis tennis cotton cotton shampoo shampoo catfood bag spray emptyspray toy toy milkjug hairdye clearcup coffeecup sock magazine feathers'.split(' '), E: ['hairdryer', 'vacuum', 'radio'], F: ['chair', 'floorlamp', 'washer'] },
  { n: 'Hilltop Woodshop', s: 'They build chairs for very steep streets.', e: 'Sawdust, paint, windows', c: '#c9a27c',
    pool: 'sawdust sawdust woodbits woodbits woodbits drypaint drypaint paint paint hangers crate emptyspray emptyspray oil battery coffeecup takeout window window rubberbands foam tube oldbulb bucket cardboard chopsticks'.split(' '), E: ['radio', 'cables', 'record'], F: ['chair', 'bookshelf', 'bicycle', 'guitar'] });
ROUTES.push(
  { n: 'The piers', s: 'Fog, fish and very bold birds.', e: 'Shells, lemons, wet paper', c: '#84c5cf', pay: 45, h: [15, 16], add: ['oyster', 'crab', 'napkins', 'paperplate', 'corks', 'foiltray', 'bigbone'], sf: 1 },
  { n: 'Painted houses', s: 'Everybody waves. Nobody sorts.', e: 'Feathers, wood, broken glass', c: '#f2a0b5', pay: 20, h: [12, 19], add: ['drypaint', 'woodbits', 'wineglass', 'giftwrap', 'leaves', 'hangers'], sf: 1 },
  { n: 'Start-up alley', s: 'Free snacks on every floor.', e: 'Cups, bread, sticky notes', c: '#a9c4ec', pay: 35, h: [14, 13], add: ['coffeecup', 'clearcup', 'clearcup', 'takeout', 'sticky', 'paperbag', 'icepack'], sf: 1 },
  { n: 'Beach and park', s: 'More dogs than people.', e: 'Fur, shoes, party cups', c: '#9fd6bd', pay: 30, h: [17, 18], add: ['partycup', 'juicebox', 'pizza', 'sneakers', 'fur', 'icecream', 'coconut'], sf: 1 });
CALLS.push(['durian', 0, 'Three durian shells. Like hedgehogs made of wood.', 'N'], ['zongzi', 0, 'A bag of dumpling leaves. Green, long, very tough.', 'N'], ['sticky', 0, 'Three blocks of sticky notes. All yellow.', 'N'], ['drypaint', 0, 'Three paint tins. I turned them over. Dry, nothing comes out.', 'H'], ['teabags', 0, 'Wet tea bags, a whole bucket.', 'K']);
const SF_CALLS = [
  ['bigbone', 0, 'Three big soup bones. At home I know this one. But here?', 'K'],
  ['pizza', 1, 'Three pizza boxes, and my fingers are shiny. Same as at home?', 'K'],
  ['pizza', 0, 'Three pizza boxes. Not one spot. Somebody ate over the sink.', 'R'],
  ['coffeecup', 1, 'Three paper coffee cups. Empty, with the lids still on.', 'R'],
  ['clearcup', 0, 'Three clear cups. Small green letters. They say compostable.', 'K'],
  ['clearcup', 1, 'Three clear cups. Small green letters. They say biodegradable.', 'N'],
  ['sneakers', 0, 'Three pairs of sneakers. A bit worn, still good.', 'N'],
  ['hangers', 0, 'A bunch of wire hangers. That is metal, yes?', 'N'],
  ['wineglass', 0, 'Three broken wine glasses. Glass is glass, boss?', 'N'],
  ['oyster', 0, 'A bucket of oyster shells. Hard as the pier.', 'K'],
  ['drypaint', 0, 'Three paint tins. I turned them over. Dry, nothing comes out.', 'R'],
  ['emptyspray', 0, 'Three spray cans. I pressed them. Not even a whisper.', 'R'],
  ['spray', 0, 'Three spray cans. I pressed one, and now a bee is lying on my shoe.', 'H'],
  ['woodbits', 0, 'Small pieces of wood. Plain, no paint. They smell nice.', 'K'],
  ['woodbits', 1, 'Small pieces of wood. One side is bright blue.', 'N'],
  ['corks', 0, 'A jar of wine corks. They crumble when I squeeze them.', 'K'],
  ['corks', 1, 'A jar of wine corks. I dropped one. It bounced over a car.', 'N'],
  ['feathers', 0, 'A bag of grey feathers. Some bird had a bad day.', 'K'],
  ['feathers', 1, 'A bag of feathers. All of them are pink. Very pink.', 'N'],
  ['sticky', 0, 'Three blocks of sticky notes. All yellow.', 'R'],
  ['icepack', 0, 'Three ice packs. Blue jelly inside. Still a bit cold.', 'N'],
  ['napkins', 0, 'Napkins. Red sauce. A lot of red sauce.', 'K'],
  ['toy', 1, 'Three plastic robots. The battery box is empty.', 'R'],
  ['hair', 0, 'A bag of hair. Please say something fast.', 'K'],
  ['paperplate', 0, 'Paper plates from a party. There is cake on them, and a shoe print.', 'K'],
];
// The first bag in San Francisco: no clock, and you hear at once if you were right.
const SF_LESSON = [
  ['bigbone', 0, 'Here, bones are compost.'],
  ['pizza', 1, 'Greasy paper is compost too.'],
  ['coffeecup', 1, 'Here, paper cups are recycle.'],
  ['clearcup', 0, 'Read the label. One word changes everything.'],
  ['clearcup', 1, 'Read this label too.'],
  ['sneakers', 0, 'Nobody recycles shoes here.'],
  ['wineglass', 0, 'Only bottles and jars count as glass.'],
  ['drypaint', 0, 'Is it empty? Open it.', 'open'],
];

const NAMES = { sh: { K: { n: 'Kitchen', c: '#93602f', d: '#673f1b' }, N: { n: 'Normal', c: '#45434c', d: '#29272f' } }, sf: { K: { n: 'Compost', c: '#2f8a3e', d: '#1c5f29' }, N: { n: 'Landfill', c: '#2b2a30', d: '#121215' } } };
const setCity = c => { PLACE.c = c === 'sf' ? 'sf' : 'sh'; for (const k in NAMES.sh) Object.assign(TYPES[k], NAMES[PLACE.c][k]); };
const spots = c => [0, 1, 2, 3, 4, 5, 6, 7].map(i => i + CITY[c].first);
// What waits in one city today: the places, the extra places, the big things and the routes for truck 2.
const cityDay = (c, day) => {
  const today = c === 'sh' ? route4(day) : shuffle(spots(c)).slice(0, 4).sort((a, b) => a - b), extra = shuffle(spots(c).filter(h => !today.includes(h))).slice(0, 3);
  return { today, extra, clinic: c === 'sh' ? anyClinic(day) : null, req: { ...requests(day, today), ...extraReq(day, extra) }, routes: c === 'sh' ? [...pickRoutes(), 4] : shuffle([5, 6, 7, 8]).slice(0, 3).sort() };
};
Object.assign(KNOCK, { foil: 'A soft crunch. Thin, but it shines.', foiltray: 'Ting. It dents.', drypaint: 'Bong. Steel under the colour.', emptyspray: 'Ting. Hollow.', cuplids: 'Tick. Thin and light.', clearcup: 'Tick. It bends back.', wineglass: 'Ding! It sings.', window: 'Clink. Flat and cold.', thermos: 'Ting. Double steel.', sticky: 'No sound. It sticks to your finger.', juicebox: 'A dull pat. Paper, with a shiny skin.', kombucha0: 'Clink. It smells of vinegar.' });
Object.entries({ paper: 'juicebox paperbag cereal0 giftwrap shredded sticky envelope', metal: 'foil foiltray drypaint emptyspray thermos', plastic: 'clearcup partycup milkjug cuplids plasticpot bucket toy toyshell', glass: 'wineglass window kombucha0 soysauce' }).forEach(([m, s]) => s.split(' ').forEach(d => { MAT[d] = m; }));
['foil', 'drypaint', 'emptyspray', 'wineglass', 'thermos', 'juicebox', 'clearcup'].forEach(d => HARD.add(d));
