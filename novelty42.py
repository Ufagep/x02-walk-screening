"""
Probe of the 42 'still novel' ideas on the X0(2) graph for p=191 (48 vertices).
Each idea is simulated with random inputs (seed i); we measure:
  - determinism (same seed -> same output)
  - distinct outputs over 512 runs
  - chi2/df vs uniform when the key space is the 48 vertices (ideal ~1)
"""
import sys, os, random, hashlib
from collections import Counter, deque
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from x02 import X02

p = 191
X = X02(p)
see = {X.t0}; dq = deque([X.t0])
while dq:
    t = dq.popleft()
    for s in X.successors(t):
        if s not in see:
            see.add(s); dq.append(s)
V = sorted(see); n = len(V)
vi = {t: i for i, t in enumerate(V)}
T0 = vi[X.t0]
SUCC = [sorted({vi[s] for s in X.successors(t)}) for t in V]
PRED = [[vi[s] for s in sorted(set(X.predecessors(t)))] for t in V]
NB = [[vi[s] for s in sorted(set(X.neighbors(t)))] for t in V]
FROB = [vi.get((t[0], (-t[1]) % p), -1) for t in V]
# edges
EDGES = sorted({(a, b) for a in range(n) for b in NB[a] if a < b})
EIDX = {e: i for i, e in enumerate(EDGES)}
INC = [[] for _ in range(n)]
for i, (a, b) in enumerate(EDGES):
    INC[a].append(i); INC[b].append(i)
EADJ = []
for i, (a, b) in enumerate(EDGES):
    s = (set(INC[a]) | set(INC[b])); s.discard(i)
    EADJ.append(sorted(s))
COMP = [[j for j in range(n) if j not in NB[i] and j != i] for i in range(n)]
layer = {T0: 0}; q = deque([T0])
while q:
    t = q.popleft()
    for u in NB[t]:
        if u not in layer:
            layer[u] = layer[t] + 1; q.append(u)
LAY = [layer.get(i, -1) for i in range(n)]

def pk(lst, r): return lst[r.randrange(len(lst))]
def hh(x): return int.from_bytes(hashlib.sha256(str(x).encode()).digest()[:4], "big")

def spantrees(verts):
    m = len(verts)
    if m <= 1: return 1
    L = [[0]*m for _ in range(m)]
    for i, a in enumerate(verts):
        for j, b in enumerate(verts):
            if i < j and b in NB[a]:
                L[i][i] += 1; L[j][j] += 1; L[i][j] -= 1; L[j][i] -= 1
    M = [row[:-1] for row in L[:-1]]
    # Bareiss
    prev = 1; sign = 1
    k = len(M)
    for i in range(k - 1):
        if M[i][i] == 0:
            sw = None
            for r2 in range(i+1, k):
                if M[r2][i] != 0: sw = r2; break
            if sw is None: return 0
            M[i], M[sw] = M[sw], M[i]; sign = -sign
        for r2 in range(i+1, k):
            for c2 in range(i+1, k):
                M[r2][c2] = (M[r2][c2]*M[i][i] - M[r2][i]*M[i][c2]) // prev
        prev = M[i][i]
    return abs(M[-1][-1]) * sign

REG = []
def reg(code, name):
    def deco(fn): REG.append((code, name, fn)); return fn
    return deco

@reg("1.2", "T4 (2x2 step)")
def _(r):
    t = T0
    for _ in range(8):
        t = pk(SUCC[t], r); t = pk(SUCC[t], r)
    return t

@reg("1.4", "alt succ/pred (double cover)")
def _(r):
    t = T0
    for k in range(16):
        t = pk(SUCC[t] if k % 2 == 0 else PRED[t], r)
    return t

@reg("1.6", "greedy map")
def _(r):
    t = r.randrange(n)
    for _ in range(8): t = max(SUCC[t])
    return t

