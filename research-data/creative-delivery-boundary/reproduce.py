"""Reproduce synthetic delivery boundaries. Run with Python 3 (standard library)."""
from fractions import Fraction as F

def contrast(a, b, poet_gap, quant_gap, baseline_gradient):
    """Words minus Numbers lift, measured in probability points (0 to 1)."""
    return (1-a)*poet_gap + a*quant_gap - baseline_gradient*(b-a)

def worst_case(a, imbalance_limit, poet_gap, quant_gap, gradient):
    """Minimum over all feasible b with abs(b-a) <= imbalance_limit."""
    endpoints = (max(0, a-imbalance_limit), min(1, a+imbalance_limit))
    return min(contrast(a,b,poet_gap,quant_gap,gradient) for b in endpoints)

if __name__ == '__main__':
    dp,dq,h=F(4,100),F(2,100),F(21,100)
    for pct in (0,20,40,42,60,80,100):
        a=F(pct,100)
        tie=a+contrast(a,a,dp,dq,h)/h
        assert contrast(a,tie,dp,dq,h)==0
        print('Words share, Numbers tie share, gap (all in percent)',pct,float(100*tie),float(100*(tie-a)))
    for a,b in [(40,40),(57,57),(42,74)]:
        print('Figure 9b contrast',a,b,float(contrast(F(a,100),F(b,100),dp,dq,h)))
    # Axes are synthetic response advantages. Require within-type positivity.
    for dp in (F(1,100),F(4,100),F(7,100)):
        for dq in (F(1,100),F(2,100),F(5,100)):
            margin=worst_case(F(42,100),F(15,100),dp,dq,h)
            print('Poet gap, Quant gap, worst-case contrast',float(dp),float(dq),float(margin))
            assert margin==min(contrast(F(42,100),F(i,100),dp,dq,h) for i in range(27,58))

# Secondary analysis of Braun and Schwartz, accepted manuscript, PDF p. 56.
# (female impression share, female unique-user share), in published row order.
from fractions import Fraction
wa1 = [(549,484),(541,494),(557,504),(554,508),(590,529),(560,497),
       (588,534),(592,530),(487,484),(476,464),(487,473),(482,474),
       (659,570),(546,508)]
def relative_frequency(i,u):
    return i*(1-u)/(u*(1-i))
for n,(i,u) in enumerate(wa1,1):
    i,u = Fraction(i,1000),Fraction(u,1000)
    h = Fraction(1,2000)
    print(n,*(round(float(x),4) for x in (
        relative_frequency(i,u),relative_frequency(i-h,u+h),
        relative_frequency(i+h,u-h))))
