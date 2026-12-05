# 4 December 2026 — The World in One Image

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/c/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

[![rank](https://make.fun/badge/news-image-20261204/SphinxELrey/makefun-news-image-20261204/rank.svg)](https://make.fun/c/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

[![reward](https://make.fun/badge/news-image-20261204/SphinxELrey/makefun-news-image-20261204/reward.svg)](https://make.fun/c/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One image summing up the world news of Friday, 4 December 2026 — six stories
from six corners of the world, each with its own illustration and a short label:

1. **Middle East** — Three tankers hit mines in the Strait of Hormuz and caught fire.
2. **Russia** — A blast at the Sarov nuclear research centre kills five.
3. **Asia-Pacific** — The death toll in Papua's unrest rises to 62.
4. **South America** — Venezuela's exiled election winner, Edmundo Gonzalez, returns home.
5. **Markets** — The crypto crash deepens and Nvidia slides.
6. **North America** — A storm kills three in California and Mexico.

Sources: Associated Press, Dow Jones / Morningstar. Every event was reported on
4 December 2026.

## How it works

`main.ts` (Node 22, standard library only) copies the pre-rendered poster
`entry.png` to `/output/entry.png`. The poster itself was composed in this
session: six flat editorial illustrations plus crisp vector text, laid out as a
1024×1024 newspaper front page with the date set large at the top.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it twice produces byte-identical output (591,410 bytes, 1024×1024 PNG).

## Competition

Entry for the [make.fun news-image bounty](https://make.fun/c/news-image-20261204)
— "Sum up 4 December's world news in one image".

Like this entry? Support it with my referral link:
[https://make.fun/?ref=71s0vnnx](https://make.fun/?ref=71s0vnnx)

## License

MIT — see [LICENSE](LICENSE).
