# Truck parts, version 10

## The first days

Auntie Lu, the boss of the selling station, explains one new thing every morning. Everything else stays hidden until its day.

| Day | What is new |
|---|---|
| 1 | Sorting. The first bag has no clock |
| 2 | The garage and the first parts |
| 3 | The first favour, for Mrs. Chen |
| 4 | Electronics and furniture |
| 5 | Helpers |
| 6 | The long truck, a workbench and a baler |
| 7 | Market prices and the container |
| 8 | Clinics: the exam and the medical box |
| 9 | The second truck |
| 10 | San Francisco |
| 11 | The recycling plant |

| Day | Things in a bag | Seconds for each place | Questions to Auntie Lu | Training pay | Lowest price for a dirty load |
|---|---|---|---|---|---|
| 1 | 7 | 105 | 5 | $25 | 60% |
| 2 | 8 | 110 | 4 | $25 | 60% |
| 3 | 8 | 110 | 3 | $25 | 60% |
| 4 | 9 | 115 | 3 | $25 | 50% |
| 5 | 9 | 110 | 2 | $20 | 40% |
| 6 | 9 | 105 | 2 | $15 | 40% |
| 7 | 9 | 100 | 1 | $10 | 40% |
| 8 and later | 9 | 90 | 0 | None | Can be rejected |

- Before this version it was 65 seconds for each place, every day
- Safety fines start on day 4
- The first bags hold more familiar things, and fewer each day
- From day 8 on, a load is only rejected when more than 3 in 10 things are wrong

| New player, simulated pay per day | Day 1 | Day 3 | Day 5 | Day 7 | Day 8 |
|---|---|---|---|---|---|
| Slow, before | $23 | $21 | $33 | $41 | $41 |
| Slow, now | $86 | $93 | $91 | $81 | $59 |
| Average, before | $33 | $40 | $52 | $64 | $65 |
| Average, now | $110 | $116 | $117 | $111 | $92 |

This is without any truck parts. With the parts they can afford, an average player makes about $150 to $175 a day from day 4.

The head start has everything open already, and so do saved games from before this version. The exception is a saved game on day 2 with nothing bought: it joins the new way and is topped up to $75, enough for one part.

## Parts and trucks

Every truck has a limited number of bays, so you choose what to fit each morning.

| Part | Price | Bays | In the shop from | What it does |
|---|---|---|---|---|
| Power hose | $70 | 1 | Day 2 | Rinsing is almost instant. |
| Air sniffer | $90 | 1 | Day 2 | Smells every item for you. |
| Roof lamp | $110 | 1 | Day 2 | The station waits 45 seconds longer. |
| Electronics cage | $140 | 1 | Day 4 | A fifth hatch. Lets you pick up electronics. |
| X-ray plate | $160 | 1 | Day 3 | Warns you when something is hidden inside. |
| Crane and flatbed | $240 | 2 | Day 4 | A sixth hatch. Lets you pick up furniture and big things. |
| Workbench | $260 | 1 | Day 6 | A new Fix button. Repaired things sell for about double. |
| Baler | $200 | 1 | Day 6 | Pressed recycle loads sell for 50% more. |
| Magnet arm | $180 | 1 | Day 7 | Empty drink cans fly into Recycle on their own. |
| Sealed medical box | $320 | 2 | Day 8 | A Medical hatch and a scanner. Clinics call you, if you have the licence. |

| Truck | Price | Bays | Fuel a day | Flatbed room | In the shop from |
|---|---|---|---|---|---|
| Small truck | Free | 4 | $10 | 6 | Day 1 |
| Long truck | $380 | 6 | $14 | 8 | Day 6 |
| Giant truck | $1200 | 9 | $20 | 10 | Day 10 |

All ten parts together need 12 bays, so even the giant truck cannot carry everything.

## Medical licence

- The exam costs $50: 6 questions, 5 right to pass
- Each medical item in the wrong box costs $40, and a day with any mistake gives a warning
- Three warnings and the licence is gone. A clean clinic day removes one warning
- Touching a needle before scanning costs $30 and 12 seconds. Smelling or opening something infectious costs $20 and 8 seconds

## Helpers

Helpers are on the board from day 5. The small truck has one seat, the long truck two and the giant truck three. Each helper brings one more place and bigger bags, but no extra time.

| Helper | Wage a day | Speed per item | Good at | Bad habit |
|---|---|---|---|---|
| Kevin | $48 | 3.4 seconds | Fast. Knows electronics | Never rinses or empties anything. |
| Auntie Fang | $56 | 4.6 seconds | Kitchen waste, splits leftovers | Thinks big bones and nut shells are kitchen waste. |
| Big Bo | $52 | 5 seconds | Furniture. Repairs things at your workbench | Throws small things into Normal when bored. |
| Nurse Ana | $60 | 4.8 seconds | Hazard and medical. Not afraid of clinics | Calls every soap and candle a hazard. |
| Professor Lin | $62 | 8.5 seconds | Almost never wrong. Best where nobody hurries him | Very slow. Tells the story of every bottle. |
| Lucky Lou | $44 | 3.2 seconds | Cheap and fast | Valuable things end up in his pockets. |
| Mei | $48 | 3.8 seconds | Paper, clothes, bottles. Rinses everything | Recycles dirty paper and plastic bags too. |
| Mr. Gu | $46 | 4.4 seconds | Paint, oil, batteries | Never sees what is hidden inside. |

