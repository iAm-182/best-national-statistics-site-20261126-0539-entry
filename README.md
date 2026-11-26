# NusaStat — Indonesia in numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/iAm-182/best-national-statistics-site-20261126-0539-entry/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/iAm-182/best-national-statistics-site-20261126-0539-entry/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A complete, original national statistics site for Indonesia, built for the [best national statistics site bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539) on make.fun. Population, economy, jobs, health and education — every figure a real published figure with its source and year shown on the page.

## What it covers

- **Overview** — six headline indicators (population, GDP, growth, poverty, unemployment, HDI), a 2015–2024 growth chart, topics and a latest-releases timeline, with a live search across the indicators.
- **Population** — population 2015–2024, age structure, and all 38 provinces from the 2020 Census in a searchable, sortable table.
- **Economy** — a year selector (2015–2024) that re-reads growth, inflation, GDP and poverty for the chosen year, plus growth, inflation and GDP-by-sector charts and trade figures.
- **Jobs** — unemployment 2015–2024, labour force, participation and youth unemployment.
- **Health** — life expectancy, Human Development Index 2015–2024, and poverty.
- **Education** — literacy, years of schooling, and the PISA 2022 reading gap.
- **Sources & methods** — every source in one place, and how to read figures that differ between publishers (BPS vs World Bank population and Gini).

## Sources

BPS (Statistics Indonesia), World Bank World Development Indicators, OECD PISA 2022, Bank Indonesia. Every figure on the site prints its source and year beneath it.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Plain static files under `app/` — no build step, no network request, no libraries. Charts are hand-drawn SVG from the data in `app/data.js`.

## Screenshots

- `1-overview.jpg` — overview, desktop
- `2-economy.jpg` — economy page with the year selector, desktop
- `3-population.jpg` — population page, desktop
- `4-overview-phone.jpg` — overview, phone
