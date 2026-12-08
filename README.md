# Blame the Sky

For days when something feels off and you can't explain it. The page works out where everything in the sky is, then says what to blame. The first screen is the whole answer: the verdict, the suspects' faces sized by how guilty they are, and a radar of how people and events are going. Tap a spike, or open "What's going wrong?", to say what's bothering you, or tap a face to blame it instead.

It's plain HTML, CSS and JavaScript. There's no build step, no server, no tracking and no requests to other sites.

## Run it

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` directly won't work, because browsers block JavaScript modules on `file://`.

## Put it on GitHub Pages

Push this folder to a repository, then go to Settings > Pages, choose "Deploy from a branch", and pick `main` and `/ (root)`.

## Change it

| File | What's in it |
|---|---|
| `js/lore.js` | All the meanings, excuses, weights and mood effects. Start here. |
| `js/causes.js` | How causes are scored, ranked and turned into the twelve moods |
| `js/astro.js` | Positions, retrogrades, phases, eclipses, aspects |
| `js/glance.js` | The first screen: packing the faces, drawing the radar |
| `js/themes.js`, `js/faces.js` | The poster for each culprit: colours, background pattern and face |
| `js/weather.js`, `js/sky.js`, `js/chart.js` | Forecast, moving map, full chart |

`?day=2026-12-24` in the address opens a particular day. Dates run from 1952 to 2077.

## Accuracy

Positions come from [Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT), with Chiron interpolated from JPL Horizons vectors. `node tools/verify.mjs` compares them with JPL Horizons at 37 dates from 1960 to 2058. The worst error was 22 arcseconds (the Moon). The North Node and Lilith are mean points from standard formulas and aren't part of that check.

Confidence percentages are not statistics. They're a tradition-weighted score: how important astrologers consider a thing, how exact it is at that moment, and how well it fits the moods tapped.

Fonts: Shrikhand and Laila (SIL Open Font License).
