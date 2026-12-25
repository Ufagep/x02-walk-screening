# Full Data on the Frozen Lines of the ARC Sponge: σ-CLOCK (v10–v12), ARC-VDF and ARC-KMAC

<div class="author">Yuri Sandakov</div>
<div class="affil">Unaffiliated</div>
<div class="email">ufagep@yandex.ru</div>

<div class="abstract"><span class="hd">Abstract.</span>
This data note collects the complete experimental record of three lines that are mentioned but not detailed in the companion note <i>ARC Sponge: a Walk-Based Sponge Construction on the X<sub>0</sub>(2) Isogeny Graph</i> (ePrint xxxx/114699, submitted): the clock schedules σ-CLOCK v10–v12, the sequential chain ARC-VDF, and the keyed mode ARC-KMAC. All numbers were obtained on toy graphs X<sub>0</sub>(2) for <i>p</i> = 191, 431, 983, 1019, 2351 in the Python reference of the swarm; no security claim is made. The three lines are frozen: σ-CLOCK reached σ = 0 (v11) or σ = #bad·m (v12) with sequentiality remaining a generic assumption; ARC-VDF is a sequential function/time-lock without a succinct verifier, whose step is locally invertible (MITM is O(T<sup>2</sup>)); ARC-KMAC showed no keyed-mode deficit (McNemar z = −0.34 against open mode). Code: https://github.com/Ufagep/x02-walk-screening .
</div>

## 1. σ-CLOCK (v10–v12)

### 1.1 Setting and notation

The graph X<sub>0</sub>(2) for <i>p</i> = 191, 431, 983, 1019, 2351 has <i>n</i> = 48, 108, 246, 255, 588 vertices (<i>n</i> = (<i>p</i>+1)/4). The involution σ is the conjugation of vertices induced by Frobenius (<i>t</i> ↦ <i>t<sup>p</sup></i>). A schedule is σ-equivariant if σ(<i>F</i>(<i>v</i>,<i>k</i>)) = <i>F</i>(σ<i>v</i>,<i>k</i>); a σ-violation is a state where this fails. A vertex is <i>bad</i> if it is an F<sub>p</sub>-vertex with χ<sub>p</sub>(<i>D</i>) = −1; the number of bad vertices is #bad = 5, 9, 12, 18, 30 for the five primes. W(<i>v</i>) = 4096/<i>v</i> is the dual edge; <i>f</i><sub>0</sub>(<i>v</i>), <i>f</i><sub>1</sub>(<i>v</i>) are the forward roots ordered canonically; <i>b</i>(<i>v</i>) is the canonical bit. All clocks below have the state (<i>v</i>, <i>k</i> mod <i>m</i>) with <i>m</i> the largest odd integer ≤ <i>n</i>−1: <i>m</i> = 47, 107, 245, 253, 587.

The base clock v8 moves: bad → W(<i>v</i>), otherwise <i>v</i> ← <i>f</i><sub>b(v)⊕(k mod 2)</sub>(<i>v</i>). v9 adds a deterministic W insertion at <i>k</i> = 0.

### 1.2 v10 — phase-selected hub clock

State (<i>v</i>, <i>k</i> mod <i>m</i>). If <i>k</i> = <i>k</i><sub>0</sub>: <i>v</i> ← W(<i>v</i>). If <i>k</i> ≠ <i>k</i><sub>0</sub>: bad → W(<i>v</i>), otherwise <i>v</i> ← <i>f</i><sub>b(v)⊕(k mod 2)</sub>(<i>v</i>). Then <i>k</i> ← (<i>k</i>+1) mod <i>m</i>. The phase <i>k</i><sub>0</sub> is selected per <i>p</i> by scanning all <i>m</i> phases for the first one with #Fix(Φ<sub><i>k</i><sub>0</sub></sub>) = 0 (0 cycles of length <i>m</i>).

