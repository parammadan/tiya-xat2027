# XAT 2027 PRACTICE — QA-DI SECTIONAL 2: ANSWERS AND EXPLANATIONS

**Candidate: Tiya Madan · Original practice paper**

Every key below was checked by brute force or exact computation (`verify/qa_verify.py`, run with `python3 -I`). The transport set (Q18–20) was checked against all 1,21,816 whole-number shipping plans. In the two "definitely false" items (Q16, Q20), the script finds no example for the keyed option and at least one example for each of the other four.

**Key:** 1C 2A 3E 4C 5D 6B 7C 8B 9D 10A 11D 12E 13B 14E 15C 16B 17E 18E 19A 20C 21D 22D 23B 24D 25C 26A 27A 28E

**Letter counts:** A 5 · B 5 · C 6 · D 6 · E 6

| Q | Ans | Topic | Difficulty |
|---|---|---|---|
| 1 | C | Coordinate geometry: area cut off in a square | Easy |
| 2 | A | Data sufficiency: x + y from symmetric expressions | Moderate |
| 3 | E | Number system: n² + n + 1 divisible by 13 | Moderate |
| 4 | C | DI table (EVs): non-electric sales that fell | Easy |
| 5 | D | DI table (EVs): combined growth | Moderate |
| 6 | B | DI table (EVs): maximum model-S units in one city | Difficult |
| 7 | C | Coordinate geometry: largest viewing angle from a ray | Difficult |
| 8 | B | Partnership with a management fee | Easy |
| 9 | D | Greatest-integer equation: counting solutions | Difficult |
| 10 | A | Arrangements: two "not adjacent" conditions | Moderate |
| 11 | D | DI charts (cement): stock changes | Easy |
| 12 | E | DI charts (cement): monthly profit | Moderate |
| 13 | B | DI charts (cement): maximum old stock remaining | Moderate |
| 14 | E | Mensuration and number: cuboid with volume = surface area | Difficult |
| 15 | C | Algebra: minimum of a weighted sum of absolute values | Moderate |
| 16 | B | Divisors: definitely false | Difficult |
| 17 | E | Triangle area ratios (cevians) | Moderate |
| 18 | E | Transport caselet: minimum cost under rules | Difficult |
| 19 | A | Transport caselet: minimum cost with a closed route | Difficult |
| 20 | C | Transport caselet: cannot be true within budget | Difficult |
| 21 | D | Divisibility by 11 with a digit sum | Easy |
| 22 | D | Data sufficiency: point inside a rectangle | Moderate |
| 23 | B | Probability: maximum and minimum of four dice | Difficult |
| 24 | D | Algebra: range of a quadratic form | Moderate |
| 25 | C | DI pie + table (placements): overall placement rate | Easy |
| 26 | A | DI pie + table (placements): weighted average CTC | Moderate |
| 27 | A | DI pie + table (placements): minimum women in one programme | Difficult |
| 28 | E | Speed: one car overtaking two others | Moderate |

---

**1. Answer C (132/7).**
- **Method:** put A = (0, 0), B = (12, 0), C = (12, 12), D = (0, 12). Then E = (12, 6) and F = (8, 12). AE is y = x/2. BF is x = 12 − 4t, y = 12t. They meet when 12t = 6 − 2t, so t = 3/7 and G = (72/7, 36/7).
  - Quadrilateral GECF = triangle BCF − triangle BEG.
  - Triangle BCF = ½ × 12 × 4 = 24.
  - Triangle BEG has base BE = 6 on the line x = 12 and height 12 − 72/7 = 12/7, so its area is 36/7.
  - Area = 24 − 36/7 = 132/7 ≈ 18.86 cm².
- **Trap:** (E) 24 is triangle BCF, with triangle BEG never removed. (A) 18 places G at the midpoint of BF (height 2), which is not where AE crosses it.

