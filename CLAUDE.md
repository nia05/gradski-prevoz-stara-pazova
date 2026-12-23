# Gradski prevoz Stara Pazova

UX portfolio MVP: a mobile-first web app with bus timetables for the municipality of Stara Pazova (8 lines). Angular 19 app in `gradski-prevoz-stara-pazova/`.

## Commands (inside `gradski-prevoz-stara-pazova/`)

- `npm start`: dev server at http://localhost:4200
- `npm run build`: production build
- `npm test`: unit tests

## Structure (`src/app/`)

- `core/`: app header, footer, direction switch
- `home-page/`: stepper (`line-select`, `bus-stop-search`, `step-header`), line network card, news card
- `departures-page/`: `bus-stop-card` and `departures-timetable`
- `line-network-page/`, `news/`: not built yet (empty pages)
- `timetable/`, `news/`: services that load `public/data/timetable.json` and `news.json`
- `shared/`: `constants/`, `models/`, `utils/`, `pipes/`. Feature folders hold only components and services.
- Styles: tokens in `src/styles/_tokens.scss`, mixins in `src/styles/_mixins.scss`, global classes in `src/styles.scss`.

## Language

- Code, data and docs: English. UI text: Serbian (Latin script).
- Stop and place names stay as in the source timetables, except the clearer UI names stored in the JSON.

## Screens

**Home (`/`)**: two-step stepper.
1. Pick a line.
2. Pick a direction ("Smer" + "Promeni", hidden for circular lines) and a stop (combobox search over the direction's `busStops`, matching name and description). Changing the direction or going back clears the stop. "Pokaži polaske" opens the departures screen.

Below it: line network card (links to `/mreza-linija/:lineId`) and news card (first item of `news.json`).

**Departures (`/polasci/:lineId/:direction/:busStopOrder`)**, e.g. `/polasci/2/prema-krnjesevcima/12`: `direction` is the direction's `slug`, `busStopOrder` the stop's `order`.
- Bus stop card: line, stop name, "place | direction" (no direction for circular lines), countdown ("12:45 Za 12 min", "Za 1 h 25 min", or "sutra 05:00" when nothing is left today; refreshed every 30 s), "Promeni smer" (goes to the stop's `opposite`, or home when `null`; hidden for circular lines) and "Stajalište na mapi".
- Timetable: tabs Radni dan / Subota / Nedelja, default today (Mon–Fri weekday, Sat, Sun; no holidays). Today: the list starts at the hour of the next departure, earlier hours are behind "Raniji polasci (N)" / "Sakrij ranije polaske", past minutes are muted, the next one is highlighted, and "Danas više nema polazaka." when nothing is left.

## Data

The JSON is the backend: the app only reads and shows it. Prefer adding a field to the JSON over computing it in code, and store every fact once (no duplicates).

`timetable.json`, fields the app uses:

```
lines[] → { number, title, subtitle?, isCircular,
  directions[] → { label, slug,
    busStops[] → { order, place, name, description?,
      opposite: { directionSlug, order } | null,
      departureHours: { weekday | saturday | sunday: [{ hour: "05", minutes: ["18", "58"] }] } } } }
```

- `busStops` has one entry per stop, with both road sides merged (their times combined, `order` of the first side).
- The rest of the file (`operator`, `notes`, `corrections`, `stops`, `schedule`) is the transcribed source data. Its notes explain it (road-side suffixes `- d` / `- l`, connected departures, `null` times).
- The JSON comes from `generate-timetable.mjs` (not in the repo yet, planned for `scripts/`). The UI fields above were added after generation, so the generator must produce them too. Don't hand-edit times.

`news.json`: articles ordered newest first.

## Code rules

- MVP: the simplest code that works. No abstractions or helpers "for later", no clever tricks, no unused code, no comments.
- Angular: standalone components, signals, `@if` / `@for`. Signals only for values that change and that something depends on. No function calls in templates.
- Class order: `inject()` fields, constructor, signals and computeds, public methods, private methods. File order: exports first, private helpers at the bottom; `export` only what another file uses.
- Formatting: each callback on its own line with typed parameters; functions with 2+ parameters get one parameter per line; a multi-line `computed` puts `() =>` on its own line; no trailing commas there.
- Names say what things are (`selectedLine`, `isCircularLine`); booleans start with `is` / `has` / `can`; methods start with a verb.
- No magic strings: route paths, route params, keys and icons (`ICONS`) live in constants. Static UI text stays in templates.
- SCSS: BEM, one block per component, nested with `&`; states as `is-*`; no `:host` styling; values from tokens; shared groups as mixins.
- Semantic HTML; every `img` has a Serbian `alt`; visible focus; touch targets ≥ 44 px.

## Design

Figma is the only source of design; the code matches it exactly, including component states. Don't design anywhere else. The Figma link isn't stored here: ask for it. If code and Figma disagree, ask.

## When unclear

Ask before writing code.

## Deployment

GitHub Pages (planned), with the right `--base-href`.