| p | n | m | states | histogram #Fix(Φ<sub>k0</sub>) over all m phases | mean #Fix | phases with 0 | first k0 | cycles at k0 | min v-period | cycle/m | max tail | σ-violations |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 191 | 48 | 47 | 2256 | {0:15, 1:31, 2:1} | 0.702 | 15 | 4 | [141] | 141 = 3m | [3] | 105 | 0 |
| 431 | 108 | 107 | 11556 | {0:14, 1:43, 2:31, 3:11, 4:6, 5:2} | 1.607 | 14 | 9 | [321, 214] | 214 = 2m | [3, 2] | 337 | 0 |
| 983 | 246 | 245 | 60270 | {0:152, 1:62, 2:31} | 0.506 | 152 | 2 | [490, 490] | 490 = 2m | [2, 2] | 762 | 0 |
| 1019 | 255 | 253 | 64515 | {1:253} | 1.000 | 0 | — | — | — | — | — | — |

Notes: at 191/431/983 <i>k</i><sub>0</sub> = 0 gives cycles [94, 47, 47] / [428, 107, 107] / [735, 245] and <i>k</i><sub>0</sub> = 1 gives [47] / [214, 107] / [245]. At 1019 every one of the 253 phases has exactly one <i>m</i>-cycle: even <i>k</i><sub>0</sub> give [506×8, 253] (including <i>k</i><sub>0</sub> = 0), odd <i>k</i><sub>0</sub> give [1518, 506×5, 253]; v10 is not applicable at 1019. Scan time 0.07 / 0.75 / 10.3 / 10.7 s. Tails are 105 / 337 / 762 against 146 / 136 / 1019 for v8 (worse at 431). All cycle lengths are multiples of <i>m</i>, P = L, σ-violations 0 at 191/431/983.

### 1.3 v11 — periodic hub schedule S<sub>d,r</sub>

State (<i>v</i>, <i>k</i> mod <i>m</i>), a period <i>m</i>, and a hub set S<sub><i>d</i>,<i>r</i></sub> = {<i>k</i>: <i>k</i> ≡ <i>r</i> mod <i>d</i>}. If <i>k</i> ∈ S<sub><i>d</i>,<i>r</i></sub>: <i>v</i> ← W(<i>v</i>). Otherwise: bad → W(<i>v</i>), else <i>v</i> ← <i>f</i><sub>b(v)⊕(k mod 2)</sub>(<i>v</i>); then <i>k</i> ← (<i>k</i>+1) mod <i>m</i>.

S<sub>3,0</sub> (<i>k</i> ≡ 0 mod 3):

| p | cycles | lengths | #m-cycles | min v-period | cycle/m | max tail | σ |
|---|---|---|---|---|---|---|---|
| 191 | 1 | [94] | 0 | 94 = 2m | [2] | 237 | 0 |
| 431 | 2 | [214, 214] | 0 | 214 = 2m | [2, 2] | 431 | 0 |
| 983 | 9 | [1470, 735, 490×4, 245×3] | 3 | 245 = m | [6, 3, 2, 2, 2, 2, 1, 1, 1] | 2710 | 0 |
| 1019 | 18 | [506×18] | 0 | 506 = 2m | [2×18] | 1032 | 0 |

S<sub>2,1</sub> (odd <i>k</i>):

| p | cycles | lengths | #m-cycles | min v-period | cycle/m | max tail | σ |
|---|---|---|---|---|---|---|---|
| 191 | 12 | [94×10, 47×2] | 2 | 47 = m | [2×10, 1, 1] | 142 | 0 |
| 431 | 34 | [214×33, 107] | 1 | 107 = m | [2×33, 1] | 215 | 0 |
| 983 | 24 | [2450, 1470×2, 980×8, 735, 490×9, 245×3] | 3 | 245 = m | [10, 6, 6, 4×8, 3, 2×9, 1×3] | 3921 | 0 |
| 1019 | 7 | [1518, 1012×5, 759] | 0 | 759 = 3m | [6, 4, 4, 4, 4, 4, 3] | 5314 | 0 |

Menu "v10 + S<sub>3,0</sub> + S<sub>2,1</sub>" over four primes (cycles, min v-period, tail):

