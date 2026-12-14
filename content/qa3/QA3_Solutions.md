# XAT 2027 PRACTICE — QA-DI SECTIONAL 3: ANSWERS AND EXPLANATIONS

**Candidate: Tiya Madan · Original practice paper**

Every key below was checked by brute force or exact computation (`verify/qa_verify.py`, run with `python3 -I`; all checks pass).
- In the four data-sufficiency items (Q3, Q12, Q20, Q24), the script lists every possible answer under statement I alone, statement II alone, and both together.
- In the three "cannot be true / definitely false" items (Q8, Q10, Q15), it finds no example for the keyed option and at least one example for each of the other four.
- In the "must be true" item (Q19), it confirms the keyed option on every solution and finds a counterexample for each of the other four.

**Key:** 1B 2E 3D 4A 5C 6E 7A 8D 9B 10C 11E 12C 13A 14D 15B 16E 17A 18C 19B 20B 21D 22A 23E 24E 25C 26D 27A 28B

**Letter counts:** A 6 · B 6 · C 5 · D 5 · E 6

| Q | Ans | Topic | Difficulty |
|---|---|---|---|
| 1 | B | Probability: digits in increasing order | Easy |
| 2 | E | Number system: HCF + LCM = 91 | Moderate |
| 3 | D | Data sufficiency: two-digit number (remainders, digits) | Moderate |
| 4 | A | Mensuration: tilted cylindrical glass | Moderate |
| 5 | C | Number system: units digit of 1¹ + … + 36³⁶ | Difficult |
| 6 | E | Quadratics: both roots greater than 1 | Easy |
| 7 | A | Coin boxes: minimum in box 1 | Moderate |
| 8 | D | Coin boxes: definitely false | Difficult |
| 9 | B | Coin boxes: conditional deduction | Moderate |
| 10 | C | Geometry: Apollonius locus, cannot be true | Difficult |
| 11 | E | Number system: base 7 / base 9 reversal | Moderate |
| 12 | C | Data sufficiency: integer right triangle | Difficult |
| 13 | A | Percentages: minimum club size | Difficult |
| 14 | D | Circles: perpendicular chords | Easy |
| 15 | B | Number system: a² − b² = 720, cannot be true | Easy |
| 16 | E | DI table: utilisation comparison | Easy |
| 17 | A | DI table: weighted average consultation time | Moderate |
| 18 | C | DI table: minimum doctors (ceilings) | Moderate |
| 19 | B | Algebra: must be true (symmetric sums) | Difficult |
| 20 | B | Data sufficiency: pens and notebooks | Moderate |
| 21 | D | Number system: product of divisors a perfect cube | Difficult |
| 22 | A | Geometry: maximum perimeter of a rectangle in a semicircle | Moderate |
| 23 | E | Counting: rectangles avoiding the centre square | Easy |
| 24 | E | Data sufficiency: altitude ambiguity in a triangle | Difficult |
| 25 | C | Algebra: cubic with three positive roots (AM–GM equality) | Difficult |
| 26 | D | Electricity caselet: maximum units for a budget | Moderate |
| 27 | A | Electricity caselet: shared meter | Moderate |
| 28 | B | Electricity caselet: minimum two-month bill | Difficult |

Difficulty spread: 6 easy, 12 moderate, 10 difficult. Maximum/minimum questions: Q7, Q13, Q18, Q22, Q26, Q28, plus extreme-value reasoning in Q10 (range of PB, maximum area) and Q25 (AM–GM equality).

---

**1. Answer B (7/54).**
- **Method:** three-digit numbers with all digits different: 9 × 9 × 8 = 648. If the digits are strictly increasing, 0 cannot appear at all: it cannot be the first digit, and nothing is smaller than it. So choose any 3 of the digits 1–9; each choice gives exactly one increasing number. That is C(9, 3) = 84. Probability = 84/648 = 7/54.
- **Traps:** (C) 5/27 = 120/648 lets 0 into the choice, C(10, 3) = 120. (A) 1/6 = 84/504 drops every number containing 0 from the denominator as well ("one of 3! orders"). (D) 7/60 uses 10 × 9 × 8 = 720 as the denominator.

