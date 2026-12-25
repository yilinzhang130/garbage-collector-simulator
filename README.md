# Garbage Collector Simulator

A browser game about sorting trash. You drive a garbage truck, open people's bags, find out what each thing really is, and throw it into the right hatch. In the evening the selling station pays you and shows what fooled you.

**[Play it in your browser](https://yilinzhang130.github.io/garbage-collector-simulator/)**

![The sorting table, with two helpers at work](pictures/sorting.png)

## What is in the game

- **285 kinds of garbage.** Open, shake, smell or rinse things before you decide. Many look alike, and some hide something.
- **Two cities with different rules.** A pork bone is normal trash in Shanghai and compost in San Francisco.
- **A truck you design.** Three sizes, ten parts, your own paint and name.
- **Helpers.** Give each one up to two boxes. They clear the easy trash, and you keep the tricky things.
- **More to grow into:** clinics with a licence, a second truck, a recycling plant, daily market prices and six stories about the people on your route.
- **English and Chinese.** Switch on the first screen or in the garage.

![The garage, where you choose who handles which box](pictures/garage.png)

## Play

Open the [play link](https://yilinzhang130.github.io/garbage-collector-simulator/) on a computer or a phone. There is nothing to install.

To run your own copy, download the project and open `garbage-game/index.html` in a browser, or serve it:

```bash
python3 -m http.server 4871 --directory garbage-game
```

Then open http://localhost:4871.

Press **Head start on day 8** to see the later parts of the game right away. Your progress is saved only in the browser you play in.

## How it is made

Plain HTML, CSS and JavaScript, with no game engine and no libraries. All pictures are drawn in code. The two fonts, Lilita One and Rubik, are in the project under their own [open licence](garbage-game/fonts/OFL.txt).

The play link uses `index.html` in the main folder: the whole game packed into one page, so it starts quickly on slow connections. After a change in `garbage-game`, pack it again:

```bash
node pack.js
```

| File in `garbage-game` | What it holds |
|---|---|
| `index.html` | The page and its styles |
| `game.js` | Screens, sorting, saving and sound |
| `rules.js` | The first garbage, truck parts, prices and pay |
| `items-more.js`, `items-clinic.js`, `items-city.js` | More garbage, clinics and San Francisco |
| `crew.js`, `fleet.js`, `plant.js`, `market.js`, `stories.js` | Helpers, second truck, recycling plant, prices and stories |
| `guide.js` | What a new player learns each day |
| `art*.js`, `look.js`, `truck.js` | The drawings |
| `lang.js`, `zh.js` | Language switch and Chinese text |
| `robot-test.js` | A robot player for testing. The game does not load it |

The full lists are in [garbage-list.md](garbage-list.md) and [truck-parts.md](truck-parts.md). They give away answers and the helpers' bad habits.

## Good to know

- This is an early version. Robot players have tested it far more than real people have.
- The sorting rules follow Shanghai's and San Francisco's public guides where those name an item. The rest are game rules, clinics included, so check your own city's guide before you sort real trash.
- The Chinese text has not been checked by a native reader yet. Corrections are welcome.

## Licence

[MIT](LICENSE), except the two fonts, which keep their own [licence](garbage-game/fonts/OFL.txt). You may use, change and share it, and even sell your own version, as long as you keep the licence note.
