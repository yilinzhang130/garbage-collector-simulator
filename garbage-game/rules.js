// The garbage, the city's rules, the houses, the truck parts and the pay. No drawing here.
const TYPES = {
  R: { n: 'Recycle', c: '#1f6fd1', d: '#154f99' }, K: { n: 'Kitchen', c: '#93602f', d: '#673f1b' },
  N: { n: 'Normal', c: '#45434c', d: '#29272f' }, H: { n: 'Hazard', c: '#d5302c', d: '#981b19' },
  E: { n: 'Electronics', c: '#6d4bc0', d: '#472e86' }, F: { n: 'Furniture', c: '#12806c', d: '#0a5648' },
  M: { n: 'Medical', c: '#c2257a', d: '#841550' },
};
const ORDER = ['R', 'K', 'N', 'H', 'E', 'F', 'M']; // E needs the cage, F the crane, M the medical box and a licence

// Each item has one or more hidden versions (V). w = how often, t = right box, p = pay.
// need: 'open' or 'rinse' must happen first. kids: opening it gives these pieces.
// whole: what you get if you throw it in without opening. raw: the price before you open it.
// fx: what the workbench finds, fp: the price once repaired. s: how much room it takes on the flatbed.
// op / sh / sm = what you learn from Open, Shake, Smell. good = the version a friendly house gives you.
const ITEMS = {
  can: { n: 'Drink can', V: [
    { w: 7, t: 'R', p: 3, good: 1, op: 'Empty. Nothing left to pour.', sh: 'Light and empty.', why: 'An empty can is recycle.' },
    { w: 3, t: 'R', p: 3, need: 'open', op: 'You pour out the old cola.', sh: 'Slosh! It is still half full.', snd: 'slosh', why: 'An empty can is recycle.', bad: 'It was still half full. Pour it out first.' }] },
  water: { n: 'Water bottle', V: [
    { w: 6, t: 'R', p: 2, good: 1, op: 'Already empty.', sh: 'Light and empty.', why: 'An empty plastic bottle is recycle.' },
    { w: 4, t: 'R', p: 2, need: 'open', op: 'You pour the water out.', sh: 'Slosh! Water inside.', snd: 'slosh', why: 'An empty plastic bottle is recycle.', bad: 'There was still water inside. Pour it out first.' }] },
  glass: { n: 'Glass bottle', V: [{ w: 1, t: 'R', p: 2, op: 'Empty.', sh: 'Empty.', sm: 'Old beer.', why: 'A whole glass bottle is recycle.' }] },
  newspaper: { n: 'Newspaper stack', paper: 1, V: [
    { w: 7, t: 'R', p: 3, good: 1, op: 'Dry pages, all the way down.', sm: 'Dry paper and ink.', why: 'Dry newspaper is recycle.' },
    { w: 3, t: 'N', p: .5, op: 'The middle pages are soaked and stuck.', sh: 'Heavier than it looks.', sm: 'Damp and mouldy.', why: 'Rain got in. Wet, mouldy paper is normal trash.' }] },
  cardboard: { n: 'Cardboard box', paper: 1, V: [{ w: 1, t: 'R', p: 3, op: 'You flatten it.', sh: 'Empty.', sm: 'Clean cardboard.', why: 'Clean cardboard is recycle.' }] },
  pizza: { n: 'Pizza box', paper: 1, V: [
    { w: 5, t: 'R', p: 2, good: 1, op: 'Spotless. They used a tray.', sh: 'Empty.', sm: 'Just cardboard.', why: 'A clean pizza box is recycle.' },
    { w: 5, t: 'N', p: .5, op: 'Grease everywhere, and an old crust.', sh: 'A crust slides around.', sm: 'Cheese and old oil.', why: 'Grease ruins paper. A greasy box is normal trash.' }] },
  yogurt: { n: 'Yogurt bottle', V: [{ w: 1, t: 'R', p: 2, need: 'rinse', op: 'Sticky yogurt inside. Rinse it.', sh: 'Something thick moves.', sm: 'Sour milk.', why: 'A rinsed yogurt bottle is recycle.', bad: 'Yogurt was still inside. Rinse it first.' }] },
  perfume: { n: 'Perfume bottle', V: [{ w: 1, t: 'R', p: 4, need: 'rinse', op: 'A little perfume is left. Rinse it.', sh: 'A little liquid.', snd: 'slosh', sm: 'Very strong flowers.', why: 'It looks like a chemical, but a rinsed perfume bottle is glass, so recycle.', bad: 'Perfume was still inside. Rinse it first.' }] },
  tshirt: { n: 'Old T-shirt', V: [
    { w: 6, t: 'R', p: 3, good: 1, op: 'No holes. Just old.', sm: 'Clean laundry.', why: 'Clean clothes are recycle.' },
    { w: 4, t: 'N', p: .5, op: 'Grey spots on the inside.', sm: 'Ugh. Mould.', why: 'Mouldy cloth spoils the load. It is normal trash.' }] },
  textbook: { n: 'Physics book', paper: 1, V: [
    { w: 6, t: 'R', p: 4, good: 1, op: 'Full of angry notes.', sh: 'Nothing falls out.', why: 'Books are paper, so recycle.' },
    { w: 4, t: 'R', p: 4, find: 'cash', op: 'Something is stuck between the pages.', sh: 'A $10 note falls out!', snd: 'cash', why: 'Books are paper, so recycle.' }] },
  jar: { n: 'Jam jar', V: [
    { w: 7, t: 'R', p: 2, need: 'rinse', op: 'Sticky jam. Rinse it.', sm: 'Strawberries.', why: 'A rinsed glass jar is recycle.', bad: 'It was full of sticky jam. Rinse it first.' },
    { w: 3, t: 'R', p: 2, good: 1, op: 'Somebody already washed it.', sm: 'Dish soap.', why: 'A clean glass jar is recycle.' }] },
  peel: { n: 'Fruit peel', V: [{ w: 1, t: 'K', p: 1.5, sm: 'Banana and orange.', why: 'Fruit peel is kitchen waste.' }] },
  eggs: { n: 'Eggshells', V: [{ w: 1, t: 'K', p: 1.5, sh: 'Crunch.', sm: 'Breakfast.', why: 'Eggshells rot, so they are kitchen waste.' }] },
  fishbone: { n: 'Fish bones', V: [{ w: 1, t: 'K', p: 1.5, sm: 'Fish. Definitely fish.', why: 'Small, soft bones are kitchen waste.' }] },
  crayfish: { n: 'Crayfish shells', V: [{ w: 1, t: 'K', p: 2, sh: 'Click, click.', sm: 'Chilli and garlic.', why: 'They feel hard, but this city counts crayfish shells as kitchen waste.' }] },
  bouquet: { n: 'Old bouquet', V: [{ w: 1, kids: ['flowers', 'wrap'], op: 'Flowers in one hand, wrapping in the other.', sm: 'Faded roses.', bad: 'Flowers and plastic wrapping together. Open it and split it.' }] },
  flowers: { n: 'Wilted flowers', V: [{ w: 1, t: 'K', p: 2, sm: 'Faded roses.', why: 'Flowers and plants are kitchen waste.' }] },
  wrap: { n: 'Flower wrapping', V: [{ w: 1, t: 'N', p: .5, sh: 'Plastic crinkles.', why: 'Shiny gift wrapping is normal trash.' }] },
  bread: { n: 'Bread in a bag', V: [{ w: 1, kids: ['loaf', 'bag0'], op: 'Bread out, bag off.', sm: 'Stale bread.', bad: 'Bread and plastic together. Open it and split it.' }] },
  loaf: { n: 'Stale bread', V: [{ w: 1, t: 'K', p: 2, sm: 'Mould.', why: 'Old food is kitchen waste.' }] },
  bag0: { n: 'Empty bread bag', art: 'bag', o: 1, V: [{ w: 1, t: 'N', p: .5, op: 'Only crumbs.', why: 'Plastic bags are normal trash here.' }] },
  bubbletea: { n: 'Bubble tea', V: [{ w: 1, kids: ['pearls', 'cup'], op: 'Tea down the drain. Pearls and cup are left.', sh: 'Slosh. And something bounces.', snd: 'slosh', sm: 'Milk and sugar.', bad: 'Tea, pearls and cup together. Open it and split it.' }] },
  pearls: { n: 'Tapioca pearls', V: [{ w: 1, t: 'K', p: 2, sm: 'Brown sugar.', why: 'Leftover pearls are food, so kitchen.' }] },
  cup: { n: 'Dirty tea cup', V: [{ w: 1, t: 'N', p: .5, op: 'Empty.', sm: 'Milk.', why: 'In this city the used tea cup and straw are normal trash.' }] },
  takeaway: { n: 'Takeaway box', V: [{ w: 1, kids: ['rice', 'dirtybox'], op: 'Half the rice is still in there.', sh: 'Something soft and heavy.', sm: 'Fried rice.', bad: 'Food and box together. Open it and split it.' }] },
  rice: { n: 'Leftover rice', V: [{ w: 1, t: 'K', p: 1.5, sm: 'Fried rice.', why: 'Leftover food is kitchen waste.' }] },
  dirtybox: { n: 'Oily food box', paper: 1, V: [{ w: 1, t: 'N', p: .5, sm: 'Old oil.', why: 'An oily food box is normal trash.' }] },
  bigbone: { n: 'Big pork bone', V: [{ w: 1, t: 'N', p: .5, sh: 'Heavy as a hammer.', sm: 'Soup.', why: 'Food, yes, but big bones break the compost machine. Normal trash.' }] },
  coconut: { n: 'Coconut shell', V: [{ w: 1, t: 'N', p: .5, sh: 'Hollow knock.', sm: 'Holiday.', why: 'Hard fruit shells are normal trash.' }] },
  walnut: { n: 'Walnut shells', V: [{ w: 1, t: 'N', p: .5, sh: 'Rattle.', snd: 'rattle', why: 'Hard nut shells are normal trash.' }] },
  cornhusk: { n: 'Corn husk', V: [{ w: 1, t: 'N', p: .5, sm: 'Fresh and green.', why: 'It looks like a vegetable, but this city counts corn husks as normal trash.' }] },
  napkins: { n: 'Used napkins', paper: 1, V: [{ w: 1, t: 'N', p: .5, sm: 'Soy sauce.', why: 'Used napkins look like paper, but they are normal trash.' }] },
  receipt: { n: 'Shop receipt', paper: 1, V: [{ w: 1, t: 'N', p: .5, op: 'The paper feels slippery.', why: 'Receipts have a coating. They are normal trash.' }] },
  bag: { n: 'Tied plastic bag', V: [
    { w: 6, t: 'N', p: .5, good: 1, op: 'Just a dirty, empty bag.', sh: 'Only a rustle.', sm: 'Stale.', why: 'Dirty plastic bags are normal trash.' },
    { w: 4, t: 'H', p: 8, hz: 1, kids: ['battery', 'bag1'], op: 'A battery was hidden in there!', sh: 'Something heavy knocks inside.', snd: 'rattle', sm: 'Stale.', why: 'There was a battery hidden inside.', bad: 'There was a battery hidden inside. Shake tied bags.' }] },
  bag1: { n: 'Dirty plastic bag', art: 'bag', o: 1, V: [{ w: 1, t: 'N', p: .5, op: 'Empty now.', why: 'Dirty plastic bags are normal trash.' }] },
  nappy: { n: 'Used nappy', V: [{ w: 1, t: 'N', p: .5, op: 'You regret this. You close it again.', sh: 'Please stop.', sm: 'Your eyes water.', why: 'Nappies are normal trash.' }] },
  plate: { n: 'Broken plate', V: [{ w: 1, t: 'N', p: .5, sh: 'Sharp edges. Careful.', why: 'China is not glass. It is normal trash.' }] },
  catlitter: { n: 'Used cat litter', V: [
    { w: 7, t: 'N', p: .5, op: 'Grey and lumpy.', sh: 'Sandy swish.', sm: 'Cat.', why: 'Cat litter is normal trash.' },
    { w: 3, t: 'N', p: .5, find: 'ring', op: 'Something shiny in the sand. Shake it out.', sh: 'Clink! A gold ring drops out.', snd: 'cash', sm: 'Cat.', why: 'Cat litter is normal trash.' }] },
  battery: { n: 'Phone battery', V: [{ w: 1, t: 'H', p: 10, op: 'Never open a battery!', sh: 'It feels warm and puffy.', sm: 'Sharp and sweet. Not good.', why: 'Batteries catch fire when crushed. Always hazard.', bad: 'Batteries catch fire when crushed. Always hazard.' }] },
  toy: { n: 'Toy robot', V: [
    { w: 6, t: 'H', p: 8, hz: 1, kids: ['battery', 'toyshell'], op: 'Battery out. Now it is just plastic.', sh: 'Rattle. Something heavy in the belly.', snd: 'rattle', why: 'There is a battery inside.', bad: 'There was a battery in its belly. Shake toys first.' },
    { w: 4, t: 'N', p: .5, good: 1, op: 'The battery box is empty.', sh: 'Silent and light.', why: 'A broken toy with no battery is normal trash.' }] },
  toyshell: { n: 'Empty toy robot', art: 'toy', o: 1, V: [{ w: 1, t: 'N', p: .5, op: 'The battery box is empty.', sh: 'Silent and light.', why: 'A broken toy with no battery is normal trash.' }] },
  tube: { n: 'Long light tube', V: [{ w: 1, t: 'H', p: 10, sh: 'Do not shake glass tubes!', why: 'Light tubes hold mercury. Hazard.', bad: 'Light tubes hold mercury. Hazard.' }] },
  medicine: { n: 'Medicine box', paper: 1, V: [
    { w: 6, t: 'H', p: 9, hz: 1, op: 'Old tablets, three years out of date.', sh: 'Rattle. Tablets inside.', snd: 'rattle', why: 'Old medicine from a home is hazard.', bad: 'There were old tablets inside. Old medicine is hazard.' },
    { w: 4, t: 'R', p: 2, good: 1, op: 'No tablets. Just the paper box.', sh: 'Silent and light.', why: 'An empty medicine box is just clean paper, so recycle.' }] },
  paint: { n: 'Paint tin', V: [{ w: 1, t: 'H', p: 10, sh: 'Thick slosh.', snd: 'slosh', sm: 'Fumes. Your head spins.', why: 'Paint and paint tins are hazard, even when almost empty.', bad: 'It looks like metal to sell, but paint tins are hazard.' }] },
  nail: { n: 'Nail polish', V: [{ w: 1, t: 'H', p: 8, op: 'Dried solid.', sm: 'Strong chemical.', why: 'Nail polish is hazard, even when dried up.', bad: 'Nail polish is hazard, even when dried up.' }] },
  thermo: { n: 'Glass thermometer', V: [{ w: 1, t: 'H', p: 14, sh: 'Careful! There is mercury in it.', why: 'Old thermometers hold mercury. Hazard.', bad: 'Old thermometers hold mercury. Hazard.' }] },
  spray: { n: 'Spray can', V: [{ w: 1, t: 'H', p: 9, sh: 'Hiss. Still has pressure.', snd: 'slosh', sm: 'Bug killer.', why: 'It looks like a drink can, but insect spray explodes when crushed. Hazard.', bad: 'It looks like a drink can, but insect spray explodes when crushed. Hazard.' }] },
  /* special pickups: electronics */
  phone: { n: 'Old phone', V: [
    { w: 5, t: 'E', p: 18, fx: 'It turns on! The screen is full of family photos.', ev: 'phone', fp: 45, op: 'The back is glued shut.', why: 'Phones go to electronics.' },
    { w: 5, t: 'E', p: 18, fx: 'Completely dead. Good for parts.', op: 'The back is glued shut.', why: 'Phones go to electronics.' }] },
  laptop: { n: 'Laptop', V: [{ w: 1, kids: ['battery', 'laptop0'], whole: { t: 'E', p: 20 }, op: 'Four screws, and the battery is out.', sh: 'Something loose clicks.', bad: 'Laptops go to electronics, with the battery taken out.' }] },
  laptop0: { n: 'Laptop, no battery', art: 'laptop', o: 1, V: [
    { w: 5, t: 'E', p: 32, fx: 'New cable, and it starts!', fp: 65, op: 'The battery is already out.', why: 'Laptops go to electronics.' },
    { w: 5, t: 'E', p: 32, fx: 'The screen is dead. Parts only.', op: 'The battery is already out.', why: 'Laptops go to electronics.' }] },
  cables: { n: 'Tangled cables', V: [{ w: 1, t: 'E', p: 14, raw: 5, slow: 1, op: 'Untangled. Clean copper wire.', fx: 'Cables do not need repair. Open them to untangle.', why: 'Cables go to electronics.' }] },
  cooker: { n: 'Rice cooker', V: [
    { w: 6, kids: ['rice', 'cooker0'], whole: { t: 'E', p: 6 }, op: 'Last week\'s rice is still in there.', sh: 'Something soft and heavy.', sm: 'Old rice.', bad: 'Rice cookers go to electronics, without the rice.' },
    { w: 4, t: 'E', p: 18, good: 1, op: 'Empty and clean.', sh: 'The lid rattles.', sm: 'Dish soap.', fx: 'New plug. It cooks again!', fp: 32, why: 'Rice cookers go to electronics.' }] },
  cooker0: { n: 'Empty rice cooker', art: 'cooker', o: 1, V: [
    { w: 5, t: 'E', p: 18, op: 'Empty.', fx: 'New plug. It cooks again!', fp: 32, why: 'Rice cookers go to electronics.' },
    { w: 5, t: 'E', p: 18, op: 'Empty.', fx: 'Burnt out. Parts only.', why: 'Rice cookers go to electronics.' }] },
  console: { n: 'Game console', V: [
    { w: 5, t: 'E', p: 22, sh: 'A coin rattles inside.', snd: 'rattle', fx: 'It starts! A collector will love this.', fp: 55, why: 'Game consoles go to electronics.' },
    { w: 5, t: 'E', p: 22, sh: 'Something burnt rattles.', snd: 'rattle', sm: 'Burnt plastic.', fx: 'Fried. Parts only.', why: 'Game consoles go to electronics.' }] },
  /* special pickups: furniture */
  chair: { n: 'Wooden chair', s: 1, V: [
    { w: 6, t: 'F', p: 12, sh: 'One leg wobbles.', fx: 'New screw. Solid again.', fp: 28, why: 'Chairs go to furniture.' },
    { w: 4, t: 'N', p: .5, sh: 'Dust falls out of tiny holes.', sm: 'Dry and dusty.', fx: 'Woodworm. It cannot be saved.', why: 'Woodworm! It would eat the other furniture. Normal trash.' }] },
  mattress: { n: 'Mattress', s: 3, V: [
    { w: 5, t: 'F', p: 24, good: 1, op: 'Clean. Almost never used.', sh: 'The springs sing.', sm: 'Clean sheets.', why: 'A clean mattress goes to furniture.' },
    { w: 3, t: 'N', p: .5, op: 'Bed bugs! You close it fast.', sm: 'Sweet and musty.', why: 'Bed bugs! Nobody can use it again. Normal trash.' },
    { w: 2, t: 'F', p: 24, find: 'mattress', op: 'A seam was sewn shut by hand.', sh: 'Crackle. $40 falls out of a seam!', snd: 'cash', why: 'A clean mattress goes to furniture.' }] },
  bicycle: { n: 'Bicycle', s: 2, V: [
    { w: 6, t: 'F', p: 18, sh: 'The chain is loose.', snd: 'rattle', fx: 'Chain on, tyres pumped. Good as new.', fp: 45, why: 'Bicycles go to furniture and big things.' },
    { w: 4, t: 'F', p: 18, sh: 'Something in the frame cracks.', fx: 'The frame is broken. Metal price only.', why: 'Bicycles go to furniture and big things.' }] },
  fridge: { n: 'Fridge', s: 3, V: [
    { w: 7, kids: ['oldfood', 'fridge0'], whole: { t: 'F', p: 12 }, op: 'A whole shelf of forgotten food.', sh: 'Too heavy. Something rolls inside.', sm: 'Something died in there.', bad: 'Fridges go to furniture and big things, without the food.' },
    { w: 3, t: 'F', p: 38, good: 1, op: 'Empty and clean.', sh: 'Too heavy to shake.', sm: 'Lemon soap.', fx: 'New seal. It gets cold!', fp: 70, why: 'Fridges go to furniture and big things.' }] },
  fridge0: { n: 'Empty fridge', art: 'fridge', o: 1, s: 3, V: [
    { w: 5, t: 'F', p: 38, op: 'Empty.', sh: 'Too heavy to shake.', fx: 'New seal. It gets cold!', fp: 70, why: 'Fridges go to furniture and big things.' },
    { w: 5, t: 'F', p: 38, op: 'Empty.', sh: 'Too heavy to shake.', fx: 'The motor is dead. Metal price only.', why: 'Fridges go to furniture and big things.' }] },
  oldfood: { n: 'Old fridge food', V: [{ w: 1, t: 'K', p: 4, sm: 'You step back.', why: 'Old food is kitchen waste.' }] },
};
const PLAIN = { fx: 'Nothing to repair here.', op: 'Nothing to open here.', sh: 'No sound.', sm: 'No strong smell.' };

