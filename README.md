# Tony Montana · AI & Systems portfolio

Live portfolio: https://tonymontana12345.github.io/

Buildless HTML, CSS, and JavaScript, published by GitHub Pages from `main`.
No installation or build is required. Korean is the default; the KO/EN control
persists the visitor's selection locally. A URL may also specify `?lang=en`.

## Pages

- `/`: introduction, six technology selectors, four engineering projects,
  Ho-Ya, professional background, and contact.
- `/projects/harness-syslog/`: synthetic log investigation and manual evidence.
- `/projects/metropt-3/`: saved 09:20/09:50 report comparison and four sensor traces.
- `/projects/bearing-kd/`: teacher LoRA, student head distillation, and Pi ONNX verification.
- `/projects/metadrive/`: SAC/ensemble evaluation with explicit maps, seeds, and episode counts.
- `/projects/ho-ya/`: medication-information RAG and safety scenarios.

`styles.css` is shared. `script.js` implements the language and technology controls.
`metro.js` contains the fixed, previously observed case values and chart renderer;
it does not connect to a live dashboard or run a model. Project text and source
links are present in HTML for direct navigation and reading without JavaScript.

## MetroPT-3 evidence and data boundaries

Source: Davari, N., Veloso, B., Ribeiro, R., & Gama, J. (2021).
MetroPT-3 Dataset. UCI Machine Learning Repository.
https://doi.org/10.24432/C5VW3R — CC BY 4.0.

The original CSV is not included. The portfolio only embeds the 13 measurements
from event `EV-SCORE-20200530T091933` observed in the actual project dashboard.
The 09:20 report exposes only its first three observations (20 seconds);
the 09:50 report exposes 13 observations (119 seconds cumulative, 92 seconds
inside that report's window). Summary scores belong to each report's latest
measurement and are not the event's peak. COMP valve state and COMP inspection
adjustment are distinct. The example adjustment is zero.

The architecture, developer reference, and development journal link to the
[MetroPT-3 project](https://github.com/Tonymontana12345/MetroPT-3).
Future failure-time prediction and local LLM Q&A are clearly marked as future work.

## Editing and checks

Edit the page HTML and shared styles/scripts directly. Keep Korean content and
its `data-en` translation together. Keep verification conditions next to metrics.
Check JavaScript syntax with `node --check script.js` and `node --check metro.js`.
Before publishing, check all project links, both languages, both reports, the
four sensor selections, keyboard focus, and narrow/wide layouts.

Original assets retained in `assets/`; `.nojekyll` keeps Pages in static mode.
