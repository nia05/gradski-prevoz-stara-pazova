# Gradski prevoz Stara Pazova

UX portfolio project: a mobile-first web app showing public bus timetables for the municipality of Stara Pazova (8 lines). 

## Repository layout

- `gradski-prevoz-stara-pazova/`: the Angular 19 app (run all npm/ng commands from here)
  - `public/data/timetable.json`: all timetable data, served at `/data/timetable.json`
  - `public/icons/`: SVG icons exported from Figma
  - `src/app/`: application code
    - `icons.ts`: icon paths with alt texts
    - `app.component.*`: app shell (`<app-header>`, `<router-outlet>`, `<app-footer>`), shared by all pages
    - `app-header/`, `app-footer/`: app header (bus icon, app name) and footer; their shared navy bar style is the global `.app-bar` class in `src/styles.scss`
    - `home-page/`: home page (stepper + info cards)
      - `line-network-card/`, `notices-card/`: the "Mreža linija" and "Obaveštenja o prevozu" cards; their shared card look is the global `.info-card` class in `src/styles.scss`
      - `stepper/`: the two-step stepper (line, then direction and stop); `step-header/` is the step title + progress bar; `bus-stop-search/` is the bus stop field with suggestions (combobox)
    - `departures-page/`: departures screen at `/polasci/:lineId/:direction/:busStopOrder`; `bus-stop-card/` (stop, next departure, actions) and `departures-timetable/` (day tabs + departures by hour)
    - `core/direction-switch/`: "Smer" + "Promeni" block of the stepper
    - `timetable/`: `TimetableService` (loads `timetable.json`)
- `CLAUDE.md`, `README.md`: at the repository root

## Commands (inside `gradski-prevoz-stara-pazova/`)

- `npm start`: dev server at http://localhost:4200
- `npm run build`: production build
- `npm test`: unit tests (Karma + Jasmine)

## Language rules

- **Code, data, comments, commit messages and docs: English.**
- **UI text the user sees: Serbian (Latin script).** Example: "Sledeći polazak", "Radni dan", "Subota", "Nedelja i praznici".
- Proper names (stop names, places, operator) stay as in the source timetables. Changes in the UI only: the road-side suffix `- d` / `- l` is hidden ("Kuća fudbala - d" is shown as "Kuća fudbala"), and abbreviated stop names get clearer display names (see "UI data in the JSON").

## Screens (from Figma)

| Screen | Route | Status |
|---|---|---|
| Home page with stepper | `/` | built |
| Departures from a stop | `/polasci/:lineId/:direction/:busStopOrder` | built |
| Line network (map per line) | – | not built |
| Transport notices | – | not built |

### Home page stepper (2 steps)

1. **Izaberi liniju**: list of the 8 lines (coloured number badge, title, optional subtitle). Tapping a line goes to step 2.
2. **Smer i stajalište**:
   - Back button returns to step 1 and clears the stop.
   - Direction switch with two options (e.g. "Prema Novoj Pazovi" / "Prema Staroj Pazovi"). It is a radio group (`fieldset` + hidden radio inputs) styled as a segmented switch. Hidden for circular lines 6 and 7, which have one direction; for them the step title is "Stajalište" instead of "Smer i stajalište".
   - Stop search field: typing shows matching stops of the selected line and direction; picking one fills the field. It is an ARIA combobox (listbox of options): arrow keys move through suggestions, Enter picks, Escape closes the list. Only stops from `timetable.json` are accepted: a stop is picked from the list, or by typing its exact name (UI name or timetable name) when that name is unique in the direction. Text that matches no stop is an error: red field border (`--color-error`) and the message "Ne postoji stajalište sa tim nazivom." under the field (`role="alert"`, linked with `aria-describedby`), plus `aria-invalid`. This error state is not in Figma yet. Changing the direction clears the stop.
   - "Prikaži polaske" is disabled until a stop is picked. Then it opens `/polasci/:lineId/:direction/:busStopOrder`, e.g. `/polasci/2/prema-krnjesevcima/12`:
     - `lineId`: line number.
     - `direction`: the direction's `slug` from `timetable.json` ("Prema Krnješevcima" → `prema-krnjesevcima`); `kruzna` for circular lines.
     - `busStopOrder`: the stop's `order` in that direction in `timetable.json` (unique, unlike names: "Centar" is in both Vojka and Krnješevci). When both road sides are one option, the first one's order is used.
- Progress: "Korak X od 2" plus two bars under the title.
- Below the stepper: cards "Mreža linija" and "Obaveštenja o prevozu". They have no links yet; their screens are not built.

