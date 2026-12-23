"""
ISOGEN-HC: isogeny-graph sponge cipher with trusted-party-free hash-to-graph.
Educational prototype. NOT for production use.

Mathematical core:
  - F_{p^2} = F_p[i]/(i^2 + 1), p = 2^n * 3 - 1 prime (p % 4 == 3).
  - Supersingular curve E: y^2 = x^3 + A*x + B over F_{p^2}.
  - 2-isogenies via Velu's formulas: kernel points of order 2 are x-roots of
    x^3 + A*x + B; each root gives a 2-isogenous neighbour curve.
  - Isogeny graph: vertices = j-invariants, edges = 2-isogenies.

Two "niches" of the research note implemented in ONE algorithm:
  1. HashToCurve into the isogeny graph without a trusted party:
     a hash determines a walk from E0 through the graph (the vertex reached is
     the hash value; no j-invariant is computed by an external dealer).
  2. Stream / sponge construction on the isogeny graph:
     key + nonce seed accumulator A, every block walks the graph, mixing
     j-invariants and accumulator; output is the accumulator.
  Encryption: C = P XOR keystream, tag = H(key || A_final) (authenticated).
"""

import hashlib
import struct
from collections import Counter

# ----------------------------------------------------------------------------
# F_{p^2} arithmetic with p % 4 == 3, i^2 = -1
# ----------------------------------------------------------------------------

class Fq:
    __slots__ = ("p",)

    def __init__(self, p):
        self.p = p

    def zero(self):
        return (0, 0)

    def one(self):
        return (1, 0)

    def add(self, x, y):
        p = self.p
        return ((x[0] + y[0]) % p, (x[1] + y[1]) % p)

    def sub(self, x, y):
        p = self.p
        return ((x[0] - y[0]) % p, (x[1] - y[1]) % p)

    def neg(self, x):
        p = self.p
        return ((-x[0]) % p, (-x[1]) % p)

    def mul(self, x, y):
        p = self.p
        a, b = x
        c, d = y
        return ((a * c - b * d) % p, (a * d + b * c) % p)

    def sqr(self, x):
        p = self.p
        a, b = x
        return ((a * a - b * b) % p, (2 * a * b) % p)

    def scal(self, x, k):
        p = self.p
        return ((x[0] * (k % p)) % p, (x[1] * (k % p)) % p)

    def inv(self, x):
        p = self.p
        a, b = x
        n = (a * a + b * b) % p
        if n == 0:
            raise ZeroDivisionError("non-invertible element of F_{p^2}")
        ni = pow(n, p - 2, p)
        return ((a * ni) % p, (-b * ni) % p)

    def div(self, x, y):
        return self.mul(x, self.inv(y))

    def is_zero(self, x):
        return x[0] % self.p == 0 and x[1] % self.p == 0

    def to_bytes(self, x):
        # p <= 2^32 in the educational parameter set
        return struct.pack(">II", x[0] & 0xFFFFFFFF, x[1] & 0xFFFFFFFF)


def j_invariant(F, A, B):
    """j = 1728 * 4A^3 / (4A^3 + 27B^2). Returns F->zero() when denominator is 0."""
    A2 = F.mul(A, A)
    A3 = F.mul(A2, A)
    B2 = F.mul(B, B)
    num = F.scal(A3, 4)
    den = F.add(num, F.scal(B2, 27))
    if F.is_zero(den):
        return F.zero()
    return F.scal(F.div(num, den), 1728 % F.p)


def cubic_roots(F, A, B):
    """All x in F_{p^2} with x^3 + A*x + B = 0 (brute force over the field)."""
    p = F.p
    roots = []
    for a in range(p):
        for b in range(p):
            x = (a, b)
            x2 = F.sqr(x)
            x3 = F.mul(x2, x)
            val = F.add(F.add(x3, F.mul(A, x)), B)
            if F.is_zero(val):
                roots.append(x)
    return roots


def two_isogenies(F, A, B):
    """Velu 2-isogenies: for every 2-torsion point (alpha, 0) on y^2 = x^3+Ax+B.

    Returns list of (A2, B2, j2). Formula:
      u = 3*alpha^2 + A
      v = 2*B + 3*A*alpha + 5*alpha^3
      A' = A - 5u,  B' = B - 7v   (isomorphic image, standard Velu for l=2)
    The codomain is up to isomorphism; we keep the Velu-given coefficients.
    """
    out = []
    for alpha in cubic_roots(F, A, B):
        a2 = F.sqr(alpha)
        a3 = F.mul(a2, alpha)
        u = F.add(F.scal(a2, 3), A)
        v = F.add(F.add(F.scal(a3, 5), F.scal(F.mul(A, alpha), 3)), F.scal(B, 2))
        A2 = F.sub(A, F.scal(u, 5))
        B2 = F.sub(B, F.scal(v, 7))
        out.append((A2, B2, j_invariant(F, A2, B2)))
    return out