**2. Answer A (both together are sufficient; neither alone is).**
- **Statement I:** (x + y)² = x² + y² + 2xy = 25, so x + y = 5 or −5. Both happen: (2, 3) and (−2, −3). Not sufficient.
- **Statement II:** (2, 3) gives x + y = 5, but (∛35, 0) gives about 3.27. Not sufficient.
- **Together:** x³ + y³ = s³ − 3xy·s with s = x + y. With xy = 6 this is s³ − 18s. For s = 5 it is 35. For s = −5 it is −35. So s = 5.
- **Trap:** (B) assumes x and y are positive, which nobody said, and so takes s = 5 from statement I alone.

**3. Answer E (312).**
- **Method:** check n = 0 to 12 modulo 13. n² + n + 1 ≡ 0 (mod 13) only for n ≡ 3 (13) and n ≡ 9 (91 = 7 × 13). 2027 = 13 × 155 + 12, so there are 155 complete blocks of 13 (2 values each, 310) and a final part block with remainders 1 to 12, which contains both 3 and 9 (2 more). Total = 312.
- **Trap:** (B) 310 forgets the final part block. (A) 156 finds only one of the two remainders.

**4. Answer C (2).**
- **Method:** non-EV sales = total × (100 − EV share)%.
  - Pune: 2,40,000 × 0.875 = 2,10,000 in FY25 → 2,52,000 × 0.82 = 2,06,640 in FY26 (fell).
  - Jaipur: 1,65,600 → 1,98,000 × 0.86 = 1,70,280 (rose).
  - Kochi: 1,26,000 → 1,44,000 × 0.775 = 1,11,600 (fell).
  - Indore: 1,08,000 → 1,38,000 × 0.85 = 1,17,300 (rose).
  - Lucknow: 1,88,000 → 2,16,000 × 0.875 = 1,89,000 (rose, just).
- **Trap:** (D) 3 counts Lucknow as a fall because its EV share more than doubled; its total grew 8%, which outweighs that.

**5. Answer D (65.8%).**
- **Method:** EVs in FY25 = 30,000 + 14,400 + 24,000 + 12,000 + 12,000 = 92,400. EVs in FY26 = 45,360 + 27,720 + 32,400 + 20,700 + 27,000 = 1,53,180. Growth = 1,53,180 / 92,400 − 1 ≈ 65.8%.
- **Trap:** (A) 75.2% is the simple average of the five cities' growth rates (51.2%, 92.5%, 35%, 72.5%, 125%). It gives a small city like Lucknow the same weight as Pune.

**6. Answer B (8,129).**
- **Method:** Zipp's FY26 EVs = Zipp's share × FY26 EVs: Pune 13,608, Jaipur 6,930, Kochi 12,960, Indore 7,245, Lucknow 5,400.
  - "At least 40% are S" means model X is at most 60% in each city. The largest whole numbers are Jaipur 4,158, Kochi 7,776, Indore 4,347 and Lucknow 3,240, which add up to 19,521.
  - To keep the most S in Pune, keep Pune's X as small as possible. The other cities can absorb at most 19,521 units of X, so Pune must sell at least 25,000 − 19,521 = 5,479 units of X.
  - Maximum S in Pune = 13,608 − 5,479 = 8,129. That is 59.7% of Pune's Zipp EVs, so Pune's own 40% rule holds.
- **Trap:** (A) 8,165 caps S at 60% of Pune (the 60% limit belongs to X). (C) 5,479 is Pune's X, not its S. (D) 13,608 ignores the 25,000 units of X altogether.

**7. Answer C (4).**
- **Method:** the angle APB is largest at the point P where a circle through A and B just touches the ray. (Points of the ray outside that circle see AB at a smaller angle.) O lies on line AB outside the segment, so the tangent length from O to that circle satisfies OP² = OA × OB = 2 × 8 = 16. So OP = 4, and P = (2√2, 2√2).
- **Check:** the circle through A and B has centre (5, k). Tangency to y = x needs (5 − k)²/2 = 9 + k², which gives k = 4√2 − 5. The point of contact is ((5 + k)/2, (5 + k)/2) = (2√2, 2√2).
- **Trap:** (A) 5 uses the arithmetic mean (2 + 8)/2 in place of the geometric mean √(2 × 8). (D) 4√2 takes P = (4, 4).

