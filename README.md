# NusaData — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/sitopberkah-blip/national-statistics-mf-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/sitopberkah-blip/national-statistics-mf-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia: population, the economy, prices, work and poverty, with real figures and every figure's source and year.

## What it shows

- **Overview** — eight headline indicators (population 284.7m, GDP Rp 22,139 trillion, growth 5.03%, inflation 2.86%, unemployment 4.76%, poverty 8.47%, trade surplus US$31.0bn) and an indicator switcher that redraws the main chart.
- **Economy** — GDP growth 2019–2024 (line or bars), quarterly growth in 2025, GDP at current prices, trade in 2024 and the export mix.
- **Population** — age structure, population by island group, and a sortable, searchable table of the ten most populous provinces.
- **Prices** — monthly inflation March–October 2025 and what drove it in October 2025.
- **People** — the poverty trend 2014–2025, urban/rural poverty and the labour market.
- **Sources** — where every number comes from, and the notes on figures that differ between sources.

## Data

All figures were checked against published releases: Statistics Indonesia (BPS) for GDP, growth, inflation, unemployment, poverty and trade; BPS SUPAS 2025 for population; BPS Susenas for the poverty series; Bank Indonesia for the inflation target; UN World Population Prospects 2024 for age structure; CEPII BACI for export shares; civil registration for island shares. Data as published to November 2025.

## Run it

The site is static files under `app/` with no build step and no network requests. Serve it and open http://localhost:8080:

```
node serve.ts
```

Or hand it in as the competition's program does:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see LICENSE.