- Every helper looks after up to two boxes that you choose. Easy things for those boxes go straight to their own pile
- Everything for the other boxes, and anything with something hidden in it, comes to you. Your bag always holds at least eight things
- Their mistakes come only from their bad habit. Give them a box where the habit does not matter, or teach them
- Tap a helper at the table to give them other boxes. The clock waits
- When you finish the last place, they keep sorting in the time that is left. What they cannot finish is lost
- The evening report shows what each one brought in, their wage and what is left for you. It counts their own things, and what you sorted at the extra place that they make possible
- You can give one lesson a day, and three lessons nearly cure a habit
- Only Nurse Ana works at clinics
- If you cannot pay the wages, the whole crew leaves

## Second truck

Costs $700 from day 9. It has 4 bays of its own and burns $10 of fuel a day. A helper drives it on another route while you sort, for their normal wage.

| Route | What waits there | City fee |
|---|---|---|
| Night market | Leftovers, shells, oily cups | $60 |
| Old lanes | Medicine, toys, hidden batteries | $15 |
| School road | Paper, drinks, glitter | $45 |
| Repair street | Oil, paint, bulbs, metal | None |
| Clinic round | Needles, gloves, swabs | None |

- Three of the first four routes are open each day
- The clinic round needs your licence, the medical box on truck 2 and Nurse Ana
- Each part can be on one truck at a time
- The driver calls twice a day with a question, and your answer decides where three items go
- A medical mistake on truck 2 counts as a warning on your licence

## Recycling plant

Costs $900 from day 11, with a paper mill and a compost tank. Its power costs $15 a day.

| Machine | Price | Makes |
|---|---|---|
| Paper mill | Included | Notebook ($18 from 3 paper), Paper lantern ($48 from 7 paper) |
| Compost tank | Included | Bag of soil ($16 from 4 kitchen waste), Rose bush ($42 from 9 kitchen waste) |
| Plastic press | $320 | Flowerpot ($14 from 2 plastic), Park bench ($56 from 7 plastic) |
| Sewing room | $320 | Shopping bag ($18 from 2 cloth), Patchwork quilt ($54 from 5 cloth) |
| Glass furnace | $380 | Drinking glass ($14 from 2 glass), Glass lamp ($48 from 6 glass) |
| Smelter | $450 | Bicycle bell ($27 from 3 metal), Roof rooster ($70 from 7 metal) |

- Up to twelve things pass on the belt each evening, and you say what each one is made of
- The first evening has no time limit and tells you right or wrong at once
- A wrong thing in a machine jams it and costs two pieces
- A perfect belt gives one extra piece for each belt machine
- A helper can run the belt for you, for their normal wage
- Up to three customers wait for orders, and they pay about half more than the shop
- After 10 orders the mayor gives you a golden goose for the truck

## San Francisco

- City permit: $400, once, from day 10
- Ship ticket: $30 a day, or $45 with truck 2
- Everything you sort pays 50% more, but dumping costs about three and a half times more
- Eight new places, and four new routes for truck 2
- Your first bag there has no clock and tells you right or wrong at once
- Helpers follow Shanghai's rules by mistake on their first three days there
- The medical licence and the clinics are only in Shanghai

| Player, small truck, no helper | Shanghai, per day | San Francisco, per day |
|---|---|---|
| Skilled | About $240 | About $295 |
| Careful | About $215 | About $250 |
| Beginner | About $170 | About $195 |
| Skilled, but using Shanghai's rules | About $240 | About $200 |

These are simulated days, not real players.

## Market

- From day 7, eight goods get a new price every morning in each city: paper, metal, glass, plastic, cloth, food, electronics and furniture
- Two news stories a day in each city move two goods up or down by a lot
- On about half of the days a whole city pays more or less for everything
- One rumour a day in each city says what moves tomorrow, and three out of four are true
- Prices drift back to normal in a few days
- The plant's shop follows half of Shanghai's market moves

| Container | Price | Spaces | In the shop from |
|---|---|---|---|
| Container | $180 | 60 | Day 7 |
| Long container | $480 more | 160 | Day 9 |

Paper, metal, glass, plastic and cloth take 1 space a piece, electronics 4, and furniture 4 or more. Food rots, so it cannot be stored. The container travels to both cities for free.

| Simulated money per day, prices included | No container | Container | Long container |
|---|---|---|---|
| Small truck, Shanghai | About $225 | About $255 | About $270 |
| Small truck, San Francisco | About $275 | About $310 | About $340 |
| Two trucks and one helper, Shanghai | About $440 | About $485 | About $515 |
| Two trucks and one helper, San Francisco | About $570 | About $620 | About $665 |

## Favours and stories

Six people ask for help. Each story has three chapters, one a day, and a choice at the end. Two stories can run at the same time.

| Story | Who asks | From day | Where |
|---|---|---|---|
| The letter from W | Mrs. Chen | 3 | Shanghai |
| Professor Nibbles | Class 3B | 5 | Shanghai |
| The crayfish spy | The Crayfish King | 7 | Shanghai |
| The silent parrot | Miss Pearl | 10 | San Francisco |
| Bottle post | Moss from the beach house | 11 | Both cities |
| Four million dollars | Dev from the start-up | 12 | San Francisco |

- The right thing is in the bag with two lookalikes. You keep one, and find out in the evening.
- A wrong choice costs nothing but a day. The same chapter comes back the next morning.
- Most endings are a choice between money now ($150 to $300) and a lasting reward. The class gives you two lasting rewards to choose from.
- Every finished story puts a sticker on the truck.

## Not built yet

- AI sorting arm
- A third city
