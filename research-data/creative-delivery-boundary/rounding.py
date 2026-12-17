"""Projected rank boundary under independent rounding of four cell lifts."""
from fractions import Fraction as F
from itertools import product

center = tuple(F(x, 100) for x in (12, 31, 8, 29))
radius = F(1, 200)
cells = list(product(*[(x-radius, x+radius) for x in center]))

def boundary(a, rates):
    ap, aq, bp, bq = rates
    return ((1-a)*(ap-bp) + a*(aq-bq))/(bq-bp)

for a in map(lambda x: F(x,100), (20, 42, 60, 80)):
    low, high = minmax = (min(boundary(a,c) for c in cells),
                          max(boundary(a,c) for c in cells))
    # Independent check: optimize the raw mixture contrast at fixed b by
    # assigning all Words cells one endpoint and all Numbers cells the other.
    ap, aq, bp, bq = center
    for gap, sign in ((low, -1), (high, 1)):
        b = a + gap
        assert 0 <= b <= 1
        raw = (1-a)*ap+a*aq-((1-b)*bp+b*bq)
        assert raw+sign*2*radius == 0
    print(float(a), *(round(float(100*x), 3) for x in (low,boundary(a,center),high)))