| p | v10 | S<sub>3,0</sub> | S<sub>2,1</sub> |
|---|---|---|---|
| 191 | k0=4: [141], 3m, 105 | [94], 2m, 237 | m-cycles (2), not suitable |
| 431 | k0=9: [321, 214], 2m, 337 | [214, 214], 2m, 431 | m-cycle (1), not suitable |
| 983 | k0=2: [490, 490], 2m, 762 | failure (3 m-cycles) | failure (3 m-cycles) |
| 1019 | no phase | [506×18], 2m, 1032 | [759, 1012×5, 1518], 3m, 5314 |

Extended v11 menu (all five primes):

| p | S | cycles | #m-cycles | min v-period | tail | σ |
|---|---|---|---|---|---|---|
| 431 | S<sub>4,1</sub> | 3 × [214] | 0 | 214 = 2m | 234 | 0 |
| 1019 | S<sub>4,1</sub> | 1×1518, 6×506 | 0 | 506 = 2m | 773 | 0 |
| 1019 | S<sub>3,1</sub> | 1×1518, 8×506 | 0 | 506 = 2m | 1016 | 0 |
| 1019 | S<sub>4,0</sub> | 8×506, 3×253 | 3 | 253 = m | 771 | 0 |
| 983 | S<sub>5,2</sub> | 7 × [490] | 0 | 490 = 2m | 741 | 0 |
| 2351 | S<sub>4,2</sub> | 7 × [1174] | 0 | 1174 = 2m | 2950 | 0 |
| 2351 | S<sub>5,0</sub> | 2348, 3×1174 | 0 | 1174 = 2m | 3594 | 0 |
| 2351 | S<sub>3,0</sub> | 3522, 12×1174, 587 | 1 (5 distinct v) | 587 = m | 7634 | 0 |
| 2351 | S<sub>2,1</sub> | 157×1174, 587 | 1 (3 distinct v) | 587 = m | 2349 | 0 |

The shift <i>r</i> matters: S<sub>4,1</sub> at 1019 has 0 <i>m</i>-cycles (2<i>m</i>), while S<sub>4,0</sub> at 1019 has 3 <i>m</i>-cycles. Corrections: E[birthday] = C(<i>N</i>,2)/(<i>n</i>·2<sup><i>c</i></sup>) for <i>N</i> = 8192, <i>c</i> = 16 equals 10.67 / 4.74 / 2.08 / 2.01 for 191/431/983/1019 (the earlier 1.06 was corrected). χ<sub>p</sub>(D(512)) = +1 for 191, 431, 983, 2351 and −1 for 1019 only, i.e. t = 512 is bad and the trap T exists only at 1019. Menu coverage: 191 — v10 or S<sub>3,0</sub>; 431 — S<sub>4,1</sub> or v10; 983 — v10 or S<sub>5,2</sub>; 1019 — S<sub>4,1</sub> (2<i>m</i>, tail 773) or S<sub>3,1</sub>; 2351 — S<sub>4,2</sub> (2<i>m</i>, tail 2950) or S<sub>5,0</sub>. Failures: S<sub>3,0</sub>@983 (3 <i>m</i>-cycles); S<sub>3,0</sub>/S<sub>2,1</sub>@2351 (one <i>m</i>-cycle each); S<sub>4,0</sub>@1019 (3 <i>m</i>-cycles); S<sub>2,0</sub>@1019 (min v-period 2, T-cycle).

### 1.4 v12 — bad-tolerant clock

As v10 (phase <i>k</i><sub>0</sub>, W at <i>k</i> = <i>k</i><sub>0</sub>), but on bad vertices W is replaced by the ordinary branching <i>f</i><sub>b(v)⊕(k mod 2)</sub>(<i>v</i>) (σ-equivariance is deliberately broken on bad vertices); for non-bad vertices: W at <i>k</i> = <i>k</i><sub>0</sub>, otherwise the same branching. Phase <i>k</i><sub>0</sub> is selected per <i>p</i> (0 <i>m</i>-cycles).

