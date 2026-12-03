# GPU Fit

[Open the interactive dashboard](https://asuka0626.github.io/gpu-fit/)

A decision tool for US shoppers choosing the graphics card for a new gaming PC. Set a GPU budget, resolution and benchmark target, compare the trade-offs, then test a real quote. Prices and performance are the primary decision variables; complete-build compatibility is a subsequent check.

## What is included

- Seven interactive analytical views across three decision steps, plus a data and limitations page.
- Thirteen NVIDIA/AMD GPU variants, 78 native-rendering performance values and 13 sampled offers covering 12 models, observed December 3, 2026.
- Transparent eligibility and lowest-cost rules, cross-card comparison, user-entered price scenarios and CSV export.
- A companion 12-slide presentation is maintained separately; the rehearsal script is not included in this repository.
- [Course alignment and demo scenario](docs/course-alignment.md), [data collection evidence](data/evidence.md), and [validation record](docs/validation.md).

This is a bounded educational dataset, not a comprehensive live shopping service. RX 9070 has no eligible sampled quote. Missing prices are not zero and are never substituted with MSRP. User quotes are labeled scenarios. The aggregate FPS is not a guarantee for every game or PC.

## Demo

1. Reset; set GPU budget to **800**, resolution **1440p**, target **60 FPS**, Standard rendering, All brands.
2. Observe RX 9060 XT 8GB at **$499.99 / 62.5 FPS** as the cheapest passing candidate. RTX 5060 at 59.8 FPS does not pass. RX 9070 GRE provides higher performance within the budget.
3. Compare two cards across resolutions and the separate RT suite. Explain the extra cost versus extra performance.
4. Switch to Ray tracing: no priced candidate reaches 60 FPS within $800 in this sample.
5. Check a quote, enter a hypothetical price and see the recommendation change; restore the sampled price.
6. Inspect sources and explain one conclusion the evidence cannot support.

## Files and reproduction

`src/content/` contains the authored React dashboard and pure selection model. `src/data.json` is the complete source-backed app snapshot. `data/research.json` preserves the reviewed collection, including excluded offers; CSVs provide flat exports. `tools/import-data.py` rebuilds the snapshot and CSVs from the reviewed collection. Presentation authoring files and rehearsal notes are kept locally. The shared Data runtime and its authoring boundary are documented in `AGENTS.md`.

Run the meaningful calculation checks with:

```sh
node --test tools/model.test.mjs
```

The published static bundle lives on the `gh-pages` branch. To preview it without any authoring tools:

```sh
git clone --branch gh-pages --single-branch https://github.com/asuka0626/gpu-fit.git gpu-fit-site
cd gpu-fit-site
python -m http.server 4173
```

Open `http://localhost:4173`. The public viewer intentionally omits editing, Ask ChatGPT and Publish controls. These user-requested shell changes require the source build path: install the locked dependencies with `npm ci --ignore-scripts`, then run the installed Data plugin's `data-app.mjs build --project-dir <project> --source` with the bundled Codex Node runtime described in `AGENTS.md`. Do not use the prebuilt build path, which would restore the standard authoring toolbar. The resulting `dist/index.html` includes the reviewed dataset. The repository does not provide an automatic retail price refresh.

## Evidence and interpretation

Performance: [Tom's Hardware GPU Benchmarks Hierarchy](https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html), one frozen source-table version. Standard rendering and RT use different game suites and must not be divided to estimate an RT penalty. Price: direct Best Buy and Newegg product pages, with seller and availability indications recorded individually. The lowest sampled price is not a market-wide minimum. Tax, shipping, checkout availability, frame-time behavior and future-proofing are not modeled.

Third-party measurements and product information retain their original attribution. No affiliation with the retailers or hardware manufacturers is implied.
