// Clinics. Only a licensed truck with a sealed medical box may stop here.
// sharp: touching it before a scan hurts you. sick: smelling it makes you ill. sc: what the scanner says.
Object.assign(ITEMS, {
  needle: one('Used needle', 'M', 20, { sharp: 1, sc: 'A needle. Use the tongs.', why: 'Every needle is medical waste.', bad: 'Every needle is medical waste.' }),
  sharpsbox: one('Yellow needle box', 'M', 30, { sharp: 1, sc: 'Forty needles. Keep it shut.', op: 'Forty needles. Why did you open it?', sh: 'Forty needles rattle.', snd: 'rattle', why: 'A needle box goes to medical, closed.', bad: 'A needle box is medical waste. Never open it.' }),
  scalpel: one('Small knife', 'M', 22, { sharp: 1, sc: 'A surgeon\'s blade, with blood.', why: 'Used blades are medical waste.', bad: 'It looks like metal to sell, but it is a used surgeon\'s blade. Medical.' }),
  ampoules: one('Glass ampoules', 'M', 14, { sharp: 1, sc: 'Broken glass and old medicine.', why: 'Medicine from a clinic is medical waste.', bad: 'Medicine from a home is hazard, but from a clinic it is medical.' }),
  ivbag: { n: 'Drip bag', V: [{ w: 5, t: 'M', p: 16, sharp: 1, sc: 'The needle is still on the line.', op: 'You find the needle. With your thumb.', why: 'A drip bag with its line and needle is medical waste.', bad: 'The line and needle were still on it. Medical.' }, { w: 5, t: 'R', p: 4, sc: 'Clean plastic. No line, no needle.', op: 'Empty and clean.', sm: 'Salt water.', why: 'A clean, empty drip bag with no line is recycle.', bad: 'No line and no needle: a clean drip bag is just plastic. Recycle.' }] },
  bandage: { n: 'Bandage', V: [{ w: 6, t: 'M', p: 14, sc: 'Blood.', sm: 'Iron.', why: 'Anything with blood on it is medical waste.', bad: 'There was blood on it. Medical.' }, { w: 4, t: 'N', p: .5, sc: 'Never used.', op: 'Still in its paper.', why: 'A clean bandage is normal trash.', bad: 'It was never used. Clean things are normal trash.' }] },
  gloves: { n: 'Rubber gloves', V: [{ w: 6, t: 'M', p: 10, sc: 'Small traces of blood.', sm: 'Iron and powder.', op: 'Red spots inside.', why: 'Gloves that touched a patient are medical waste.', bad: 'They touched a patient. Medical.' }, { w: 4, t: 'N', p: .5, sc: 'Clean. Only soap.', sm: 'Lemon soap.', op: 'The cleaner wrote her name inside.', why: 'The cleaner\'s gloves are normal trash.', bad: 'Those were the cleaner\'s gloves. Normal trash.' }] },
  clinicmask: one('Nurse\'s mask', 'M', 8, { sc: 'Used near patients.', why: 'Masks from a clinic are medical waste.', bad: 'At home a mask is normal trash, but from a clinic it is medical.' }),
  testtube: one('Blood sample', 'M', 18, { sharp: 1, sc: 'Blood, in very thin glass.', why: 'Samples are medical waste.', bad: 'Blood samples are medical waste.' }),
  vial: one('Bottle with no label', 'M', 25, { sick: 1, sc: 'Unknown medicine. Do not open.', op: 'Nothing happens. You were lucky.', sm: 'The room spins.', why: 'If nobody knows what it is, it goes to medical.', bad: 'Unknown medicine from a clinic is medical waste.' }),
  petri: one('Round glass dish', 'M', 20, { sick: 1, sc: 'It is alive.', op: 'Something green waves at you.', sm: 'You breathe in something new.', why: 'Lab dishes are medical waste.', bad: 'Something was growing in it. Medical.' }),
  samplecup: one('Cup with a lid', 'M', 12, { sick: 1, sc: 'A sample. You can guess.', sh: 'Slosh. Please do not.', snd: 'slosh', sm: 'You already knew.', op: 'It is not apple juice.', why: 'Samples are medical waste.', bad: 'It was not apple juice. Samples are medical waste.' }),
  swabs: { n: 'Cotton swabs', V: [{ w: 6, t: 'M', p: 8, sc: 'Used on a patient.', sm: 'Alcohol and iron.', why: 'Used swabs are medical waste.', bad: 'They were used on a patient. Medical.' }, { w: 4, t: 'N', p: .5, sc: 'Clean and dry.', sm: 'Nothing.', why: 'Clean swabs are normal trash.', bad: 'They were never used. Normal trash.' }] },
  sticks: { n: 'Flat wooden sticks', V: [{ w: 5, t: 'M', p: 8, sc: 'Spit. Lots of it.', sm: 'Somebody\'s breath.', why: 'Sticks that were in a mouth are medical waste.', bad: 'They were in somebody\'s mouth. Say aah. Medical.' }, { w: 5, t: 'N', p: .5, sc: 'Clean wood.', sm: 'Fresh wood.', why: 'Clean wooden sticks are normal trash.', bad: 'They were clean. Normal trash.' }] },
  gown: { n: 'Paper gown', V: [{ w: 5, t: 'M', p: 9, sc: 'Blood on the back.', op: 'A stain on the back.', why: 'A stained gown is medical waste.', bad: 'There was blood on the back. Medical.' }, { w: 5, t: 'N', p: .5, sc: 'Clean.', op: 'Clean. Somebody ran away in time.', why: 'A clean paper gown is normal trash.', bad: 'It was clean. Normal trash.' }] },
  cast: { n: 'Plaster cast', V: [{ w: 6, t: 'N', p: .5, sc: 'Clean plaster.', op: 'Signed by the whole class.', sm: 'Old foot.', why: 'Clean plaster is normal trash.', bad: 'It was clean, and signed by the whole class. Normal trash.' }, { w: 4, t: 'M', p: 12, sc: 'Blood on the inside.', op: 'Dark stains inside.', sm: 'Iron.', why: 'Plaster with blood inside is medical waste.', bad: 'There was blood on the inside. Medical.' }] },
  dish: { n: 'Steel bowl', V: [{ w: 5, t: 'R', p: 8, sc: 'Clean steel.', sm: 'Alcohol.', why: 'Clean steel is recycle, and it pays well.', bad: 'It was clean steel. Recycle.' }, { w: 5, t: 'M', p: 12, sc: 'Blood in the corner.', sm: 'Iron.', why: 'Blood on it, so it is medical waste.', bad: 'There was blood in the corner. Medical.' }] },
  tooth: { n: 'Pulled tooth', V: [{ w: 7, t: 'M', p: 12, sc: 'A tooth. Somebody\'s.', sh: 'Tick, tick.', why: 'Teeth are medical waste.', bad: 'Teeth are medical waste.' }, { w: 3, t: 'M', p: 12, find: 'gold', sc: 'There is gold on it!', sh: 'A gold crown drops off!', snd: 'cash', why: 'Teeth are medical waste.', bad: 'Teeth are medical waste.' }] },
  clinicbag: { n: 'Folded paper bag', V: [{ w: 5, t: 'M', p: 14, hz: 1, sharp: 1, kids: ['needle', 'napkins'], sc: 'There is a needle hidden in it!', op: 'A needle was hidden between the tissues.', sh: 'Something small and pointed.', why: 'There is a needle inside.', bad: 'There was a needle hidden inside. Scan clinic bags.' }, { w: 5, t: 'N', p: .5, sc: 'Only tissues.', op: 'Only tissues.', sh: 'Soft.', why: 'Clean tissues are normal trash.', bad: 'Only tissues. Normal trash.' }] },
  xrayfilm: one('X-ray picture', 'H', 9, { op: 'Somebody swallowed a coin.', sc: 'An old film with silver in it.', why: 'Old X-ray film holds silver and chemicals. Hazard.', bad: 'Old X-ray film holds silver and chemicals. Hazard, not medical.' }),
  dentures: one('False teeth', 'N', .5, { sc: 'Plastic. Very clean plastic.', sh: 'They chatter.', snd: 'rattle', why: 'False teeth are plastic. Somebody is eating soup tonight.', bad: 'They are only plastic. Normal trash.' }),
  plasterteeth: one('Model of teeth', 'N', .5, { sc: 'Plaster.', sh: 'They chatter.', snd: 'rattle', why: 'A plaster model is normal trash.', bad: 'It is only a plaster model. Normal trash.' }),
  petcone: one('Plastic collar', 'N', .5, { sc: 'Dog hair.', op: 'One very sad dog wore this.', why: 'The cone of shame is normal trash.', bad: 'Only an embarrassed dog wore it. Normal trash.' }),
  fur: one('Bag of fur', 'N', .5, { sc: 'Fur. No blood.', op: 'It could be three cats.', why: 'Fur is normal trash.', bad: 'Clean fur is normal trash.' }),
  crutches: one('Pair of crutches', 'R', 7, { sc: 'Aluminium.', sh: 'Light and strong.', why: 'Crutches are metal, so recycle.', bad: 'Clean metal is recycle.' }),
  lolly: { n: 'Jar for brave children', V: [{ w: 1, kids: ['lollies', 'lollyjar'], sc: 'Sugar.', op: 'Sticky lollies out, jar in the other hand.', sh: 'Everything is stuck together.', sm: 'Strawberry.', bad: 'Sweets and jar together. Open it and split it.' }] },
  lollies: one('Sticky lollies', 'K', 2, { sc: 'Sugar.', why: 'Old sweets are food, so kitchen.' }),
  lollyjar: one('Empty sweet jar', 'R', 3, { sc: 'Clean glass.', op: 'Empty.', why: 'A glass jar is recycle.' }, { art: 'lolly', o: 1 }),
  bpm: { n: 'Blood pressure machine', V: [{ w: 5, t: 'E', p: 20, sh: 'The pump squeaks.', fx: 'New tube. Your pressure is high.', fp: 48, why: 'Machines with a screen go to electronics.' }, { w: 5, t: 'E', p: 20, sh: 'Something is loose.', fx: 'The screen is dead. Parts only.', why: 'Machines with a screen go to electronics.' }] },
  wheelchair: { n: 'Wheelchair', s: 2, V: [{ w: 6, t: 'F', p: 26, sh: 'One wheel squeaks.', fx: 'Oiled and straight. It rolls!', fp: 72, why: 'Wheelchairs go to furniture and big things.' }, { w: 4, t: 'F', p: 26, sh: 'The frame is bent.', fx: 'The frame is bent. Metal price only.', why: 'Wheelchairs go to furniture and big things.' }] },
});
HOUSES[0].E.push('bpm'); HOUSES[0].F.push('wheelchair'); HOUSES[3].E.push('bpm'); HOUSES[3].F.push('wheelchair');
const CLINIC1 = HOUSES.length;
HOUSES.push(
  { n: 'Street clinic', s: 'Two doctors, forty patients.', e: 'Needles, bandages, drip bags', c: '#e7a3c3', E: [], F: [],
    pool: ['needle', 'needle', 'ivbag', 'ivbag', 'bandage', 'bandage', 'gloves', 'gloves', 'clinicmask', 'testtube', 'vial', 'samplecup', 'swabs', 'sticks', 'sticks', 'gown', 'cast', 'dish', 'clinicbag', 'clinicbag', 'xrayfilm', 'thermo', 'sharpsbox', 'ampoules', 'magazine', 'coffee', 'lolly', 'receipt', 'crutches', 'takeaway'] },
  { n: 'Bright Smile dentist', s: 'You can hear the drill from here.', e: 'Teeth, blades, swabs', c: '#a9d8d0', E: [], F: [],
    pool: ['tooth', 'tooth', 'tooth', 'dentures', 'plasterteeth', 'scalpel', 'needle', 'swabs', 'swabs', 'gloves', 'gloves', 'clinicmask', 'clinicbag', 'xrayfilm', 'dish', 'dish', 'ampoules', 'bandage', 'toothbrush', 'toothpaste', 'magazine', 'lolly', 'water', 'pens', 'sharpsbox', 'capsules'] },
  { n: 'Paws and Claws', s: 'Animal doctor. The patients bite.', e: 'Fur, needles, cones', c: '#f0c26b', E: [], F: [],
    pool: ['petcone', 'petcone', 'fur', 'fur', 'needle', 'needle', 'ivbag', 'bandage', 'bandage', 'gloves', 'testtube', 'vial', 'petri', 'scalpel', 'clinicbag', 'xrayfilm', 'catfood', 'catlitter', 'poopbag', 'samplecup', 'dish', 'tuna', 'gown', 'swabs', 'coffee', 'sharpsbox'] },
  { n: 'Golden Years home', s: 'The best stories in town.', e: 'Medicine, teeth, get-well cards', c: '#c9b3e6', E: [], F: [],
    pool: ['dentures', 'dentures', 'needle', 'ivbag', 'ivbag', 'bandage', 'gloves', 'gloves', 'clinicmask', 'vial', 'ampoules', 'samplecup', 'cast', 'clinicbag', 'card', 'bouquet', 'photos', 'crutches', 'crutches', 'tealeaves', 'newspaper', 'nappy', 'thermo', 'cake', 'swabs', 'gown', 'sharpsbox'] });
