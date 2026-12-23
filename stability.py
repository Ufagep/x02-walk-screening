"""Stability check: 5 independent master seeds for promising candidates."""
import sys, os, random
from collections import Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import novelty42 as N

n = N.n
cands = ["1.2", "2.3", "2.4", "2.7", "2.8", "2.9", "3.1", "3.7", "3.9", "4.3", "4.8", "5.8", "5.10", "2.5", "1.10", "3.4", "3.8", "4.5", "5.4"]
for code in cands:
    fn = N.REG_FN[code]
    res = []
    for k in range(5):
        keys = [fn(random.Random((k + 1) * 100003 + s * 7919 + 13)) for s in range(512)]
        if code == "2.5":
            keys = [N.EIDX[x] for x in keys]; sp = len(N.EDGES)
        elif all(isinstance(x, int) and 0 <= x < n for x in keys):
            sp = n
        else:
            sp = None
        cnt = Counter(keys)
        if sp:
            exp = len(keys) / sp
            chi = sum((cnt.get(i, 0) - exp) ** 2 / exp for i in range(sp)) / (sp - 1)
            res.append(round(chi, 2))
        else:
            res.append(len(cnt))
    print("%-5s %s" % (code, res))
