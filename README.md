# The World Today — 4 December 2026

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/kaamuhdi/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/kaamuhdi/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

One image summing up the world's news of **Friday 4 December 2026**,
drawn as a newspaper front page:

- **Main story — Kim heads home:** North Korea's leader crosses the border
  at dawn on Friday, ending his first state visit to China after summit
  talks with Xi Jinping in Beijing.
- **Record El Niño to peak in December:** the strongest El Niño since
  records began in 1950, the UN weather agency warns; Pacific seas are
  running 3.7°C above normal.
- **Supreme Court weighs Hasan appeal:** justices weigh a last appeal
  against the firing-squad execution of Fort Hood gunman Nidal Hasan,
  set for Saturday — the first US military execution since 1961.
- **Also today:** Nepal toll 5,366 as 3,915 missing declared dead; India
  passes women's quota bills 177–65; Gaza force: 500 troops within
  60 days; Turkey: 5.5 quake felt in Ankara.

The image (`entry.png`, 1024×1024, under 1 MiB) was composed in this
session from verified news reports of the day: a photorealistic hero
photo of the armoured train at dawn, generated for this entry, with the
front-page text set in PIL — no stock photos, no copied artwork.
`main.ts` simply copies it to `/output/entry.png`; it uses no network
and writes identical bytes on every run.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# -> out/entry.png
```
