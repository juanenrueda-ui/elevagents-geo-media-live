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

# Intersect the two-dimensional lift rectangle for each ad with its printed
# aggregate strips. Hold the three printed audience shares fixed by design.
from itertools import combinations
def feasible_vertices(p, q, reported):
    constraints = [(1,0,p+radius),(-1,0,-p+radius),
                   (0,1,q+radius),(0,-1,-q+radius)]
    for share, lift in reported:
        x,y = 1-share,share
        constraints.extend([(x,y,lift+radius),(-x,-y,-lift+radius)])
    vertices=set()
    for (a,b,c),(d,e,f) in combinations(constraints,2):
        det=a*e-b*d
        if not det:
            continue
        x,y=F(c*e-b*f,det),F(a*f-c*d,det)
        if all(i*x+j*y <= k for i,j,k in constraints):
            vertices.add((x,y))
    assert vertices
    return vertices

aw=feasible_vertices(center[0],center[1],[(F('.42'),F('.20')),(F('.57'),F('.23'))])
bn=feasible_vertices(center[2],center[3],[(F('.74'),F('.24')),(F('.57'),F('.20'))])
for a in map(lambda x: F(x,100),(20,42,60,80)):
    ties=[boundary(a,w+n) for w,n in product(aw,bn)]
    low,high=min(ties),max(ties)
    for gap,extreme in ((low,min),(high,max)):
        b=a+gap
        contrasts=[(1-a)*p+a*q-(1-b)*r-b*s for (p,q),(r,s) in product(aw,bn)]
        assert extreme(contrasts)==0
    print('aggregate-constrained',float(a),float(100*low),float(100*high))

# Appendix C sensitivity: balanced latent types, zero baseline in the
# illustration, fixed response margins. Do not equate illustrative and grid worlds.
total = 4*F('.2')
words_total = total*F('1.15')/(1+F('1.15'))
poet_total = total/4  # pi_Y=1/3, a conditional scenario
def margin_rates(x):
    return x, words_total-x, poet_total-x, total-words_total-poet_total+x
def observations(x):
    ap,aq,bp,bq=margin_rates(x)
    return (ap,aq,bp,bq, F('.58')*ap+F('.42')*aq,
            F('.26')*bp+F('.74')*bq, F('.43')*ap+F('.57')*aq,
            F('.43')*bp+F('.57')*bq)
labels=center+(F('.20'),F('.24'),F('.23'),F('.20'))
lo,hi=F(0),F(1)
for u,v,z in zip(observations(0),observations(1),labels):
    m=v-u
    if not m:
        assert abs(u-z)<=radius
        continue
    l,r=sorted(((z-radius-u)/m,(z+radius-u)/m))
    lo,hi=max(lo,l),min(hi,r)
assert lo<=hi
def interaction(x):
    ap,aq,bp,bq=margin_rates(x)
    return ap*bq/(bp*aq)
print('admissible PA',float(lo),float(hi),'response interaction',float(interaction(lo)),float(interaction(hi)))
for a in map(lambda x:F(x,100),(20,42,60,80)):
    ends=sorted(boundary(a,margin_rates(x)) for x in (lo,hi))
    print('margin-constrained',float(a),*(float(100*x) for x in ends))
# Direct reconstruction of the unique 2x2 table for each specified cross-product
# ratio. This inverts the same margins as C13-C16 and avoids the rho=1 singularity.
for rho in (1,4):
    left,right=0.,float(poet_total)
    for _ in range(80):
        mid=(left+right)/2
        ap,aq,bp,bq=margin_rates(mid)
        if ap*bq < rho*bp*aq:
            left=mid
        else:
            right=mid
    rates=margin_rates((left+right)/2)
    print('WC1 grid response interaction',rho,'cell rates',*(round(float(x),6) for x in rates))