const isClinic = h => h >= CLINIC1 && h < CLINIC1 + 4;
const anyClinic = day => day >= PARTS.medbox.u ? CLINIC1 + (Math.random() * 4 | 0) : null;
const EXAM = { fee: 50, ask: 6, pass: 5, Q: [
  ['needle', 0, 'A used needle from a clinic.', 'M', 'Every needle is medical waste.'],
  ['ivbag', 0, 'A drip bag with the line and needle still on it.', 'M', 'Line and needle on it means medical.'],
  ['ivbag', 1, 'A clean, empty drip bag. No line, no needle.', 'R', 'Without the line it is only clean plastic.'],
  ['bandage', 0, 'A bandage with blood on it.', 'M', 'Blood means medical, always.'],
  ['bandage', 1, 'A clinic bandage, still in its paper.', 'N', 'It was never used, so it is normal trash.'],
  ['clinicmask', 0, 'A mask a nurse wore in the clinic.', 'M', 'It was used near patients.'],
  ['mask', 0, 'A mask from Mrs. Chen\'s kitchen bin.', 'N', 'From a home, a mask is normal trash.'],
  ['medicine', 0, 'Old tablets from the Wu family.', 'H', 'Medicine from a home is hazard.'],
  ['ampoules', 0, 'Old medicine from the street clinic.', 'M', 'Medicine from a clinic is medical.'],
  ['thermo', 0, 'A glass thermometer with mercury.', 'H', 'Mercury is hazard, even in a clinic.'],
  ['cast', 0, 'A clean plaster cast, signed by the whole class.', 'N', 'Clean plaster is normal trash.'],
  ['testtube', 0, 'A blood sample.', 'M', 'Samples are medical waste.'],
  ['magazine', 0, 'A magazine from the waiting room.', 'R', 'It is only paper.'],
  ['dish', 0, 'A clean steel bowl from the dentist.', 'R', 'Clean metal is recycle.'],
] };