# ----------------------------------------------------------------------------
# Graph construction (only for tiny p; for real parameters the graph is a
# navigation structure generated on the fly, never enumerated).
# ----------------------------------------------------------------------------

class IsogenyGraph:
    """2-isogeny graph of supersingular curves, constructed by BFS from E0."""

    def __init__(self, p, A0=None, B0=None, max_vertices=None):
        self.F = Fq(p)
        self.p = p
        self.A0 = A0 if A0 is not None else (1, 0)
        self.B0 = B0 if B0 is not None else (0, 0)
        self.max_vertices = max_vertices
        self.verts = {}       # j -> (A, B)
        self.adj = {}         # j -> sorted list of neighbouring j's
        self._build()

    def _build(self):
        F = self.F
        start_j = j_invariant(F, self.A0, self.B0)
        pending = [(self.A0, self.B0)]
        seen = {}
        while pending:
            if self.max_vertices is not None and len(seen) >= self.max_vertices:
                break
            A, B = pending.pop()
            j = j_invariant(F, A, B)
            if j in seen:
                continue
            seen[j] = (A, B)
            for A2, B2, j2 in two_isogenies(F, A, B):
                if j2 not in seen:
                    pending.append((A2, B2))
        self.verts = seen
        # Raw list: the three 2-isogenies leaving every vertex (counted with
        # multiplicity).  Raw out-degree is 3 but in-degree may differ because
        # Velu gives one model per j-invariant; the walk on raw lists would
        # have a non-uniform stationary distribution.  We therefore symmetrise
        # the multigraph: every raw edge j -> j2 contributes to both
        # directions.  The stationary weight of a vertex is then proportional
        # to its port degree, and callers make the output uniform by
        # rejection sampling (see _accept_uniform / hash_to_graph).
        raw = {}
        for j, (A, B) in self.verts.items():
            raw[j] = [j2 for (_, _, j2) in two_isogenies(F, A, B) if j2 in self.verts]
        W = Counter()
        for j in raw:
            for j2 in raw[j]:
                W[(j, j2)] += 1
                W[(j2, j)] += 1
        self.adj = {}
        for j in self.verts:
            ports = []
            for (a, b), cnt in W.items():
                if a == j:
                    ports.extend([b] * cnt)
            self.adj[j] = sorted(ports, key=self._jkey)
        self.deg = {j: max(1, len(self.adj[j])) for j in self.verts}
        self.dmin = min(self.deg.values())

    def _jkey(self, j):
        return (j[0], j[1])

    def order(self):
        return sorted(self.verts.keys(), key=self._jkey)

    def jbytes(self, j):
        return struct.pack(">II", j[0] & 0xFFFFFFFF, j[1] & 0xFFFFFFFF)


# ----------------------------------------------------------------------------
# Hash-to-curve / hash-to-graph (trusted-party-free)
# ----------------------------------------------------------------------------

def H(*parts):
    h = hashlib.sha256()
    for part in parts:
        h.update(part)
    return h.digest()


def hash_to_graph(graph, message, seed=b"", rounds=64, max_attempts=256):
    """HashToCurve in the isogeny graph, without a trusted dealer.

    Each of `rounds` steps picks one of the vertex's ports (uniformly, by a
    hash of message||seed||accumulator - no external j-invariant is used).
    The walk's stationary weight of a vertex is proportional to its port
    degree, so the result is filtered by rejection sampling with probability
    dmin/deg(v).  On rejection the WHOLE walk is restarted with a fresh
    attempt counter (continuing the same walk would bias the result, because
    the conditional distribution after a rejection is not stationary).
    """
    F = graph.F
    v0 = j_invariant(F, graph.A0, graph.B0)
    v, A = v0, b""
    for attempt in range(max_attempts):
        v = v0
        A = H(b"ISOGEN-HC/htg", message, seed, attempt.to_bytes(2, "big"))
        for t in range(rounds):
            nb = graph.adj[v]
            ordered = sorted(nb, key=lambda j: H(graph.jbytes(j), A, t.to_bytes(4, "big")))
            idx = int.from_bytes(H(A, b"idx", t.to_bytes(4, "big")), "big") % len(ordered)
            v = ordered[idx]
            A = H(graph.jbytes(v), A, t.to_bytes(4, "big"))
        h = int.from_bytes(H(b"ISOGEN-HC/acc", A), "big")
        if h * graph.deg[v] < graph.dmin * (1 << 256):
            return v, A
    # fallback (probability < 2^-100)
    return v, A


