# Comments and updated verdicts for the 42 screened variants

Follow-up addendum to *"Exotic Walk Constructions on the X0(2) Isogeny Graph: A Screening of 42 Sponge Variants"* (ePrint 2026/114635). Date: 25 Dec 2026.

This note records the data obtained after the screening: re-tests over start classes, p-value verdicts, deduplication, spectral data for the finalists, and the negative results. Negative results are results too: 35 of the 42 records fail the screen, and the reasons are listed below.

## 1. Deduplication: 42 records = 38 distinct functions

All 42 records were re-run on a common input stream (512 runs, 4 start classes). Four pairs give bit-identical outputs:

- `1.10 ≡ 3.4` (double spiral G×G)
- `2.6 ≡ 4.11` (wave sponge)
- `4.5 ≡ 5.9` (median / triple simplex)
- `4.6 ≡ 5.6` (colouring walk)

Therefore the 42 records define **38 unique functions**; counts below are given for both (38 unique / 42 records).

## 2. Start-class re-test (χ²/df, df=47; ideal 1)

The seven finalists were re-tested at four start classes: random, T0 = vertex 34, loop = vertex 17, generic = vertex 0.

| code | random | T0 | loop | generic |
|---|---|---|---|---|
| 2.4 | 1.11 ok | 1.42 ok | 0.91 ok | 1.25 ok |
| 2.8 | 0.96 ok | 2.93 ok | 1.77 ok | 1.98 ok |
| 3.1 | 1.13 ok | 2.82 ok | 1.44 ok | 1.56 ok |
| 4.3 | 0.76 ok | 1.06 ok | 1.21 ok | 1.11 ok |
| 5.10 | 1.09 ok | 1.23 ok | 1.25 ok | 1.43 ok |
| 5.8 | 1.33 ok | 2.22 ok | 0.92 ok | 0.88 ok |

All six vertex-keyed finalists remain in the ok range at every start; the T0 start is systematically the worst. `2.5` is edge-keyed (χ² over vertices is not applicable; 110–111 distinct edges of 113 are visited).

## 3. p-value re-verdict (χ², df=47; Holm)

| code | min p over 4 starts | verdict |
|---|---|---|
| 2.4 | 0.0313 (T0) | uniform (own π = uniform) |
| 4.3 | 0.1466 (loop) | uniform (own π) |
| 5.10 | 0.0223 (generic) | uniform (own π) |
| 2.8 | 7.8e-11 (T0), 9.1e-4 (loop), 7.2e-5 (generic) | significantly non-uniform |
| 3.1 | 4.6e-10 (T0), 0.0253 (loop), 0.0082 (generic) | significantly non-uniform |
| 5.8 | 3.0e-6 (T0), 0.624 (loop), 0.706 (generic) | significantly non-uniform at T0 |

Holm over 12 tests (3 variants × 4 starts, FWER 0.05): none rejected (threshold 0.05/12 = 0.00417).

**Revised verdict.** Only **2.4, 4.3, 5.10** are uniform on all four starts and against their own stationary distributions π; 2.8, 3.1, 5.8 are non-uniform (the earlier "ok" at the single screen start was favourable). 2.5 stays an edge-valued OK.

## 4. T0-start count

- 38 unique functions: **30 start at T0**, 8 do not: `1.6, 2.2, 2.5, 4.4, 4.6, 4.7, 5.2, 5.4`.
- 42 records: 33 start at T0, 9 do not.

## 5. Spectral data for the survivors

| chain | abs(μ₂) | β = −log₂ abs(μ₂) | comment |
|---|---|---|---|
| 2.4 = P_SUCC | 0.906801 | 0.1411 bit/step | slow; needs L ≥ ~71 |
| 4.3 = P_COMP | 0.126313 | 2.9849 bit/step | mixes in 2–4 steps |
| 5.10 = M = P_NB·P_COMP | 0.116925 | 3.0963 /pair (1.548 /step) | mixes in 2–4 steps |
| A-chain (forward arc) | | 0.5000 | reference chain |

On 11 primes (191 … 2663): β_SUCC 0.0882–0.1411, C_SUCC 1.09–1.47, L128 908–1456; A-chain L128 258.9–262.9; the Moore bound (g/2 ≤ 2λ−3.08 < L128) closes the injective regime.

## 6. Negative results (35 of 42 records)

- **Biased** (χ²/df 3.28–263.02): 1.2, 1.4, 1.6, 1.9, 2.1, 2.2, 2.3, 2.7, 2.9, 2.10, 3.1, 3.2, 3.3, 3.7, 3.9, 4.2, 4.4, 4.7, 4.8, 5.1, 5.2, 5.3, 5.8 — and the vertex-keyed part of 2.8/3.1/5.8 after the p-value re-verdict.
- **Degenerate** (few distinct keys): 1.4 (2 states), 2.6/4.11 (2), 4.6/5.6 and 5.6 (6), 4.10 (5), 5.7 (1), 5.5 (1 distinct).
- **Non-vertex** (number of distinct keys): 1.10/3.4 (405), 3.5 (226), 3.8 (268), 4.5/5.9 (276), 5.4 (157).
- **COMP jumps** (4.3 and 5.10 as component graphs) grow β with n — artefact of graph density, not candidates.
- The T0 start is not neutral: several variants that look "ok" at a random start are non-uniform at T0 (2.8, 3.1, 5.8).

## 7. Notes

- The screening measured output uniformity on the tiny graph p=191 (48 vertices) only; nothing here implies cryptographic security.
- See `arc-sponge.pdf` for the follow-up construction (ARC sponge) developed from this screening.
