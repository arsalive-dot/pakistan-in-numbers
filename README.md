# Pakistan in Numbers — National Statistics Atlas

[![Competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/arsalive-dot/pakistan-in-numbers/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/arsalive-dot/pakistan-in-numbers/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

An original national statistics site for Pakistan: population, economy, health, education, digital life and the provinces — every figure with its source and year, in a fast static site that works on a desktop and on a phone with no network requests at all.

## The site

- **Overview** (`app/index.html`) — the country at a glance: six key indicators and a switchable chart (population, GDP growth, inflation).
- **Population** — seven censuses from 1951 to 2023, age structure, and a sortable table of the largest cities.
- **Economy** — GDP total and per person, growth and inflation charts, sector shares, and a sortable trade and remittances table (FY2019–FY2024).
- **People** — tabbed health, education, digital life and environment panels.
- **Regions** — population by province, clickable province cards with a detail panel, and a sortable regional table.
- **Sources** — every publication behind every figure, plus methods, rounding rules and what the atlas does not yet cover.

Every control works: the chart switchers, the tabs, the province explorer and the sortable tables. Charts are hand-drawn SVG from the site's own data file — no chart library, no framework, no fonts or images fetched from anywhere.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

## Hand it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the kit's vendored `buildDossier`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Figures

Population and census data: Pakistan Bureau of Statistics (2023 Census). Economy: World Bank, State Bank of Pakistan, IMF. Health and education: World Bank, UNDP, UNICEF, WHO, PSLM. Full sourcing on the site's Sources page.

## License

MIT — see [LICENSE](LICENSE).