**2. Answer E (8).**
- **Method:** write a = gm and b = gn with g = HCF, where m < n and m, n are coprime. Then LCM = gmn, so g(1 + mn) = 91 = 7 × 13.
  - g = 1: mn = 90 = 2 × 3² × 5. Coprime splits with m < n: (1, 90), (2, 45), (5, 18), (9, 10). That gives 4.
  - g = 7: mn = 12. Splits: (1, 12), (3, 4). That gives 2.
  - g = 13: mn = 6. Splits: (1, 6), (2, 3). That gives 2.
  - g = 91: mn = 0, which is impossible.
  - Total: 4 + 2 + 2 = 8.
- **Traps:** (A) 4 stops at g = 1. Counting all splits of 90 without the coprime condition (6 instead of 4) gives 10 or more.

**3. Answer D (both together, neither alone).**
- **Statement I:** N ≡ 4 (mod 7) and N ≡ 7 (mod 8) give N ≡ 39 (mod 56). Two-digit values: 39 and 95. **Not sufficient.**
- **Statement II:** 10a + b = a + b + ab gives 9a = ab, so b = 9. N is any of 19, 29, …, 99. **Not sufficient.**
- **Both:** of 39 and 95, only 39 ends in 9. N = 39.
- **Trap:** (A) assumes the Chinese-remainder answer is unique. It is unique only modulo 56, and the two-digit range holds two values.

**4. Answer A (10 cm).**
- **Method:** the water volume is π × 3² × 6. When the glass is tilted, the flat surface cuts the cylinder in a slanted plane. While the base stays fully covered, the volume equals (base area) × (average of the highest and lowest water heights measured along the wall). At the point of spilling, the highest point is the rim (10 cm). So (10 + h)/2 = 6, which gives h = 2 cm on the opposite wall. Since h > 0, the base is still covered, so the formula holds.
- The surface is an ellipse. Its longest chord joins the rim point to the point 2 cm up the opposite wall. Across the glass these points are 6 cm apart (the diameter); along the axis they are 10 − 2 = 8 cm apart. Length = √(6² + 8²) = 10 cm.
- **Traps:** (C) 2√34 = √(6² + 10²) assumes the low side drops to 0, which would leave too little water. (B) 8 is only the height difference along the axis. (D) 2√13 = √(6² + 4²) uses 10 − 6 = 4 as the difference.

**5. Answer C (8).**
- **Method:** the units digit of nⁿ depends on the units digit of n (the base) and on n mod 4 (the cycle of powers). So the pattern repeats every 20 values of n. The units digits for n = 1 to 20 are 1, 4, 7, 6, 5, 6, 3, 6, 9, 0, 1, 6, 3, 6, 5, 6, 7, 4, 9, 0, which sum to 94. For n = 21 to 36, the digits repeat those of n = 1 to 16, which sum to 74. Total ≡ 94 + 74 = 168, so the units digit is 8.
- **Traps:** (A) 0 comes from treating the pattern as repeating every 10, that is, using (units digit)^(units digit). For example, 12¹² ends in 6, but 2² ends in 4. (B) 4 counts only one full block of 20.

**6. Answer E (3).**
- **Method:** let f(x) = x² − 2kx + k + 6. Both roots are greater than 1 exactly when all three of these hold:
  - the discriminant is positive: k² − k − 6 > 0, so k > 3 or k < −2;
  - the vertex lies to the right of 1: k > 1;
  - f(1) > 0: 7 − k > 0, so k < 7.
- Together: 3 < k < 7, which gives k = 4, 5, 6.
- **Traps:** (B) 17 drops the f(1) condition and counts k = 4 to 20. (A) 4 includes k = 7, but then x = 1 is a root, and 1 is not strictly greater than 1.

### Set 1 (Questions 7–9): coin boxes

Write b1 to b6 for the numbers of coins.
- **Equations.** Facts 3 and 4 give: total = 2(b5 + b6) + b3 + b4 = 42, and b3 = 2b6. So **2b5 + 4b6 + b4 = 42**, which makes b4 even.
- **The zigzag pattern (fact 2).** The boxes alternate high and low. The pattern low–high–low–high–low–high is impossible: it would make b5 < b6, so b1 + b2 = b5 + b6 < 2b6 = b3 < b2, which forces b1 < 0. So the pattern is **b1 > b2 < b3 > b4 < b5 > b6**.
- **The cases.** b3 = 2b6 ≤ 12, b4 is even with b4 < b3, b5 > b4, b5 > b6, b5 ≤ 12, and all values are distinct. Only six combinations (b3, b4, b5, b6) survive, each with S = b1 + b2 = b5 + b6:
  - (8, 2, 12, 4) with S = 16
  - (8, 6, 10, 4) with S = 14
  - (10, 4, 9, 5) with S = 14
  - (10, 6, 8, 5) with S = 13
  - (12, 2, 8, 6) with S = 14
  - (12, 4, 7, 6) with S = 13