@reg("1.9", "self-avoiding greedy")
def _(r):
    t = T0; vis = {t}; L = 0
    while True:
        cand = [u for u in NB[t] if u not in vis]
        if not cand: break
        t = pk(cand, r); vis.add(t); L += 1
    return L

@reg("1.10", "double spiral GxG")
def _(r):
    u = v = T0
    for _ in range(12):
        u = pk(SUCC[u], r); v = pk(SUCC[v], r)
    return (u, v)

@reg("2.1", "sponge-in-sponge (succ x N)")
def _(r):
    t = T0
    for _ in range(8):
        t = pk(SUCC[t], r); t = pk(NB[t], r)
    return t

@reg("2.2", "Merkle recursion")
def _(r):
    t = r.randrange(n)
    for _ in range(10):
        nb = NB[t]; t = nb[hh((t, tuple(nb))) % len(nb)]
    return t

@reg("2.3", "self-programming sponge")
def _(r):
    t = T0; prog = 1
    for _ in range(16):
        cand = SUCC[t]; j = (prog + r.randrange(3)) % len(cand)
        t = cand[j]; prog = (prog * 7 + 1 + r.randrange(3)) % 251
    return t

@reg("2.4", "fractal absorb schedule")
def _(r):
    t = T0
    for step in range(16):
        k = 2 if (step & (step + 1)) == 0 else 1
        for _ in range(k): t = pk(SUCC[t], r)
    return t

@reg("2.5", "line graph / edge sponge")
def _(r):
    e = r.randrange(len(EDGES))
    for _ in range(12):
        e = pk(EADJ[e], r)
    return EDGES[e]

@reg("2.6", "wave sponge (vector state)")
def _(r):
    x = [0.0]*n; x[T0] = 1.0
    for _ in range(8):
        y = [0.0]*n
        for i in range(n):
            if x[i]:
                for j in SUCC[i]: y[j] += x[i]/len(SUCC[i])
        y[(T0 + r.randrange(2)) % n] += 0.05
        s = sum(y); x = [v/s for v in y]
    return max(range(n), key=lambda i: x[i])

@reg("2.7", "deep sponge (history)")
def _(r):
    t = T0; hist = [T0]
    for _ in range(14):
        t = pk(SUCC[t], r); hist.append(t); hist = hist[-3:]
        if len(set(hist)) == 1: t = pk(NB[t], r)
    return t

@reg("2.8", "event nesting")
def _(r):
    t = T0
    for _ in range(16):
        t = pk(SUCC[t], r)
        if t == T0:
            for _ in range(4): t = pk(PRED[t], r)
    return t

@reg("2.9", "neighbour feedback")
def _(r):
    prev = T0; t = T0
    for _ in range(14):
        cand = SUCC[t]; j = (prev + r.randrange(len(cand))) % len(cand)
        prev, t = t, cand[j]
    return t

@reg("2.10", "two-level NB+MH")
def _(r):
    u, v = T0, pk(SUCC[T0], r)
    for _ in range(14):
        cand = [w for w in NB[v] if w != u]
        if not cand: break
        w = pk(cand, r)
        if (w + v) % 2 == 0: u, v = v, w
    return v

@reg("3.1", "least-visited")
def _(r):
    cnt = [0]*n; t = T0; cnt[t] += 1
    for _ in range(24):
        cand = NB[t]; m = min(cnt[c] for c in cand)
        t = pk([c for c in cand if cnt[c] == m], r); cnt[t] += 1
    return t

@reg("3.2", "Warnsdorff")
def _(r):
    vis = {T0}; t = T0; L = 0
    while True:
        cand = [c for c in NB[t] if c not in vis]
        if not cand: break
        md = min(sum(1 for z in NB[c] if z not in vis) for c in cand)
        t = pk([c for c in cand if sum(1 for z in NB[c] if z not in vis) == md], r)
        vis.add(t); L += 1
    return L

