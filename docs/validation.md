# Validation record

## Calculation and data checks

Nine automated tests pass (`node --test tools/model.test.mjs`). They cover exact threshold handling (59.8 < 60), the $800 RT no-match scenario and next feasible price, explicit missing prices, migration of retired Intel filters to supported brands, scenario quotes without source mutation, offer eligibility and minimum selection, unreachable targets, CSV escaping, and 78 finite nonnegative measurements with exact offer/model joins. Decimal budgets retain their entered values without snapping to a step.

The revised inputs were checked by clearing the field and typing `549.99` one character at a time, then pressing Enter. The quote field accepted `459.95`, updated the scenario and restored the sampled price. Actual mouse movement over a point displayed its full GPU name, item price and FPS. The optional name list displayed the plotted candidates, and the brand menu and candidate table contained no Intel option. Current scope: 13 NVIDIA/AMD models, 12 priced models, 13 observed offers.

The canonical Data app build passes its runtime boundary verification. The public-viewer revision explicitly requested by the user changes only `src/App.jsx`, `src/DataAppShell.jsx` and `src/components/DataAppChrome.jsx`, with scoped authorization recorded by the provided verifier. The source build removes editing, Ask ChatGPT and Publish controls from the header and overflow menus, while retaining analytical interactions and source inspection.

The revised source build was checked in the browser: all three button counts are zero, the mobile overflow menu has no corresponding entries, benchmark chart marks load, budget changes still recalculate, and a $450 user quote updates the scenario and can be restored. The comparison charts also load successfully.

## Dashboard browser checks

All seven charts were rendered in the actual browser and visually inspected using the app's card-image export. The narrow layout, wrapped controls, source inspection, quote entry and reset, budget no-match state, RT no-match state, Intel-only missing-price state, and successful CSV download were checked. The $800 standard/1440p/60 scenario gives RX 9060 XT 8GB at $499.99 and the higher-performance within-budget alternative RX 9070 GRE at $749.99; switching to RT gives a $669.99 gap to the lowest priced qualifying option.

The overview scatter was revised after inspection to make typical-budget prices readable, with a clearly labeled all-prices toggle. Off-plot higher prices remain in the candidate table and calculations. At a 1440px desktop viewport, the wider overview chart was captured and visually inspected through the app's own card export. The host's screenshot surface cropped a full-page capture, so a full desktop screenshot is not claimed. All seven individual chart captures and the mobile-width view were inspected.

## Published website check

GitHub Pages deployment completed successfully. The public URL `https://asuka0626.github.io/gpu-fit/` returned HTTP 200 and loaded its complete JSON sidecar in the browser. The published $800 selection displayed RX 9070 GRE as the higher-performance alternative at $749.99 / 86.6 FPS. The quote tab displayed the $499.99 sampled RX 9060 XT 8GB price, and the evidence page displayed 12 models with quotes. The deployed snapshot has `buildStatus: complete`.

## Presentation review

All 12 saved slides were rendered and visually inspected. The three charts are native editable charts using the reviewed numeric values. Every slide contains English and Chinese speaker notes with source links. Text, category labels, data labels, conclusion wording and bar baselines were inspected. The deck is delivered through the connected presentation viewer, not validated by an untested PowerPoint export.

## Limits of this verification

No retail checkout, destination-specific inventory test, complete-market price audit, formal participant study, exhaustive device/browser matrix or future performance guarantee is implied. The course plan is mapped to the handout and class guidance; a grade is not guaranteed. Team names and final speaking assignments remain for the group to enter.