const HOUSES = [
  { n: 'Mrs. Chen, No. 8', s: 'Retired teacher with one fat cat.', e: 'Paper, jars, cat litter', c: '#e98b64',
    pool: ['newspaper', 'can', 'peel', 'eggs', 'napkins', 'catlitter', 'medicine', 'jar', 'textbook', 'bag', 'water', 'bouquet', 'tshirt'], E: ['cooker', 'phone', 'cables'], F: ['chair', 'mattress'] },
  { n: 'The student flat', s: 'Four people, no plates.', e: 'Pizza boxes, drinks, laundry', c: '#7fb8c4',
    pool: ['pizza', 'pizza', 'bubbletea', 'can', 'can', 'tshirt', 'textbook', 'receipt', 'takeaway', 'water', 'bag', 'battery', 'cardboard', 'bubbletea'], E: ['laptop', 'phone', 'console', 'cables'], F: ['bicycle', 'mattress', 'chair'] },
  { n: 'Crayfish King', s: 'The busiest kitchen on the street.', e: 'Shells, bones, bottles', c: '#d9705c',
    pool: ['crayfish', 'crayfish', 'bigbone', 'cornhusk', 'coconut', 'fishbone', 'glass', 'jar', 'spray', 'napkins', 'takeaway', 'walnut', 'eggs', 'can', 'cardboard'], E: ['cooker', 'cables', 'phone'], F: ['fridge', 'chair', 'chair'] },
  { n: 'The Wu family', s: 'Moving out after twenty years.', e: 'Paint, toys, old medicine', c: '#f2a65a',
    pool: ['paint', 'tube', 'toy', 'nail', 'thermo', 'perfume', 'medicine', 'plate', 'nappy', 'bread', 'tshirt', 'yogurt', 'battery', 'receipt', 'bouquet'], E: ['console', 'laptop', 'cooker'], F: ['fridge', 'bicycle', 'mattress'] },
];
// The first bag teaches the four tools. [item, version, tip]
const LESSON = [
  ['peel', 0, 'Drag it into the right hatch.'],
  ['water', 1, 'Pour it out first.', 'open'],
  ['napkins', 0, 'Used paper is a trap.'],
  ['jar', 0, 'It is dirty. Rinse it.', 'rinse'],
  ['bag', 1, 'What is inside? Shake it.', 'shake'],
  ['catlitter', 1, 'Shake this one too.', 'shake'],
  ['pizza', 1, 'Clean or greasy? Open it.', 'open'],
];
// Parts: c = price, b = bays they take, u = the first morning the shop sells them.
const PARTS = {
  hose: { n: 'Power hose', c: 70, b: 1, u: 2, s: 'Rinse in a blink.' },
  nose: { n: 'Air sniffer', c: 90, b: 1, u: 2, s: 'Smells for you.' },
  lamp: { n: 'Roof lamp', c: 110, b: 1, u: 2, s: '45 more seconds.' },
  cage: { n: 'Electronics cage', c: 140, b: 1, u: 2, s: 'Take electronics.' },
  xray: { n: 'X-ray plate', c: 160, b: 1, u: 3, s: 'Sees hidden things.' },
  crane: { n: 'Crane and flatbed', c: 240, b: 2, u: 3, s: 'Take furniture.' },
  bench: { n: 'Workbench', c: 260, b: 1, u: 4, s: 'Repair things, sell for double.' },
  baler: { n: 'Baler', c: 200, b: 1, u: 4, s: 'Recycle pays 50% more.' },
  magnet: { n: 'Magnet arm', c: 180, b: 1, u: 5, s: 'Cans sort themselves.' },
  medbox: { n: 'Sealed medical box', c: 320, b: 2, u: 5, s: 'Take clinic waste.' },
};
// Trucks: bays, fuel for a day, room on the flatbed.
const TRUCKS = [
  { n: 'Small truck', c: 0, b: 4, fuel: 10, bed: 6, u: 1, s: 'Four bays. Cheap to run.' },
  { n: 'Long truck', c: 380, b: 6, fuel: 14, bed: 8, u: 4, s: 'Six bays and a bigger flatbed.' },
  { n: 'Giant truck', c: 1200, b: 9, fuel: 20, bed: 10, u: 6, s: 'Nine bays. Still not enough for everything.' },
];
const baysUsed = fit => fit.reduce((a, k) => a + PARTS[k].b, 0);
const PER_BAG = 9, PER_STOP = 90, FEE = .5, DUMP = .35, FINE = 6, FINE_M = 40, BURN = 4;