@reg("3.3", "CA mod 2")
def _(r):
    bits = [0]*n; bits[T0] = 1
    for _ in range(12):
        nb = [0]*n
        for i in range(n):
            s = 0
            for j in NB[i]: s ^= bits[j]
            nb[i] = s
        nb[r.randrange(n)] ^= 1; bits = nb
    return sum(bits)

@reg("4.2", "nonlinear CA")
def _(r):
    bits = [0]*n; bits[T0] = 1
    for _ in range(12):
        nb = [0]*n
        for i in range(n):
            a = NB[i]
            nb[i] = bits[i] ^ (bits[a[0]] & bits[a[1]]) if len(a) >= 2 else bits[i]
        nb[r.randrange(n)] ^= 1; bits = nb
    return sum(bits)

@reg("3.4", "bilinear (two walks)")
def _(r):
    u = v = T0
    for _ in range(12):
        u = pk(SUCC[u], r); v = pk(SUCC[v], r)
    return (u, v)

@reg("3.5", "swap gossip")
def _(r):
    a = b = T0
    for _ in range(12):
        if r.randrange(2) == 0: a = pk(NB[a], r)
        else: b = pk(NB[b], r)
    return (a, b)

@reg("3.7", "automorphism twist")
def _(r):
    t = T0
    for _ in range(12):
        t = pk(SUCC[t], r)
        if FROB[t] >= 0 and r.randrange(2) == 0: t = FROB[t]
    return t

@reg("3.8", "GxG Latin square")
def _(r):
    u = v = T0
    for _ in range(12):
        a = r.randrange(3); u = SUCC[u][a % len(SUCC[u])]
        b = (a + 1) % 3; v = SUCC[v][b % len(SUCC[v])]
    return (u, v)

@reg("3.9", "memory-k / queue")
def _(r):
    t = T0; hist = [T0]
    for _ in range(12):
        j = (sum(hist) + r.randrange(len(SUCC[t]))) % len(SUCC[t])
        t = SUCC[t][j]; hist.append(t); hist = hist[-3:]
    return t

@reg("4.3", "complement graph walk")
def _(r):
    t = T0
    for _ in range(12): t = pk(COMP[t], r)
    return t

@reg("5.10", "complement twin (G / complement)")
def _(r):
    t = T0
    for k in range(12):
        t = pk(NB[t] if k % 2 == 0 else COMP[t], r)
    return t

@reg("4.4", "permutation sponge")
def _(r):
    perm = list(range(n))
    for _ in range(12):
        i = r.randrange(n); j = r.randrange(n)
        perm[i], perm[j] = perm[j], perm[i]
    return perm[T0]

@reg("4.5", "median/triple simplex")
def _(r):
    a = b = c = T0
    for _ in range(12):
        k = r.randrange(3)
        if k == 0: a = pk(NB[a], r)
        elif k == 1: b = pk(NB[b], r)
        else: c = pk(NB[c], r)
    return tuple(sorted((a, b, c)))

@reg("4.6", "colouring walk")
def _(r):
    col = [None]*n
    for v in sorted(range(n), key=lambda _: r.random()):
        used = {col[u] for u in NB[v] if col[u] is not None}
        c = 0
        while c in used: c += 1
        col[v] = c
    for _ in range(20):
        v = r.randrange(n); c = r.randrange(6)
        if all(col[u] != c for u in NB[v]): col[v] = c
    return col[T0]

@reg("4.7", "matching walk")
def _(r):
    m = set()
    for _ in range(20):
        e = r.randrange(len(EDGES)); a, b = EDGES[e]
        if a in m or b in m:
            if r.randrange(2) == 0: m.discard(a); m.discard(b)
        else:
            m.add(a); m.add(b)
    return len(m)//2

@reg("4.8", "adaptive ell")
def _(r):
    t = T0
    for _ in range(14):
        cand = SUCC[t] if (V[t][0] + r.randrange(2)) % 2 == 0 else NB[t]
        t = pk(cand, r)
    return t

