"""
Fast cubic root finding over F_{p^2} via Cardano's formula, for p = 2^n*3^b - 1
(so p % 4 == 3 and p % 3 == 2).

Components:
  fp_sqrt(a)   : sqrt in F_p  via a^((p+1)/4)                (p % 4 == 3)
  fp_cbrt(a)   : cbrt in F_p  via a^((2p-1)/3)               (gcd(3, p-1) == 1)
  fq2_sqrt(x)  : sqrt in F_{p^2} via the norm trick (only F_p exponentiations)
  fq2_cbrt(x)  : cbrt in F_{p^2}: reduces to a cubic over F_p for t = u/v
                 (solved by Cantor-Zassenhaus over F_p, which is ~6x cheaper
                  than CZ over F_{p^2}), then one F_p cbrt exponentiation.
  cardano_roots(F, f) : roots of monic cubic f = [c0,c1,c2,1] over F_{p^2}.

Returns None on any degeneracy; caller falls back to Cantor-Zassenhaus.
"""

import hashlib

ZERO = (0, 0)
ONE = (1, 0)

_OMEGA = {}


# ---------------------------------------------------------------------------
# F_p helpers (plain Python ints)
# ---------------------------------------------------------------------------

def fp_sqrt(a, p):
    a %= p
    if a == 0:
        return 0
    if pow(a, (p - 1) // 2, p) != 1:
        return None
    return pow(a, (p + 1) // 4, p)


def fp_cbrt(a, p):
    # valid when gcd(3, p-1) == 1, i.e. p % 3 == 2
    return pow(a % p, (2 * p - 1) // 3, p)


def _trim(a):
    while a and a[-1] == 0:
        a.pop()
    return a


def _mul(a, b, p):
    if not a or not b:
        return []
    out = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        if x:
            for j, y in enumerate(b):
                if y:
                    out[i + j] = (out[i + j] + x * y) % p
    return _trim(out)


def _divmod(a, b, p):
    a = a[:]
    b = _trim(b[:])
    if len(a) < len(b):
        return [], a
    inv = pow(b[-1], p - 2, p)
    q = [0] * (len(a) - len(b) + 1)
    while a and len(a) >= len(b):
        d = len(a) - len(b)
        c = a[-1] * inv % p
        q[d] = c
        for i, bi in enumerate(b):
            a[d + i] = (a[d + i] - c * bi) % p
        _trim(a)
    return _trim(q), a


def _gcd(a, b, p):
    a = _trim(a[:])
    b = _trim(b[:])
    while b:
        _, r = _divmod(a, b, p)
        a, b = b, r
    if a:
        inv = pow(a[-1], p - 2, p)
        a = [x * inv % p for x in a]
    return a


def _powmod(base, e, m, p):
    res = [1]
    b = _divmod(base, m, p)[1]
    while e:
        if e & 1:
            res = _divmod(_mul(res, b, p), m, p)[1]
        e >>= 1
        if e:
            b = _divmod(_mul(b, b, p), m, p)[1]
    return res


def _mulmod_packed(a, b, m0, m1, m2, r0, r1, r2, p, K, mask):
    """(a0+a1 x+a2 x^2)(b0+b1 x+b2 x^2) mod (x^3+m2 x^2+m1 x+m0), coefficients
    mod p.  Kronecker substitution: the convolution is one big-int multiply.
    r0..r2 are the precomputed reduction constants:
      x^3 = -m2 x^2 - m1 x - m0
      x^4 = r2 x^2 + r1 x + r0,  r2=m2^2-m1, r1=m2*m1-m0, r0=m2*m0.
    """
    A = a[0] | (a[1] << K) | (a[2] << (2 * K))
    B = b[0] | (b[1] << K) | (b[2] << (2 * K))
    C = A * B
    c0 = C & mask
    c1 = (C >> K) & mask
    c2 = (C >> (2 * K)) & mask
    c3 = (C >> (3 * K)) & mask
    c4 = (C >> (4 * K)) & mask
    return ((c0 - c3 * m0 + c4 * r0) % p,
            (c1 - c3 * m1 + c4 * r1) % p,
            (c2 - c3 * m2 + c4 * r2) % p)


def _fp_cz_cubic3(f, p):
    """Squarefree monic cubic f=[c0,c1,c2,1] over F_p that splits into linear
    factors: return its distinct roots (CZ with Kronecker-packed mulmod)."""
    K = 2 * p.bit_length() + 2
    mask = (1 << K) - 1
    e = (p - 1) // 2
    ctr = 0
    roots = []
    stack = [(f[0] % p, f[1] % p, f[2] % p)]
    while stack:
        m0, m1, m2 = stack.pop()
        monic = [m0, m1, m2, 1]
        r0 = (m2 * m0) % p
        r1 = (m2 * m1 - m0) % p
        r2 = (m2 * m2 - m1) % p
        ok = False
        for _ in range(4000):
            ctr += 1
            t = int.from_bytes(hashlib.sha256(b"fpck" + ctr.to_bytes(8, "big")).digest(), "big") % p
            a = (1, 0, 0)
            b = (t % p, 1, 0)
            ee = e
            while ee:
                if ee & 1:
                    a = _mulmod_packed(a, b, m0, m1, m2, r0, r1, r2, p, K, mask)
                ee >>= 1
                if ee:
                    b = _mulmod_packed(b, b, m0, m1, m2, r0, r1, r2, p, K, mask)
            z = _trim([(a[0] - 1) % p, a[1], a[2]])
            if not z:
                gg = _gcd(monic, [(-t) % p, 1], p)
            else:
                gg = _gcd(monic, z, p)
            dg = len(gg) - 1
            if 0 < dg < 3:
                # factor gg and cofactor qq = monic/gg
                qq, _ = _divmod(monic, gg, p)
                for fac in (gg, qq):
                    if len(fac) - 1 == 1:
                        roots.append((-fac[0]) % p)
                    elif len(fac) - 1 == 2:
                        c1q = fac[1] % p
                        c0q = fac[0] % p
                        disc = (c1q * c1q - 4 * c0q) % p
                        s = fp_sqrt(disc, p)
                        if s is None:
                            return None
                        inv2 = (p + 1) // 2
                        roots.append(((-c1q + s) * inv2) % p)
                        roots.append(((-c1q - s) * inv2) % p)
                ok = True
                break
        if not ok:
            return None
    return roots


def fp_roots_distinct(f, p):
    """Distinct roots of a squarefree polynomial over F_p that splits in F_p.
    degree 2: quadratic formula; degree 3: packed CZ (_fp_cz_cubic3)."""
    f = _trim(f[:])
    d = len(f) - 1
    if d == 1:
        return [(-f[0]) % p]
    if d == 2:
        c0, c1 = f[0] % p, f[1] % p
        disc = (c1 * c1 - 4 * c0) % p
        s = fp_sqrt(disc, p)
        if s is None:
            return None
        inv2 = (p + 1) // 2
        return [((-c1 + s) * inv2) % p, ((-c1 - s) * inv2) % p]
    if d == 3:
        return _fp_cz_cubic3(f, p)
    return None


def fp_cubic_root_one(p, f):
    """One root in F_p of a monic cubic f = [c0,c1,c2,1] over F_p.
    CZ is applied to the quadratic part (degree 2 -> a single exponentiation);
    handles gcd(f, f') of degree 1 or 2 without generic polynomial code."""
    c0, c1, c2 = f[0] % p, f[1] % p, f[2] % p
    # f'(Y) = 3Y^2 + 2*c2*Y + c1;  gcd(f, f') has degree 1 or 2 generically
    # Compute gcd by evaluating f at the roots of the derivative: the degree
    # of gcd is the number of common roots.  The derivative has <=2 roots;
    # find them (quadratic formula), test which are roots of f.
    d2, d1, d0 = 3 % p, (2 * c2) % p, c1 % p
    disc = (d1 * d1 - 4 * d2 * d0) % p
    common = []
    if d2 != 0:
        s = fp_sqrt(disc, p)
        if s is not None:
            inv2d = pow(2 * d2 % p, p - 2, p)
            for r in (((-d1 + s) * inv2d) % p, ((-d1 - s) * inv2d) % p):
                if (r * r % p * r + c2 * r % p * r + c1 * r + c0) % p == 0:
                    common.append(r)
    elif d1 != 0:
        r = (-d0 * pow(d1, p - 2, p)) % p
        if (r * r % p * r + c2 * r % p * r + c1 * r + c0) % p == 0:
            common.append(r)
    if common:
        return common[0]
    # f is squarefree -> CZ on a degree-2 or 3 polynomial for one root:
    # for squarefree cubic over F_p with 3 roots, one CZ step splits it.
    # Degree after deflation of linear factor is 2, so CZ is cheap.
    deriv = [(i * f[i]) % p for i in range(1, 4)]
    g = _gcd(f, deriv, p)
    sq = f if len(g) == 1 else _divmod(f, g, p)[0]
    roots = fp_roots_distinct(sq, p)
    if not roots:
        return None
    return roots[0]


# ---------------------------------------------------------------------------
# F_{p^2} helpers
# ---------------------------------------------------------------------------

def fq2_sqrt(F, x):
    """Square root in F_{p^2} (p % 4 == 3) via the norm trick.
    Returns a root or None."""
    p = F.p
    a, b = x[0] % p, x[1] % p
    if b == 0:
        if a == 0:
            return ZERO
        if pow(a, (p - 1) // 2, p) == 1:
            return (pow(a, (p + 1) // 4, p), 0)
        # -a is a QR since -1 is non-residue
        return (0, pow((-a) % p, (p + 1) // 4, p))
    N = (a * a + b * b) % p
    if pow(N, (p - 1) // 2, p) != 1:
        return None
    s = pow(N, (p + 1) // 4, p)
    inv2 = (p + 1) // 2
    for ss in (s, (-s) % p):
        U = (a + ss) % p * inv2 % p
        if U == 0 or pow(U, (p - 1) // 2, p) != 1:
            continue
        u = pow(U, (p + 1) // 4, p)
        if u == 0:
            continue
        v = b * pow((2 * u) % p, p - 2, p) % p
        if (u * u - v * v) % p == a and (2 * u * v) % p == b:
            return (u, v)
    return None


def fq2_omega(F):
    """Primitive cube root of unity in F_{p^2} (w^2 + w + 1 = 0)."""
    p = F.p
    if p in _OMEGA:
        return _OMEGA[p]
    s = fq2_sqrt(F, ((-3) % p, 0))
    if s is None:
        return None
    inv2 = (p + 1) // 2
    w = F.mul(F.add(F.neg(ONE), s), (inv2 % p, 0))
    if F.add(F.add(F.mul(w, w), w), ONE) != ZERO or w == ONE:
        return None
    _OMEGA[p] = w
    return w


def fq2_cbrt(F, x):
    """Cube root in F_{p^2} (p % 3 == 2).  Returns a root or None.

    Write y = u + v*i, t = u/v in F_p:
        y^3 = (a + b*i)  <=>  b*t^3 - 3a*t^2 - 3b*t + a = 0.
    The cubic in t has three roots in F_p (one per cube root of x), its
    discriminant is a square, and Cardano's Delta is a NON-square in F_p
    (casus irreducibilis) - so the cubic is solved by Cantor-Zassenhaus
    over F_p (cheap: 528-bit exponent, degree <= 2 polynomials).
    """
    p = F.p
    a, b = x[0] % p, x[1] % p
    if b == 0:
        return (fp_cbrt(a, p), 0)
    if a == 0:
        v = fp_cbrt((-b) % p, p)
        return (0, v)
    invb = pow(b, p - 2, p)
    A2 = (-3 * a * invb) % p
    A1 = (-3) % p
    A0 = (a * invb) % p
    t = fp_cubic_root_one(p, [A0, A1, A2, 1])
    if t is None:
        return None
    denom = (3 * t * t - 1) % p
    if denom == 0:
        return None
    v3 = b * pow(denom, p - 2, p) % p
    v = fp_cbrt(v3, p)
    y = (v * t % p, v)
    if F.mul(F.mul(y, y), y) != (a, b):
        return None
    return y


def peval(F, f, x):
    r = ZERO
    for c in reversed(f):
        r = F.add(F.mul(r, x), c)
    return r


def cardano_roots(F, f):
    """Roots of monic cubic f = [c0,c1,c2,1] over F_{p^2} via Cardano.
    Returns list of 3 roots (with multiplicity) or None."""
    p = F.p
    c0, c1, c2 = f[0], f[1], f[2]
    if f[3] != ONE:
        inv = F.inv(f[3])
        c0, c1, c2 = F.mul(c0, inv), F.mul(c1, inv), F.mul(c2, inv)

    inv3 = pow(3, p - 2, p)
    inv27 = pow(27, p - 2, p)
    shift = F.neg(F.scal(c2, inv3))                # -c2/3

    c2sq = F.mul(c2, c2)
    p1 = F.sub(c1, F.scal(c2sq, inv3))
    c2cu = F.mul(c2sq, c2)
    q1 = F.add(F.sub(F.scal(c2cu, (2 * inv27) % p), F.scal(F.mul(c2, c1), inv3)), c0)

    if p1 == ZERO:
        # X^3 + q1 = 0
        c = fq2_cbrt(F, F.neg(q1))
        w = fq2_omega(F)
        if c is None or w is None:
            return None
        w2 = F.mul(w, w)
        return [F.add(c, shift), F.add(F.mul(w, c), shift), F.add(F.mul(w2, c), shift)]

    half = (p + 1) // 2
    q2 = F.scal(q1, half)                          # q1 / 2
    p3 = F.scal(p1, inv3)                          # p1 / 3
    Delta = F.add(F.mul(q2, q2), F.mul(F.mul(p3, p3), p3))
    s = fq2_sqrt(F, Delta)
    if s is None:
        return None
    t1 = F.add(F.neg(q2), s)                       # -q1/2 + sqrt(Delta)
    u = fq2_cbrt(F, t1)
    w = fq2_omega(F)
    if u is None or w is None or u == ZERO:
        return None
    v = F.div(F.neg(p1), F.scal(u, 3))             # -p1/(3u)
    w2 = F.mul(w, w)
    X1 = F.add(u, v)
    X2 = F.add(F.mul(w, u), F.mul(w2, v))
    X3 = F.add(F.mul(w2, u), F.mul(w, v))
    return [F.add(X1, shift), F.add(X2, shift), F.add(X3, shift)]
