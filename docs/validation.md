# Validation record

## Calculation and data checks

Eight automated tests pass (`node --test tools/model.test.mjs`). They cover exact threshold handling (59.8 < 60), the $800 RT no-match scenario and next feasible price, explicit missing prices and Intel-only empty results, scenario quotes without source mutation, offer eligibility and minimum selection, unreachable targets, CSV escaping, and 90 finite nonnegative measurements with exact offer/model joins.

The canonical Data app build passes its authored-content and runtime boundary verification. No shared runtime files were modified.

## Dashboard browser checks

All seven charts were rendered in the actual browser and visually inspected using the app's card-image export. The narrow layout, wrapped controls, source inspection, quote entry and reset, budget no-match state, RT no-match state, Intel-only missing-price state, and successful CSV download were checked. The $800 standard/1440p/60 scenario gives RX 9060 XT 8GB at $499.99 and the higher-performance within-budget alternative RX 9070 GRE at $749.99; switching to RT gives a $669.99 gap to the lowest priced qualifying option.

The overview scatter was revised after inspection to make typical-budget prices readable, with a clearly labeled all-prices toggle. Off-plot higher prices remain in the candidate table and calculations. A desktop viewport was exercised through browser layout, but the host's screenshot surface cropped that full-page capture; a full desktop screenshot is not claimed. Individual chart captures and the mobile-width view were inspected.

## Presentation review

All 12 saved slides were rendered and visually inspected. The three charts are native editable charts using the reviewed numeric values. Every slide contains English and Chinese speaker notes with source links. Text, category labels, data labels, conclusion wording and bar baselines were inspected. The deck is delivered through the connected presentation viewer, not validated by an untested PowerPoint export.

## Limits of this verification

No retail checkout, destination-specific inventory test, complete-market price audit, formal participant study, exhaustive device/browser matrix or future performance guarantee is implied. The course plan is mapped to the handout and class guidance; a grade is not guaranteed. Team names and final speaking assignments remain for the group to enter.
