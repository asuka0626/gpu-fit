# Course alignment and presentation plan

## Verified course context

I320D Data Visualization, Fall 2026, Canvas course 1456512. The final project handout requests a functional dynamic dashboard or comparable system with at least six meaningful visualizations, an identified audience and decision context, credible sufficient data, purposeful interaction, and a presentation with a functional demonstration involving all group members. It does not prescribe exactly six charts or twelve slides. The proposal's 100-point rubric is not relabeled as the final presentation rubric.

Read with: [final handout](https://utexas.instructure.com/courses/1456512/files?preview=93637085), [Week 11A](https://utexas.instructure.com/courses/1456512/files?preview=94585474), [Week 11B](https://utexas.instructure.com/courses/1456512/files?preview=94644211), and [Week 8B](https://utexas.instructure.com/courses/1456512/files?preview=93995455). These private course links require enrollment.

## Audience and useful outcome

US new gaming-PC builders who may choose the GPU before the rest of their system. Their immediate task is to select a card at a defensible price for a stated gaming target. The tool reduces the work of joining performance tables to product listings, exposes trade-offs and missing evidence, and helps them decide whether to buy, compare another quote, or revise their target. This audience is a design assumption, not a finding from a completed user survey.

## Scenario (approximately 190 words)

Alex is planning a first gaming PC in the United States and already expects to use a 1440p monitor. They can spend up to $800 on the graphics card and want to use a 60 FPS benchmark-suite result as an initial screening target. They have not chosen the case or power supply because they intend to build around the GPU. Alex opens GPU Fit and enters the budget, resolution, target and standard-rendering preference. The overview identifies the lowest-cost sampled candidate meeting both constraints and shows faster alternatives within the same budget. Alex notices that a lower-priced card falls just short of the target, despite a competitive FPS-per-dollar result. They pin two candidates and compare resolution sensitivity, the separate ray-tracing results, and the additional price versus performance. If Alex decides ray tracing is essential, the same budget produces no qualifying option; they must reconsider the target or spending limit instead of receiving a forced recommendation. Alex then enters a quote from a retailer and sees whether the decision changes. Before buying, they revisit the exact listing and confirm stock, seller, tax, shipping and warranty, then select compatible supporting components. The result is a justified shortlist, not a promise about every game.

## Ordered questions and seven visualizations

| Order | User question | View and action |
|---|---|---|
| 1 | What gaming experience and GPU budget am I choosing? | Global resolution, target, suite and budget controls |
| 2 | Which priced candidates meet both constraints? | 1. Price–FPS scatter, coordinated candidate table and conditional decision summary |
| 3 | How much must I spend for a higher target? | 2. Minimum sampled cost by FPS threshold |
| 4 | What changes across resolution and rendering preference? | 3. Resolution response; 4. RT performance comparison |
| 5 | What does the additional spending buy? | 5. Relative price and performance increments, explicit denominators |
| 6 | Would another actual quote change my decision? | 6. Observed offer prices; 7. Hypothetical price sensitivity and scenario input |
| 7 | What should I buy or reconsider, and what remains uncertain? | Return to conditional summary; trace evidence and remaining build checks |

Three resolutions are separate conditions, not a time series. The price-sensitivity chart is a hypothetical calculation, not a history or forecast. The two offer observations for RX 9070 GRE make a useful listing comparison; most cards have one observation and cannot establish a market price range. The overview plot defaults to prices up to twice the current budget to keep ordinary options legible; its explicit toggle restores all prices. Hidden plot outliers remain in the calculations and table.

## Decision-process resources (not just datasets)

1. [Tom's Hardware hierarchy and methodology](https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html): supports comparing cards at the intended resolution and separating native, upscaled and frame-generated performance. Limitation: one test system and game selection.
2. [NVIDIA's RTX 5060/5060 Ti guide](https://www.nvidia.com/en-ph/geforce/news/ultimate-guide-to-5060/): supports considering the monitor and supporting hardware. Limitation: vendor guidance, not independent brand ranking.
3. [AMD Radeon RX 9060 XT specifications](https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9060xt-8gb.html): supports memory and hardware checks for a shortlisted AMD model. Limitation: official model guidance does not replace checking the exact retail board or independent benchmarks.

## Available and missing evidence

Available: 13 distinct NVIDIA/AMD GPU/memory variants, six FPS measurements each, manufacturer VRAM citations, 13 eligible observed offers for 12 models, seller, direct URL, observation date, purchase indication and source-specific caveats. Join on exact GPU variant; retain retail board identity separately. Derived: minimum sampled price, FPS per $100, threshold eligibility, and percent changes.

Missing: an eligible price for RX 9070, complete market coverage, live destination-specific inventory, comparable historical prices, per-game and 1% low results in this dataset, matched RT-on/off tests, complete system cost and formally tested user needs. MSRP is not used to fill a missing price. No claim of brand-wide superiority, guaranteed 60 FPS in every game, or long-term future-proofing is supported.

## Five-sentence decision story

New gaming-PC builders must turn confusing model names and variable prices into a defensible GPU choice. GPU Fit starts with their budget, resolution and performance target. A price–performance view and coordinated comparisons identify affordable candidates and explain additional spending. User quotes and an explicit no-match branch let the decision respond to new evidence or an unrealistic target. The outcome is a conditional shortlist with remaining checks, rather than a universal winner.

## Design reasoning and critique

Visual choice 1: common position axes expose the price/performance trade-off and visible thresholds. Visual choice 2: the same pinned card identities carry across resolution, RT and increment views, with direct labels and explicit units. Story choice: requirements precede rankings, and the walkthrough ends with an action. Few/Knaflic principles are applied through a restrained palette, meaningful chart titles, zero-baseline bar comparisons, nearby limitations and removal of decorative charts.

During implementation, expensive outliers compressed the budget-range scatter; a labeled focus toggle was added. Missing prices now remain explicit and ineligible, and user quotes are visually distinguished from recorded offers. This is an implementation critique and revision, not a formal usability-study result.

## Presentation and participation

Twelve slides cover audience, scenario, ordered questions, data, the seven-view workflow, two evidence-based cases, design choices, limitations, outcome and sources. The deck has English slides and English/Chinese speaker notes. Suggested three-person split: slides 1–4 context; slides 5–8 data and live demo; slides 9–12 design, limitations and discussion. A fourth member can own the quote scenario and source inspection. Replace this suggested split with the team's actual names; no course-imposed duration is asserted.