**8. Answer B (₹82,800).**
- **Method:** capital × months: Anil 2,40,000 × 6 + 1,60,000 × 6 = 24,00,000. Bhavna 3,00,000 × 8 = 24,00,000. Chirag 4,00,000 × 6 = 24,00,000. The ratio is 1 : 1 : 1.
  - Fee = 10% of ₹2,07,000 = ₹20,700. The remaining ₹1,86,300 is split equally, ₹62,100 each.
  - Bhavna receives ₹20,700 + ₹62,100 = ₹82,800.
- **Trap:** (C) ₹62,100 forgets the fee. (E) ₹89,700 adds the fee to a third of the *whole* profit. (A) ₹69,000 ignores the fee entirely.

**9. Answer D (4).**
- **Method:** let n = ⌊x⌋. Then x² = 8n − 7, which must be at least 0, so n ≥ 1. Then x ≥ 1, so x = √(8n − 7). We need n ≤ √(8n − 7) < n + 1:
  - n² ≤ 8n − 7 gives (n − 1)(n − 7) ≤ 0, so 1 ≤ n ≤ 7.
  - 8n − 7 < (n + 1)² gives n² − 6n + 8 > 0, that is (n − 2)(n − 4) > 0, so n < 2 or n > 4.
  - So n = 1, 5, 6, 7: x = 1, √33, √41, 7. Four solutions.
- **Trap:** (C) 7 uses only the first inequality. For example n = 2 gives x = 3, whose floor is 3, not 2.

**10. Answer A (5,760).**
- **Method:** TOMATOES has T, T, O, O, M, A, E, S. All arrangements: 8!/(2! 2!) = 10,080.
  - T's together (treat TT as one block): 7!/2! = 2,520. O's together: also 2,520.
  - Both pairs together: 6! = 720.
  - Arrangements with neither pair together = 10,080 − 2,520 − 2,520 + 720 = 5,760.
- **Trap:** (B) 5,040 forgets to add back the 720 arrangements that were subtracted twice. (C) 7,560 applies only one of the two conditions.

**11. Answer D (4).**
- **Method:** closing stocks are April 30 + 62 − 48 = 44, May 36, June 41, July 24, August 32 and September 38.
  - April 30 → 44 (+46.7%), June 36 → 41 (+13.9%), August 24 → 32 (+33.3%) and September 32 → 38 (+18.75%) all rise by more than 10%.
  - May and July fall.
- **Trap:** (C) 3 drops June by reading the 5-thousand-tonne rise as small. Compare it with the opening stock of 36, not with the production of 45.

**12. Answer E (July).**
- **Method:** profit = dispatched × price − 3,600 × produced − 120 × closing stock. In ₹ crore:
  - April: 24.96 − 22.32 − 0.53 = 2.11
  - May: 35.64 − 20.88 − 0.43 = 14.33
  - June: 20.00 − 16.20 − 0.49 = 3.31
  - July: 30.80 − 13.68 − 0.29 = 16.83
  - August: 23.10 − 18.00 − 0.38 = 4.72
  - September: 30.74 − 23.04 − 0.46 = 7.24
- **Trap:** (B) May has the highest *revenue* (₹35.64 crore). But July produced 20 thousand tonnes less, saving ₹7.2 crore of production cost, and sold at the highest price.

**13. Answer B (24).**
- **Method:** a tonne from the 1 April stock can only still be there if it was in stock at the end of every month in between. So the old cement left on 30 September can never exceed the smallest closing stock from April to September. That is July's 24 thousand tonnes.
  - 24 is achievable: dispatch the newest cement first each month. The old stock stays at 30 until July, when dispatch (55) exceeds July's production (38) plus the 11 thousand tonnes of April and June cement still in stock (6 + 5). That forces 6 of the old 30 out, leaving 24, and nothing old leaves after that.
- **Trap:** (A) 30 ignores July's low stock. (C) 0 is the answer if the oldest cement always goes first (first in, first out), which is the minimum, not the maximum.

