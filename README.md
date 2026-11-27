# NationStat — National statistics, explored

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/zhongjunq/best-national-statistics-site-bot/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/zhongjunq/best-national-statistics-site-bot/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

An offline national statistics site: population, GDP, GDP per person, life
expectancy and annual growth for twelve countries, 2019–2023 — every figure
from the World Bank's World Development Indicators, cited with its source
and year on every page.

## What it does

- **Overview** (`#/`): headline numbers for the whole set, then a searchable,
  filterable, sortable grid of country cards, each linking to its detail page.
- **Trends** (`#/trends`): pick a country and an indicator for a 2019–2023
  line chart, with a bar chart ranking all twelve countries in a chosen year.
- **Compare countries** (`#/compare`): one sortable table for all twelve
  countries on all five indicators, plus a head-to-head picker (up to four
  countries, indicator by indicator, with bars against the best pick).
- **Country pages** (`#/country/USA` …): rank badges, key facts, a small chart
  per indicator, a full year-by-year table, and the closest economies by GDP.
- **Sources & methods** (`#/about`): the dataset, the WDI indicator codes,
  the download date, rounding rules and limits — no figure is estimated.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

No build step, no network request, no external library: plain static files
under `app/`, hand-drawn canvas charts, system fonts only. Works on desktop
and on a phone.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts`.

## Data

World Bank, World Development Indicators (api.worldbank.org), downloaded
28 November 2026. Indicators: population SP.POP.TOTL, GDP (current US$)
NY.GDP.MKTP.CD, GDP per capita NY.GDP.PCAP.CD, life expectancy at birth
SP.DYN.LE00.IN, GDP growth (annual %) NY.GDP.MKTP.KD.ZG. Years 2019–2023,
twelve countries, no gaps.

## License

MIT — see `LICENSE`.
