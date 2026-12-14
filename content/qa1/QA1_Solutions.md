# XAT 2027 PRACTICE — QA-DI SECTIONAL 1: ANSWERS AND EXPLANATIONS

**Candidate: Tiya Madan · Original practice paper**

Every key below was checked by brute force or exact computation (`verify/qa_verify.py`, run with `python3 -I`; 99/99 checks pass). In the two "definitely false" items (Q25, Q28), the script finds no example for the keyed option and at least one example for each of the other four.

**Key:** 1C 2A 3D 4D 5B 6E 7A 8C 9E 10B 11B 12D 13A 14E 15C 16A 17E 18D 19B 20C 21A 22E 23C 24B 25D 26A 27E 28B

**Letter counts:** A 6 · B 6 · C 5 · D 5 · E 6

| Q | Ans | Topic | Difficulty |
|---|---|---|---|
| 1 | C | Functions: iteration with period 3 | Easy |
| 2 | A | Triangle angles: isosceles chase | Easy |
| 3 | D | Number system: trailing zeros in base 12 | Moderate |
| 4 | D | Circular track: distinct meeting points | Moderate |
| 5 | B | Coordinate geometry: area of a clipped region | Difficult |
| 6 | E | Quadratics: integer roots (factorising trick) | Moderate |
| 7 | A | Data sufficiency: remainders mod 6 | Difficult |
| 8 | C | DI table: revenue growth | Easy |
| 9 | E | DI table: weighted average bill | Moderate |
| 10 | B | DI table: minimum conversion | Moderate |
| 11 | B | Logarithms: reciprocal pair | Easy |
| 12 | D | Triangles: obtuse with integer side | Moderate |
| 13 | A | Algebra: maximum by AM-GM | Difficult |
| 14 | E | Probability: acute triangles in a 12-gon | Difficult |
| 15 | C | Probability: alternating turns | Moderate |
| 16 | A | Statistics: maximum range | Easy |
| 17 | E | Work caselet: completion day | Easy |
| 18 | D | Work caselet: minimum wage bill | Moderate |
| 19 | B | Work caselet: maximum profit | Difficult |
| 20 | C | Circles: circle between two circles and a tangent line | Difficult |
| 21 | A | Mixtures: repeated replacement | Easy |
| 22 | E | Inequalities: modulus rational inequality | Moderate |
| 23 | C | Mensuration: maximum cone in a sphere | Moderate |
| 24 | B | Scoring logic: counting score sets | Easy |
| 25 | D | Scoring logic: definitely false | Difficult |
| 26 | A | Scoring logic: minimum raw total | Moderate |
| 27 | E | Coordinate geometry: minimum OA + OB | Difficult |
| 28 | B | Integer triangles: definitely false | Moderate |

---

**1. Answer C (1/2).**
- **Method:** f(2) = −1, f(−1) = 1/2, f(1/2) = 2. The values repeat every 3 steps. 2027 = 3 × 675 + 2, so f²⁰²⁷(2) = f²(2) = 1/2.
- **Trap:** (A) 2 comes from reading the remainder as 0 (that is, 2027 being a multiple of 3). (B) −1 is one step too early.

**2. Answer A (108°).**
- **Method:** let ∠B = ∠C = x. AD = BD gives ∠BAD = x, so the exterior angle ∠ADC = 2x. DC = AC gives ∠DAC = ∠ADC = 2x. In triangle ADC: 2x + 2x + x = 180°, so x = 36° and ∠BAC = x + 2x = 108°.
- **Trap:** (B) 72° is 2x, the angle ADC, not the apex angle.

**3. Answer D (22).**
- **Method:** the number of zeros in base 12 is the largest k with 12ᵏ dividing 50!. 12 = 2² × 3.
  - Powers of 2 in 50!: 25 + 12 + 6 + 3 + 1 = 47, which is enough for ⌊47/2⌋ = 23 twelves.
  - Powers of 3 in 50!: 16 + 5 + 1 = 22.
  - So k = min(23, 22) = 22.
- **Trap:** (A) 23 counts only the 2s. (B) 47 forgets that 12 needs 2², not 2.