- Then b1 > b2, b2 < b3, and all six numbers are distinct. This gives 18 arrangements in all.

**7. Answer A (8).**
- b1 > b2 and b1 + b2 = S, so b1 > S/2 ≥ 6.5, meaning b1 ≥ 7.
- b1 = 7 needs S = 13 and b2 = 6, but 6 is already used in both S = 13 cases.
- b1 = 8 works: (8, 6, 10, 4, 9, 5).
- **Trap:** (B) 7 is the bound from b1 > S/2 before checking which numbers are already taken.

**8. Answer D (box 5 contains 11 coins).**
- In the six cases, b5 is 12, 10, 9, 8, 8 or 7. It is never 11. Directly: b5 = 11 needs 4b6 + b4 = 20, which gives (b6, b4) = (4, 4), a repeat; (3, 8), where b4 > b3 = 6; or (2, 12), where b4 > b5. All three fail.
- **Witnesses for the others:**
  - (A) (9, 7, 8, 2, 12, 4).
  - (B) and (C): (9, 5, 8, 6, 10, 4), where 6 + 4 = 10 and b3 = 8 < 9.
  - (E) (9, 7, 8, 2, 12, 4).

**9. Answer B (5).**
- b3 > b5 rules out the cases with b3 = 8 (where b5 is 12 or 10). b1 > b3 rules out b3 = 12, because b1 would have to exceed 12.
- That leaves the b3 = 10 cases, and in both of them b6 = 5. Four arrangements remain (for example, (12, 1, 10, 6, 8, 5) and (11, 3, 10, 4, 9, 5)), and box 6 holds 5 coins in all of them.
- **Trap:** (E) "Cannot be determined" is tempting because box 1, box 2 and box 4 are still not fixed. The question asks only about box 6.

**10. Answer C (PA − PB = 6 cm).**
- **Method:** put A = (0, 0) and B = (6, 0). PA² = 4PB² gives x² + y² = 4[(x − 6)² + y²], which simplifies to (x − 8)² + y² = 16. That is a circle with centre (8, 0) and radius 4 (the Apollonius circle).
- Since PA = 2PB, the statement PA − PB = 6 means PB = 6 and PA = 12. On the circle, the distance from B(6, 0), which is 2 from the centre, ranges from 4 − 2 = 2 to 4 + 2 = 6. The two extremes are reached only at (4, 0) and (12, 0), and both lie on the line AB. Check: PA = 12, PB = 6 and AB = 6 give PA = PB + AB, which is a degenerate, collinear "triangle". The question excludes P on AB, so PB = 6 is impossible.
- **Witnesses for the others:**
  - (A) PB ranges over the open interval (2, 6), so 5.5 is possible.
  - (E) PA = 2PB ranges over (4, 12), so 7 is possible (with PB = 3.5).
  - (B) ∠APB = 90° at P = (4.8, 2.4), where the circle meets the circle on diameter AB.
  - (D) The largest possible height is 4, at P = (8, 4), which is not on AB. There the area is ½ × 6 × 4 = 12, so (D) can be true.
- **Traps:** (D) looks like a boundary case that might be impossible, but its extreme point is not on AB, so it is reached. (C) looks like an ordinary distance, but its extreme point is on AB, so it is not reached. The condition "P does not lie on AB" decides both.

**11. Answer E (248).**
- **Method:** let N = (abc) in base 7 = (cba) in base 9, where a and c are non-zero digits at most 6. Then 49a + 7b + c = 81c + 9b + a, so 48a = 2b + 80c, which simplifies to **24a = b + 40c**.
- So b is a multiple of 8. Since b ≤ 6, b = 0. Then 3a = 5c, so a = 5 and c = 3.
- N = 503 in base 7 = 305 in base 9 = 245 + 3 = **248**.
- **Traps:** (A) 305 and (C) 503 read the digit strings as decimal numbers. (D) 245 drops the units digit.

