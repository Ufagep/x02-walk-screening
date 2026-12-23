"""20 раундов тест-доработки (подбор длины обхода T) для стабильных кандидатов."""
import sys, os, random
from collections import Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import novelty42 as N

def chi_v(fn, seed=0, S=512):
    keys = [fn(random.Random(seed + s * 7919 + 13)) for s in range(S)]
    cnt = Counter(keys); exp = S / N.n
    return sum((cnt.get(i, 0) - exp) ** 2 / exp for i in range(N.n)) / (N.n - 1)

def chi_e(fn, seed=0, S=512):
    keys = [N.EIDX[fn(random.Random(seed + s * 7919 + 13))] for s in range(S)]
    sp = len(N.EDGES); cnt = Counter(keys); exp = S / sp
    return sum((cnt.get(i, 0) - exp) ** 2 / exp for i in range(sp)) / (sp - 1)

def avg(fn, chif, reps=3):
    return sum(chif(fn, seed=1000 * k) for k in range(reps)) / reps

def comp_walk(T):
    def f(r):
        t = N.T0
        for _ in range(T): t = N.pk(N.COMP[t], r)
        return t
    return f

def comp_twin(T):
    def f(r):
        t = N.T0
        for k in range(T): t = N.pk(N.NB[t] if k % 2 == 0 else N.COMP[t], r)
        return t
    return f

def fractal(T):
    def f(r):
        t = N.T0
        for step in range(T):
            k = 2 if (step & (step + 1)) == 0 else 1
            for _ in range(k): t = N.pk(N.SUCC[t], r)
        return t
    return f

def pulsing(T, per=3):
    def f(r):
        t = N.T0
        for step in range(T):
            t = N.pk(N.SUCC[t], r)
            if step % per == 0: t = N.pk(N.SUCC[t], r)
        return t
    return f

def event(T):
    def f(r):
        t = N.T0
        for _ in range(T):
            t = N.pk(N.SUCC[t], r)
            if t == N.T0:
                for _ in range(4): t = N.pk(N.PRED[t], r)
        return t
    return f

def least(T):
    def f(r):
        cnt = [0] * N.n; t = N.T0; cnt[t] += 1
        for _ in range(T):
            cand = N.NB[t]; m = min(cnt[c] for c in cand)
            t = N.pk([c for c in cand if cnt[c] == m], r); cnt[t] += 1
        return t
    return f

def linegraph(T):
    def f(r):
        e = r.randrange(len(N.EDGES))
        for _ in range(T): e = N.pk(N.EADJ[e], r)
        return N.EDGES[e]
    return f

CANDS = [
    ("2.5", linegraph, chi_e, 4),
    ("4.3", comp_walk, chi_v, 6),
    ("5.10", comp_twin, chi_v, 6),
    ("2.4", fractal, chi_v, 8),
    ("5.8", pulsing, chi_v, 8),
    ("2.8", event, chi_v, 8),
    ("3.1", least, chi_v, 16),
]

for code, maker, chif, base in CANDS:
    vals = []
    for i in range(20):
        T = base + i
        vals.append(round(avg(maker(T), chif), 2))
    best_i = min(range(20), key=lambda j: vals[j])
    print("%-5s T=%d..%d  chi2/df=%s  best T=%d (%.2f)" % (code, base, base + 19, vals, base + best_i, vals[best_i]))
