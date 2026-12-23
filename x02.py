"""
X0(2) marked-2-torsion walk: state = t in F_{p^2} (Hauptmodul of X_0(2)).

  j(E)     = (t + 16)^3 / t
  j(E/C)   = (t + 256)^3 / t^2

Transitions from state t (three successor states, multiplicities kept):
  t1 = 4096 / t                               (dual isogeny, Atkin-Lehner involution)
  u, v = roots of  Z^2 - t(t + 48) Z - 4096 t = 0   (quotients by the other two subgroups)
(derived from the Velu model E: y^2 = x^3 + a x^2 + b x, t = 16 a^2 / b - 64;
 verified against x02e.X02E on p = 191, 383).

Predecessors: s with t in successors(s): 4096/t plus roots of
  s^2 + (48 + 4096/t) s - t = 0.

Symmetric closure N(t) = successors(t) ∪ predecessors(t) is used for
Metropolis-Hastings acceptance.

Cost per step: one inversion + one sqrt per state (cached). NO cubic root finding.
"""

from isogen_hc import Fq
from cardano_roots import fq2_sqrt

ZERO = (0, 0)
ONE = (1, 0)


class X02:
    def __init__(self, p):
        self.F = Fq(p)
        self.p = p
        self.t0 = ((-64) % p, 0)      # E0: y^2 = x^3 + x  -> a=0, b=1 -> t = 16(a^2-4b)/b = -64
        self._succ_cache = {}
        self._j_cache = {}
        self._pred_cache = {}
        self._nb_cache = {}
        self.bytes_len = (p.bit_length() + 7) // 8

    def state_bytes(self, t):
        n = self.bytes_len
        return t[0].to_bytes(n, "big") + t[1].to_bytes(n, "big")

    def j_of_t(self, t):
        r = self._j_cache.get(t)
        if r is not None:
            return r
        F = self.F
        tp = F.add(t, (16 % self.p, 0))
        r = F.div(F.mul(F.mul(tp, tp), tp), t)
        self._j_cache[t] = r
        return r

    def j_prime_of_t(self, t):
        """j of the 2-isogenous curve E/<marked 2-torsion>."""
        F = self.F
        tp = F.add(t, (256 % self.p, 0))
        return F.div(F.mul(F.mul(tp, tp), tp), F.mul(t, t))

    def successors(self, t):
        """Three successor states of t (multiplicities kept): t1 = 4096/t and
        the roots u, v of Z^2 - t(t+48) Z - 4096 t = 0."""
        r = self._succ_cache.get(t)
        if r is not None:
            return r
        F = self.F
        p = self.p
        t1 = F.scal(F.inv(t), 4096)
        A = F.add(F.mul(t, t), F.scal(t, 48))          # t(t + 48)
        disc = F.add(F.mul(A, A), F.scal(t, 4 * 4096 % p))
        s = fq2_sqrt(F, disc)
        if s is None:
            return None
        half = ((p + 1) // 2 % p, 0)
        u = F.mul(F.add(A, s), half)
        v = F.mul(F.sub(A, s), half)
        r = (t1, u, v)
        self._succ_cache[t] = r
        return r

    def predecessors(self, t):
        """s such that t is a successor slot of s: 4096/t plus the roots of
        s^2 + (48 + 4096/t) s - t = 0."""
        r = self._pred_cache.get(t)
        if r is not None:
            return r
        F = self.F
        p = self.p
        t1 = F.scal(F.inv(t), 4096)
        S = F.add(t1, (48 % p, 0))
        disc = F.add(F.mul(S, S), F.scal(t, 4))
        s = fq2_sqrt(F, disc)
        if s is None:
            r = (t1,)
        else:
            half = ((p + 1) // 2 % p, 0)
            r = (t1, F.mul(F.add(F.neg(S), s), half), F.mul(F.sub(F.neg(S), s), half))
        self._pred_cache[t] = r
        return r

    def neighbors(self, t):
        """Symmetric closure: distinct states reachable from t in one step,
        i.e. successors(t) joined with predecessors(t)."""
        r = self._nb_cache.get(t)
        if r is not None:
            return r
        succ = self.successors(t)
        if succ is None:
            return None
        r = tuple(dict.fromkeys(succ + self.predecessors(t)))
        self._nb_cache[t] = r
        return r