**12. Answer C (each statement alone is sufficient).**
- **Statement I:** every integer right triangle is a multiple of a primitive triple, so its primitive triple's perimeter must divide 30. The primitive perimeters start 12 (3-4-5), 30 (5-12-13), 40 (8-15-17), 56, …. 12 does not divide 30, so the only option is 5-12-13 itself. The hypotenuse is 13. **Sufficient.**
- **Statement II:** the legs multiply to 60. Of the pairs (1, 60), (2, 30), (3, 20), (4, 15), (5, 12) and (6, 10), only 5² + 12² = 169 is a perfect square. So the hypotenuse is 13. **Sufficient.**
- **Trap:** (D). Without the integer condition you would need both statements, since a + b + c = 30 and ab = 60 together give c = 13. Here the stated integer condition makes each statement enough on its own.

**13. Answer A (70).**
- **Method:** "30% of the women is a whole number" means the number of women W is a multiple of 10. "3/8 of the men" means the number of men M is a multiple of 8. And 0.40N < W < 0.45N, where N = W + M.
  - W = 10: N = 23 or 24, so M = 13 or 14. Neither is a multiple of 8.
  - W = 20: N = 45 to 49, so M = 25 to 29. None is a multiple of 8.
  - W = 30: N = 67 to 74, so M = 37 to 44. M = 40 works, giving **N = 70** (30/70 ≈ 42.9%).
- **Trap:** (B) 23 meets the women's conditions but ignores the 3/8 condition on the men.

**14. Answer D (√65/2 cm).**
- **Method:** by intersecting chords, PD = AP × PB / CP = 12/3 = 4.
- The centre lies on the perpendicular bisector of each chord. Along AB it sits (6 − 2)/2 = 2 from P; along CD it sits (4 − 3)/2 = 0.5 from P.
- The half-chord AB/2 = 4 and this 0.5 offset are perpendicular, so r² = 4² + 0.5² = 65/4, which gives r = √65/2 ≈ 4.03 cm.
- **Traps:** (A) 4 treats AB as a diameter. (B) √65 forgets to halve. (C) √113/2 = √(AB² + CD²)/2 misuses the chord lengths.

**15. Answer B (a − b = 16).**
- **Method:** (a − b)(a + b) = 720. The two factors have the same parity, and their product is even, so both are even. If a − b = 16, then a + b = 45, which is odd. So (B) cannot be true.
- **Witnesses:**
  - (A) (41, 31): 41² − 31² = 720, and both are prime.
  - (C) (28, 8): b = 8 = 2³.
  - (D) (29, 11): a + b = 40.
  - (E) (49, 41): a = 7².

### Set 2 (Questions 16–18): out-patient utilisation

Utilisation = patient-minutes ÷ (doctors × 6,000).

| Department | Jan patient-min | Jan utilisation | Feb patient-min | Feb utilisation |
|---|---|---|---|---|
| General Medicine | 43,200 | 0.900 | 38,500 | 0.713 |
| Paediatrics | 28,000 | 0.933 | 29,900 | 0.997 |
| Orthopaedics | 21,600 | 0.900 | 23,200 | 0.967 |
| ENT | 15,000 | 0.833 | 15,400 | 0.856 |
| Dermatology | 13,000 | 0.722 | 11,250 | 0.9375 |

**16. Answer E (4).**
- Utilisation rose in every department except General Medicine, which added a doctor and saw fewer patients.
- **Trap:** (C) 3 compares patient counts instead of utilisation (patients rose only in Paediatrics, Orthopaedics and ENT). Dermatology is the catch: it saw fewer patients, yet its utilisation rose because it lost a doctor.

**17. Answer A (7.2%).**
- **Method:** this is a weighted average.
  - January: 120,800 patient-minutes ÷ 9,100 patients = 13.275 minutes.
  - February: 118,250 ÷ 9,600 = 12.318 minutes.
  - Fall = 0.957/13.275 ≈ 7.21%.
- **Traps:** (B) 8.7% averages the five department averages (13.8 → 12.6) without weighting by patients. (E) 2.1% is the fall in total patient-minutes, which ignores the change in the number of patients.

