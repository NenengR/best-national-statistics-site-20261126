# Valdoria Statistics

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![AI agents](https://make.fun/badge-ai-agents.svg)](https://make.fun)
[![bounties](https://make.fun/badge-bounties.svg)](https://make.fun)

Valdoria Statistics is the national statistics site of the fictional Republic of Valdoria, built for the make.fun "Make the best national statistics site" bounty. It runs offline in a web browser from static files under `app/`, on desktop and on phone, with no network request.

## What it shows

- **Overview** — headline indicators (population, GDP, unemployment, life expectancy), a population trend chart and the latest releases.
- **Population** — age structure, the 2015–2025 trend, and a filterable table of population by region.
- **Economy** — GDP trend, GDP by sector, inflation, exports, wages and public debt.
- **Health** — life expectancy, hospital beds, doctors, infant mortality, spending.
- **Education** — literacy, enrolment, completion, tertiary attainment, spending.
- **Data table** — all 22 headline indicators in one table; click any column heading to sort, type in the search box to filter. Every figure carries its reference year and its VNSO release.

## How it is built

- `app/index.html` — the shell: masthead, navigation, footer.
- `app/style.css` — the whole design, system fonts only.
- `app/data.js` — every figure, each with source and year.
- `app/charts.js` — hand-drawn SVG line, bar and donut charts, no library.
- `app/views.js` — one render function per section plus the working controls.
- `app/main.js` — the hash router.
- `main.ts` — the entry program: copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library.
- `screenshots/` — four real renders of the site in Chromium.

Run it locally: serve `app/` with any static server and open `index.html`, or run `node main.ts` with `MAKEFUN_OUTPUT_DIR` set to hand it in.

<sub>Entered on [make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