**14. Answer E (10).**
- **Method:** abc = 2(ab + bc + ca). Divide by abc: 1/a + 1/b + 1/c = 1/2. Since a is the smallest, 3/a ≥ 1/2, so a ≤ 6. Also 1/a < 1/2, so a ≥ 3.
  - a = 3: 1/b + 1/c = 1/6, giving (b, c) = (7, 42), (8, 24), (9, 18), (10, 15), (12, 12).
  - a = 4: 1/b + 1/c = 1/4, giving (5, 20), (6, 12), (8, 8).
  - a = 5: 1/b + 1/c = 3/10, giving (5, 10).
  - a = 6: (6, 6).
  - Total = 5 + 3 + 1 + 1 = 10.
- **Trap:** (B) 9 misses the cube 6 × 6 × 6. (A) 8 misses the cases with b = c, (12, 12) and (8, 8).

**15. Answer C (minimum value 11, attained at exactly 3 integers).**
- **Method:** write f(x) = |x + 2| + 2|x − 1.5| + 3|x − 4|. The slope of f is −6 for x < −2, then −4 up to 1.5, then 1 + 2 − 3 = 0 between 1.5 and 4, then +6 after 4. So f is flat, and smallest, on the whole interval 1.5 ≤ x ≤ 4.
  - f(4) = 6 + 5 + 0 = 11 (and f(1.5) = 3.5 + 0 + 7.5 = 11).
  - The integers in [1.5, 4] are 2, 3 and 4.
- **Trap:** (A) assumes f has a single lowest point, as a sum of absolute values often does. Here the slopes cancel on a whole interval. (D) leaves out the endpoint 4.

**16. Answer B (N is divisible by 40).**
- **Method:** 18 can be written as 18, 9 × 2, 6 × 3 or 3 × 3 × 2, so the exponent patterns are p¹⁷, p⁸q, p⁵q² and p²q²r. With 2² and 3 dividing N, the possibilities are:
  - 2⁸ × 3 = 768
  - 2⁵ × 3² = 288 and 2² × 3⁵ = 972
  - 2² × 3² × p and 2² × 3 × p², for a prime p ≥ 5 (for example 180 and 588)
  - Divisibility by 40 needs 2³ and 5. Only 768 and 288 contain 2³, and neither contains 5. (In general: 2³ × 3 × 5 dividing N forces (a + 1)(b + 1)(c + 1) to divide 18 with a + 1 ≥ 4 and b + 1, c + 1 ≥ 2, which is impossible.)
- **Examples for the other options:**
  - (A) 180 = 2² × 3² × 5
  - (C) 588 = 2² × 3 × 7²
  - (D) 768 = 2⁸ × 3
  - (E) 288 = 2⁵ × 3²
- **Trap:** (D) 128 = 2⁷ looks too large a power, but 768 = 2⁸ × 3 has (8 + 1)(1 + 1) = 18 divisors.

**17. Answer E (39 : 110).**
- **Method:** take [ABC] = 1.
  - [ABD] = 2/5 (BD is 2/5 of BC), and [BDE] = ¼ × [ABD] = 1/10 (ED is ¼ of AD).
  - To find F, use mass points: B = 3, C = 2 (so D = 5), and AE : ED = 3 : 1 gives A = 5/3. Then AF : FC = 2 : 5/3 = 6 : 5, so [BCF] = 5/11.
  - [EDCF] = [BCF] − [BDE] = 5/11 − 1/10 = 39/110.
- **Trap:** (D) 4 : 11 takes triangle BDE as 1/11 of ABC. It is ¼ of ABD, that is ¼ × 2/5 = 1/10. Setting the masses the wrong way round (AF : FC = 5 : 6) gives [BCF] = 6/11 and 49/110, which is not an option and is a useful warning sign.

**18. Answer E (₹7,25,000).**
- **Method:** start from each centre's cheapest route: P at 7 (X or Z), Q at 5 (Z) and R at 6 (Y). The base cost is 40 × 7 + 35 × 5 + 25 × 6 = 605 (₹ thousand). Every other route costs extra per truckload: P→Y +3, Q→X +7, Q→Y +6, R→X +9, R→Z +7.
  - Z takes only 25 truckloads, so Q must send at least 10 to X or Y.
  - Keep R entirely on Y (25). Y still needs 20 more, from P (+3) or Q (+6).
  - Without rule 3, the cheapest plan is Q→Y 10 and P→Y 10, an extra of 90, total ₹6,95,000. But then Y has three suppliers.
  - Y supplied by Q and R: Q→Y 20 (+120), Q→Z 15, P→X 30, P→Z 10. Total 605 + 120 = 725.
  - Y supplied by P and R: P→Y 20 (+60), but Q must still put 10 on X (+70). Total 735.
  - Y supplied by P and Q only: R's 25 truckloads go to X or Z at +7 or more each. The best such plan costs ₹10,05,000.
  - Minimum = ₹7,25,000 (P→X 30, P→Z 10, Q→Y 20, Q→Z 15, R→Y 25). Every route carries at least 10.