| p | n | m | #bad | histogram #m-cycles over phases | mean | k0 (first 0) | cycles | min v-period | tail | σ-violations = #bad·m |
|---|---|---|---|---|---|---|---|---|---|---|
| 191 | 48 | 47 | 5 | {0:18, 1:9, 2:20} | 1.043 | 5 | [94] | 94 = 2m | 68 | 235 ✓ |
| 431 | 108 | 107 | 9 | {0:30, 1:49, 2:25, 3:3} | 1.009 | 2 | [535, 428] | 428 = 4m | 668 | 963 ✓ |
| 983 | 246 | 245 | 12 | {0:88, 1:103, 2:30, 3:23, 4:1} | 0.963 | 0 | [1225] | 1225 = 5m | 777 | 2940 ✓ |
| 1019 | 255 | 253 | 18 | {0:84, 1:133, 2:34, 3:2} | 0.818 | 0 | [506] | 506 = 2m | 1110 | 4554 ✓ |
| 2351 | 588 | 587 | 30 | scan of 6 phases: [3, 3, 2, 1, 3, 0] | — | 5 | [1174] | 1174 = 2m | 4143 | 17610 ✓ |

Full histogram v12 at 2351: {0: 291, 1: 144, 2: 135, 3: 16, 4: 1}, mean 0.794. All lengths are multiples of <i>m</i>, P = L; σ-violations equal #bad·<i>m</i> exactly (235 / 963 / 2940 / 4554 / 17610). The trap T at 1019 is removed: T is not closed; from (125, <i>k</i> ≠ <i>k</i><sub>0</sub>) the transitions go to [175, 176] (irrational). Price: σ-violations are non-zero (#bad·<i>m</i>); the alternative is v11 (σ = 0, e.g. S<sub>4,1</sub>, tail 773).

### 1.5 Frozen status

σ-CLOCK v10–v12 is frozen: v11 gives σ = 0 and v12 gives σ = #bad·<i>m</i> on five primes; sequentiality is not investigated and remains a generic assumption; toy cycles/tails O(<i>n</i>) agree with a random map on N = <i>n</i>·<i>m</i>. The v11 schedules are the end of the line (the T-trap at 1019 is removed by S<sub>4,1</sub>). Sources: swarm files i-0055, i-0059, i-0062, i-0063, i-0066.

## 2. ARC-VDF

### 2.1 Definition

ARC-VDF is a chain on the state (<i>v</i>, <i>A</i>) with the ARC-sponge step v4+t (step tag <i>r<sub>i</sub></i>), absorbing public bits <i>m</i><sub>2<i>i</i></sub> = <i>m</i><sub>2<i>i</i>+1</sub> = 0 (fixed seed), <i>i</i> = 0…<i>T</i>−1; the output is a hash of the final state. Verification is recomputation of <i>T</i> steps (no succinct verifier): the term "sequential function / time-lock" is used, not VDF in the strict sense. Autonomous version: no counter <i>i</i>, no <i>r<sub>i</sub></i>, public bits 0.

### 2.2 Autonomous version collapses

Cycles are short (not the random-map expectation √(π<i>M</i>/2) ≈ 2220 / 3335 / 5030 steps):

| p | cycle | tails of three starts |
|---|---|---|
| 191 | 4 | 1555 / 155 / 74 |
| 431 | 4 | 877 / 281 / 991 |
| 983 | 2 | 119 / 12 / 777 |

Mechanism: XOR exponent 2 — during a cycle of <i>v</i> of length <i>d</i> a difference Δ accumulates, two rounds give Δ⊕Δ = 0. Autonomous v2 with <i>w</i> = SHA("W"‖<i>A</i>‖code[<i>v</i>]) does not help (cycles 213/4/6; 4/4/4; 2/2/2). Non-autonomy (<i>i</i>) is necessary.

### 2.3 Non-autonomous chain

191, v4+t, <i>T</i> = 10<sup>5</sup>: 1553 duplicates of (<i>v</i>,<i>A</i>) against birthday expectation 1587 (z = −0.9); not a cycle — the step depends on <i>i</i>. Full enumeration over 48·2<sup>16</sup> = 3 145 728 states at fixed <i>i</i> gives 1 preimage for the random target (7, 12345) (expectation ~1) — the step is close to a random function. Warm 191: <i>T</i> = 10<sup>5</sup> ≈ 0.23 s (2.3 µs/bit); cold 256-bit: <i>T</i> = 10<sup>4</sup> ≈ 12–14 s (1.2–1.4 ms/step), <i>T</i> = 10<sup>5</sup> ≈ 2–2.3 min.