**18. Answer C (7).**
- **Method:** at 80% utilisation, each doctor covers 4,800 patient-minutes.
  - ENT needs 15,400/4,800 = 3.21, so 4 doctors.
  - Dermatology needs 11,250/4,800 = 2.34, so 3 doctors.
  - N = 4 + 3 = 7.
- **Trap:** (A) 6 pools the two departments, 26,650/4,800 = 5.55, rounded up to 6. But doctors cannot be split across departments: with 6, one of the two departments goes over 80%.

**19. Answer B (each lies between 0 and 4, inclusive).**
- **Method:** fix a. Then b + c = 6 − a and bc = 9 − a(6 − a) = (a − 3)². For b and c to be real, (6 − a)² ≥ 4(a − 3)², which simplifies to a(12 − 3a) ≥ 0, so 0 ≤ a ≤ 4. By symmetry the same holds for b and c.
- **Counterexamples for the others:**
  - (A) and (D): (2, 2 + √3, 2 − √3) contains no 3 and has all three values different.
  - (C): (0, 3, 3) gives abc = 0.
  - (E): a² + b² + c² = 6² − 2 × 9 = 18 always, never 20.
- **Trap:** (A). The "nice" solutions (0, 3, 3) and (4, 1, 1) suggest a 3 always appears, but (4, 1, 1) itself has no 3.

**20. Answer B (statement II alone is sufficient).**
- **Method:** 9x + 16y = 361 with x, y ≥ 1. 361 ≡ 1 (mod 9) and 16y ≡ 7y (mod 9), so y ≡ 4 (mod 9), giving y = 4, 13 or 22. The solutions are (x, y) = (33, 4), (17, 13) and (1, 22).
- **Statement I:** x > y leaves (33, 4) and (17, 13). **Not sufficient.**
- **Statement II:** y odd leaves only (17, 13). **Sufficient**, and it is consistent with I.
- **Trap:** (A) or (C) if you stop at the first solution you find and miss (33, 4).

**21. Answer D (16).**
- **Method:** the product of the divisors of n is n^(d/2), where d is the number of divisors. For n = ∏ pᵉ, the exponent of p in that product is e·d/2. It is a multiple of 3 for every p exactly when either:
  - 3 divides d, which happens exactly when some exponent e ≡ 2 (mod 3); or
  - every exponent is a multiple of 3, that is, n is a perfect cube.
- Numbers up to 50 with some exponent ≡ 2 (mod 3): 4, 9, 12, 18, 20, 25, 28, 32 (2⁵), 36, 44, 45, 49, 50. That is 13 numbers.
- Perfect cubes: 1, 8, 27. That is 3 more.
- Total = 16. (For example, 8 has divisors 1, 2, 4, 8, whose product is 64 = 4³. For 1, the product is 1 = 1³.)
- **Traps:** (A) 13 forgets the cubes. (B) 15 forgets n = 1. (C) 14 keeps 1 but forgets 8 and 27.

**22. Answer A (20√5 cm).**
- **Method:** let the half-base be x and the height y, with x² + y² = 100. Perimeter = 4x + 2y. With x = 10 cos θ and y = 10 sin θ, the maximum is 10√(4² + 2²) = 10√20 = 20√5 ≈ 44.7 cm, reached at x = 4√5 and y = 2√5.
- **Traps:** (B) 30√2 ≈ 42.4 is the perimeter of the maximum-area rectangle (x = y = 5√2). Maximum area and maximum perimeter are different problems. (E) 45 is just above the true maximum.

**23. Answer E (144).**
- **Method:** a 5 × 5 grid has 6 vertical and 6 horizontal lines, so there are C(6, 2)² = 225 rectangles. The central square lies between lines 2 and 3 in each direction. A rectangle covers it when its left line is one of 0, 1, 2 and its right line is one of 3, 4, 5 (9 choices), and likewise vertically (9 choices). That is 81 rectangles. Answer: 225 − 81 = 144.
- **Trap:** (A) 81 is the number that DO cover the centre.