- **Trap:** (A) ₹6,95,000 breaks rule 3. (B) ₹7,35,000 is the best plan in the P-and-R case.

**19. Answer A (₹8,30,000).**
- **Method:** Q can now ship only to X and Y.
  - Y needs 45, and no single centre has 45, so Y has exactly two suppliers.
  - P and R supplying Y would leave Q sending all 35 to X, which needs only 30. Impossible.
  - P and Q supplying Y pushes all of R's 25 to X or Z at 13 to 15 per truckload. The best such plan is ₹10,20,000.
  - Q and R supplying Y: R→Y 25 and Q→Y 20. Q's other 15 go to X. P then covers X's remaining 15 and all of Z's 25. Cost = 150 + 220 + 180 + 105 + 175 = 830, that is ₹8,30,000.
- **Trap:** (C) ₹7,35,000 and (D) ₹8,05,000 are cheap plans that still use Q→Z. (B) ₹9,20,000 sends Q's 35 to Y, which forces R onto Z.

**20. Answer C (centre R supplies more than one market).**
- **Method:** use the extra costs from Q18 (base 605).
  - If R serves Y and another market, rule 2 puts at least 10 truckloads on R→X (+9 each) or R→Z (+7 each). Then Y gets at most 15 from R, and by rule 3 only one other centre, which must send at least 30. If that centre is P (+90 or more), Q must still send 10 or more away from Z (+70 or more). If it is Q (+180 or more), the total is higher still. The extra is always at least 90 + 90 + 70 = 250 when R uses X, and at least 250 when R uses Z. So the cost is at least ₹8,55,000.
  - If R skips Y entirely, the extra is at least 175 + 165, so the cost is at least ₹9,45,000.
  - Both exceed ₹8,10,000. The plans within budget cost ₹7,25,000, ₹7,35,000 and ₹8,05,000, and in all three R sends its 25 truckloads to Y only.
- **Examples for the other options:**
  - (A) and (E): the ₹8,05,000 plan (P→X 10, P→Y 20, P→Z 10, Q→X 20, Q→Z 15, R→Y 25) uses six routes, with P serving all three markets.
  - (B): the ₹7,35,000 plan (Q→Z 25)
  - (D): the ₹7,25,000 plan (Q→X 0)
- **Trap:** (E) sounds unlikely, since the cheapest plans use five routes. But the ₹8,05,000 plan uses six and is within budget.

**21. Answer D (81).**
- **Method:** for the digits abcd, divisibility by 11 needs (a + c) − (b + d) to be a multiple of 11. The two brackets add to 20, so their difference is even and lies between −18 and 18. The only even multiple of 11 in that range is 0, so a + c = b + d = 10.
  - a + c = 10 with a from 1 to 9: 9 ways (c from 9 down to 1).
  - b + d = 10 with digits from 0 to 9: b from 1 to 9, which is 9 ways (b = 0 would need d = 10).
  - Total = 81.
- **Trap:** (B) 90 lets b run from 0 to 9. (A) 72 wrongly excludes a = 5.

**22. Answer D (statement I alone is sufficient; statement II alone is not).**
- **Statement I:** for any point P in a rectangle ABCD, PA² + PC² = PB² + PD². (With coordinates A(0, 0), B(w, 0), C(w, h), D(0, h), both sides equal x² + y² + (w − x)² + (h − y)².) So PD² = 25 + 36 − 49 = 12 and PD = 2√3. Such a rectangle exists: for example P = (3, 4), w = 3 + √33, h = 4 + √3. Sufficient.
- **Statement II:** AB = 8 fixes P at x = 2.5, y = √18.75. But the height h of the rectangle is free, and PD² = 2.5² + (h − y)² changes with h. Not sufficient.
- **Trap:** (C) comes from not knowing the identity in statement I and so trying to combine the statements.

