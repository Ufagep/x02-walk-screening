# Exotic walk constructions on the X0(2) isogeny graph — screening of 42 sponge variants

Companion repository for the note *"Exotic Walk Constructions on the X0(2) Isogeny Graph: A Screening of 42 Sponge Variants"* (Yuri Sandakov, 2026; arXiv to appear).

## Contents

- `novelty42.py` — implementations of the 42 variants and the uniformity screen (p=191: 48 vertices, 113 edges, 228 arcs)
- `stability.py` — 5-seed stability check of the promising candidates
- `refine20.py` — 20-round walk-length refinement for the seven finalists
- `x02.py`, `isogen_hc.py`, `cardano_roots.py` — X0(2) graph arithmetic (t-coordinate, 2-isogeny successors/predecessors/symmetric closure)
- `novelty42.txt`, `stability.txt`, `refine20.txt` — raw outputs
- `main.tex` — LaTeX source of the note

## Run

```
python novelty42.py
python stability.py
python refine20.py
```

Python 3.8+, no third-party packages.

## Result in one line

Seven of the 42 variants reach uniform output statistics (chi2/df ~ 1) after tuning: line-graph edge sponge (2.5), complement-graph walk (4.3), complement twin (5.10), fractal absorption schedule (2.4), pulsing rate (5.8), event nesting (2.8), least-visited walk (3.1). The rest are biased or degenerate.

## Prior art

The note contains a bounded prior-art scan (web, ePrint/arXiv, Google Scholar, OpenAlex, Google Patents, full texts of 58 arXiv papers and 15 patents); no direct prior art was found for the surviving variants.

## Warning

Research prototype. Not production cryptography. The statistics are a uniformity screen on a small graph and do not imply cryptographic security.

## License

Code: MIT (see `LICENSE`). Text and results: CC BY 4.0.
