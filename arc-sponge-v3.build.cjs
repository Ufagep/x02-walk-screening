// Build script for the revised ePrint paper (ARC Sponge v3).
// Run: multitool-node arc-sponge-v3.build.cjs
const os = require("os");
const path = require("path");
const CFG = process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config");
const SKILL = path.join(CFG, "gigatool", "skills", "pdf");
const H = require(path.join(SKILL, "helpers", "index.cjs"));

(async () => {
  const doc = await H.createDoc();

  H.heading(doc, "ARC Sponge: a Walk-Based Sponge Construction on the X0(2) Isogeny Graph", 1);
  H.paragraph(doc, "Yuri Sandakov\nUnaffiliated\nufagep@yandex.ru\n26 December 2026\nVersion 3 - for the Cryptology ePrint Archive", { size: 10.5, gap: 14 });

  H.heading(doc, "Abstract", 2);
  H.paragraph(doc,
    "Hash functions based on walks in graphs of isogenies of supersingular elliptic curves (CGL) are a post-quantum " +
    "candidate, but the classical construction offers neither a sponge interface nor a quantitative design methodology. " +
    "We define the ARC sponge (arc-chain sponge) on the graph X0(2) of 2-isogenies: the state is a pair (v, A) of a vertex " +
    "v and a c-bit accumulator A; every step absorbs two message bits, one masked forward-isogeny choice and one conditional " +
    "edge-tag XOR, and blocks of 256 bits are handled either by a hash flush (v4+te) or by its bijective Feistel variant " +
    "(v4+te-F). We report one testable result: the zero-difference probability of the canonical v4+te sponge under a uniformly " +
    "positioned single-bit message flip is predicted by a finite-time pair-chain oracle. The closed-form capacity fraction " +
    "c_eff = c_1 = h_0/4 + 5 S_2/(16 q), with C = s_0+s_1, q = C/[n(n-1)], S_2 = (4n-3)/(2n-1)^2 and " +
    "h_0 = (1 - 1/(2C))(1 - 1/(2n-1)^2), matches the QSD spectral oracle at c = 10 within 0.13% on five toy graphs " +
    "(p = 191, 431, 983, 1019, 2351; signed residual +0.11...0.13%, consistent with O(eps)). Across ten empirical tests on " +
    "p = 191, 431, 983, 1019, 2351 (c = 6, 8, 10; L = 256 and 8192), all observed counts agree with the oracle after Holm " +
    "correction (minimum adjusted p = 0.274, exact 0.2735; Stouffer Z = 0.7457, p = 0.4559; recomputed with protocol-exact " +
    "oracles, conclusion unchanged), while a linear extrapolation is rejected at 16 sigma for p = 191, c = 6. For four " +
    "survivors of an earlier screen of 42 walk/sponge variants (2.4, 2.5, 4.3, 5.10), a train/holdout split confirms " +
    "near-uniform output statistics on a held-out set of seeds. Static identities (Theorem 1, Proposition S3) are proved; " +
    "the first-order expansion (Theorem 2) is conditional at fixed p; the uniform closed formula is a conditional consequence " +
    "of five open hypotheses H-X0. This is a research prototype on toy graphs; it is not production cryptography, and no " +
    "collision or preimage security claim is made.",
    { size: 10.5, gap: 10 });

  H.heading(doc, "1 Introduction", 2);
  H.paragraph(doc,
    "Charles, Goren and Lauter (CGL) proposed hashing with non-backtracking walks on Ramanujan graphs of isogenies of " +
    "supersingular elliptic curves; collision resistance follows from the hardness of computing isogenies between " +
    "supersingular curves. CGL and its follow-ups remain the main walk-based hashing paradigm in isogeny-based " +
    "cryptography, alongside hashing into isogeny graphs, commitments, VDFs and proof-of-isogeny applications.");
  H.paragraph(doc,
    "Two gaps motivate this paper. First, CGL is a fixed-length walk, not a sponge: it has no simple interface for " +
    "arbitrary-length messages, domain separation and variable output. Second, there is no quantitative design methodology " +
    "for choosing the capacity c and message length L of a walk-based sponge before implementing it on large primes.");
  H.paragraph(doc,
    "We started with a broad screen of 42 walk/sponge variants on the small graph X0(2) for p = 191 (48 vertices). " +
    "The screen, including its negative results, is summarised in Appendix A. Most variants fail a minimal output-uniformity " +
    "filter; four survive (2.4, 2.5, 4.3, 5.10), but none is a ready cryptographic construction. The ARC sponge analysed " +
    "here is the follow-up design chosen for a quantitative analysis: it is the forward-arc chain with a c-bit accumulator, " +
    "and it admits a spectral description via a chain of pairs of states.");
  H.paragraph(doc,
    "Main result (testable claim). On X0(2) toy graphs, the empirical probability that an ARC sponge state coincides after a " +
    "single-bit flip is predicted by the finite-time oracle eps_avg(L, c) derived from the H/V/B pair chain. After a " +
    "pre-specified family of ten tests, all observed counts are compatible with the oracle (Holm-adjusted p >= 0.274, " +
    "exact 0.2735; Stouffer Z = 0.7457, p = 0.4559; protocol-exact oracles), whereas the naive linear approximation is " +
    "rejected at 16 sigma (p = 191, c = 6, L = 8192). The QSD spectral oracle at c = 10 and the closed-form formula c_1 " +
    "agree within 0.13% on five primes (signed residual +0.11...0.13%, consistent with O(eps)).");
  H.paragraph(doc, "Contributions:", { size: 11 });
  H.bullets(doc, [
    "A self-contained definition and pseudocode of the ARC sponge v4+te and its Feistel flush v4+te-F (Section 3).",
    "A spectral/QSD oracle, the closed-form c_eff = c_1 formula and a finite-time saturation oracle for the differential channel (Section 4; proved static constants, a conditional first-order expansion for the aggregated chain, and a uniform closed formula under the five open hypotheses H-X0).",
    "Collision and static predictors, an exact tagged collision chain (v, Delta A) check, and a clear separation between empirical filters and cryptographic security (Section 4.3; exact static theorem, symmetric-square lemma, conditional Theorem 2).",
    "A statistical re-evaluation with binomial p-values, Wilson 95% confidence intervals, Holm/Bonferroni corrections, " +
      "several primes, a forward-only A-chain baseline (CGL-style), and a train/holdout protocol for tuning the walk length T (Section 5).",
    "A negative-results appendix covering 42 screening records / 38 unique functions, including the four survivors and 38 failed records (Appendix A).",
    "Explicit motivation and practical relevance, with the non-production scope stated up front (Section 6)."
  ]);

  H.heading(doc, "2 The X0(2) graph and notation", 2);
  H.paragraph(doc,
    "For a prime p we work with the graph whose vertices are t-values (the Hauptmodul of X0(2)). From a vertex t the three " +
    "2-isogeny successors are t1 = 4096/t and the roots u, v of Z^2 - t(t+48)Z - 4096t = 0. Two of the three successors form " +
    "the forward pair f0(t), f1(t), ordered canonically (the implementation orders the two quadratic roots lexicographically); " +
    "the remaining successor W(t) = 4096/t is the dual edge. A vertex with f0(t) = f1(t) is called a Delta=0 vertex. " +
    "We write n for the number of vertices in the connected component of the starting vertex; for the primes used below " +
    "n = 48, 108, 246, 255, 588 for p = 191, 431, 983, 1019, 2351 (n = (p+1)/4 in all these cases).");
  H.paragraph(doc,
    "Notation for the static identities: D(t) = t(t+16)^2(t+64); for a fixed branch labelling (ArcBase) let f_0, f_1 be the " +
    "forward pair, s_b = sum_w binom(N_b(w), 2) with N_b(w) = #{v : f_b(v) = w}, C := s_0 + s_1, and " +
    "q := q_merge = C/[n(n-1)]. The constants C, H, h_0 and q depend on the calibration (Section 4.1, Theorem 1 and " +
    "Proposition S3); P and its stationary distribution pi do not.");
  H.paragraph(doc,
    "For every vertex v we fix a public implementation code code(v) (the concatenation of the big-endian coordinate encodings " +
    "of t). Let trunc_c(x) take the low c bits of an integer. All tags below are domain-separated SHA-256 hashes:");
  H.paragraph(doc,
    "kappa(v) = trunc_c SHA-256(\"C\" || code(v));\n" +
    "h1(v) = trunc_c SHA-256(\"D1\" || code(v)) or 1;  h2(v) = trunc_c SHA-256(\"D2\" || code(v)) or 1 (if h1 = h2, h2 := (h2+1 mod 2^c) or 1);\n" +
    "e(v,b) = trunc_c SHA-256(\"E\" || code(v) || b) or 1 for b in {0,1};\n" +
    "r_i = trunc_c SHA-256(\"R\" || i_le64);\n" +
    "w1,w2 = two low bits of SHA-256(\"W\" || A_le64 || i_le64).",
    { size: 10, gap: 10 });
  H.paragraph(doc,
    "The starting vertex v0 is fixed once and for all (the canonical vertex of the component used for a given p). " +
    "The accumulator A is initially 0. All arithmetic on A is XOR or addition modulo 2^c; values are encoded as fixed-width " +
    "little-endian integers where a hash input is formed.");

  H.heading(doc, "3 The ARC sponge", 2);
  H.heading(doc, "3.1 State, input and padding", 3);
  H.paragraph(doc,
    "The state is a triple (v, A, i): a vertex v, a c-bit accumulator A and a step counter i. The message is consumed in " +
    "pairs of bits (m_{2i}, m_{2i+1}); an odd-length message is padded with one zero bit. Blocks are 256 bits (128 pairs). " +
    "The digest is 256 bits.");
  H.heading(doc, "3.2 Step v4+te", 3);
  H.paragraph(doc, "Algorithm 1 - ARC step (v4+te), step i with current state (v,A):", { size: 10.5 });
  H.bullets(doc, [
    "1. Read the next message pair (m1,m2) (padded with 0 if needed). Compute w1,w2 from SHA-256(\"W\" || A || i) as above; set b1 = m1 xor w1, b2 = m2 xor w2.",
    "2. If f0(v) != f1(v): set v_new = f_{b1}(v); A := A xor kappa(v_new); if b2 = 1 then A := A xor e(v, b1) xor r_i (using the old v and the chosen branch). Set v := v_new.",
    "3. If f0(v) = f1(v) (Delta=0 vertex): set v_new = f0(v); A := A xor kappa(v_new); if b1 = 1 then A := A xor h1(v) xor r_i; if b2 = 1 then A := A xor h2(v) xor r_i. Set v := v_new.",
    "4. Increment the pair counter i and the position counter pos by 2."
  ]);
  H.paragraph(doc,
    "The tags are truncated to c bits; the term (e xor r_i) is XORed after the or-1 normalisation in the implementation, " +
    "so every tag is nonzero. The exact reference code follows this pseudocode line by line.");
  H.heading(doc, "3.3 Block boundaries, flush and squeeze", 3);
  H.paragraph(doc,
    "At every block boundary (pos = 256 bits, i.e. after 128 pairs), the old hash flush stores A_pre := A and replaces " +
    "A := trunc_c SHA-256(\"B\" || A || code(v) || blk), where blk is the zero-based block index. If the message ends " +
    "exactly at a block boundary, the output uses A_pre (the pre-flush value); otherwise it uses the current A. " +
    "The final output is O = SHA-256(\"S\" || A_out || code(v) || blk || L_le64 || 0). Including blk, the final vertex code " +
    "and the message length L binds the output positionally.");
  H.heading(doc, "3.4 Feistel flush v4+te-F", 3);
  H.paragraph(doc,
    "Write b = floor(c/2), a = c - b. Split A into a high part L = A >> b (a bits) and a low part R = A mod 2^b (b bits). " +
    "One Feistel round at a block boundary replaces A by A' = (R << a) | (L xor trunc_a SHA-256(\"BF\" || R || code(v) || blk)). " +
    "The inverse round is immediate: L = (A' mod 2^a) xor trunc_a SHA-256(\"BF\" || R || code(v) || blk), R = A' >> a, and " +
    "A = (L << b) | R. This is a bijection on {0,1}^c for each (v, blk); it restores the exact post-flush capacity n*2^c " +
    "and removes the boundary zero-difference channel. It costs about +0.8% of a block.");
  H.paragraph(doc,
    "Lemma 1 (Feistel flush is a bijection). Fix (v, blk), let F_{v,blk}(R) = trunc_a SHA-256(\"BF\" || R || code(v) || blk), " +
    "a = c - b, and let 0 <= A < 2^c with L = A >> b and R = A mod 2^b. The map A -> A' = (R << a) | (L xor F_{v,blk}(R)) " +
    "is a bijection on {0,1}^c.\n" +
    "Proof. From A' one recovers R = A' >> a and L = (A' mod 2^a) xor F_{v,blk}(R); then A = (L << b) | R. The two maps " +
    "are inverse to each other, hence A -> A' is bijective.", { size: 10 });

  H.heading(doc, "4 Mathematical analysis", 2);
  H.heading(doc, "4.1 The H/V/B pair chain and spectral oracle", 3);
  H.paragraph(doc,
    "For two messages differing in one bit, the pair of ARC states evolves as a Markov chain on unordered pairs with three " +
    "classes: H (A1=A2, v1!=v2), B (A1!=A2, v1!=v2) and V (v1=v2, A1!=A2). Absorption occurs when the full states " +
    "(v,A) coincide. With eps = 2^{-c} the hazard on class X is lambda_X = eps * mu_X * c_X, where mu_X and c_X are " +
    "computed from the pair chain; its quasi-stationary distribution (QSD) and hazard are found by power iteration.");
  H.paragraph(doc,
    "Definition 1 (pair-chain classes and finite-time oracle). For two ARC chains with states S1 = (v1,A1) and S2 = (v2,A2), " +
    "an unordered pair {S1,S2} with S1 != S2 belongs to class H if A1 = A2 and v1 != v2, to class V if v1 = v2 and A1 != A2, " +
    "and to class B if both vertices and accumulators differ. The absorbing set is S1 = S2. For a given (p,c,L), the " +
    "finite-time oracle eps_avg(L,c) is the probability that a pair of chains whose messages differ in one uniformly random " +
    "bit belongs to the absorbing set after processing L bits; it is computed from the exact transition recursion of this " +
    "pair chain (power iteration gives the QSD hazard lambda_X = 2^{-c} mu_X c_X for class X).");
  H.paragraph(doc,
    "Hypothesis H1 (finite-time pair-chain prediction). For each fixed (p,c,L) in the ten-test family, the number k of " +
    "zero-difference events among R independent random messages with one uniformly chosen flipped position is drawn from " +
    "Binomial(R, eps_avg(L,c)); equivalently, the zero-difference probability equals the oracle eps_avg(L,c). The protocol, " +
    "the ten (p,c,L) combinations and the two-sided exact binomial test were fixed before the fresh batches were run; " +
    "Holm correction is applied over the ten tests at family-wise level 0.05. Section 5 reports the outcome: H1 is not rejected.");
  H.paragraph(doc,
    "Theorem 1 (statics of X0(2)). Let p >= 23 be a prime, p = 11 (mod 12); let V be the set of finite t-values of X0(2) " +
    "with supersingular j(t) = (t+16)^3/t; n = |V| = (p+1)/4; D(t) = t(t+16)^2(t+64); f_0, f_1 are the roots of " +
    "F(t,z) = z^2 - t(t+48)z - 4096t = 0 in the fixed branch labelling ArcBase; P = (P_{f_0} + P_{f_1})/2 (independent of " +
    "the labelling: the pair {f_0(v), f_1(v)} is canonical). Then: (1) Delta_0 := {t in V : f_0(t) = f_1(t)} = {-64, -16}, " +
    "with j(-64) = 1728 and j(-16) = 0; (2) the distribution pi_{-64} = 1/(2n-1), pi_v = 2/(2n-1) for v != -64 is " +
    "stationary for P; if P is irreducible it is unique (strong connectivity checked for p = 191, 431, 983; not proved for " +
    "all p); (3) S_2 := sum_v pi_v^2 = (4n-3)/(2n-1)^2, D_0 := sum_{v in Delta_0} pi_v^2 = 5/(2n-1)^2, " +
    "pbar_B^stat := (S_2 - D_0)/(2(1 - S_2)) = (n-2)/(2(n-1)^2) = 1/(2n) - 1/(2n(n-1)^2); (4) for C := s_0 + s_1 " +
    "(depends on the ArcBase labelling), s_b = sum_w binom(N_b(w), 2), N_b(w) = #{v : f_b(v) = w}, and q := C/[n(n-1)]: " +
    "H = (2C-1)/(2n-1)^2 and h_0 := ||delta||_2^2 / q = (1 - 1/(2C))(1 - 1/(2n-1)^2), where delta(w) = A_0(w) - pi_w and " +
    "A_0(w) = sum_{v: f_0(v)=w} pi_v (the pi-weighted pullback, not N_0(w)/n).", { size: 10.5, gap: 8 });
  H.paragraph(doc,
    "Status of Theorem 1. The static part is a proved theorem for all primes p >= 23, p = 11 (mod 12); the uniqueness of " +
    "pi is conditional on irreducibility of P (checked for p = 191, 431, 983, not proved for all p); no uniform-in-p " +
    "asymptotic is claimed. P and pi do not depend on the branch labelling; C, H, h_0 and q are defined for the fixed " +
    "ArcBase labelling.", { size: 10, gap: 8 });
  H.paragraph(doc,
    "Table 1. QSD spectral oracle at c = 10 and the closed formula c_1 = h_0/4 + 5 S_2/(16 q) with C = s_0 + s_1, " +
    "q = C/[n(n-1)], S_2 = (4n-3)/(2n-1)^2, h_0 = (1 - 1/(2C))(1 - 1/(2n-1)^2); c_eff^oracle is the QSD hazard at c = 10; " +
    "the signed residual +0.11...0.13% is consistent with O(eps).", { size: 10 });
  H.table(doc, [
    ["p", "n", "C", "q n", "h_0", "c_eff oracle (c=10)", "c_1 (closed form)", "c_1 - oracle"],
    ["191", "48", "29", "0.617021", "0.9826497", "0.7539", "0.754765", "+0.000865 (+0.115%)"],
    ["431", "108", "55", "0.514019", "0.9908877", "0.8560", "0.857084", "+0.001084 (+0.127%)"],
    ["983", "246", "139", "0.567347", "0.9963987", "0.7995", "0.800469", "+0.000969 (+0.121%)"],
    ["1019", "255", "147", "0.578740", "0.9965948", "0.7887", "0.789644", "+0.000944 (+0.120%)"],
    ["2351", "588", "311", "0.529813", "0.9983916", "0.8387", "0.839680", "+0.000980 (+0.117%)"],
  ], { widths: [0.07, 0.07, 0.07, 0.11, 0.13, 0.15, 0.15, 0.25], size: 8.5 });
  H.paragraph(doc,
    "The empirical quantity h_meas(eps) = 2 lambda_H(eps)/(q eps) = h_0 + O(eps) (at c = 10: 0.9818, 0.9900, 0.9954, " +
    "0.9956, 0.9974 for p = 191, 431, 983, 1019, 2351) is shown only as a check, not as the definition of h_0. The static " +
    "constants are exact by Theorem 1: pbar_B^stat = (n-2)/(2(n-1)^2), S_2 = (4n-3)/(2n-1)^2, and h_0 is the explicit " +
    "function of C = s_0+s_1 above (values 0.98265-0.99839 for the five primes). For the aggregated chain, Theorem 2 below " +
    "gives the leading order lambda^agg(eps) = eps (H + (5/8) S_2) + O(eps^2) and c_eff^agg = h_0/4 + 5 S_2/(16 q) + O(eps). " +
    "The earlier heuristic leading-order fit is not used in this version. For the exact tagged chain the difference is " +
    "controlled by H-tag (H-X0 block below). Only mu_V n ~ 1 remains an empirical conjecture; H-C is an open hypothesis " +
    "about the ArcBase calibration.", { size: 10.5, gap: 8 });

  H.paragraph(doc,
    "Proposition S3 (collisions and calibration). For any prime p >= 23, p = 11 (mod 12), and any branch calibration: " +
    "(1) S_3-parametrisation on P^1_r: t(r) = 64 r^2/(1-r^2), f(r) = 512 r(r+1)/(r-1)^2, tau(r) = -r, " +
    "sigma(r) = (r+1)/(3r-1); common orbits of size 6 correspond to three vertices, the number of common layers is " +
    "G = (p-11)/12, and n = 3(G+1) = (p+1)/4; (2) each common layer contributes exactly 0 or 2 to C = s_0+s_1; the " +
    "j = 1728 layer contributes 1; the j = 0 layer contributes 0; (3) with the combinatorial A (number of common layers " +
    "with contribution 2) and B_al = G - A: C = 1 + 2A = 2G + 1 - 2 B_al = 2n/3 - 1 - 2 B_al, 0 <= A <= G; in particular " +
    "C is always odd and 1 <= C <= 2n/3 - 1; (4) on clean common layers (D(t) not in F_p at all three vertices), with " +
    "a = eta(r), b = eta(sigma r), c = eta(sigma(-r)), eta(r) = chi_p(Im s_0(r)) (where s_0(r) is the root of D(t(r)) in " +
    "the calibration used), we have E_1 = ab, E_2 = -ac, E_3 = bc, E_1 E_2 E_3 = -1; alignment is equivalent to " +
    "E_1 = E_2 = E_3 = -1 (that is b = -a, c = a), the misalignment indicator equals (3 + E_1 + E_2 + E_3)/4, and " +
    "A_clean = (3/4) G_clean + (1/4) sum_{clean O} (E_1 + E_2 + E_3), |A - A_clean| <= G - G_clean; on unclean layers the " +
    "sign formula does not apply, but the contribution of the layer is still 0 or 2; (5) in the class of all calibrations " +
    "(independent choice of orientations on common layers) the extreme values C = 1 (A = 0) and C = 2n/3 - 1 (A = G) are " +
    "attained; for each fixed calibration 1 <= C <= 2n/3 - 1. Hence there is no calibration-invariant lower bound C >~ n. " +
    "For the fixed ArcBase calibration the strong form of H-C is equivalent to A >= c G and h_0 = 1 + O(1/n).",
    { size: 10.5, gap: 8 });
  H.paragraph(doc,
    "Status of Proposition S3. Proved algebraically for all primes p >= 23, p = 11 (mod 12), and all calibrations. " +
    "Remark (archival check). i-0104 checked the S3 identities and the layer contributions for the ArcBase calibration on " +
    "16 primes p = 11 (mod 12) (23, 47, 59, 71, 83, 107, 131, 167, 179, 191, 227, 239, 251, 263, 431, 983); this is a " +
    "control, not a proof. Control values: C = 29, 55, 139 with (s_0,s_1) = (15,14), (28,27), (70,69) and " +
    "(C,A,B_al) = (29,14,1), (55,27,8), (139,69,12). For p = 1019 (n = 255, C = 147, (s_0,s_1) = (74,73), G = 84, " +
    "A = 73, B_al = 11) and p = 2351 (n = 588, C = 311, (s_0,s_1) = (156,155), G = 195, A = 155, B_al = 40) the values " +
    "are archival from i-0089 (consistent with q_merge in i-0087); these two primes were not covered by i-0104.",
    { size: 10, gap: 8 });
  H.paragraph(doc,
    "Lemma L-Sym (symmetric square and resolvent). Let lambda_1 = 1 be a simple eigenvalue of P, " +
    "mu_P = max_{k >= 2} |lambda_k| < 1, pi the stationary distribution of P, Q_0 the zero-order aggregated chain on " +
    "S = B union V (states H are not included in Q_0), and pi_0 the stationary distribution of Q_0. Then: (1) " +
    "Q_0 = Sym^2(P) (up to transposition), dim S = n(n+1)/2, and pi_0(B_{ij}) = 2 pi_i pi_j for i < j, " +
    "pi_0(V_v) = pi_v^2; (2) spec Q_0 = {lambda_i lambda_j : 1 <= i <= j <= n} with algebraic multiplicity, 1 is simple " +
    "for Q_0, and gamma_rad := 1 - max_{lambda in spec Q_0, lambda != 1} |lambda| = 1 - mu_P <= " +
    "gamma_dist := dist(1, spec Q_0 minus {1}); (3) if P is diagonalisable in l^2(pi) and " +
    "kappa_P = ||S||_{2,pi} ||S^{-1}||_{2,pi}, then for the reduced resolvent " +
    "R_0 = (I - Q_0 + 1 pi_0)^{-1} (I - 1 pi_0): ||R_0||_{2,pi_0 -> 2,pi_0} <= kappa_P^2 / gamma_dist <= " +
    "kappa_P^2 / (1 - mu_P); (4) for any mu in (mu_P, 1): ||R_0||_{inf -> inf} <= 2 + 2 C_P(mu) mu/(1-mu) + " +
    "C_P(mu)^2 mu^2/(1-mu^2) <= 2 + (2 C_P(mu) + C_P(mu)^2)/(1-mu), where " +
    "C_P(mu) = sup_{m >= 0} mu^{-m} ||P^m - 1 pi||_{inf -> inf}.", { size: 10.5, gap: 8 });
  H.paragraph(doc,
    "Status of Lemma L-Sym. Proved at fixed p under the stated spectral conditions (items 1-2: simple 1 at P and " +
    "mu_P < 1; item 3: additionally P diagonalisable; item 4: for any mu in (mu_P, 1) without diagonalisability). No " +
    "uniform-in-p bounds are claimed; sup_p mu_P, sup_p kappa_P (or sup_p C_P(mu_*)) and sup_p ||R_0|| are separate " +
    "hypotheses H-gap-sp and H-gap-cond. Note gamma_rad = 1 - mu_P <= gamma_dist; for the ArcBase calibration at " +
    "p = 191, 431, 983, 2351, mu_P = 1/sqrt(2) and gamma_dist = 0.38148, 0.37533, 0.35793, 0.32114, strictly larger than " +
    "1 - mu_P = 0.29289 (no equality; finite numerical check, not a proof of H-gap-sp).", { size: 10, gap: 8 });
  H.paragraph(doc,
    "Theorem 2 (conditional, first order, aggregated chain). Let p >= 23, p = 11 (mod 12); fix the ArcBase calibration " +
    "and one concrete aggregated H/B/V chain T^agg (build_chain c93 or gen i-0096; the numerical table uses gen). Let 1 " +
    "be a simple eigenvalue of Q_0 (sufficient: P irreducible and aperiodic; irreducibility alone is not sufficient). " +
    "Then at fixed p and eps = 2^{-c} -> 0, with QSD hazard lambda^agg(eps) = 1 - rho(T^agg(eps)): " +
    "lambda^agg(eps) = eps (H + (5/8) S_2) + O(eps^2), c_eff^agg(eps) := lambda^agg(eps)/(2 q eps) = h_0/4 + " +
    "5(4n-3)/(16 q (2n-1)^2) + O(eps) = h_0/4 + 5/(16 q n) + 5(n-1)/(16 q n (2n-1)^2) + O(eps), with the explicit " +
    "remainder bound |c_eff^agg(eps) - h_0/4 - 5(4n-3)/(16 q (2n-1)^2)| <= eps C_2/(2 q) + O(eps^2), where V_1, B_0 " +
    "are from the L2' expansion and C_2 <= ||pi_0 V_1||_1 ||R_0||_{inf -> inf} ||V_1 1||_inf + " +
    "Lambda_1 ||pi_0 B_0 1||, Lambda_1 := H + (5/8) S_2.", { size: 10.5, gap: 8 });
  H.paragraph(doc,
    "Status of Theorem 2. Conditional theorem (proved at fixed p and simple 1 at Q_0; T^agg fixed); not an unconditional " +
    "statement for all p. At c = 6 the expansion is not quantitative without the next term; for the uniform closed " +
    "formula one needs uniform bounds on C_2/q and on the O(eps^2) remainder (H-rem) and the other items of H-X0. " +
    "Lambda_1 = H + (5/8) S_2 must not be confused with lambda_1 = 1 (the eigenvalue of P).", { size: 10, gap: 8 });
  H.paragraph(doc,
    "Hypotheses H-X0 (five independent items; H-C0 is an auxiliary condition for the sign route of H-C, not a consequence " +
    "of H-C(strong)).", { size: 10.5 });
  H.bullets(doc, [
    "H-C (ArcBase). Strong form: there exists c > 0 such that A >= c G for all sufficiently large p = 11 (mod 12) " +
      "(equivalently C >~ n and h_0 = 1 + O(1/n)); weak form: A -> infinity (equivalently C -> infinity and h_0 -> 1). " +
      "There is no calibration-invariant bound C >~ n; H-C is meaningful only for the fixed ArcBase calibration. " +
      "Auxiliary H-C0: G - G_clean = o(G) (needed for the sign route via S3; does not follow from H-C(strong)).",
    "H-gap-sp. There exists mu_* < 1 with sup_p mu_P <= mu_*, where 1 is a simple eigenvalue of P for the primes " +
      "considered (for instance P irreducible and aperiodic). Then, by L-Sym, gamma_dist(Q_0) >= 1 - mu_P >= 1 - mu_* > 0 " +
      "uniformly (an inequality, not an equality). Not proved; only finite checks: mu_P = 1/sqrt(2) for p = 191, 431, " +
      "983, 2351 (not a proof).",
    "H-gap-cond. Either P is diagonalisable for all primes considered and sup_p kappa_P < infinity, or there exists " +
      "mu_* < 1 with sup_p mu_P < mu_* and sup_p C_P(mu_*) < infinity. Then, together with H-gap-sp (or if the first " +
      "alternative additionally has sup_p mu_P <= mu_* < 1), sup_p ||R_0|| < infinity by the L-Sym bounds. Not proved; " +
      "a gap alone does not give uniform conditioning.",
    "H-rem (uniformity of C_2 and of the remainder). sup_p C_2/q <= C_*; this includes uniform bounds on ||pi_0 V_1||_1, " +
      "||V_1 1||_inf, ||pi_0 B_0 1|| and the lower bound q >~ 1/n (the latter from H-C). For the uniform closed formula " +
      "with remainder O(eps) + O(1/n) one also needs a uniform bound on the O(eps^2) term (or a direct bound <= C_* eps " +
      "for eps <= eps_0). Not proved.",
    "H-tag (direct form, main). For the exact tagged chain averaged over uniform r and the chosen T^agg there exist " +
      "constants C_tag, D_tag (depending on the fixed p; in the uniform version absolute constants) such that for " +
      "sufficiently small eps: |c_eff^tag(eps) - c_eff^agg(eps)| <= C_tag eps + D_tag/n + O(eps^2) (H-tag-direct), with " +
      "a single threshold eps <= eps_0 in the uniform version. With bounded D_tag, H-C(strong) gives D_tag/n = O(1/n), so " +
      "this term is absorbed into O(1/n); C_tag eps is absorbed into O(eps). The formulation does not require (T_mix) and " +
      "allows a non-zero limit of c_eff^tag - c_eff^agg of order 1/n at fixed p; it does not imply c_eff^tag -> c_1 at " +
      "fixed p. Alternative lift form (conditional only): introduce (T_nz) (no unaccounted identical zero XOR relations) " +
      "and (T_mix): D_mix(p) = limsup_{eps -> 0} eps^{-2} |lambda^ex(eps) - lambda^nz(eps)| < infinity. Under " +
      "(T_nz)+(T_mix), D_tag^lift(p) = (1 + ||R^nz||_{inf -> inf}) D_row(p) + D_mix(p) is finite and " +
      "|lambda^ex(eps) - lambda^agg(eps)| <= eps^2 D_tag^lift(p) + O(eps^3), |c_eff^tag(eps) - c_eff^agg(eps)| <= " +
      "eps D_tag^lift(p)/(2 q) + O(eps^2). Without (T_mix) this bound is not justified; D_mix is not automatically " +
      "finite. For the uniform formula one additionally needs sup_p D_tag^lift(p)/(2 q) < infinity and a uniform lift " +
      "resolvent. All H-tag formulations refer to averaging over r; for a fixed deterministic SHA sequence a separate " +
      "hypothesis or including r_i in the state is required. No parity lemma or parity lift is used."
  ], { size: 9.6 });
  H.paragraph(doc,
    "Status of H-X0. All five items are open hypotheses; none is proved for all p. Numerical values A/G, mu_P = 1/sqrt(2) " +
    "on four primes and the S3 check on 16 primes are not proofs.", { size: 10, gap: 8 });
  H.paragraph(doc,
    "Conditional consequence (closed formula). Under H-C(strong) + H-gap-sp + H-gap-cond + H-rem + H-tag (for the sign " +
    "route of H-C additionally H-C0), for the ArcBase calibration: c_eff^tag(eps) = 1/4 + 5/(16 q n) + " +
    "5(n-1)/(16 q n (2n-1)^2) + O(eps) + O(1/n) uniformly in p -> infinity, p = 11 (mod 12), and eps = 2^{-c} -> 0 " +
    "within the conditions of H-tag (a single threshold eps <= eps_0 in the uniform version; at fixed p the threshold " +
    "may depend on p). This is a conditional formula; without any of the items it cannot be stated as proved. In " +
    "particular, without H-tag it refers only to the aggregated chain, not to the exact tagged one.",
    { size: 10.5, gap: 8 });
  H.paragraph(doc, "Status summary (unnumbered).", { size: 10 });
  H.table(doc, [
    ["Block", "Claim in this version", "Key caveat"],
    ["Theorem 1 (statics)", "proved", "uniqueness of pi conditional (irreducibility checked for 191, 431, 983)"],
    ["Proposition S3", "proved", "clean/unclean layers; extreme C in the class of calibrations; i-0104 control on 16 primes; C(1019)=147, C(2351)=311 archival (i-0089)"],
    ["Lemma L-Sym", "proved at fixed p (spectral conditions)", "item 3 needs diagonalisability; item 4 any mu in (mu_P, 1); no uniformity in p"],
    ["Theorem 2", "conditional theorem", "fixed p, simple 1 at Q_0, chosen T^agg = gen; not quantitative at c = 6"],
    ["H-X0 (5 items)", "open hypotheses", "H-C (+H-C0), H-gap-sp, H-gap-cond, H-rem, H-tag; none proved for all p"],
    ["Closed formula", "conditional consequence", "only under all items of H-X0; not proved"],
    ["Numerical part", "closed", "numbers from i-0096-i-0105; no new series required"],
  ], { widths: [0.17, 0.25, 0.58], size: 8.5 });

  H.heading(doc, "4.2 Mixing and spectral remarks", 3);
  H.paragraph(doc,
    "Let P be the vertex transition matrix of the forward-only chain: for every vertex v with f0(v) != f1(v), " +
    "P[v,f0(v)] += 1/2 and P[v,f1(v)] += 1/2; at a Delta=0 vertex (f0(v) = f1(v)), P[v,f0(v)] += 1. By Theorem 1, for " +
    "every prime p >= 23, p = 11 (mod 12), the distribution pi_{-64} = 1/(2n-1), pi_v = 2/(2n-1) for v != -64 is " +
    "stationary for P (proved); it is unique if P is irreducible (strong connectivity checked for p = 191, 431, 983; not " +
    "proved for all p). The special vertex is t = -64 (j = 1728). Direct numerical diagonalisation for " +
    "p = 191, 431, 983, 2351 gives mu_P = |mu_2| = 1/sqrt(2) = 0.7071 (a finite check, not a proof of H-gap-sp). For " +
    "these primes gamma_rad = 1 - mu_P = 0.29289 and gamma_dist = 0.38148, 0.37533, 0.35793, 0.32114 (strictly larger " +
    "than 1 - mu_P = 0.29289). The standard spectral-gap bound then gives total-variation decay of order " +
    "mu_P^t = mu_2^t (up to the usual prefactor; mu_P = |mu_2|); empirically the length L128 for 128-bit mixing is " +
    "258.9-262.9 over eleven primes. For the ARC pair chain the same gap controls the transient before the QSD, but we " +
    "use power iteration rather than an analytic bound for the finite-time oracle. Theorem 1 and Proposition S3 are " +
    "proved; uniform statements require the open hypotheses H-X0; no proof of H-X0 is claimed.");
  H.paragraph(doc,
    "Remark 1 (stationarity normalisation). With this pi, sum_v pi_v^2 = (1 + 4(n-1))/(2n-1)^2 = (4n-3)/(2n-1)^2; " +
    "hence, by Theorem 1, n sum_v pi_v^2 = n(4n-3)/(2n-1)^2 = 1 + 1/(4n) - 1/(4n(2n-1)^2) is an exact identity, and " +
    "the stationarity of pi is proved (uniqueness under irreducibility of P). Values: 1.005208, 1.002315, 1.001016, " +
    "1.000980, 1.000425 for n = 48, 108, 246, 255, 588 (p = 191, 431, 983, 1019, 2351), which is the normalised " +
    "collision ratio quoted in Section 4.3.");
  H.heading(doc, "4.3 Collision oracle and exact tagged collision-chain check", 3);
  H.paragraph(doc,
    "Heuristic 1 (stationary collision predictor; not a theorem). For two independent messages the pair chain gives " +
    "p_coll = 2^{-c} sum_v pi_v^2 + O(eps^2), equivalently p_coll/(1/(n 2^c)) = n sum_v pi_v^2 + O(eps). On X0(2), " +
    "n sum_v pi_v^2 = n(4n-3)/(2n-1)^2 = 1.005208, 1.002315, 1.001016 for p = 191, 431, 983 (exact by Theorem 1); on ten " +
    "random 2-out graphs the same ratio is 1.545-2.629. The static predictor pbar_B = " +
    "(sum_{i<j} pi_i pi_j p_ij)/(sum_{i<j} pi_i pi_j), with p_ij = (1/4) sum_{b,b'} [f_b(i) = f_{b'}(j)], is accurate " +
    "to 0.03-0.07% on 20+10 graphs; the static identities pbar_B^stat and S_2 are exact by Theorem 1, while the formula " +
    "p_coll = 2^{-c} sum_v pi_v^2 + O(eps^2) itself remains a heuristic for the dynamics of independent messages " +
    "(Heuristic 1), not a statement of Theorem 1. An exact tagged collision-chain calculation (v, Delta A) for " +
    "p = 191, c = 6, L = 256 gives ratio 0.998683 against n sum pi^2 = 1.005208 (-0.65%), M = 75 264 states " +
    "(75 216 H/V/B + 48 E(v)), nnz = 18 288 640, 128 steps - in agreement with the oracle. The exact tagged chain at " +
    "c = 6 for p = 191 and 431 is compared with the aggregated gen chain in Table 2b (Section 5).");
  H.heading(doc, "4.4 Generic multi-block bounds", 3);
  H.paragraph(doc,
    "Joux multicollisions: 4-collision at c = 10 gives 520 blocks (theory 555.7) and at c = 16 4188 blocks (theory 4445.8); " +
    "8-collision (3 blocks) at c = 10 gives 754.2 +- 135.0 for the old flush (theory 670.8) and 1097.0 +- 96.1 for the " +
    "Feistel flush (theory 833.6). Kelsey-Schneier second preimages are blocked by positional binding: the block index enters " +
    "the flush, the global step index enters SHA-256(\"W\" || A || i) and r_i, and L enters the final hash; on a " +
    "position-independent MD-like variant the attack passes with 12 201 blocks versus 4183.5. Herding diamonds of width 2 and 4 " +
    "work for equal-length messages; variable-length herding is blocked by the same binding.");
  H.paragraph(doc,
    "For a 256-bit prime, generic output bounds are 2^128 (collision) and 2^256 (second preimage); Joux gives k*2^255; a " +
    "Kelsey-Schneier attack would need L > 2^262 bits. The internal state n*2^c ~ 2^510 bounds structural attacks only. " +
    "Important scope statement: Theorem 1 and Proposition S3 are proved; Lemma L-Sym (at fixed p, with the stated " +
    "spectral conditions) and Theorem 2 (conditional at fixed p) are separated from heuristic arguments on " +
    "mixing/expanders in Sections 4.2-4.4. No collision or preimage resistance is proved; the toy-graph oracle " +
    "comparisons in Section 5 are the only claims we call 'verified'.");

  H.heading(doc, "5 Statistical evaluation", 2);
  H.paragraph(doc,
    "Protocol. For each test we draw R random messages of length L, flip one uniformly chosen message position j, and count " +
    "zero-difference events (identical final output). The empirical rate k/R is compared with the finite-time oracle " +
    "eps_avg(L,c) by an exact two-sided binomial test and a Wilson 95% confidence interval. The family of ten tests is " +
    "corrected by Holm and Bonferroni; we also give the Stouffer combined Z. All tests use p in {191, 431, 983, 1019, 2351} " +
    "and are on toy graphs; the tests were fixed before running the fresh batches.");

  H.paragraph(doc, "Table 2. Ten empirical zero-difference tests (c, L, p) against the finite-time oracle (protocol-exact eps_avg).", { size: 10 });
  H.table(doc, [
    ["p", "c", "L", "observed k/R", "oracle", "z", "binom p", "Wilson 95% CI"],
    ["191", "6", "8192", "869/2000 = 0.43450", "0.42920209", "+0.48", "0.6353", "[0.4129, 0.4563]"],
    ["431", "6", "8192", "1166/5000 = 0.23320", "0.22579927*", "+1.25", "0.2108", "[0.2217, 0.2451]"],
    ["983", "6", "8192", "4763/41300 = 0.11533", "0.11238214", "+1.89", "0.0584", "[0.1123, 0.1184]"],
    ["191", "10", "8192", "1502/40000 = 0.03755", "0.03799", "-0.46", "0.6566", "[0.0357, 0.0395]"],
    ["191", "8", "256", "440/80000 = 0.00550", "0.005704", "-0.77", "0.4667", "[0.00501, 0.00604]"],
    ["191", "10", "8192", "701/20000 = 0.03505", "0.03799", "-2.17", "0.0291", "[0.03259, 0.03769]"],
    ["431", "10", "8192", "366/20000 = 0.01830", "0.01630", "+2.23", "0.0274", "[0.01653, 0.02025]"],
    ["983", "10", "8192", "154/20000 = 0.00770", "0.00760", "+0.16", "0.8706", "[0.00658, 0.00901]"],
    ["1019", "10", "8192", "152/20000 = 0.00760", "0.00740", "+0.33", "0.7412", "[0.00649, 0.00890]"],
    ["2351", "10", "8192", "92/30000 = 0.003067", "0.00326160**", "-0.59", "0.6124", "[0.00250, 0.00376]"],
  ], { widths: [0.055, 0.05, 0.07, 0.22, 0.10, 0.07, 0.10, 0.235], size: 8.5 });
  H.paragraph(doc,
    "Footnote to Table 2. * Survival rescaling by the exact lambda/eps = 0.008162158 (i-0102), not a finite-time " +
    "recursion; eps_T = 0.23467617. ** Exact finite-time recursion (i-0099; 20.16 s; eps_T = 0.00326397, " +
    "S_end = 0.993727085326), not a QSD estimate. Notes: all oracles in this table are the protocol-exact " +
    "eps_avg^exact(L,c) (i-0100; the earlier S[0] = 1 convention in the phase evaluator added 1/4096 = 0.00024414 and is " +
    "fixed); the phase means 0.42929383, 0.22320183, 0.11241257 (191, 431, 983) differ from the protocol values by at " +
    "most 1.0e-4 and are not used. The six unchanged rows use protocol-exact eps_avg oracles (i-0093). eps_T: 191 - " +
    "0.46443446; 431 - 0.23193381 (rescaled 0.23467617); 983 - 0.11448311. Feistel control (exact): 191 - " +
    "0.46165323/0.42691391 (exact 0.42691349); 431 - 0.23012075/0.22151829 (exact 0.22151808); 983 - " +
    "0.11350555/0.11146707 (exact 0.11146696).", { size: 9.5, gap: 8 });
  H.paragraph(doc,
    "After Holm correction over the ten tests the minimum adjusted p-value is 0.274 (exact 0.2735; row 431 at c = 10; row " +
    "191 at c = 10 has the same step-down value after monotonicity; Bonferroni 0.2735; the two raw p-values near 0.03 do " +
    "not survive multiplicity correction). Stouffer over the ten tests with protocol-exact oracles: Z = 0.7457, p = 0.4559 " +
    "(sum of z = 2.3581). Combining the fresh p = 191, c = 10 batch with the earlier 20 000 trials gives " +
    "2203/60000 = 0.036717 (z = -1.63, p = 0.105); combining the fresh p = 2351 batch with the duplicate 10 000 batch " +
    "gives 118/40000 = 0.002950 against 0.00326160 (z = -1.09, p = 0.293). None of the ten tests rejects the oracle after " +
    "Holm correction; the linear approximation fails at 16 sigma for the first row.", { size: 10 });
  H.paragraph(doc,
    "Table 2b. Exact tagged QSD chain (v, Delta A) versus the aggregated gen chain at c = 6 (c_eff = lambda/(2 q eps)).",
    { size: 10 });
  H.table(doc, [
    ["p", "c_1", "c_eff^gen", "c_eff^tag", "tag - gen", "% to gen", "(tag - gen)/eps", "tag - c_1"],
    ["191", "0.75477", "0.74814", "0.76257", "+0.01443", "+1.93%", "+0.924", "+0.00780"],
    ["431", "0.85708", "0.84600", "0.85747", "+0.01147", "+1.36%", "+0.734", "+0.00039"],
    ["983", "-", "-", "not built (>= 5.6 GB); range +1.3...1.9% is an estimate", "-", "-", "-", "-"],
  ], { widths: [0.06, 0.09, 0.11, 0.26, 0.11, 0.10, 0.14, 0.13], size: 8.5 });
  H.paragraph(doc,
    "Footnote to Table 2b. Exact tagged QSD chains (v, Delta A) at c = 6: lambda/eps = 0.019605 (191) and 0.008162158 " +
    "(431); T^agg = gen (i-0096). The effective ratios 0.924 and 0.734 are c = 6 only, not the asymptotic D_tag/(2 q) " +
    "and not D_tag^lift/(2 q); the compensation at 431 (tag - c_1 = +0.00039) is a gen, c = 6 observation, not a " +
    "universal cancellation. The exact 983 chain is not built (memory >= 5.6 GB); Delta lambda = +1.3...1.9% is an " +
    "estimate, not an exact computation. Exact 431 c = 6 QSD run (i-0102): lambda/eps = 0.008162158 (+1.356% to gen " +
    "0.008053; +0.917% to baseline 0.008088), channels H/B/V = 29.51/41.79/28.70%, 57 iterations, 239.0 s, peak 1.18 GB, " +
    "nnz = 92 783 017. Exact tagged collision-chain check for 191 (i-0098): ratio 0.998683 vs n S_2 = 1.005208 (-0.65%), " +
    "M = 75 264 states (75 216 H/V/B + 48 E(v)), nnz = 18 288 640, 128 steps.", { size: 9.5, gap: 8 });

  H.heading(doc, "5.1 Forward-only A-chain baseline (CGL-style)", 3);
  H.paragraph(doc,
    "As a mixing reference we use the forward-only vertex walk (A-chain) on the same graph, with one message bit per step. " +
    "This is the forward-only chain underlying CGL, not the full CGL non-backtracking hash (which forbids immediate " +
    "backtracking), so we label it 'forward-only A-chain baseline (CGL-style)' rather than claiming a CGL baseline. " +
    "Table 3 reports S = 8192 messages of L = 64 steps, the chi-square statistic against the chain's own stationary " +
    "distribution pi, and the second eigenvalue magnitude mu_2.");
  H.table(doc, [
    ["p", "n", "chi2/df", "p-value", "mu_2", "pi_min, pi_max"],
    ["191", "48", "1.095", "0.304", "0.7071", "0.01053, 0.02105"],
    ["431", "108", "0.937", "0.666", "0.7071", "0.00465, 0.00930"],
    ["983", "246", "0.827", "0.978", "0.7071", "0.00204, 0.00407"],
  ], { widths: [0.09, 0.09, 0.14, 0.14, 0.14, 0.40], size: 9.5 });
  H.paragraph(doc,
    "The baseline is well mixed at L = 64 on all three graphs and confirms that the vertex chain's stationary distribution " +
    "is non-uniform (one special vertex has half the weight of the others).", { size: 10 });

  H.heading(doc, "5.2 Holdout test for the four survivors", 3);
  H.paragraph(doc,
    "The earlier screening tuned the walk length T on the same seeds. To avoid selection bias we split seeds: the best T " +
    "is chosen on five training seeds (the minimum of the mean chi2/df over 20 consecutive T values), then evaluated once " +
    "on five independent holdout seeds. Table 4 reports the result; all four survivors pass on the holdout set.");
  H.table(doc, [
    ["code", "T* (train)", "train chi2/df", "holdout mean +- sd", "95% CI", "holdout p"],
    ["2.5", "23", "0.937", "0.978 +- 0.131", "[0.815, 1.141]", "0.549"],
    ["4.3", "10", "0.838", "0.875 +- 0.170", "[0.664, 1.086]", "0.714"],
    ["5.10", "8", "0.843", "1.189 +- 0.236", "[0.896, 1.482]", "0.176"],
    ["2.4", "27", "1.051", "1.027 +- 0.263", "[0.700, 1.354]", "0.422"],
  ], { widths: [0.10, 0.12, 0.15, 0.24, 0.20, 0.15], size: 9.2 });

  H.heading(doc, "5.3 Feistel checks and collision data", 3);
  H.paragraph(doc,
    "For v4+te-F the flush map is a bijection on {0,1}^c for every (v, blk); this was checked exhaustively at c = 16 " +
    "and for odd c = 5, 7. Collisions at L = 512, N = 16384 per seed, c = 16 over three seeds give 122 collisions against " +
    "the oracle mean 128.66 (z = -0.59, Poisson p = 0.59); zero-difference at c = 16 is 0/3000 on all four tested " +
    "pairs (upper 95% bound about 0.00123). The Feistel flush costs +0.8% of a block. The exact tagged collision-chain " +
    "check of Section 4.3 (i-0098) gives ratio 0.998683 versus n S_2 = 1.005208 for p = 191, c = 6, L = 256 " +
    "(M = 75 264 states = 75 216 H/V/B + 48 E(v); nnz = 18 288 640; 128 steps; -0.65%). The exact tagged QSD chain at " +
    "c = 6 for p = 431 (i-0102) gives lambda/eps = 0.008162158 (+1.356% to gen 0.008053; +0.917% to baseline 0.008088), " +
    "channels H/B/V = 29.51/41.79/28.70%, 57 iterations, 239.0 s, peak 1.18 GB, nnz = 92 783 017. The exact 983 chain is " +
    "not built (memory >= 5.6 GB); Delta lambda = +1.3...1.9% is an estimate.");

  H.heading(doc, "6 Design of p and practical relevance", 2);
  H.paragraph(doc,
    "Design criterion. In the family p = 4*3^b - 1 the best prime <= 10000 is p = 971 (n = 243) with QSD oracle " +
    "c_eff = 0.8948 (c = 10) and closed-form c_1 = 0.89596 (C = 117, recovered from the archived q n; S3-consistent " +
    "B_al = 22). Primes 311 and 263 give QSD oracle 0.7201/0.7204 (c_1 = 0.72086/0.72125, C = 51/43 recovered from the " +
    "archived q n; C = 43 is explicit in i-0104; S3-consistent B_al = 0) against 0.7539 at 191; shuffled X0(2) gives 0.7539 -> 0.7640 (191) and " +
    "0.8560 -> 0.8593 (431) (QSD oracle; the c_1 formula does not apply to shuffled graphs). Among 306 primes " +
    "p == 11 mod 12 <= 10000 all have pbar_B n ~ 0.5 by Theorem 1 (pbar_B^stat = (n-2)/(2(n-1)^2), an explicit function " +
    "of n); the ordering by q_merge n alone is not the design criterion. The design criterion is to maximise " +
    "c_1 = h_0/4 + 5 S_2/(16 q) = 1/4 + 5/(16 q n) + 5(n-1)/(16 q n (2n-1)^2) + O(1/n) using the closed formula: the term " +
    "5/(16 q n) decreases with q n, while C must be sufficiently large for h_0 = 1 + O(1/n) (open hypothesis H-C); n S_2 " +
    "and pbar_B^stat are explicit functions of n.");
  H.paragraph(doc, "Motivation and practical relevance", { size: 11 });
  H.bullets(doc, [
    "Why this work exists. CGL is a post-quantum hash candidate with a provable collision-resistance reduction under an " +
      "isogeny assumption, but it is not a sponge and its differential behaviour is not quantitatively understood. A broad " +
      "screen of 42 variants (Appendix A) showed that most naive walk/sponge modifications fail even a minimal uniformity " +
      "filter; the ARC sponge is the follow-up construction selected for a quantitative spectral and finite-time analysis.",
    "Research tool. The spectral oracle and finite-time simulator let a designer estimate the effective capacity c_eff and " +
      "choose c and L before implementing a candidate at cryptographic primes; the small p = 191 graph gives a fast " +
      "screening benchmark for future variants.",
    "Potential protocol uses. Once cryptanalysed at production primes p ~ 2^256, an isogeny-based sponge could serve in " +
      "variable-length hashing, commitments, Fiat-Shamir transforms, and hashing into isogeny graphs, complementing CGL-type primitives.",
    "Negative results as a resource. Appendix A records 38 failed screening records (34 unique functions) with reasons " +
      "(bias, degeneracy, non-vertex state, density artefacts); this prevents wasted implementation effort and documents " +
      "which simple modifications are not viable.",
    "Scope and deployment status. This is a research prototype on toy graphs p = 191,...,2351. No production hash, no " +
      "standardisation claim, and no security proof is made; a practical deployment needs cryptanalysis at p ~ 2^256 and " +
      "a proof of the five hypotheses H-X0 (or their analogues)."
  ], { size: 10 });

  H.heading(doc, "7 Limitations and security discussion", 2);
  H.paragraph(doc,
    "The numbers in this paper measure differential and collision behaviour on toy graphs; they do not establish collision " +
    "resistance, preimage resistance or any other cryptographic property. Theorem 1 (including pbar_B^stat and S_2) and " +
    "Proposition S3 are proved; Theorem 2 is conditional at fixed p; the uniform closed formula for the exact tagged chain " +
    "is a conditional consequence of the five open hypotheses H-X0. The remaining empirical scaling law is mu_V n ~ 1. " +
    "The finite-time oracle is computed numerically from the H/V/B pair chain (with a scipy.sparse recursion for large " +
    "state spaces): exact finite-time recursion for p = 2351, c = 10 took 20.16 s; the exact 431, c = 6 QSD run took " +
    "239.0 s and 1.18 GB; the exact 983, c = 6 chain is not built (memory >= 5.6 GB), and Delta lambda = +1.3...1.9% is " +
    "an estimate. The sequentiality assumption and the clock/VDF/keyed lines mentioned in the screening appendix are " +
    "frozen and outside the scope of the ARC sponge construction. A full cryptanalysis at 256-bit p remains future work.");
  H.paragraph(doc,
    "Relation to the earlier screening note. The screening note was rejected by the Cryptology ePrint Archive on 25 " +
    "December 2026. Its content is retained here only as a negative-results appendix and as motivation; the present paper is " +
    "self-contained and does not depend on the earlier submission.");

  H.heading(doc, "8 Availability and references", 2);
  H.paragraph(doc,
    "Code and data: https://github.com/Ufagep/x02-walk-screening (branch Ufagep-upload-1). The implementation of the ARC " +
    "sponge is in the companion scripts; the definitions and pseudocode above are self-contained.");
  H.paragraph(doc,
    "References: (1) D.X. Charles, E.Z. Goren, K.E. Lauter, Cryptographic hash functions from expander graphs, " +
    "J. Cryptology 22 (2009), 93-113; ePrint 2006/021. (2) J.J. Chi-Dominguez, E. Ochoa-Jimenez, R.N. Pontaza-Rodas, " +
    "Let us walk on the 3-isogeny graph: efficient, fast, and simple, ePrint 2025/691. (3) M. Mamah, J. Doliskani, D. Jao, " +
    "Spectral Theory of Isogeny Graphs and Quantum Sampling of Secure Supersingular Elliptic Curves, ePrint 2026/171. " +
    "(4) R. Ohashi, H. Onuki, A collision attack on the LTZ hash function..., ePrint 2025/1776. (5) W. Castryck, T. Decru, " +
    "An efficient key recovery attack on SIDH, ePrint 2022/975. (6) B. Sterner, Commitment schemes from supersingular " +
    "elliptic curve isogeny graphs, ePrint 2021/1031. (7) A. Joux, Multicollisions in iterated hash functions, CRYPTO 2004. " +
    "(8) J. Kelsey, B. Schneier, Second preimages on n-bit hash functions..., EUROCRYPT 2005.", { size: 9.5 });

  H.heading(doc, "Appendix A. Screening of 42 records: 4 survivors and 38 negative records", 2);
  H.paragraph(doc,
    "The original screen was run on p = 191 (48 vertices, 113 edges, 228 arcs). The 42 records collapse to 38 unique " +
    "functions (four duplicate pairs: 1.10 = 3.4, 2.6 = 4.11, 4.5 = 5.9, 4.6 = 5.6). Four records survive the revised " +
    "screen (2.4, 2.5, 4.3, 5.10); the other 38 records (34 unique functions) are negative. The four survivors are:");
  H.table(doc, [
    ["code", "definition", "verdict / caveat"],
    ["2.4", "Fractal absorption schedule: at step t, walk forward k = 2 times if t&(t+1)=0, else once; output vertex.", "uniform on 4 starts; slow: beta ~ 0.14 bit/step, L128 ~ 908-1456"],
    ["2.5", "Line-graph / edge sponge: state is an undirected edge; next edge uniformly among edges adjacent in the line graph (excluding itself); output edge.", "edge-valued OK: 110-111 of 113 edges; chi^2 on vertices not applicable; no spectral data"],
    ["4.3", "Complement-graph walk: next vertex uniformly from non-neighbours (complement of NB, excluding self).", "uniform on 4 starts; beta ~ 2.98 bit/step; COMP-jumps grow with n (density artefact)"],
    ["5.10", "Complement twin: alternate NB step and COMP step (even/odd steps).", "uniform on 4 starts; beta ~ 3.10 per pair; same density caveat"],
  ], { widths: [0.08, 0.54, 0.38], size: 8.8 });
  H.paragraph(doc,
    "The negative records are listed by category. Biased (chi2/df 3.28-263.02): 1.2, 1.4, 1.6, 1.9, 2.1, 2.2, 2.3, 2.7, 2.9, " +
    "2.10, 3.2, 3.3, 3.7, 3.9, 4.2, 4.4, 4.7, 4.8, 5.1, 5.2, 5.3, 5.8 (and 2.8/3.1/5.8 after the p-value re-verdict). " +
    "Degenerate (few distinct outputs): 1.4 (2), 2.6/4.11 (2), 4.6/5.6 (6), 4.10 (5), 5.5 (1), 5.7 (1). Non-vertex: " +
    "1.10/3.4 (405), 3.5 (226), 3.8 (268), 4.5/5.9 (276), 5.4 (157). T0-sensitive after re-verdict: 2.8, 3.1, 5.8. " +
    "Density artefact as component graphs: 4.3 and 5.10. The original screen's result column (chi2/df or distinct keys) is " +
    "reproduced in the project repository; representative codes and verdicts are in Table 5, and a compact operational " +
    "definition (pseudocode) for every one of the 42 records is given in Appendix B, Table 6.", { size: 9.6 });

  H.paragraph(doc, "Table 5. The 42 screening records (initial chi2/df in parentheses where relevant; final verdict).", { size: 10 });
  H.table(doc, [
    ["code", "variant", "final verdict"],
    ["1.2", "T4 (two successive 2-isogeny steps)", "biased"],
    ["1.4", "alternation succ/pred (double cover)", "degenerate (2 states)"],
    ["1.6", "greedy map t -> max succ(t)", "biased"],
    ["1.9", "self-avoiding greedy over N(t)", "biased"],
    ["1.10", "double spiral G x G", "non-vertex (405)"],
    ["2.1", "sponge-in-sponge (succ x N)", "biased"],
    ["2.2", "Merkle recursion over N(t)", "biased"],
    ["2.3", "self-programming sponge (register)", "biased"],
    ["2.4", "fractal absorption schedule", "SURVIVOR"],
    ["2.5", "line graph / edge sponge", "SURVIVOR (edge-valued)"],
    ["2.6", "wave sponge (vector state)", "degenerate (2)"],
    ["2.7", "deep sponge (history)", "biased"],
    ["2.8", "event nesting (subwalk at t0)", "failed after p-value re-verdict"],
    ["2.9", "neighbour feedback", "biased"],
    ["2.10", "two-level NB + MH", "biased"],
    ["3.1", "least-visited walk", "failed after p-value re-verdict"],
    ["3.2", "Warnsdorff path", "biased"],
    ["3.3", "cellular automaton mod 2", "biased"],
    ["3.4", "bilinear (two walks)", "non-vertex (405)"],
    ["3.5", "swap gossip", "non-vertex (226)"],
    ["3.7", "automorphism twist (Frobenius)", "biased"],
    ["3.8", "G x G Latin square coupling", "non-vertex (268)"],
    ["3.9", "memory-k queue", "biased"],
    ["4.2", "nonlinear cellular automaton", "biased"],
    ["4.3", "complement graph walk", "SURVIVOR (density caveat)"],
    ["4.4", "permutation sponge", "biased"],
    ["4.5", "median / triple simplex", "non-vertex (276)"],
    ["4.6", "colouring walk", "degenerate (6)"],
    ["4.7", "matching walk", "biased"],
    ["4.8", "adaptive ell", "biased"],
    ["4.10", "Kirchhoff determinant", "degenerate (5)"],
    ["4.11", "wave sponge (continuous; as 2.6)", "degenerate (2)"],
    ["5.1", "BFS layers", "biased"],
    ["5.2", "minimax value iteration", "biased"],
    ["5.3", "barycentric subdivision", "biased"],
    ["5.4", "ball hypergraph", "non-vertex (157)"],
    ["5.5", "DFS dragon", "degenerate (1)"],
    ["5.6", "colouring walk (as 4.6)", "degenerate (6)"],
    ["5.7", "compass Im(t)", "degenerate (1)"],
    ["5.8", "pulsing rate", "failed after p-value re-verdict"],
    ["5.9", "simplex triple (as 4.5)", "non-vertex (276)"],
    ["5.10", "complement twin", "SURVIVOR (density caveat)"],
  ], { widths: [0.09, 0.52, 0.39], size: 8.5 });

  H.heading(doc, "Appendix B. Compact operational definitions (pseudocode) of the 42 records", 2);
  H.paragraph(doc,
    "Notation. r is the random seed; pk(S,r) returns a uniformly random element of the list S; SUCC(v), NB(v), PRED(v), " +
    "COMP(v) are the sorted lists of successors, undirected neighbours, predecessors and non-neighbours of v; T0 is the " +
    "starting vertex; EDGES and EADJ are the undirected edges and their line-graph adjacency lists; LAY is the BFS layer " +
    "from T0; V[v] = (t0,t1) are the coordinates; INC(v) lists incident edge indices; FROB maps (t0,t1) to (t0,-t1) when " +
    "that vertex exists. All records are evaluated on p = 191 (n = 48); the output is the final state unless stated otherwise.",
    { size: 9.4 });
  H.paragraph(doc, "Table 6. Compact pseudocode for all 42 screening records (duplicates are marked).", { size: 10 });
  H.table(doc, [
    ["code", "pseudocode (all random choices use seed r)"],
    ["1.2", "t = T0; repeat 8: t = pk(SUCC(t),r) twice; return t."],
    ["1.4", "t = T0; repeat k = 0..15: t = pk(SUCC(t),r) if k even else pk(PRED(t),r); return t."],
    ["1.6", "t = uniform vertex; repeat 8: t = max(SUCC(t)); return t."],
    ["1.9", "t = T0; vis = {t}; while C = unvisited neighbours of t is nonempty: t = pk(C,r); vis += t; return number of added vertices."],
    ["1.10", "u = v = T0; repeat 12: u = pk(SUCC(u),r); v = pk(SUCC(v),r); return (u,v)  [duplicate of 3.4]."],
    ["2.1", "t = T0; repeat 8: t = pk(SUCC(t),r); t = pk(NB(t),r); return t."],
    ["2.2", "t = uniform vertex; repeat 10: t = NB(t)[hash(t, NB(t)) mod |NB(t)|]; return t."],
    ["2.3", "t = T0; prog = 1; repeat 16: j = (prog + r.randrange(3)) mod |SUCC(t)|; t = SUCC(t)[j]; prog = (7*prog + 1 + r.randrange(3)) mod 251; return t."],
    ["2.4", "t = T0; for step = 0..15: k = 2 if step & (step+1) = 0 else 1; repeat k: t = pk(SUCC(t),r); return t."],
    ["2.5", "e = uniform edge; repeat 12: e = pk(EADJ(e),r); return endpoints of EDGES[e]."],
    ["2.6", "x = unit vector at T0; repeat 8: y[j] = sum_{i: j in SUCC(i)} x[i]/|SUCC(i)|; y[(T0 + r.randrange(2)) mod n] += 0.05; x = y/sum(y); return argmax x  [duplicate of 4.11]."],
    ["2.7", "t = T0; hist = [T0]; repeat 14: t = pk(SUCC(t),r); hist = last 3 of hist+t; if all entries of hist equal: t = pk(NB(t),r); return t."],
    ["2.8", "t = T0; repeat 16: t = pk(SUCC(t),r); if t = T0: repeat 4: t = pk(PRED(t),r); return t."],
    ["2.9", "prev = t = T0; repeat 14: C = SUCC(t); j = (prev + r.randrange(|C|)) mod |C|; prev, t = t, C[j]; return t."],
    ["2.10", "u = T0; v = pk(SUCC(T0),r); repeat 14: C = {w in NB(v): w != u}; if C empty break; w = pk(C,r); if (w+v) mod 2 = 0: (u,v) = (v,w); return v."],
    ["3.1", "cnt = zeros; t = T0; cnt[t]++; repeat 24: C = neighbours of t with minimal cnt; t = pk(C,r); cnt[t]++; return t."],
    ["3.2", "vis = {T0}; while C = unvisited neighbours of t nonempty: m = min over c in C of unvisited-degree(c); t = pk({c in C: unvisited-degree(c)=m},r); vis += t; return number added."],
    ["3.3", "bits[T0] = 1; repeat 12: bits'[i] = XOR_{j in NB(i)} bits[j]; flip one random bit; return sum(bits)."],
    ["3.4", "u = v = T0; repeat 12: u = pk(SUCC(u),r); v = pk(SUCC(v),r); return (u,v)  [same as 1.10]."],
    ["3.5", "a = b = T0; repeat 12: if coin=0 a = pk(NB(a),r) else b = pk(NB(b),r); return (a,b)."],
    ["3.7", "t = T0; repeat 12: t = pk(SUCC(t),r); if FROB(t) exists and coin=0: t = FROB(t); return t."],
    ["3.8", "u = v = T0; repeat 12: a = uniform{0,1,2}; u = SUCC(u)[a mod |SUCC(u)|]; b = (a+1) mod 3; v = SUCC(v)[b mod |SUCC(v)|]; return (u,v)."],
    ["3.9", "t = T0; hist = [T0]; repeat 12: j = (sum(hist) + r.randrange(|SUCC(t)|)) mod |SUCC(t)|; t = SUCC(t)[j]; hist = last 3 of hist+t; return t."],
    ["4.2", "bits[T0] = 1; repeat 12: if |NB(i)| >= 2: bits'[i] = bits[i] xor (bits[NB(i)[0]] & bits[NB(i)[1]]) else bits'[i] = bits[i]; flip one random bit; return sum(bits)."],
    ["4.3", "t = T0; repeat 12: t = pk(COMP(t),r); return t."],
    ["4.4", "perm = identity [0..n-1]; repeat 12: random transposition (i,j); return perm[T0]."],
    ["4.5", "a = b = c = T0; repeat 12: choose k uniformly in {0,1,2}; move walker k by pk(NB(walker),r); return sorted(a,b,c)  [duplicate of 5.9]."],
    ["4.6", "greedy proper colouring in random vertex order; repeat 20: pick random v and colour c in 0..5; if no neighbour has c, col[v] = c; return col[T0]  [duplicate of 5.6]."],
    ["4.7", "m = empty matched-vertex set; repeat 20: random edge (a,b); if a or b in m and coin=0: remove a,b from m else add a,b; return |m|/2."],
    ["4.8", "t = T0; repeat 14: C = SUCC(t) if (V[t][0] + r.randrange(2)) mod 2 = 0 else NB(t); t = pk(C,r); return t."],
    ["4.10", "t = T0; repeat 8: t = pk(NB(t),r); st = spantrees([t] + NB(t)); return st mod n."],
    ["4.11", "identical to 2.6  [wave sponge, continuous state]."],
    ["5.1", "t = T0; repeat 14: C = {u in NB(t): LAY(u) = LAY(t)+1}; t = pk(C if C nonempty else NB(t), r); return t."],
    ["5.2", "val = uniform(0,1]^n; repeat 6: nv[i] = random choice of max or min of val over SUCC(i); val = nv; return argmax val."],
    ["5.3", "state = T0; repeat 16: if state is a vertex: state = n + pk(INC(state),r); else state = random endpoint of EDGES[state-n]; return state."],
    ["5.4", "(u,v) = uniform pair with NB(u) intersect NB(v) nonempty; repeat 12: w = pk(NB(u) intersect NB(v),r); (u,v) = (v,w); if intersection empty break; return (u,v)."],
    ["5.5", "vis = empty; stack = [T0]; order = empty; while stack: choose unvisited neighbour of stack top, else pop; append chosen to order; return |order|."],
    ["5.6", "identical to 4.6  [colouring walk]."],
    ["5.7", "t = T0; repeat 14: t = NB(t)[V[t][1] mod |NB(t)|]; return t."],
    ["5.8", "t = T0; for step = 0..13: t = pk(SUCC(t),r); if step mod 3 = 0: t = pk(SUCC(t),r); return t."],
    ["5.9", "identical to 4.5  [triple simplex]."],
    ["5.10", "t = T0; for k = 0..11: t = pk(NB(t) if k even else COMP(t), r); return t."],
  ], { widths: [0.08, 0.92], size: 7.2 });

  H.paragraph(doc,
    "Statistical methods for the screen follow Section 5: an exact two-sided binomial test against the stationary " +
    "distribution of each chain, Wilson 95% intervals, Holm correction over the family of tests, and a train/holdout " +
    "protocol for the 20-point walk-length tuning. This supersedes the single-start chi-square screen of the earlier note.",
    { size: 9.8, gap: 10 });

  H.paragraph(doc, "End of paper. Preprint - not peer reviewed.", { size: 9, color: H.rgb(0.45, 0.45, 0.45) });

  await H.save(doc, path.join(__dirname, "arc-sponge-v3.pdf"));
  console.log("wrote", path.join(__dirname, "arc-sponge-v3.pdf"));
})();
