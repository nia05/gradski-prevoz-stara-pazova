# Gradski prevoz Stara Pazova

A mobile-first web app for checking bus timetables in the municipality of Stara Pazova, Serbia. This is a UX portfolio project.

The official timetables are published as scanned PDF tables, one file per line. They are hard to read on a phone and give no quick answer to the question riders actually have: *when is the next bus from my stop?* This app turns them into a fast, readable mobile experience.

## Features

- **Lines and timetables**: browse all 8 lines by direction and day type (weekday, Saturday and Sunday).
- **Next departure**: pick a stop and see the next buses from every line that serves it.

The interface is in Serbian (Latin script).

## Lines

| # | Line | Type |
|---|------|------|
| 1 | Stara Pazova - Nova Pazova (airport) | suburban |
| 2 | Stara Pazova - Vojka - Krnješevci | suburban |
| 3 | Stara Pazova - Golubinci | suburban |
| 4 | Stara Pazova - Stari Banovci - Belegiš - Surduk | suburban |
| 5 | Stara Pazova - Nova Pazova - Stari Banovci - Novi Banovci | suburban |
| 6 | Stara Pazova city line | city |
| 7 | Nova Pazova city line | city |
| 8 | Surduk - Belegiš - Stari Banovci - Novi Banovci | suburban |

## Data

Timetables were transcribed from the PDFs published on the website of the Municipality of Stara Pazova (operator: ASP Strela-Obrenovac DOO). They are stored in [`public/data/timetable.json`](gradski-prevoz-stara-pazova/public/data/timetable.json). Obvious typos in the source tables were corrected; every correction is listed in the `corrections` field of that file.

This is an unofficial project. Always check the official timetable for the latest information.

## Tech stack

- Angular 19 (standalone components, signals)
- SCSS with CSS custom properties
- Design in Figma
- Hosting: GitHub Pages

## Running locally

Requires Node.js 18.19+ (developed on 22).

```bash
cd gradski-prevoz-stara-pazova
npm install
npm start
```

Then open http://localhost:4200.
