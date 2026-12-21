# Cave Runner

**Cave Runner** is a fast, choice-based cave descent adventure for the browser. Choose tunnels, balance health and torch light, gather treasure, and see how deep you can go.

Built as a static web app (HTML/CSS/JS, no build step or backend).

## How to play

- Start a descent from the title screen.
- At each encounter, choose one of the available paths.
- Risky choices usually take you deeper but cost health, light, or gear.
- Safe choices preserve resources and help you survive longer.
- Reach **300 m** to complete the descent, or die and try to beat your record.
- Your best depth and treasure are saved in the browser.

## Run locally

Because this project uses ES modules, serve it over a local web server.

```bash
python3 -m http.server 8000
```

Open:

```text
http://localhost:8000
```

## Project structure

```text
.
├── index.html              # App shell
├── styles.css              # Theme and UI styles
├── src/
│   ├── main.js             # Entry point
│   ├── game.js             # Game state and flow
│   ├── ui.js               # Screen rendering
│   └── data/
│       └── encounters.js   # Encounters, choices, and outcomes
└── README.md
```

## Hosting

This repo is configured for GitHub Pages deployment via `.github/workflows/deploy.yml`.

Live URL:

```text
https://shubhamvijayjawalkar.github.io/JPGames.AI/
```
