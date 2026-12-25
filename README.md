# ARC Sponge — a walk-based sponge construction on the X0(2) isogeny graph

Companion repository for the note *"ARC Sponge: a Walk-Based Sponge Construction on the X0(2) Isogeny Graph"* (Yuri Sandakov, 2026).

## Status

The screening note was submitted to the Cryptology ePrint Archive as submission 2026/114635 and was **rejected on 25 December 2026** (editor's note: "Unclear or insufficient contribution to the field of cryptology"). It is therefore not an ePrint publication; this repository remains the public record of the screening note and the follow-up comments.

## Files

- `arc-sponge.pdf` — the note (PDF; in the release archive and attached to the ePrint submission; generated from `arc-sponge.html`)
- `arc-sponge.html` — HTML print source
- `arc-sponge.tex` — LaTeX source
- `frozen-lines.md` — full data on the frozen lines: σ-CLOCK (v10–v12), ARC-VDF, ARC-KMAC
- `frozen-lines.pdf`, `frozen-lines.html` — the same data note as PDF/HTML
- `COMMENTS-42.md` — follow-up comments and updated verdicts for the 42 screened variants (addendum to the screening note)
- `novelty42.py`, `stability.py`, `refine20.py`, `x02.py`, `isogen_hc.py`, `cardano_roots.py` — reference code of the screening note (`novelty42.py` implements the 42 variants)
- `novelty42.txt`, `stability.txt`, `refine20.txt` — raw outputs of the screening
- `main.tex`, `arc-sponge.tex` — LaTeX sources

## Run

```
python novelty42.py
python stability.py
python refine20.py
```

Python 3.8+, no third-party packages. The ARC sponge numbers were computed by the swarm scripts `calc-*.py` (not all shipped here); the paper lists the reproducible values.

## Result in one line

ARC sponge state is (v, A): a vertex of the X0(2) graph and a c-bit accumulator; canonical step v4+te (two message bits per step, edge-tagged sibling branch, step tag r_i), block mode with Feistel flush v4+te-F. Differential and collision analysis on toy graphs p=191..2351 gives a closed formula c_eff = h/4 + 5/(16 q_merge n), finite-time absorption oracle ε(L,c), collision oracle p_coll = 2^{-c} Σπ_v² + O(ε²), static predictors, and generic multi-block bounds (Joux, Kelsey–Schneier blocked by positional binding, herding).

## Warning

Research prototype. Not production cryptography.

## License

Code: MIT (see `LICENSE`). Text and results: CC BY 4.0.