**4. Answer D (5).**
- **Method:** 21.6 km/h = 6 m/s and 14.4 km/h = 4 m/s, a ratio of 3 : 2. Running in opposite directions, they meet at (3 + 2) = 5 equally spaced points. Check: they meet every 600/10 = 60 s, and first meet at P together after 300 s, so there are 5 meetings, at 360, 120, 480, 240 and 0 m from P (Arun's distance).
- **Trap:** (C) 10 adds the unreduced speeds 6 + 4. (A) 2 and (B) 3 are the individual ratio terms, picked up when the rule is half-remembered (the same-direction rule, 3 − 2, would give 1).

**5. Answer B (19.5).**
- **Method:** |x − 2| + |y| ≤ 4 is a square (a "diamond") centred at (2, 0) with half-diagonal 4, so its area is 2 × 4² = 32.
  - x ≥ 0 removes the left tip: a triangle with vertex (−2, 0) and base from (0, −2) to (0, 2). Area = ½ × 4 × 2 = 4.
  - y ≥ −1 removes the bottom tip: a triangle with vertex (2, −4) and base from (−1, −1) to (5, −1). Area = ½ × 6 × 3 = 9.
  - The two removed pieces overlap in the small triangle with vertices (−1, −1), (0, −1), (0, −2), of area ½. It has been removed twice.
  - Area = 32 − 4 − 9 + ½ = 19.5.
- **Trap:** (C) 19 forgets to add back the overlap. (E) 28 and (D) 23 apply only one of the two cuts.

**6. Answer E (76).**
- **Method:** let the roots be r and s. Then p = r + s and q = rs, so r + s + rs = 41, that is, (r + 1)(s + 1) = 42. With r, s ≥ 1, each factor is at least 2: 42 = 2 × 21 = 3 × 14 = 6 × 7. The root pairs are (1, 20), (2, 13), (5, 6), giving q = 20, 26, 30. Sum = 76.
- **Trap:** (B) 46 misses the pair (5, 6), which is easy to skip without the factorising trick. (C) 30 is the largest q, not the sum.

**7. Answer A (II alone is sufficient; I alone is not).**
- **Statement I:** n² ≡ 4 (mod 12) forces n even; write n = 2m, then m² ≡ 1 (mod 3), so m is not a multiple of 3. n = 2 gives remainder 2 on division by 6, but n = 4 (16 = 12 + 4) gives remainder 4. Not sufficient.
- **Statement II:** n³ − n = (n − 1)n(n + 1) is a product of three consecutive integers, so it is always divisible by 6. So n leaves the same remainder as n³, namely 2. Sufficient.
- **Trap:** (B) and (C) come from testing only n = 2 in statement I. (D) comes from not seeing the n³ ≡ n (mod 6) shortcut, and so combining the statements.

**8. Answer C (Civil Lines).**
- **Method:** revenue growth factor = (footfall factor) × (conversion factor) × (bill factor).
  - Andheri: 1.1 × 1 × 1.05 = 1.155 (+15.5%)
  - Baner: 1.2 × 0.875 × 1 = 1.05 (+5%)
  - Civil Lines: 0.9 × 1.25 × (960/900) = 1.2 (+20%)
  - Dwarka: 1.25 × 0.9 × 1 = 1.125 (+12.5%)
  - Ernakulam: 1.2 × (40/45) × 1.1 = 1.1733 (+17.3%)
- **Trap:** (D) Dwarka has the biggest footfall jump (+25%), and Civil Lines is easy to dismiss because its footfall *fell*.

**9. Answer E (₹823).**
- **Method:** bills in FY26 (thousands) = 33 + 37.8 + 33.75 + 27 + 28.8 = 160.35. Revenue in FY26 (₹ lakh) = 277.2 + 226.8 + 324 + 270 + 221.76 = 1,319.76. Average = ₹13,19,76,000 ÷ 1,60,350 ≈ ₹823.05.
- **Trap:** (B) ₹834 is the simple average of the five average bills, which ignores that the restaurants have different numbers of bills.

**10. Answer B (42%).**
- **Method:** Civil Lines' FY26 revenue = 1,35,000 × 0.25 × 960 = ₹3,24,00,000. Baner's FY27 footfall = 1.25 × 1,08,000 = 1,35,000, and its bill = 0.96 × 600 = ₹576. We need 1,35,000 × (c/100) × 576 ≥ 3,24,00,000, so c ≥ 41.67, and the smallest whole-number value is 42%.
- **Trap:** (A) 40% forgets the 4% fall in the bill. (C) 41% rounds 41.67 down, which leaves Baner short.

**11. Answer B (30).**
- **Method:** let t = log_x(y). Then t + 1/t = 10/3, so t = 3 or 1/3. If t = 3, y = x³ and x⁴ = 81, so x = 3 and y = 27. If t = 1/3, the values swap. Either way x + y = 30.
- **Trap:** (A) 18 assumes x = y = 9, but then the two logs add up to 2, not 10/3.

**12. Answer D (8).**
- **Method:** the triangle inequality gives 3 < x < 17, so x = 4, …, 16.
  - x is the longest side and the angle opposite it is obtuse when x² > 7² + 10² = 149: x = 13, 14, 15, 16.
  - 10 is the longest side and the angle opposite it is obtuse when 100 > 49 + x², that is, x² < 51: x = 4, 5, 6, 7.
  - Total = 8.
- **Trap:** (E) 4 checks only the case where x is the longest side. (B) 13 counts every valid triangle.

**13. Answer A (2000/27).**
- **Method:** split x into two halves so that the parts add to a constant: x/2 + x/2 + 2y = 10. By AM-GM, (x/2)(x/2)(2y) ≤ (10/3)³ = 1000/27, so x²y/2 ≤ 1000/27 and x²y ≤ 2000/27 ≈ 74.07. Equality holds at x/2 = 2y = 10/3, that is, x = 20/3 and y = 5/3.
- **Trap:** (B) 1000/27 forgets that the product of the three parts is x²y/2, not x²y. (C) 125/2 comes from taking x = 2y = 5. (E) 75 "looks right" but is above the true maximum.

**14. Answer E (2/11).**
- **Method:** a triangle inscribed in a circle is acute exactly when the centre lies strictly inside it. Total choices = C(12, 3) = 220.
  - Right-angled triangles: one side must be a diameter. There are 6 diameters × 10 third vertices = 60.
  - Obtuse triangles: all three vertices lie on an arc smaller than a semicircle. Fix the first vertex going anticlockwise (12 ways) and pick the other two from the next 5 vertices: C(5, 2) = 10. That gives 12 × 10 = 120.
  - Acute = 220 − 60 − 120 = 40, so the probability is 40/220 = 2/11.
- **Trap:** (A) 3/11 is the probability of a right-angled triangle, and (B) 6/11 that of an obtuse one.

**15. Answer C (3/8).**
- **Method:** in each full round, Asha wins with probability 1/6. Otherwise the round continues only if Asha misses (5/6) and Bilal misses (4/6 = 2/3), with probability 5/9. So P(Asha) = (1/6) ÷ (1 − 5/9) = (1/6) × (9/4) = 3/8.
- **Trap:** (A) 6/11 is the answer if both players needed a 6. (D) 5/8 is Bilal's chance.

**16. Answer A (35).**
- **Method:** in increasing order the numbers are a < b < 10 < d < e, with a total of 60. To make e − a as large as possible, make a, b and d as small as possible: a = 1, b = 2, d = 11. Then e = 60 − 1 − 2 − 10 − 11 = 36, and the range is 36 − 1 = 35.
- **Trap:** (B) 36 is the largest number, not the range.

**17. Answer E (Day 23).**
- **Method:** let the road be completed on day T. A builds 5 × 50 = 250 m, B builds 40T, and C builds 30(T − 2). So 250 + 40T + 30T − 60 = 1,800, which gives 70T = 1,610 and T = 23.
- **Trap:** (D) Day 24 comes from rounding up a non-integer T (such as 23.4) that a slip produces, for example counting A as working 4 days. A non-integer here is a sign the setup is wrong.

**18. Answer D (₹3,96,000).**
- **Method:** cost per metre is A ₹240, B ₹225 and C ₹200. Within 20 days, give as much as possible to the cheapest teams. C works 20 days (600 m, ₹1,20,000) and B works 20 days (800 m, ₹1,80,000). That leaves 400 m, which A builds in exactly 8 days (₹96,000). Total = ₹3,96,000. No day is wasted, so nothing cheaper is possible.
- **Trap:** (A) ₹3,93,000 is the wage bill of the Q17 plan, which finishes on day 23 and breaks the deadline. (E) ₹3,60,000 is C alone, which takes 60 days.

**19. Answer B (₹4,95,000).**
- **Method:** the three teams together build 120 m a day, so day 15 is the earliest possible finish (1,800 ÷ 120 = 15). Finishing on day 15 means all three teams work all 15 days: wages = 15 × ₹27,000 = ₹4,05,000, there is no penalty, and the profit is ₹4,95,000.
- **Why finishing later never pays:** each extra day costs ₹9,000 in penalty. One extra day lets B and C build 70 more metres in place of A, and swapping a metre from A to a cheaper team saves at most ₹40, so at most ₹2,800 a day. That is far less than ₹9,000. (The brute force confirms: the best day-16 plan gives ₹4,86,000.)
- **Trap:** (A) ₹4,59,000 takes the cheapest-wage 20-day plan from Q18 (₹9,00,000 − ₹45,000 − ₹3,96,000). (E) ₹5,04,000 is the same plan with the penalty forgotten.

**20. Answer C (36/25 cm).**
- **Method:** two circles of radii R and r that touch each other and the same line touch the line at points 2√(Rr) apart. For the big circles that distance is 2√36 = 12. The small circle (radius x) sits between them, so 2√(9x) + 2√(4x) = 12, that is, 5√x = 6. So √x = 6/5 and x = 36/25.
- **Trap:** (B) 6/5 forgets to square. (A) 36/13 uses 1/x = 1/9 + 1/4, mixing up the correct relation 1/√x = 1/√9 + 1/√4.

**21. Answer A (12).**
- **Method:** after two replacements, milk = 60(1 − x/60)² = 38.4. So (1 − x/60)² = 0.64, 1 − x/60 = 0.8, and x = 12.
- **Trap:** (B) 10.8 assumes the milk falls by equal amounts each time: (60 − 38.4)/2.

**22. Answer E (5).**
- **Method:** write t = |x| ≥ 0. The expression is (t − 1)(t − 4) / ((t − 3)(t + 3)), and t + 3 > 0, so we need (t − 1)(t − 4)/(t − 3) ≤ 0. Sign analysis gives 0 ≤ t ≤ 1 or 3 < t ≤ 4. The integer values of t are 0, 1 and 4, so x = 0, ±1, ±4. That is 5 integers.
- **Trap:** (A) 3 counts the values of t = |x| instead of x. (D) 7 also includes x = ±3, where the denominator is zero.

**23. Answer C (288π cm³).**
- **Method:** let the cone's height be h, measured from the vertex. The base circle is at distance |h − 9| from the centre, so the base radius satisfies r² = 81 − (h − 9)² = 18h − h². V = (π/3)(18h − h²)h. Setting dV/dh = 0 gives 36h − 3h² = 0, so h = 12. Then r² = 72 and V = (π/3) × 72 × 12 = 288π.
- **Trap:** (B) 243π takes the base through the centre (h = 9). (A) 324π uses r = 9 together with h = 12, which is impossible.

**24. Answer B (12).**
- **Method:** the three middle scores are different, each below 10, and add to 21. The possibilities are (4, 8, 9), (5, 7, 9) and (6, 7, 8). The lowest score must be smaller than the smallest middle score, giving 3, 4 and 5 choices respectively. Total = 3 + 4 + 5 = 12.
- **Trap:** (A) 3 counts only the middle triples. (C) 15 gives every triple 5 choices for the lowest score.

**25. Answer D (he received exactly two different scores).**
- **Method:** highest + lowest = 35 − 21 = 14, so (highest, lowest) is (10, 4), (9, 5), (8, 6) or (7, 7). For exactly two different values, the middle three would have to be made of only the highest and lowest values and add to 21. The possible sums are (4, 10): 18 or 24; (5, 9): 19 or 23; (6, 8): 20 or 22. None is 21, and (7, 7) gives only one value. So it is impossible.
- **Examples for the other options:**
  - (A) 4, 4, 7, 10, 10
  - (B) 4, 5, 7, 9, 10
  - (C) 4, 4, 8, 9, 10
  - (E) 7, 7, 7, 7, 7
- **Trap:** (E) sounds extreme, but five 7s give raw total 35 and final score 21.

**26. Answer A (38).**
- **Method:** raw total = 24 + 5 + highest, so minimise the highest score. The middle three add to 24, so the highest is at least 8. Highest = 8 forces the middle three to be 8, 8, 8, which with the highest makes four 8s, breaking "exactly three". So the highest is at least 9, and 9 works: 5, 8, 8, 8, 9 or 5, 6, 9, 9, 9. Minimum raw total = 38.
- **Trap:** (B) 37 uses 5, 8, 8, 8, 8 and misses that it has four equal scores.

**27. Answer E (5 + 2√6).**
- **Method:** with intercepts OA = a and OB = b, the line x/a + y/b = 1 passes through (2, 3), so 2/a + 3/b = 1. Then a + b = (a + b)(2/a + 3/b) ≥ (√2 + √3)² = 5 + 2√6 ≈ 9.90 (Cauchy–Schwarz). Equality holds when a = 2 + √6 and b = 3 + √6.
- **Trap:** (A) 10 comes from the line with intercepts 4 and 6, the one for which (2, 3) is the midpoint of AB. That line gives the minimum *area*, not the minimum OA + OB. (D) 12 is that minimum area.

**28. Answer B (c − a = 3).**
- **Method:** a + b > c with a + b = 24 − c gives c < 12, so c ≤ 11. Listing the cases gives (3, 10, 11), (4, 9, 11), (5, 8, 11), (5, 9, 10), (6, 7, 11), (6, 8, 10) and (7, 8, 9). The values of c − a are 8, 7, 6, 5, 5, 4 and 2. The value 3 never appears.
- **Examples for the other options:**
  - (A) (3, 10, 11)
  - (C) (6, 7, 11)
  - (D) (7, 8, 9)
  - (E) (6, 8, 10), which is right-angled
- **Trap:** (E) looks unlikely, but 6-8-10 has perimeter 24.

---

**END OF SOLUTIONS**