| Quantity | Value |
|---|---|
| 256-bit primes | P1 = 2<sup>256</sup>−617, P2 = 2<sup>149</sup>·3<sup>67</sup>−1 |
| v4+t 256-bit cold, P1 / P2 | 1276 / 1167 µs per step (2 bits) |
| T = 10<sup>4</sup> cost, P1 / P2 | 12.8 s / 11.7 s |
| State space | M ≈ n·2<sup>256</sup> ≈ 2<sup>510</sup> |
| Duplicates/cycles | C(T,2)/(2M) ≈ 10<sup>8</sup>/2<sup>510</sup> ≈ 0 at T ≪ √M = 2<sup>255</sup> |
| Memory | O(1) (r<sub>i</sub>, counter i) vs O(p) tables for σ-CLOCK v11 |
| Speed vs σ-CLOCK v11 | parity (σ-CLOCK v11: 1.2–1.4 ms/step on 256-bit) |

### 2.4 v2 (LFSR) and v3 (block r<sub>i</sub>)

v2: 16-bit primitive LFSR with taps (0, 1, 3, 12), polynomial x<sup>16</sup>+x<sup>15</sup>+x<sup>13</sup>+x<sup>4</sup>+1, period 65535, 65535 distinct states, returns to 1. Warm 191: 200 000 bits in 1.293 s → 6.46 µs/bit (12.93 µs/step), T = 10<sup>5</sup> steps ≈ 1.29 s (slower than expected; Python LFSR loop). Duplicates (<i>v</i>,<i>A</i>) at T = 10<sup>5</sup>: 1551 (birthday 1589). Zero-diff (LFSR, or-1) R = 3000, 191, L = 256: 0/3000.

v3: block stream <i>r<sub>i</sub></i> = 16-bit words SHA("R"‖⌊<i>i</i>/8⌋), 8 values per SHA. Warm 191: 6.65 µs/bit (×1.12 relative to per-step); zero-diff 0/3000; duplicates 1615 vs 1589 (z = +0.65); distinct <i>r<sub>i</sub></i> at T = 10<sup>5</sup>: 51453 of 100000 (51.5%; 51453/65536 = 78.5% ≈ 1−e<sup>−1.526</sup> = 0.783), 48.5% of steps repeat an earlier value, adjacent equal 1; harmless because the step depends on <i>i</i>.

### 2.5 Reverse step and meet-in-the-middle (191, c = 16, public bits 0)

The chain uses pure v4+te steps i = 0…T−1 without block flush, 16-bit tags, public bits 0. <code>inv_step(v′, A′, i, c)</code> enumerates predecessors <i>v</i> (<i>f</i><sub>b1</sub>(<i>v</i>) = <i>v</i>′ and Δ=0) and <i>b</i><sub>2</sub> ∈ {0,1}, recovers <i>A</i> and checks the two bits of SHA("W"‖<i>A</i>‖<i>i</i>).

| Test | Result |
|---|---|
| Forward T = 10<sup>4</sup> from (v<sub>0</sub>=0, A<sub>0</sub>=0) | (v = 37, A = 41548) in 0.025 s, 2.46 µs/step |
| Local inv_step along the true chain T = 10<sup>4</sup> | true preimage found 10000/10000; bad_forward = 0 |
| Preimage count distribution | {1:3517, 2:3912, 3:2127, 4:434, 5:10}; mean 1.951; 4.02 SHA/step (range 2–6) |
| Cost of inversion, locally | 0.192 s for T = 10<sup>4</sup> = 19.18 µs/step (×7.81 forward) |
| Branching round-trip T = 2000 | 1819 candidates, max_grow 2161, recovered_x0 = True, 16.85 s |
| MITM T = 10<sup>4</sup> (T1 = T2 = 5000) | forward half 0.011 s → middle (v = 0, A = 35382); backward half 162.68 s → 7814 candidates (max_grow 9677), mid_found = True; wall 162.96 s vs 0.025 s full forward |
| Full reverse T = 10<sup>4</sup> | estimated ≈4× (~10 min), not run |