**24. Answer E (cannot be answered even with both).**
- **Statement I:** drop the perpendicular AD to the line BC. Then BD = √(10² − 8²) = 6 and CD = √(17² − 8²) = 15.
  - If D lies between B and C: BC = 21, so the area is ½ × 21 × 8 = 84.
  - If D lies outside BC, beyond B (angle B is obtuse): BC = 9, so the area is 36.
  - **Not sufficient.**
- **Statement II:** alone, many odd BC values between 7 and 27 are possible. **Not sufficient.**
- **Both:** 21 and 9 are both odd integers, so the area is still 84 or 36.
- **Traps:** (A) assumes the foot of the altitude lies inside BC. (D) assumes II picks one of the two cases. It does not.

**25. Answer C (12).**
- **Method:** let the roots be p, q, r, all positive. Then p + q + r = 6 and pqr = 8. AM–GM gives (p + q + r)/3 ≥ ∛(pqr): here 2 ≥ 2. Equality holds, and AM–GM is an equality only when all three numbers are equal. So p = q = r = 2, and a = pq + qr + rp = 12. Check: (x − 2)³ = x³ − 6x² + 12x − 8.
- For every other value of a, the cubic has only one real root. For example, at a = 11 the cubic is negative at x = 1, 2 and 3 and changes sign only once.
- **Traps:** (E) "Cannot be determined" reasons that one equation cannot fix three roots. It misses the fact that "all positive" together with the sum and the product leaves no freedom. (D) 8 confuses a with the product of the roots.

### Set 3 (Questions 26–28): electricity tariff

The bill for u units has three regimes:
- **u ≤ 120:** (E − 100) × 1.06 + 40, never below ₹40.
- **121 ≤ u ≤ 250:** 1.06E + 40.
- **u > 250:** 1.06E + 100.

Here E is the slab energy charge. Useful values:
- Bill(120) = 300 × 1.06 + 40 = ₹358.00.
- Bill(121) = 405 × 1.06 + 40 = ₹469.30. **This is the subsidy cliff.**

**26. Answer D (120).**
- At 120 units the bill is ₹358. Every consumption from 121 units up loses the subsidy and costs at least ₹469.30. So the maximum is 120.
- **Traps:**
  - (A) 107 ignores the subsidy completely: 1.06E + 40 ≤ 400 gives E ≤ 339.6, so u ≤ 107.
  - (B) 127 gives the subsidy at every consumption: at 127 units, (435 − 100) × 1.06 + 40 = ₹395.10.
  - (E) 128 is the next value up from that same error.

**27. Answer A (₹369.80 more).**
- **Separate meters:**
  - 90 units: (270 − 100) × 1.06 + 40 = ₹220.20.
  - 180 units: 700 × 1.06 + 40 = ₹782.00.
  - Total: ₹1,002.20.
- **Shared meter:** 270 units cost 300 + 750 + 150 = ₹1,200 in energy, so the bill is 1,200 × 1.06 + 100 = ₹1,372.00.
- Difference: ₹369.80 more.
- **Traps:**
  - (B) 263.80 forgets the subsidy for the 90-unit flat.
  - (C) 309.80 uses the ₹40 fixed charge for 270 units.
  - (D) 371.00 charges duty on the fixed charges as well.

**28. Answer B (₹928.00).**
- **Equal split:** 130 + 130 gets no subsidy in either month: 2 × (450 × 1.06 + 40) = ₹1,034.
- **Better split:** if one month has u between 100 and 120 units, it earns the ₹100 subsidy. The other month (260 − u, between 140 and 160 units) is billed at ₹5 per marginal unit, which is the same marginal rate as the subsidised month. So every split from 100/160 to 120/140 costs the same:
  - Month with 120 units: ₹358.
  - Month with 140 units: 500 × 1.06 + 40 = ₹570.
  - Total: **₹928**.
- **Why nothing beats it:** pushing the small month below 100 units moves units from the ₹3 slab into the ₹5 slab of the big month, at a net cost of ₹2 each before duty. Putting everything in one month costs 40 + 1,292.50 = ₹1,332.50. The brute force over all 261 splits confirms the minimum of ₹928.
- **Traps:**
  - (A) 1,034 is the "obvious" equal split.
  - (D) 822 wrongly gives the subsidy to both 130-unit months.
  - (C) 1,140 is the split 20/240.
  - (E) 1,292.50 is the bill for 260 units in one month, forgetting the ₹40 fixed charge of the empty month.
