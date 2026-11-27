# NationLens — Country Statistics Explorer

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ShiXin0527/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ShiXin0527/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Entry for make.fun's **"Make the best national statistics site"** bounty
(`best-national-statistics-site-20261126-0539`, $50).

An original, fully offline statistics explorer for eight countries (China, United
States, India, Japan, Germany, Brazil, United Kingdom, France) with approximate
2024 figures compiled from World Bank WDI 2024 and UN World Population Prospects
2024, each figure labelled with its source and year.

## What it does

- **Overview** (`#/`): headline indicators, GDP bar chart, searchable country grid.
- **Country pages** (`#/country/<code>`): 8 key indicators, 2019–2024 population
  line chart, and a table comparing the country against the highest/lowest of the 8.
- **Rankings** (`#/rankings`): sortable, filterable table for every indicator.
- **Compare** (`#/compare`): pick 2–3 countries and any indicator, bar chart plus
  a full side-by-side table.
- **Sources** (`#/about`): sources, methods and what the site does not claim.

Every control works: search, filter, sort direction, compare checkboxes and
indicator picker, month-free navigation. No network request, no account, no
tracking; works on desktop and phone.

## Run it

```sh
node serve.ts          # serves app/ at http://localhost:8080
```

or serve `app/` with any static server and open `index.html`.

## Layout

- `main.ts` — entry program: copies `app/` + `screenshots/` to `/output` and
  writes `dossier.json` (Node 22).
- `app/index.html`, `app/style.css` — page shell and style.
- `app/data.js` — country figures, indicators, sources.
- `app/charts.js` — canvas bar/line charts (no libraries).
- `app/main.js` — hash router and all views.
- `screenshots/` — 4 real renders of the site (desktop overview, country page,
  compare page, phone overview).
- `vendor/makefun-frontend.ts` — kit copy, unchanged.

## License

MIT — see `LICENSE`.