Conclusion: the step is locally reversible and cheap (~4 SHA, 19 µs/step), but the backward tree branches (~1.95 preimages on states in the image; 1819 candidates at T = 2000, 7814 at T/2 = 5000), so the reverse pass costs O(T<sup>2</sup>) and a naive MITM gives no gain. The two-sided check "T/2 forward + T/2 backward" works mathematically (midpoint found) but needs either a unique-preimage step / extra check bits or a checkpoint publication. Frozen: no succinct verifier, no speed advantage over σ-CLOCK v11, autonomous version collapses; isogeny-based verifiable walks (ePrint 2021/1289) are in the literature. Terms: sequential function / time-lock, not a strict VDF. Sources: i-0073, i-0074, i-0075, i-0094.

## 3. ARC-KMAC

### 3.1 Definition (keyed mode v4+te)

<i>K</i> is 128 bits. The tags are κ<sup><i>K</i></sup>(<i>v</i>) = trunc<sub>16</sub> SHA("C"‖<i>K</i>‖code[<i>v</i>]); <i>e</i><sup><i>K</i></sup>(<i>v</i>,<i>b</i><sub>1</sub>) = trunc<sub>16</sub> SHA("E"‖<i>K</i>‖code[<i>v</i>]‖<i>b</i><sub>1</sub>) or 1; <i>h</i><sup><i>K</i></sup> from "D1"/"D2"‖<i>K</i>; <i>r</i><sup><i>K</i></sup><sub><i>i</i></sub> = "R"‖<i>K</i>‖<i>i</i>; <i>A</i><sub>0</sub> = trunc<sub>16</sub> SHA("IV"‖<i>K</i>); flush SHA("B"‖<i>K</i>‖<i>A</i>‖code[<i>v</i>]‖blk); output SHA("S"‖<i>K</i>‖<i>A</i><sub>pre</sub>‖code[<i>v</i>]‖blk‖<i>L</i>) as a 256-bit tag.

### 3.2 Basic tests

| Test | Result |
|---|---|
| Key avalanche, flip 1 bit of K, 300 trials, L = 256 | 191: mean 0.5014, sd 0.0321, min 107, max 152, zero 0/300; 431: 0.5049, sd 0.0297, min 110, max 154, zero 0/300; 983: 0.4989, sd 0.0332, min 103, max 148, zero 0/300 |
| Domain separation (different K, same message, 300) | mean Hamming 0.4981; equal tags 0/300 |
| Tag collisions κ<sup>K</sup>(v) = κ<sup>K′</sup>(v) | 1 / 96000 (0.000010) vs 2<sup>−16</sup> = 1.53·10<sup>−5</sup> (expected 1.46) |
| Zero-diff, fixed K, 191, L = 256, R = 3000 | 0/3000 |
| KMAC avalanche (fixed K, flip message bit, 300) | mean 0.4986, zero 0/300 |
| c-sweep, fixed K, 983 (c = 8/10/12; R = 1000/5000/5000) | 32/1000 (×1.00), 35/5000 (×0.88), 5/5000 (×0.50); sum 72/82.0 (×0.88) |
| c-sweep, fixed K, 431 (c = 8/10/12; R = 1000/5000/5000) | 67 (×0.88), 84 (×0.88), 16 (×0.67); sum 167/195.2 (×0.86) |

### 3.3 Second key K′ and the deficit question

<i>K</i>′ = 0x5A·16 (second 128-bit key). Zero-diff at L = 8192:

| p | c | R | zero-diff | expectation | × |
|---|---|---|---|---|---|
| 983 | 10 | 5000 | 31 | 46.13 | 0.67 |
| 431 | 10 | 5000 | 99 | 95.19 | 1.04 |
| 431 | 12 | 5000 | 15 | 23.80 | 0.63 |

