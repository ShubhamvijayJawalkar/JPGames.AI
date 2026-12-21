# Planet Lab

**Planet Lab** is a small browser science game. Each planet has a different science challenge. Pick 3 parts, run the test, and see whether your build survives — then learn why.

Built as a simple static web app (HTML/CSS/JS, no build step).

## How to play

1. Read the planet rule and hint.
2. Pick **3 parts** for your bot.
3. **Run the test** and watch the simulation.
4. See what passed/failed and read the science note.
5. Try all 6 planets and check your final score.

## Run locally

Because the game uses ES modules, serve it over a local web server (opening `index.html` directly may be blocked by browser module rules).

From the project folder:

```bash
python3 -m http.server 8000
```

Then open:

- http://localhost:8000

### Other options

- VS Code / Codespaces: use the **Live Server** extension (or any static server).
- Node: `npx serve .`

## Project structure

```text
.
├── index.html        # App shell
├── styles.css        # Styles
├── src/
│   ├── main.js       # Entry point
│   ├── game.js       # Game state & flow
│   ├── ui.js         # Rendering
│   ├── rules.js      # Scoring & science evaluation
│   └── data/
│       ├── planets.js
│       └── parts.js
└── README.md
```

## Game content (MVP)

- **6 planets:** Dusty Low-G, Acid Rain Basin, Scorch Dunes, Deep Current, Thin Air Peak, Predator Plains
- **10 parts:** Heavy Boots, Wings, Shell Armor, Heat Shield, Cooling Fins, Gills Filter, Oxygen Tank, Solar Panel, Grip Pads, Camo Skin
- **Scoring:** 3 checks per planet (3 stars max per planet, 18 total)

## Notes

- The simulation is rule-based (deterministic) for clarity and fairness.
- No backend, no dependencies, no build step.