### Departures screen

- "Nazad" link goes to the home page.
- Bus stop card: line badge + title, stop name (h2), "place | direction" (place only for circular lines), countdown box, then two buttons: "Promeni smer" (hidden for circular lines; opens the same stop in the other direction, or the home page when that direction has no stop with the same place + name) and "Stajalište na mapi" (link to `/mreza-linija/:lineId`).
- Countdown: the first departure today later than the current time (refreshed every 30 s), shown as "12:45  Za 12 min" ("Za 1 h 25 min" from one hour on). When there is none today: "sutra  05:00" with the first departure of the next day.
- Departures of a stop include both road sides of the stop (same `place` + name without suffix).
- Timetable: day tabs Radni dan / Subota / Nedelja (buttons with `aria-pressed`), default is today. For today, the list starts at the hour of the next departure; departures in earlier hours are hidden behind the toggle "Raniji polasci (N)" (expanded: "Sakrij ranije polaske"). Past minutes are muted and the next departure is highlighted; when none are left, "Danas više nema polazaka." Other days show all departures. Rows are grouped by hour; each row shows the minutes.

### Stop options in the search

- One option per entry in the direction's `busStops` (both road sides of a stop are already one entry).
- Each suggestion shows the stop name on the left and its place on the right (smaller text), plus the optional description. The picked stop shows the same way inside the field. Search matches name and description.

### UI data in the JSON

The app reads only the UI fields of `timetable.json` and does no data processing: everything it shows is written in the JSON.

- Line: `title`, optional `subtitle` (Serbian).
- Direction: `label` ("Prema Krnješevcima", `Kružna` for circular lines) and URL `slug`. Circular lines have one direction.
- Direction `busStops[]`: `{ order, place, name, description?, departureTimes: { weekday[], saturday[], sunday[] } }`. One entry per `place` + name without road-side suffix (both road sides merged); `name` is the clear UI name ("Stara Pazova AS" → "Autobuska stanica"); `departureTimes` are the sorted, unique times of both road sides; `order` is the first road side's `order` in `stops[]`.
- Prefer adding fields to the JSON over computing them in code (MVP).

Line colours are CSS variables `--color-line-1` … `--color-line-8` in `src/styles/_tokens.scss`.

### Day type

The user chooses the day type. Default is based on the calendar (Mon–Fri `weekday`, Sat `saturday`, Sun `sunday`). There is no holiday list in code.

## Data: `timetable.json`

```
operator, dayTypes, notes[], corrections[],
lines[] → { number, title, subtitle?, name, type ("city" | "suburban"), registrationDate, decisionNumber, note?,
  directions[] → { code ("A" | "B" | "circular"), label, slug, busStops[], from, to,
    stops[] → { order, place, name, km },
    schedule: { weekday[], saturday[], sunday[] } → departures:
      { number, vehicleCode, departure, arrival, from, to, note?, times[] } } }
```

- `times[i]` belongs to `stops[i]`; `null` means the bus does not serve that stop on that departure.
- Times are `"HH:MM"` strings, all within one day (no runs past midnight).
- Lines 6 and 7 are circular (one direction, code `"circular"`).
- Line 6: the first departure of each day starts at `Stara Pazova AS`; all others start at `Železnička stanica St. Pazova`.
- Connected departures: some buses finish one line and then keep driving as another line, so passengers can stay on board. Example (weekday): the 04:05 Line 4 bus from Stara Pazova reaches Surduk at 04:45 and continues as Line 8 at 04:50. In the evening, the 21:30 Line 8 bus reaches Novi Banovci at 22:05 and continues as Line 5 back to Stara Pazova. Only these departures have a `note` field, which describes the connection.
- Stop suffixes `- d` / `- l` mean the right / left side of the road. The same stop name can appear in several lines and directions. Match stops by `place` + `name`.
- `corrections[]` lists typos in the source PDFs that were fixed during transcription.
- The JSON is generated by `generate-timetable.mjs` (transcribed tables plus validation). That script is not in the repo yet; it is planned for `scripts/`. Do not hand-edit times in the JSON without updating the generator. The UI fields (`title`, `subtitle`, `label`, `slug`, `busStops`) were added to the JSON after generation; the generator must produce them too.

## Tech and conventions