Pools: 983 c = 10 two keys 56 / 92.26 (×0.61, z ≈ −3.8); 431 c = 10 pool 183 / 190.38 (×0.96); 431 c = 12 pool 31 / 47.6 (×0.65); K′ pool 145 / 165.1 (×0.88); all K0+K′ 379 / 454.8 (×0.83, z ≈ −3.6); with i-0083 c-sweep 451 / 549.2 (×0.82). Hit diagnostics (fixed K0, 983, L = 8192, R = 60): hit-steps (A1 = A2, v1 ≠ v2 after a step) c = 8: 460 / 125682 = 0.00366 vs 2<sup>−8</sup> = 0.00391 (×0.94); c = 10: 119 / 125567 = 0.00095 vs 0.000977 (×0.97). The hit rate follows 2<sup>−c</sup>, so the deficit (if any) is in merging after a hit or in the pair distribution, not in the hit probability — left as an open question at this stage.

### 3.4 Decisive paired keyed vs open test

983, c = 10, L = 8192, R = 20000; the same (m, j) are used in both branches (K0 = bytes(range(16))):

| Branch | zero-diff | / R | formula expectation | ×exp |
|---|---|---|---|---|
| open (v4+te) | 156 | 0.00780 | 184.50 | 0.846 |
| keyed (KMAC) | 162 | 0.00810 | 184.50 | 0.878 |

keyed/open = 1.038; discordant pairs: open-only 153, keyed-only 159 ⇒ McNemar z = −0.34: the difference between keyed and open is not significant. The KMAC deficit is not confirmed (closed as a fluctuation / common formula correction). Both branches are ~15% below the formula: open/exp = 0.846 agrees with the earlier 202/236.1 = 0.856; keyed/exp = 0.878. Pooled open 983 c = 10: 156 + 37 (i-0081) / 25000 = 193/25000 = 0.00772 vs 0.009229 → ×0.836, estimate of the correction ×0.85. For context, q<sub>merge</sub> and (L/2)·q<sub>merge</sub> (L = 8192): 191: 0.01285, 52.65; 431: 0.00476, 19.49; 983: 0.00231, 9.45; 1019: 0.00227, 9.30; 2351: 0.00090, 3.69; q<sub>merge</sub>·n = 0.6170 / 0.5140 / 0.5673 / 0.5787 / 0.5298.

### 3.5 Tables, overhead, lazy generation

Precomputation per key: 5<i>n</i>+1 SHA = κ(<i>n</i>) + e(2<i>n</i>) + h(2<i>n</i>) + IV: 241 SHA at 191 (0.844 ms), 541 at 431 (2.0 ms), 1231 at 983 (4.67 ms). Overhead at L = 256 (191): message 0.375 ms, tables 0.844 ms (×2.25); at L = 8192: 13.5 ms (~6%). w8′ table T<sup>K</sup> (256 SHA) = 0.80 ms. Lazy generation and cache (L = 256, 191, 200 messages): per message on average 45.1 distinct κ vertices, 45.4 distinct e-edges (b2 = 1) and 1.7 Δ=0 vertices ⇒ ≈45 + 45 + 2·2 ≈ 95 SHA against 241 SHA for full precomputation (≈×2.5 saving; 0.33 ms vs 0.844 ms at message 0.375 ms); for repeated messages on the same key cache the full tables (241/541/1231 SHA).

### 3.6 Frozen status

ARC-KMAC is frozen because the keyed mode tested equal to the open mode (McNemar z = −0.34) and no keyed-mode deficit exists; the c-sweep anomaly was closed as a common ×0.85 formula correction. Sources: i-0083, i-0085, i-0086, i-0087.

## 4. Provenance

The values above are taken from the swarm records `ideas/i-0055.md`, `i-0059.md`, `i-0062.md`, `i-0063.md`, `i-0066.md` (σ-CLOCK), `i-0073.md`, `i-0074.md`, `i-0075.md`, `i-0094.md` (ARC-VDF), and `i-0083.md`, `i-0085.md`, `i-0086.md`, `i-0087.md` (ARC-KMAC), together with the corresponding `calc-*.py` runs. The companion note (ePrint xxxx/114699) states the frozen status in Section 8 and lists sequentiality as open problem (iv).
