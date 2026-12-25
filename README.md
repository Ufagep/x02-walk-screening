# ARC Sponge — a walk-based sponge construction on the X0(2) isogeny graph

Companion repository for the note *"ARC Sponge: a Walk-Based Sponge Construction on the X0(2) Isogeny Graph"* (Yuri Sandakov, 2026).

## Current version: v2 (25 December 2026)

The current preprint is `arc-sponge.pdf` (12 pages, v2). It supersedes the earlier ARC Sponge note and incorporates the revised statistical evaluation, formal definitions and hypotheses, the Feistel-bijection lemma, and a full negative-results appendix with compact pseudocode for all 42 screening records (Appendix B, Table 6).

Changes in v2:

- one focused construction (ARC sponge v4+te and its Feistel flush v4+te-F) with self-contained definitions and pseudocode;
- ten zero-difference tests with exact binomial p-values, Wilson 95% intervals, Holm/Bonferroni correction and Stouffer combination;
- a forward-only A-chain mixing baseline (CGL-style), a train/holdout protocol for the four survivors, and Feistel/collision checks;
- explicit Hypotheses H1, Conjecture 1, Definition 1, Lemma 1, Remark 1 and Heuristic 1, separating provable statements from empirical or heuristic claims;
- Appendix A (Table 5) with the 42 screening records and Appendix B (Table 6) with compact operational definitions for all records.

## Status

The screening note *"Exotic Walk Constructions on the X0(2) Isogeny Graph"* was submitted to the Cryptology ePrint Archive as submission 2026/114635 and was **rejected on 25 December 2026** (editor's note: "Unclear or insufficient contribution to the field of cryptology"). It is not an ePrint publication. Its content is retained here as a negative-results appendix and motivation for the ARC sponge; the ARC sponge v2 preprint is self-contained.

## Files

- `arc-sponge.pdf` — current revised note (v2, 12 pages; built from `arc-sponge-v2.build.cjs`)
- `arc-sponge-v2.build.cjs` — source build script for the v2 PDF (Node.js + MultiTool pdf helper runtime)
- `arc-sponge-v2-companion.zip` — companion archive: v2 PDF, build script, computational scripts (`calc-0061.py`, `calc-0102.py`, `calc-0102b.py`, `calc-0103.py`, `stats_final_table.py`, `stats_new_paper.py`), graph arithmetic (`x02.py`, `cardano_roots.py`, `isogen_hc.py`), `novelty42.py`, and a README describing the files
- `arc-sponge.html`, `arc-sponge.tex` — older v1 HTML/LaTeX sources (not updated to v2)
- `frozen-lines.md` — full data on the frozen lines: σ-CLOCK (v10–v12), ARC-VDF, ARC-KMAC
- `frozen-lines.pdf`, `frozen-lines.html` — the same data note as PDF/HTML
- `COMMENTS-42.md` — follow-up comments and updated verdicts for the 42 screened variants
- `novelty42.py`, `stability.py`, `refine20.py`, `x02.py`, `isogen_hc.py`, `cardano_roots.py` — reference code of the screening note (`novelty42.py` implements the 42 variants)
- `novelty42.txt`, `stability.txt`, `refine20.txt` — raw outputs of the screening
- `main.tex`, `arc-sponge.tex` — earlier LaTeX sources

## Run

```
python novelty42.py
python stability.py
python refine20.py
```

Python 3.8+, no third-party packages for the screening scripts. The ARC sponge v2 statistics used NumPy/SciPy; the companion archive records the original swarm scripts as run (some paths inside them point to the original working directories and may need adjusting before rerunning). The paper lists all reproducible values and pseudocode.

## Result in one line

ARC sponge state is (v, A): a vertex of the X0(2) graph and a c-bit accumulator; canonical step v4+te (two message bits per step, edge-tagged sibling branch, step tag r_i), block mode with Feistel flush v4+te-F. Differential and collision analysis on toy graphs p=191..2351 gives a closed formula c_eff = h/4 + 5/(16 q_merge n), finite-time absorption oracle ε(L,c), collision oracle p_coll = 2^{-c} Σπ_v² + O(ε²), static predictors, and generic multi-block bounds (Joux, Kelsey–Schneier blocked by positional binding, herding).

## Warning

Research prototype. Not production cryptography. No collision or preimage security claim is made; toy-graph statistics do not establish cryptographic security.

## License

Code: MIT (see `LICENSE`). Text and results: CC BY 4.0.