- Angular 19, standalone components, signals, built-in control flow (`@if`, `@for`).
- Styling: plain SCSS with CSS custom properties (design tokens for colours, spacing, radius, shadow, typography, sizes) in `src/styles/_tokens.scss`, loaded by `src/styles.scss` (global base styles). They mirror the Figma variables under English names (e.g. Figma `boja/tamnoplava` → `--color-navy`). No UI library, no Tailwind.
- CSS classes follow BEM (`block__element--modifier`), one block per component (e.g. `step-panel`, `bus-stop-search`). In SCSS, write each block once and nest its elements and modifiers with `&`: `.step-panel { &__line-list { … } &--modifier { … } }`, never as separate flat rules. Don't style `:host`: the template's root element carries the block class (e.g. `<div class="home-page">`). States use `is-*` classes (`is-highlighted`, `is-invalid`). Global reusable classes (`.app-bar`, `.field-label`, `.visually-hidden`) live in `src/styles.scss`.
- Font: Source Sans 3 (Google Fonts, linked in `src/index.html`).
- Mobile first: design for ~360–430 px width, then scale up.
- Accessibility: visible focus, sufficient contrast, touch targets ≥ 44 px.
- Semantic HTML, always: pick the element that means what the content is (`header`, `main`, `footer`, `section` with a heading, `h1`–`h6` in order, `ul`/`ol` for lists, `button` for actions, `a` for navigation, `label` for every field, `fieldset`/`legend` for groups). Use `div` for layout boxes and `span` only for inline text. Prefer a native element over ARIA roles.
- Every `<img>` has a descriptive `alt` text in Serbian, never `alt=""`. For an icon-only button, the icon's `alt` is the button's name (no separate `aria-label`).

## When something is unclear

Always ask. If a requirement, design detail, data question or naming choice is unclear or could be read in more than one way, ask before writing code. Do not guess or fill gaps with assumptions.

## Code principles

- **Keep it simple.** Write the simplest code that solves the current need. No overengineering: no abstractions, generic helpers, layers or configuration "for later". Add them only when there is a real, present reason.
- **No unused code.** Don't add properties, methods, variables, inputs, imports, CSS classes, files or parameters that nothing uses. Every piece of code must be used somewhere. When a change makes something unused, delete it in the same change. No commented-out code.
- **DRY (Don't Repeat Yourself).** Don't duplicate logic, markup or styles. When the same thing appears a second time, extract it into a shared function, component or CSS variable. Don't abstract code that only looks similar but means something different.
  - SCSS: when the same group of declarations appears in more than one place, extract it: a `@mixin` in a shared partial under `src/styles/` (e.g. `src/styles/_mixins.scss`, used with `@use`) when components need it, or a global class in `src/styles.scss` when it is a reusable look applied in templates (like `.app-bar`). Single values go into tokens in `src/styles/_tokens.scss`.
- **No magic strings.** A string literal that code compares against, routes to or relies on (route paths, codes such as direction codes, route parameter names, file paths, storage keys) lives in one named constant, type or enum, and every use refers to that name. Never repeat such a literal or leave its meaning unexplained. Icon paths and their alt texts live in `src/app/icons.ts` (`ICONS`). UI text passed as a value (component inputs, data that belongs together such as a step number and its title) lives in a named constant. Static UI text (labels, headings, button text, placeholders) and element ids that only the template uses (`id`, `for`, `aria-controls`) are written directly in the template.
- **Readability first.** Code should read top to bottom without needing comments to explain it. Do not write comments in code (no `//`, no `/** */`); make the names say it instead. Prefer small, focused functions and components and plain control flow over clever one-liners.
- **Descriptive names.** Every name (property, method, variable, component, file) must say what it is or does, so its purpose is clear without reading the implementation.
  - Good: `selectedLine`, `nextDepartureFromStop()`, `departuresForDayType`, `isCircularLine`
  - Bad: `data`, `item`, `val`, `handle()`, `process()`, `x`, `tmp`, `flag`
  - Booleans start with `is`, `has` or `can` (`isPastDeparture`, `hasConnection`).
  - Methods start with a verb (`loadTimetable()`, `selectDirection()`).
  - No abbreviations except well-known ones (`id`, `url`).

## Design

All design lives in Figma: screens, components, states and visual style. Figma is the single source of truth, and the code follows it.

- Do not create designs anywhere else (no mockups, canvases or prototypes outside Figma). Design work is done in Figma.
- The Figma link is intentionally not stored in this file. Ask the user for it before building or changing a screen.
- If the code and Figma disagree, ask which one is correct instead of guessing.

## Deployment

GitHub Pages (planned). Build with the correct `--base-href` for the repository name.