# ----------------------------------------------------------------------------
# Sponge / stream cipher keyed by a secret key
# ----------------------------------------------------------------------------

class IsogenSponge:
    def __init__(self, graph, key, nonce, blind_rounds=64):
        self.g = graph
        self.key = key
        self.nonce = nonce
        self.blind = blind_rounds
        self.A = H(b"ISOGEN-HC/init", key, nonce)
        self.v = j_invariant(graph.F, graph.A0, graph.B0)
        self.counter = 0
        self._stream_bytes = self._expand(key)
        self._dir_cache = {}
        self._bitpos = 0
        self._blind_walk()

    def _expand(self, key):
        # lazy expansion: one byte per _bitpos//4 slot, derived by hash
        return H(b"ISOGEN-HC/dir", key, self.nonce)

    def _dir_byte(self, idx):
        b = self._dir_cache.get(idx)
        if b is None:
            b = H(b"ISOGEN-HC/dir", self.key, self.nonce, idx.to_bytes(8, "big"))[0]
            self._dir_cache[idx] = b
        return b

    def _next_bits(self, k):
        val = 0
        for _ in range(k):
            b = self._dir_byte(self._bitpos // 8)
            val = (val << 1) | ((b >> (7 - (self._bitpos % 8))) & 1)
            self._bitpos += 1
        return val

    def _pick_index(self, n):
        # rejection sampling: uniform index in [0, n) with no modulo bias
        k = (n - 1).bit_length()
        while True:
            val = self._next_bits(k)
            if val < n:
                return val

    def _step(self, label):
        nb = self.g.adj[self.v]
        ordered = sorted(nb, key=lambda j: H(self.g.jbytes(j), self.A, label))
        d = self._pick_index(len(ordered))
        self.v = ordered[d]
        self.A = H(self.g.jbytes(self.v), self.A, label)

    def _accept_uniform(self):
        # stationary weight of the walk is proportional to port degree;
        # accept with probability dmin / deg(v) -> exact uniform over vertices
        x = int.from_bytes(H(b"ISOGEN-HC/acc", self.A), "big")
        return x * self.g.deg[self.v] < self.g.dmin * (1 << 256)

    def _blind_walk(self):
        # rejection sampling: the walk's stationary weight is proportional to
        # port degree, so accept with probability dmin/deg(v).  On rejection
        # the whole walk is restarted with a fresh attempt index (assuming
        # independence of the retry; continuing from the rejected state would
        # bias the result because that conditional distribution is not
        # stationary).
        v0 = j_invariant(self.g.F, self.g.A0, self.g.B0)
        for attempt in range(256):
            self.v = v0
            self.A = H(b"ISOGEN-HC/init", self.key, self.nonce, attempt.to_bytes(4, "big"))
            for t in range(self.blind):
                self._step(b"blind" + attempt.to_bytes(2, "big") + t.to_bytes(4, "big"))
            if self._accept_uniform():
                return
        # fallback (probability < 2^-100): keep the last state

    def squeeze(self, nbytes):
        out = b""
        while len(out) < nbytes:
            self._step(b"stream" + self.counter.to_bytes(8, "big"))
            self.counter += 1
            # do NOT reveal the accumulator itself: it carries the
            # (j, A) chain that lets a passive observer replay the walk.
            # Output a truncated, domain-separated digest instead.
            out += H(b"ISOGEN-HC/out", self.A)[:16]
        return out[:nbytes]

    def tag(self, ciphertext=b""):
        return H(b"ISOGEN-HC/tag", self.key, self.nonce, ciphertext, self.A)


def encrypt(graph, key, nonce, plaintext, blind_rounds=64):
    sp = IsogenSponge(graph, key, nonce, blind_rounds)
    ks = sp.squeeze(len(plaintext))
    ct = bytes(a ^ b for a, b in zip(plaintext, ks))
    return ct, sp.tag(ct)


def decrypt(graph, key, nonce, ciphertext, tag, blind_rounds=64):
    sp = IsogenSponge(graph, key, nonce, blind_rounds)
    ks = sp.squeeze(len(ciphertext))
    pt = bytes(a ^ b for a, b in zip(ciphertext, ks))
    return pt, sp.tag(ciphertext) == tag