**23. Answer B (55/648).**
- **Method:** all four rolls must lie between 2 and 5, with at least one 5 and at least one 2. Using inclusion–exclusion:
  - rolls all in {2, …, 5}: 4⁴ = 256
  - minus those with no 5: 3⁴ = 81
  - minus those with no 2: 81
  - plus those with neither: 2⁴ = 16
  - That gives 110 favourable outcomes out of 6⁴ = 1,296, so the probability is 110/1296 = 55/648.
- **Trap:** (A) 47/648 (94 outcomes) forgets to add back the 16. (C) 16/81 counts only "all rolls between 2 and 5".

**24. Answer D (33).**
- **Method:** let u = x² + y² and v = xy. Then u + v = 12, and we want u − v = 12 − 2v. For real x and y, u ≥ 2|v|, so 12 − v ≥ 2|v|. This gives −12 ≤ v ≤ 4.
  - v = 4 at x = y = 2, which gives 4.
  - v = −12 at x = −y = 2√3, which gives 36.
  - v varies continuously in between, so x² − xy + y² takes every value from 4 to 36. That is 33 integers.
- **Trap:** (B) 25 assumes the minimum is 12 (taking xy ≥ 0). (A) 32 drops an endpoint.

**25. Answer C (71.4%).**
- **Method:** students by programme (35%, 20%, … of 2,400): 840, 480, 360, 288, 192, 240.
  - Sat for placement: 756, 456, 216, 144, 144, 192, a total of 1,908.
  - Placed: 567, 399, 108, 54, 90, 144, a total of 1,362.
  - 1,362 / 1,908 ≈ 71.4%.
- **Trap:** (A) 56.8% divides by the whole batch of 2,400. (B) 64.6% is the simple average of the six placement percentages.

**26. Answer A (₹9.41 lakh).**
- **Method:** total CTC = 567 × 9.5 + 399 × 12 + 108 × 6 + 54 × 4.5 + 90 × 8 + 144 × 7.2 = 5,386.5 + 4,788 + 648 + 243 + 720 + 1,036.8 = 12,822.3 (₹ lakh). Dividing by 1,362 placed students gives ≈ ₹9.414 lakh.
- **Trap:** (B) ₹7.87 lakh is the simple average of the six CTCs. It ignores that Engineering and Management place far more students, at higher salaries.

**27. Answer A (313).**
- **Method:** there are 52% × 2,400 = 1,248 women. To make Engineering's count small, put as many women as possible elsewhere, at 60% of each programme, rounded down to whole people:
  - Management 288, Science 216, Arts ⌊172.8⌋ = 172, Law ⌊115.2⌋ = 115, Design 144. These add up to 935.
  - Engineering needs at least 1,248 − 935 = 313. That is above its 30% floor of 252 and below its 60% cap of 504, so 313 is achievable.
- **Trap:** (B) 312 uses 172.8 and 115.2 without rounding down. (C) 252 is Engineering's 30% floor, which cannot be reached here.

**28. Answer E (90).**
- **Method:** at 9:00, A is 60 km ahead of the town and B is 37.5 km ahead. C passes A after 60/(v − 60) hours and passes B after 37.5/(v − 75) hours.
  - B itself overtakes A at 10:30 (B closes a 30 km gap at 15 km/h), so after that B is in front. C, coming from behind, passes A first.
  - So 37.5/(v − 75) − 60/(v − 60) = ½. This simplifies to v² − 90v = 0, so v = 90.
  - Check: C passes A at 11:00 (both 180 km from the town) and B at 11:30 (both 225 km from the town).
  - The other order, passing B first, leads to v² − 180v + 9,000 = 0, which has no real root.
- **Trap:** (A) 100 is a guess that makes C's lead over the two catches "look" 30 minutes apart; at 100 km/h the catches are 1.5 h and 1.5 h after 9:00, that is, simultaneous.

---

**END OF SOLUTIONS**