// PLACE.c is the city you work in today. SF holds San Francisco's answers where they differ from Shanghai's.
const PLACE = { c: 'sh' }, SF = {}, sfV = {};
const local = s => s && s.replace(/kitchen waste|the kitchen box/g, 'compost').replace(/Kitchen waste/g, 'Compost').replace(/normal trash/g, 'landfill').replace(/Normal trash|\bNormal\b/g, 'Landfill');
const ver = it => {
  const v = ITEMS[it.d].V[it.v]; if (PLACE.c !== 'sf') return v;
  const k = it.d + ':' + it.v; if (!sfV[k]) { const own = SF[it.d] && SF[it.d][it.v]; sfV[k] = { ...v, why: local(v.why), bad: own && !own.need ? undefined : local(v.bad), ...own }; }
  return sfV[k];
};
const truthIn = (c, it) => { const was = PLACE.c; PLACE.c = c; const T = truth(it); PLACE.c = was; return T; };
const make = (d, v = 0) => ({ d, v, o: ITEMS[d].o || 0, r: 0, f: 0, ruin: 0, clues: [], ms: 0 });
const pick = (d, kind) => {
  const V = ITEMS[d].V, g = V.findIndex(x => x.good);
  if (kind && g >= 0 && Math.random() < .6) return make(d, g);
  let n = Math.random() * V.reduce((a, x) => a + x.w, 0);
  return make(d, V.findIndex(x => (n -= x.w) < 0));
};
// The first days are gentle. n = things in a bag, sec = seconds for each place, easy = familiar things in each bag, soft = the lowest price for a dirty load,
// mild = no safety fines yet, train = training pay, hints = questions to Auntie Lu, quick = the limit for a fast streak.
const GENTLE = [
  { n: 7, sec: 105, easy: 5, soft: .6, mild: 1, train: 25, hints: 5, quick: 11 },
  { n: 8, sec: 110, easy: 5, soft: .6, mild: 1, train: 25, hints: 4, quick: 11 },
  { n: 8, sec: 110, easy: 4, soft: .6, mild: 1, train: 25, hints: 3, quick: 10 },
  { n: 9, sec: 115, easy: 3, soft: .5, train: 25, hints: 3, quick: 10 },
  { n: 9, sec: 110, easy: 3, soft: .4, train: 20, hints: 2, quick: 9 },
  { n: 9, sec: 105, easy: 2, soft: .4, train: 15, hints: 2, quick: 9 },
  { n: 9, sec: 100, easy: 1, soft: .4, train: 10, hints: 1, quick: 8 },
  { n: PER_BAG, sec: PER_STOP, easy: 0, hints: 0, quick: 8 },
];
const gentle = day => GENTLE[Math.min(day, GENTLE.length) - 1];
const EASY = new Set('peel eggs can water jar textbook leaves tealeaves teabags kettle soysauce battery cardboard lighter crayfish fishbone glass spray crab watermelon cabbage dumplings chickenbones wine tuna paint nail yogurt toothbrush nappy sock hangers firecrackers poopbag magazine coffee oil aa officepaper milkcarton ratpoison bouquet bag'.split(' '));
const mix = a => a.map(d => [Math.random(), d]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const fillBag = (h, kind, more = 0, g = GENTLE[GENTLE.length - 1]) => {
  const all = mix(HOUSES[h].pool), known = all.filter(d => EASY.has(d)).slice(0, g.easy);
  for (const d of known) all.splice(all.indexOf(d), 1);
  return mix([...known, ...all.slice(0, g.n + more - known.length)]).map(d => pick(d, kind));
};

// Electronics and furniture that people put on the street today: { house: [items] }.
function requests(day, today) {
  const out = {}, any = a => a[Math.random() * a.length | 0];
  const put = (k, n) => { for (let i = 0, tries = 0; i < n && tries < 30; tries++) { const h = any(today), d = any(HOUSES[h][k]), L = out[h] = out[h] || []; if (L.length < 2 && !L.includes(d)) { L.push(d); i++; } } };
  if (day >= 4) put('E', 2 + (Math.random() < .5));
  if (day >= 4) put('F', 2 + (day >= 6 && Math.random() < .5));
  for (const h in out) if (!out[h].length) delete out[h];
  return out;
}
const boxFor = d => HOUSES.some(h => h.E.includes(d)) ? 'E' : 'F';

// Where does this item belong right now, what does it pay and why?
function truth(it) {
  const v = ver(it);
  if (it.ruin && PLACE.c === 'sf') return { t: 'K', p: .5, why: 'Water turned it into pulp. Wet paper is compost here.' };
  if (it.ruin) return { t: 'N', p: .5, why: 'Water turned it into pulp. Now it is normal trash.' };
  if (v.hz) return { t: v.t || 'H', p: v.p, why: v.why, bad: v.bad };
  if (v.whole) return { ...v.whole, lazy: 1, why: 'Accepted, but opening it first pays more.', bad: v.bad };
  if (v.kids) return { t: 'N', p: .5, lazy: 1, why: 'Safe choice, but splitting it pays more.', bad: v.bad };
  if (v.need === 'open' && !it.o || v.need === 'rinse' && !it.r) return { t: 'N', p: .5, lazy: 1, why: 'Safe choice, but cleaning it pays more.', bad: v.bad };
  if (v.raw && !it.o) return { t: v.t, p: v.raw, lazy: 1, why: 'Accepted, but untangled cables pay more.', bad: v.why };
  return { t: v.t, p: it.f && v.fp ? v.fp : v.p, why: v.why, bad: v.bad && v.t === 'H' ? v.bad : v.why };
}
// old: wrong here, but right in the other city.
const judge = (it, box) => { const T = truth(it); return { ok: T.t === box, old: T.t !== box && PLACE.c === 'sf' && truthIn('sh', it).t === box ? 1 : 0, box, T, d: it.d, o: it.o, v: it.v, r: it.r, f: it.f && ver(it).fp ? 1 : 0, ms: it.ms }; };

// Pay at the selling station.
function settle(log, found, opt = {}) {
  const S = { box: {}, lines: [], total: 0, kept: [], mk: {} };
  const add = (n, x, s = '') => { S.lines.push({ n, x, s }); S.total += x; };
  let fines = 0, dump = 0; const rate = opt.rate || 1;
  for (const b of ORDER) {
    const L = log.filter(x => x.box === b), good = L.filter(x => x.ok), pure = L.length ? good.length / L.length : 1;
    let g = 1, word = 'Clean load, full price';
    if (b === 'R' || b === 'K') {
      if (pure < .7) { g = 0; word = 'Rejected. You pay to dump it'; }
      else if (pure < .85) { g = .4; word = 'Dirty load, 40% price'; }
      else if (pure < .95) { g = .8; word = 'A bit dirty, 80% price'; }
      if (L.length && opt.soft && g < opt.soft) { g = opt.soft; word = `Dirty load. New drivers still get ${g * 100}%`; }
    } else word = { H: 'Safe-disposal fee for each right item', N: 'Small fee for each right item', E: 'Paid for each right item', F: 'Paid for each right item', M: 'Safe-burning fee for each right item' }[b];
    if (b === 'R' && g && opt.baler) { g *= 1.5; word += ', plus 50% for the baler'; }
    if (!L.length) word = 'Nothing in here today';
    const keep = g && opt.keep && (b === 'R' || b === 'K') ? good.filter(x => opt.keep.includes(matOf(x.d, b))) : [];
    if (keep.length) { S.kept.push(...keep); word += `. ${keep.length} kept for your plant`; }
    let pay = 0;
    for (const x of good) if (!keep.includes(x)) {
      const m = opt.px ? wareOf(x.d, b) : '', v = g * x.T.p; pay += v * rate * (m ? opt.px[m] : 1);
      if (m && g) addPile(S.mk, m, { n: 1, v, sp: roomOf(x.d, b) });
    }
    if (b === 'N' || !g) dump += L.length;
    fines += L.filter(x => !x.ok && x.T.t === 'H').length;
    S.box[b] = { L, pure, pay, word, g };
    S.total += pay;
  }
  const medWrong = log.filter(x => x.T.t === 'M' && !x.ok).length, burnt = S.box.M.L.filter(x => !x.ok).length;
  S.medWrong = medWrong;
  add('Pickup fees', log.length * FEE * rate, `${log.length} item${log.length === 1 ? '' : 's'}`);
  let run = 0, best = 0, bonus = 0, fast = 0, t = 0;
  for (const x of log) {
    if (x.by) continue; // only your own throws count for streaks
    if (!x.ok) { run = 0; t = 0; continue; }
    run++; t += x.ms; best = Math.max(best, run);
    if (run % 5 === 0) { const q = t / 5 < (opt.quick || 8) * 1000; bonus += q ? 5 : 3; fast += q; t = 0; }
  }
  S.best = best;
  if (bonus) add('Streak bonus', bonus, `Best run ${best} in a row${fast ? `, ${fast} fast` : ''}`);
  for (const f of found) add(f.n, f.x, f.s);
  if (opt.train) add('Training pay', opt.train, 'From the city, for new drivers');
  if (fines) add('Safety fines', opt.mild ? 0 : -fines * FINE, `${fines} hazard${fines > 1 ? 's' : ''} in the wrong box${opt.mild ? `. From day 4 that costs $${FINE} each` : ''}`);
  if (medWrong) add('Medical fines', -medWrong * FINE_M, `${medWrong} medical item${medWrong > 1 ? 's' : ''} in the wrong box`);
  if (burnt) add('Burning clean trash', -burnt * BURN, `${burnt} item${burnt > 1 ? 's' : ''} that did not belong in Medical`);
  if (dump) add('Dumping cost', -dump * (opt.dump || DUMP), `${dump} item${dump === 1 ? '' : 's'}`);
  if (opt.wages) add('Wages', -opt.wages, opt.who);
  if (opt.ship) add('Ship ticket', -opt.ship, opt.ship > 30 ? 'Two trucks across the ocean' : 'One truck across the ocean');
  if (opt.power) add('Plant power', -opt.power);
  add('Fuel', -(opt.fuel || TRUCKS[0].fuel));
  S.right = log.filter(x => x.ok).length;
  return S;
}
if (typeof module !== 'undefined') module.exports = { ITEMS, HOUSES, LESSON, PARTS, TRUCKS, ORDER, baysUsed, requests, boxFor, ver, make, pick, fillBag, truth, judge, settle, PER_STOP };
