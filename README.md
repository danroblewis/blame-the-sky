# Blame the Sky

[![The page on a very bad day: "Blame the eclipse", with a blood-red Moon, planets sized by guilt and a radar of moods](share-bad-day.jpg)](https://danroblewis.github.io/blame-the-sky/)

**[Open it](https://danroblewis.github.io/blame-the-sky/)**

For days when something feels off and you can't explain it. The page works out where everything in the sky is, then says what to blame. The first screen is the whole answer: the verdict, the suspects sized by how guilty they are, and a radar of how people and events are going. Tap a spike, or open "What's going wrong?", to say what's bothering you, or tap a suspect to blame it instead.

Tell it your sign and the reading becomes yours: things happening in your sign, or at a tense angle to it, look guiltier, and a line says which part of your life they land on. Or pick two troubles and let it guess your sign. It runs the day for all twelve and chooses the one that should be having yours.

The line under the verdict says what the day is still good for, and opens a planner. Tap what you've got coming up and each thing goes on the best day left in the next five weeks. If that day doesn't work, say so and only that one moves. The plan stays in your browser.

It's plain HTML, CSS and JavaScript. There's no build step, no server, no tracking and no requests to other sites.

## Run it

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` directly won't work, because browsers block JavaScript modules on `file://`.

## Put it on GitHub Pages

Push this folder to a repository, then go to Settings > Pages, choose "Deploy from a branch", and pick `main` and `/ (root)`.

## Put it on an iPhone home screen

Open the published page in Safari, tap Share, then "Add to Home Screen". It opens full screen and works without a signal (`manifest.webmanifest`, `sw.js`).

## Change it

| File | What's in it |
|---|---|
| `js/lang/` | Every word on the page, one file per language. `en.js` is the original. |
| `js/lore.js` | Weights, colours, mood effects, and what each house does (`HOUSES`) |
| `js/causes.js` | How causes are scored, ranked and turned into the twelve moods |
| `js/astro.js` | Positions, retrogrades, phases, eclipses, aspects |
| `js/glance.js` | The first screen: packing the faces, drawing the radar |
| `js/themes.js`, `js/faces.js` | The poster for each culprit: colours, background pattern and face |
| `js/weather.js`, `js/calendar.js` | The weather ahead: day scores, the stacked chart, the calendar |
| `js/plan.js`, `js/planner.js` | The planner: what suits each kind of thing (`KINDS`), placing it, and the screen itself |
| `js/sky.js`, `js/chart.js` | Moving map, full chart |

`?day=2026-12-24` in the address opens a particular day. Dates run from 1952 to 2077.

## Languages

English, Spanish and Brazilian Portuguese. The page uses the first of those in the browser's list of languages, or English if there isn't one. The links in the footer override that and are remembered, and `?lang=es` in the address overrides both.

To add one, copy `js/lang/es.js`, translate it, then add it to `js/i18n.js`, the language script and footer in `index.html`, and the list in `sw.js`.

## Accuracy

Positions come from [Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT), with Chiron interpolated from JPL Horizons vectors. `node tools/verify.mjs` compares them with JPL Horizons at 37 dates from 1960 to 2058. The worst error was 22 arcseconds (the Moon). The North Node and Lilith are mean points from standard formulas and aren't part of that check.

How guilty something looks (its size, its place on the ladder, "prime suspect") is not a statistic. It's a tradition-weighted score: how important astrologers consider a thing, how exact it is at that moment, and how well it fits the moods tapped.

## Pictures

The planet photos in `img/` are public-domain NASA images from Wikimedia Commons, cropped and shaded: [Sun](https://commons.wikimedia.org/wiki/File:The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg) (NASA/SDO), [Moon](https://commons.wikimedia.org/wiki/File:Moon_nearside_LRO.jpg) (NASA/GSFC/Arizona State University), [Mercury](https://commons.wikimedia.org/wiki/File:Mercury_in_true_color.jpg) (NASA/JHUAPL/ASU/Carnegie Institution of Washington), [Venus](https://commons.wikimedia.org/wiki/File:PIA23791-Venus-RealAndEnhancedContrastViews-20200608_(cropped2).jpg) (NASA/JPL-Caltech), [Earth](https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg) (NASA/Apollo 17), [Mars](https://commons.wikimedia.org/wiki/File:Mars_Valles_Marineris.jpeg) (NASA/USGS), [Jupiter](https://commons.wikimedia.org/wiki/File:Jupiter_and_its_shrunken_Great_Red_Spot.jpg) (NASA, ESA, A. Simon), [Saturn](https://commons.wikimedia.org/wiki/File:Saturn_during_Equinox.jpg) (NASA/JPL/Space Science Institute), [Uranus](https://commons.wikimedia.org/wiki/File:Uranus2.jpg) (NASA/JPL-Caltech), [Neptune](https://commons.wikimedia.org/wiki/File:Neptune_Full.jpg) (NASA) and [Pluto](https://commons.wikimedia.org/wiki/File:Pluto_in_True_Color_-_High-Res.jpg) (NASA/JHUAPL/SwRI/Alex Parker). The lunar eclipse is the Moon photo, tinted. The solar eclipse, the star trails and Chiron are drawn; nobody has photographed Chiron up close.

Fonts: Shrikhand and Laila (SIL Open Font License). Laila's acute and grave letters come swapped, so the copies here have them swapped back.
