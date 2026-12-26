# ARC Sponge — a walk-based sponge construction on the X0(2) isogeny graph

Companion repository for the note *"ARC Sponge: a Walk-Based Sponge Construction on the X0(2) Isogeny Graph"* (Yuri Sandakov, 2026).

## Current version: v3 (26 December 2026)

The current preprint is `arc-sponge.pdf` (16 pages, v3), also available as `arc-sponge-v3.pdf`. It supersedes v2 and incorporates the exact tagged QSD chain for p=431 c=6, protocol-exact phase averages, exact finite-time recursion for p=2351, the S3 identity with archival verification, Theorem 1, Proposition S3, Lemma L-Sym, conditional Theorem 2, and the split H-X0 hypotheses.

### Changes in v3

- exact tagged QSD chain at p = 431, c = 6: lambda/eps = 0.008162158 (+1.356% to gen, +0.917% to baseline), channels H/B/V = 29.51/41.79/28.70%;
- corrected closed-form capacity fraction `c_eff = c_1 = h_0/4 + 5*S_2/(16*q)` with `h_0 = (1 - 1/(2C))(1 - 1/(2n-1)^2)`, residual +0.115...+0.127% against the QSD oracle at c=10 on five primes;
- protocol-exact eps_avg tables (phase average with the S[0]=1 convention fixed), exact 2351 finite-time recursion (eps_avg=0.00326160, 20.16 s), exact collision check at 191 (ratio 0.998683);
- updated statistics: minimum Holm-adjusted p=0.2735/0.274, Stouffer Z=0.7457, p=0.4559; all ten tests still agree with the oracle;
- theoretical block: Theorem 1 (statics of X0(2)), Proposition S3 (C=1+2A=2n/3-1-2B_al), Lemma L-Sym, conditional Theorem 2; the closed formula is a conditional consequence of five open hypotheses H-X0 (H-C, H-gap-sp, H-gap-cond, H-rem, H-tag);
- corrected notation: M=75 264 (collision chain incl. E(v)) vs M=75 216 (QSD chain without E(v)); v2's mixed M/nnz pair removed.

## Status

The earlier screening note *"Exotic Walk Constructions on the X0(2) Isogeny Graph"* (2026/114635) was rejected on 25 December 2026 and is retained here as the negative-results/screening archive and motivation. The ARC Sponge note is revised on ePrint as `xxxx/114699`; version 3 is the current version. The frozen-lines data note is `xxxx/114701` and is unchanged.

## Files

- `arc-sponge.pdf` — current revised preprint (v3, 16 pages)
- `arc-sponge-v3.pdf` — versioned copy of the same v3 PDF
- `arc-sponge-v3.build.cjs` — source build script for the v3 PDF (Node.js + MultiTool pdf helper runtime)
- `arc-sponge-v3-companion.zip` — companion archive: v3 PDF, build script, computational scripts and graph arithmetic
- `arc-sponge-v2.pdf`, `arc-sponge-v2.build.cjs`, `arc-sponge-v2-companion.zip` — previous v2 artifacts kept for history
- `arc-sponge.html`, `arc-sponge.tex` — older v1 HTML/LaTeX sources (not updated to v3)
- `frozen-lines.md` — full data on the frozen lines: sigma-CLOCK (v10-v12), ARC-VDF, ARC-KMAC
- `frozen-lines.pdf`, `frozen-lines.html` — the same data note as PDF/HTML
- `COMMENTS-42.md` — follow-up comments and updated verdicts for the 42 screened variants
- `novelty42.py`, `stability.py`, `refine20.py`, `x02.py`, `isogen_hc.py`, `cardano_roots.py` — reference code of the screening note
- `novelty42.txt`, `stability.txt`, `refine20.txt` — raw outputs of the screening
- `main.tex` — source of the earlier screening note (prior-art scan text and 42-variant table)

## Run

```
python novelty42.py
python stability.py
python refine20.py
```

Python 3.8+, no third-party packages for the screening scripts. The ARC sponge v3 statistics used NumPy/SciPy; the companion archive records the original swarm scripts as run (some paths inside them point to the original working directories and may need adjusting before rerunning). The paper lists all reproducible values and pseudocode.

## Result in one line

ARC sponge state is (v, A): a vertex of the X0(2) graph and a c-bit accumulator; canonical step v4+te (two message bits per step, edge-tagged sibling branch, step tag r_i), block mode with Feistel flush v4+te-F. Differential and collision analysis on toy graphs p=191..2351 gives `c_eff = h_0/4 + 5*S_2/(16*q)`, finite-time absorption oracle eps(L,c), collision oracle p_coll = 2^{-c} sum pi_v^2 + O(eps^2), static predictors, and generic multi-block bounds.

## Warning

Research prototype. Not production cryptography. No collision or preimage security claim is made; toy-graph statistics do not establish cryptographic security.

## License

Code: MIT (see `LICENSE`). Text and results: CC BY 4.0.