@reg("4.10", "Kirchhoff determinant")
def _(r):
    t = T0
    for _ in range(8):
        t = pk(NB[t], r)
        st = spantrees([t] + NB[t])
    return st % n

@reg("4.11", "wave sponge (continuous, same as 2.6)")
def _(r):
    return REG_FN["2.6"](r)

@reg("5.1", "BFS layers")
def _(r):
    t = T0
    for _ in range(14):
        up = [u for u in NB[t] if LAY[u] == LAY[t] + 1]
        t = pk(up if up else NB[t], r)
    return t

@reg("5.2", "minimax")
def _(r):
    val = [r.random() for _ in range(n)]
    for _ in range(6):
        nv = [0.0]*n
        for i in range(n):
            cand = [val[j] for j in SUCC[i]]
            nv[i] = max(cand) if r.randrange(2) else min(cand)
        val = nv
    return max(range(n), key=lambda i: val[i])

@reg("5.3", "barycentric subdivision")
def _(r):
    state = T0   # < n vertex, >= n barycentre of edge e (state-n)
    for _ in range(16):
        if state < n: state = n + pk(INC[state], r)
        else:
            a, b = EDGES[state - n]; state = a if r.randrange(2) == 0 else b
    return state

@reg("5.4", "ball hypergraph")
def _(r):
    pairs = [(a, b) for a in range(n) for b in range(a+1, n) if set(NB[a]) & set(NB[b])]
    u, v = pairs[r.randrange(len(pairs))]
    inter = list(set(NB[u]) & set(NB[v]))
    for _ in range(12):
        w = pk(inter, r); u, v = v, w
        inter = list(set(NB[u]) & set(NB[v]))
        if not inter: break
    return (u, v)

@reg("5.5", "DFS dragon")
def _(r):
    vis = set(); stack = [T0]; order = []
    while stack:
        v = stack[-1]
        cand = [c for c in NB[v] if c not in vis]
        if not cand: stack.pop(); continue
        c = pk(cand, r); vis.add(c); order.append(c); stack.append(c)
    return len(order)

@reg("5.6", "colouring (same as 4.6)")
def _(r):
    return REG_FN["4.6"](r)

@reg("5.7", "compass Im(t)")
def _(r):
    t = T0
    for _ in range(14):
        nb = NB[t]; y = V[t][1]
        t = nb[y % len(nb)]
    return t

@reg("5.8", "pulsing rate")
def _(r):
    t = T0
    for step in range(14):
        t = pk(SUCC[t], r)
        if step % 3 == 0: t = pk(SUCC[t], r)
    return t

@reg("5.9", "simplex triple (same as 4.5)")
def _(r):
    return REG_FN["4.5"](r)

REG_FN = {c: f for c, _, f in REG}

def evaluate(code, name, fn, N=512):
    keys = []
    for seed in range(N):
        r = random.Random(seed * 7919 + 13)
        keys.append(fn(r))
    r1 = random.Random(12345); k1 = fn(r1)
    r2 = random.Random(12345); k2 = fn(r2)
    det = (k1 == k2)
    cnt = Counter(keys)
    distinct = len(cnt)
    chi = None
    if all(isinstance(k, int) and 0 <= k < n for k in keys):
        exp = N / n
        chi2 = sum((cnt.get(i, 0) - exp) ** 2 / exp for i in range(n))
        chi = chi2 / (n - 1)
    if chi is not None:
        verdict = "ok" if chi < 3.0 else "biased"
        if distinct <= 6: verdict = "degenerate"
        print("%-5s %-28s det=%s distinct=%-4d chi2/df=%.2f %s" % (code, name, det, distinct, chi, verdict))
    else:
        print("%-5s %-28s det=%s distinct=%-4d key-space non-vertex" % (code, name, det, distinct))

if __name__ == "__main__":
    print("p=%d vertices=%d edges=%d arcs=%d" % (p, n, len(EDGES), sum(len(x) for x in NB)))
    for code, name, fn in REG:
        evaluate(code, name, fn)
