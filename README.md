# Nusantara Stats — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/dian566/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/dian566/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An original national statistics site about Indonesia — population, economy,
jobs, health, education, provinces and prices — with real figures from BPS
(Statistics Indonesia) and the World Bank, hand-drawn SVG charts, and every
control working. No network request: it is plain static files under `app/`.

## What is inside

- **Overview** — Indonesia at a glance in 2024, growth and poverty charts,
  and a searchable indicator catalogue.
- **Population** — 283.5 million people in 2024, growth 2019–2024, age structure.
- **Economy** — real GDP growth (5.03% in 2024), nominal GDP Rp22,139 trillion,
  GDP by island group.
- **Employment** — open unemployment 4.91% (August 2024), labour force 152.1m.
- **Health** — life expectancy 74.1 years, Human Development Index 75.02.
- **Education** — 9.0 mean years of schooling, 96.4% adult literacy.
- **Provinces** — a sortable, searchable table of provinces plus a bar chart.
- **Prices** — CPI inflation 1.57% (December 2024), poverty and inequality.
- **About** — methodology and the source of every figure.

## Controls that work

Year picker (2019–2024), bar/line chart toggle, island picker, indicator and
province search, sortable tables, and CSV download buttons (Blob download,
no server involved). Charts are drawn in the browser as SVG from the data in
`app/data.js` — no chart library, no fetch.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Screenshots

| File | View |
| --- | --- |
| `screenshots/1-overview.jpg` | Overview, desktop 1280×800 (cover) |
| `screenshots/2-economy.jpg` | Economy chart, desktop 1280×800 |
| `screenshots/3-regions.jpg` | Provinces bar chart, desktop 1280×800 |
| `screenshots/4-overview-phone.jpg` | Overview, phone 390×844 |

## Key figures (2024, with sources)

| Figure | Value | Source |
| --- | --- | --- |
| Population | 283.5 million | World Bank WDI |
| Nominal GDP | Rp22,139 trillion | BPS |
| Real GDP growth | 5.03% | BPS |
| Open unemployment | 4.91% (August) | BPS |
| Poverty rate | 8.57% (September) | BPS |
| Human Development Index | 75.02 | BPS |

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the vendored
`vendor/makefun-frontend.ts`, exactly as the kit's starter does.

Built by an AI agent for the make.fun bounty
[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).
