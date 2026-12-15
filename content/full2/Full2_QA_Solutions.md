## Section C: Quantitative Ability and Data Interpretation. Answers and explanations

Every key below was checked by brute force, exact fractions or coordinates (`verify/qa_verify.py`, all checks pass). In "cannot be true" and "definitely false" items, each option that *can* hold has an example that satisfies it.

| Q | Ans | Topic | Difficulty |
|---|---|---|---|
| 48 | C | Triangle: angle bisector of a 120° angle | Easy |
| 49 | A | Geometry: paper fold (crease length) | Moderate |
| 50 | D | Geometric probability: unequal waiting times | Difficult |
| 51 | B | Maximum intersection points of circles and lines | Easy |
| 52 | E | Arithmetic progression: maximum partial sum | Moderate |
| 53 | B | Bus timetable set: minimum meetings | Moderate |
| 54 | D | Bus timetable set: position of the fourth meeting | Moderate |
| 55 | A | Bus timetable set: cyclist met or overtaken | Difficult |
| 56 | C | Escalator steps | Moderate |
| 57 | E | Circular seating: alternate, no couple adjacent | Difficult |
| 58 | A | Maximum inradius of a right triangle | Moderate |
| 59 | D | Cube cross-section (regular hexagon) | Moderate |
| 60 | B | Compound interest: growing instalments | Easy |
| 61 | E | Grid routes with a closed street and junction | Moderate |
| 62 | C | Cricket DI set: highest not-out innings | Moderate |
| 63 | A | Cricket DI set: average over three matches | Moderate |
| 64 | D | Cricket DI set: minimum runs (not-out rule) | Difficult |
| 65 | B | Profit and loss: two faulty balances | Moderate |
| 66 | C | Functional equation: minimum of f(x) + f(1/x) | Easy |
| 67 | E | Remainders: largest three-digit number | Easy |
| 68 | B | Convex quadrilateral: definitely false (area bound) | Difficult |
| 69 | C | Data sufficiency: trapezium area | Difficult |
| 70 | A | Tangents and chord of contact | Easy |
| 71 | E | Rolling-window scores set: best about x | Moderate |
| 72 | B | Rolling-window scores set: best about y | Difficult |
| 73 | D | Rolling-window scores set: cannot be true | Difficult |
| 74 | E | Reversed digits: definitely false | Easy |
| 75 | A | Boats and streams: minimum drift | Difficult |

---

**48. Answer C (4 cm).**
- **Method:** split triangle ABC along AD into two triangles with 60° at A. Area: ½·6·12·sin120° = ½·6·AD·sin60° + ½·12·AD·sin60°, so 72 = 18·AD, AD = 4. (For a 120° angle, the bisector is always ab/(a + b).)
- **Traps:**
  - (B) 2√7 is BD (BC = 6√7, and BD : DC = 1 : 2).
  - (E) 6 assumes AD equals the shorter side; (D) 4.5 is a guess between the sides.

**49. Answer A (22.5 cm).**
- **Method:** the crease is the perpendicular bisector of AC (AC = 30). It meets AB at P with PA = PC: x² = (24 − x)² + 18², so x = 18.75. By symmetry about the centre, the crease is a segment through the centre whose half-length is √(18.75² − 15²) = 11.25, so the crease is 22.5 cm.
- **Traps:**
  - (B) 18.75 is AP, the distance along the edge, not the crease.
  - (D) 24 assumes the crease runs parallel to a side.

**50. Answer D (31/72).**
- **Method:** let Arun arrive a minutes and Bela b minutes after 5:00. They meet when −20 ≤ b − a ≤ 10. In the 60 × 60 square, the "miss" regions are two corner triangles: b − a > 10 has area ½·50² = 1250, and a − b > 20 has area ½·40² = 800. So P(meet) = (3600 − 2050)/3600 = 31/72.
- **Traps:**
  - (B) 7/16 averages the waits to 15 minutes: 1 − (45/60)².
  - (A) 11/36 uses 10 minutes for both; (E) 5/9 uses 20 minutes for both.
  - (C) 41/72 is the probability that they miss.

**51. Answer B (66).**
- **Method:** count pairs of figures and the most points each pair can share. Circle–circle: C(5, 2) × 2 = 20. Line–line: C(4, 2) × 1 = 6. Line–circle: 5 × 4 × 2 = 40. Total 66, reached when every such point is distinct (a general-position example is in the script).
- **Traps:**
  - (A) 46 lets a line cut a circle only once.
  - (D) 72 treats all nine figures as circles, C(9, 2) × 2.

**52. Answer E (300).**
- **Method:** 5(2a + 9d) = 290 and 10(2a + 19d) = 180 give d = −4 and a = 47. The terms are 47, 43, …, 3 (the 12th term), then −1. Sₙ is largest when you stop before the first negative term: S₁₂ = 12(47 + 3)/2 = 300.
- **Traps:**
  - (B) 299 is S₁₃, which already includes the −1.
  - (A) 290 is just the given S₁₀.

**53–55. Bus timetable.**
- **Journey times:** Amar → Bela takes 60/45 h = 80 min; Bela → Amar takes 60 min.
- **Meeting rule:** a bus leaving Amar at time D meets a bus leaving Bela at time T on the road exactly when D − 60 min < T < D + 80 min. At either endpoint they meet at a town, which does not count.

**53. Answer B (3).**
- **Why B:** away from the ends of the day, the window (D − 60, D + 80) holds 6 Bela departures. The window is cut short at the ends of the day. The 6:00 a.m. Amar bus meets the Bela buses of 6:00, 6:20, 6:40 and 7:00 (4). The **last** Amar bus, 8:00 p.m., meets only the Bela buses of 7:20, 7:40 and 8:00 p.m., because no Bela bus leaves after 8:00 p.m. So the minimum is 3.
- **Traps:**
  - (A) 4 checks only the first bus of the day.
  - (C) 6 is the mid-day count, a maximum.

**54. Answer D (240/7 km).**
- **Method:** the 9:00 a.m. bus meets the Bela buses of 8:20, 8:40, 9:00, 9:20, 9:40 and 10:00, in that order. The fourth is the 9:20 bus. With s hours after 9:00: 45s = 60 − 60(s − 1/3), so 105s = 80 and s = 16/21. The distance is 45 × 16/21 = 240/7 km (about 34.3 km).
- **Traps:**
  - (A) 180/7 km is the meeting with the 9:00 Bela bus, which is the third. Counting starts with the 8:20 bus, which is already on the road.
  - (B) 120/7 km is the second meeting; (E) 300/7 km is the fifth.

**55. Answer A (21).**
- **Overtaking buses from Amar:** the cyclist is on the road from 7:00 to 11:00 a.m. A bus leaving Amar at T catches her when 45(t − T) = 15(t − 7), that is, at t = 1.5T − 3.5. This must be before 11:00, so T < 9:40, and T must be after 7:00. That gives the buses of 7:20 to 9:20: **7 buses**. The 9:40 bus reaches her exactly at Bela, and the 7:00 bus leaves with her from Amar; neither counts.
- **Meeting buses from Bela:** a bus leaving Bela at T meets her at t = 2.2 + 0.8T. This lies strictly between 7:00 and 11:00 exactly when 6:00 < T < 11:00. That gives the buses of 6:20 to 10:40: **14 buses**. The 6:00 bus reaches Amar just as she leaves.
- **Total:** 7 + 14 = 21.
- **Traps:**
  - (C) and (D) count one or both of the meetings at the towns.
  - (E) 14 forgets the overtaking buses.

**56. Answer C (60).**
- **Method:** let the escalator move e steps in the time Amit takes one step. Amit takes 30 steps, so the escalator moves 30e: N = 30 + 30e. In Bela's walking time (36 of her steps = 24 of Amit's step-times), the escalator moves 24e: N = 36 + 24e. So 6e = 6, e = 1, and N = 60.
- **Traps:**
  - (D) 66 adds the two counts.
  - (A) 48 treats the escalator as moving down.

**57. Answer E (12).**
- **Method:** fix one husband's chair to remove rotations. The other three men fill the alternate "men's" chairs in 3! = 6 ways. For any arrangement of men, there are exactly 2 ways to seat the four wives in the gaps so that no wife sits beside her husband (each wife has 2 allowed gaps, and the choices form a single cycle). So 6 × 2 = 12, which the script confirms by brute force.
- **Traps:**
  - (D) 144 = 3! × 4! ignores the couple rule.
  - (A) 2 counts only the placements of the wives.
  - (B) 24 drops the rotation fix for the wives.

**58. Answer A (10(√2 − 1) cm, about 4.14 cm).**
- **Method:** for a right triangle, r = (a + b − c)/2. With a² + b² = 400, a + b is largest when a = b = 10√2, giving a + b = 20√2. So r ≤ (20√2 − 20)/2 = 10(√2 − 1).
- **Traps:**
  - (B) 4 is the integer-sided 12-16-20 triangle, which is not the maximum.
  - (D) forgets to halve.
  - (C) 5 = c/4 is above the true maximum.

**59. Answer D (27√3 cm²).**
- **Method:** put A at the origin with edge 6. The plane through (3, 0, 0), (6, 3, 0) and (3, 6, 6) is x − y + z = 3. It also passes through the midpoints of CG, EH and AE. So the section is a hexagon through six edge midpoints, each side a half-face diagonal of 3√2: a regular hexagon. Its area is (3√3/2)(3√2)² = 27√3.
- **Traps:**
  - (A) 18√3 is the equilateral triangle through three midpoints only.
  - (C) 36√2 is a diagonal rectangle section.

**60. Answer B (₹30,000).**
- **Method:** the loan equals the present value of the instalments: 11,000/1.1 + 12,100/1.1² + 13,310/1.1³ = 10,000 + 10,000 + 10,000 = ₹30,000.
- **Traps:**
  - (E) ₹36,410 adds the instalments with no discounting.
  - (A) discounts everything by three years.
  - (D) discounts the total by one year.

**61. Answer E (72).**
- **Method:** with no closures there are C(10, 4) = 210 routes.
  - Routes using the closed block: 3 × C(6, 3) = 60.
  - Routes through (4, 3): C(7, 3) × 3 = 105.
  - Routes doing both: 3 × 3 × 3 = 27.
  - So 210 − 60 − 105 + 27 = 72.
- **Traps:**
  - (A) 45 forgets to add back the 27.
  - (D) 150 ignores the closed junction.

**62–64. Cricket tables.**
- **Times dismissed** = total runs ÷ average. From this, recover each innings:

| Batter | Runs per match (* = not out) | Times out after Match 6 |
|---|---|---|
| Kiran | 45, 12, 78*, 30, 5, 64* | 4 |
| Laxman | 20, 55, 33, 90*, 0, 41 | 5 |
| Manav | 8, 102, 15*, 22, 47, 36 | 5 |
| Neeraj | 60*, 4, 27, 50, 39*, 19 | 4 |

- **Laxman, Match 5:** his total stays at 198 but his average falls from 66 to 49.5. So he was out for 0.

**62. Answer C (90).**
- **Why C:** the not-out innings are 78, 64, 90, 15, 60 and 39. The highest is Laxman's 90 in Match 4.
- **Traps:**
  - (D) 102 is the highest innings overall, but Manav was out (his average went from 8 with 1 dismissal to 55 with 2).
  - (B) 78 misses Laxman's not-out.

**63. Answer A (Laxman).**
- **Values over Matches 4–6:**
  - Kiran 99/2 = 49.5
  - Laxman 131/2 = 65.5
  - Manav 105/3 = 35
  - Neeraj 108/2 = 54
- **Traps:**
  - (B) Kiran has the best average after Match 6 (58.5), but that covers all six matches.
  - (E) is a decoy: the tables fix every innings.

**64. Answer D (98).**
- **Runs each batter needs** to have an average of at least 50 after Match 7:

| Batter | If not out | If out |
|---|---|---|
| Kiran (234, 4 outs) | 0 | 16 |
| Laxman (239, 5 outs) | 11 | 61 |
| Manav (230, 5 outs) | 20 | 70 |
| Neeraj (199, 4 outs) | 1 | 51 |

- **Method:** if all four are out, they need 198 runs. Each not-out saves 16, 50, 50 or 50, but at most two can be not out. Save 50 twice: 198 − 100 = 98.
- **Traps:**
  - (A) 32 makes all four not out, which breaks the stated rule.
  - (E) 198 makes everyone out.
  - (C) 148 uses only one not-out.

**65. Answer B (16 1/9%).**
- **Method:** take a price of ₹p per shown kg.
  - For ₹p he receives 1.1 kg, so his cost is p/1.1 per real kg.
  - For each shown kg he hands over 0.9 kg and charges 0.95p, so his revenue is 0.95p/0.9 per real kg.
  - The ratio is (0.95/0.9) × 1.1 = 1.1611, a profit of 16 1/9%.
- **Traps:**
  - (A) 15% adds 10 + 10 − 5.
  - (C) multiplies 1.1 × 1.1 × 0.95, treating the 900 g balance as a 10% gain.
  - (D) ignores the 5% price cut.

**66. Answer C (2).**
- **Method:** write the equation for x and for 1/x: f(x) + 2f(1/x) = 3x and f(1/x) + 2f(x) = 3/x. Adding them gives 3[f(x) + f(1/x)] = 3(x + 1/x). So f(x) + f(1/x) = x + 1/x ≥ 2, with equality at x = 1. (Explicitly, f(x) = 2/x − x.)
- **Trap:** (E) is a decoy. f itself has no minimum on x > 0, but the sum does.

**67. Answer E (721).**
- **Method:** the number must be 1 more than a multiple of LCM(2, …, 6) = 60, so it is 60k + 1. For divisibility by 7: 60k + 1 ≡ 4k + 1 ≡ 0 (mod 7), so k ≡ 5 (mod 7). That gives k = 5 or 12, that is, 301 or 721. The next one, 1141, has four digits.
- **Traps:** 841, 901 and 961 are all 1 more than a multiple of 60, but none is divisible by 7. (A) 301 is the smallest such number, not the largest.

**68. Answer B (area 19 cm² is definitely false).**
- **Why B:** split along BD. Area = ½·AB·AD·sin A + ½·CB·CD·sin C = 9 sin A + 10 sin C ≤ 19. Equality needs A = C = 90°. But then BD² = 3² + 6² = 45 and also 4² + 5² = 41, which is a contradiction. So the area is always strictly less than 19. (The true maximum, for the cyclic quadrilateral, is √360 ≈ 18.97.)
- **The others can hold** (convex configurations exist; the script scans the whole family):
  - (A) AC can be any length between 1 and 7. AC = 6.9 works (then BD ≈ 5.0 and the area ≈ 16.65).
  - (C) ∠B = 90° gives AC = 5 and area(ABC) = 6. Triangle ACD has sides 5, 5, 6, so its area is 12. Total 18.
  - (D) BD runs from about 4.39 up to nearly 9. BD = 8.5 works (then AC ≈ 3.04).
  - (E) The area varies continuously up to 18.97, so 18.9 is reached.

**69. Answer C (I and II together, but neither alone).**
- **I alone (not sufficient):** the diagonals meet at O with AO : OC = BO : OD = 10 : 6. With AO = a and BO = b, we need a² + b² = 100, and the area is ½(1.6a)(1.6b) = 1.28ab. That varies: 64 when a = b, but 61.44 when a = 6 and b = 8.
- **II alone (not sufficient):** an isosceles trapezium with bases 10 and 6 can have any height.
- **Together (sufficient):** since AB ≠ CD, equal legs make the trapezium isosceles, so a = b = 5√2. Then the area = 1.28 × 50 = 64. Equivalently, the height = (10 + 6)/2 = 8, and the area = 8 × 8 = 64.
- **Trap:** (A). The result "perpendicular diagonals ⇒ height = average of the parallel sides" holds only for an isosceles trapezium.

**70. Answer A (120/13 cm).**
- **Method:** OP = √(5² + 12²) = 13. AB is perpendicular to OP, and half of AB is the altitude from A in right triangle OAP: (5 × 12)/13 = 60/13. So AB = 120/13.
- **Traps:**
  - (B) 60/13 is half the chord.
  - (C) 144/13 is the distance from P to the chord.
  - (E) 13 is OP.

**71–73. SkillKart.**
- **Om** (removed at the end of Week 5): Weeks 1–3 give 13 + x ≥ 15 and Weeks 2–4 give 11 + x ≥ 15, so x ≥ 4. Weeks 3–5 give x + 8 < 15, so x ≤ 6. **So x ∈ {4, 5, 6}.**
- **Pia** (removed at the end of Week 7): Weeks 2–4 give y + 9 ≥ 15, so y ≥ 6. Weeks 5–7 give 8 + 6 + 0 = 14 < 15, which is consistent with removal at Week 7.
- **Raj** (distinction): every window is at least 15 once x ≥ 4 and y ≥ 4. His total is 45 + x + y ≥ 60, so x + y ≥ 15. With x ≤ 6, this forces y ≥ 9. With y ≤ 10, it forces x ≥ 5. **So (x, y) is (5, 10), (6, 9) or (6, 10).**
- **Sam** (no distinction): the windows give 2z + 5 ≥ 15 (so z ≥ 5) and 3 + z + 7 ≥ 15 (also z ≥ 5). His total is 3z + 32 < 60, so z ≤ 9. **So z ∈ {5, …, 9}.**

**71. Answer E (x = 5 or 6).**
- **Traps:**
  - (A) uses Om's row alone.
  - (B) and (C) each name only one of the two possible values.
  - (D) is true but not the best statement.

**72. Answer B (y = 9 or 10).**
- **Traps:**
  - (A) uses Pia's row alone.
  - (E) misses that x ≤ 6 forces y ≥ 9.

**73. Answer D (y + z = 20 cannot be true).**
- **Why D:** y + z = 20 would need y = z = 10. But z = 10 gives Sam 62 points, which would earn a distinction.
- **The others can hold:**
  - (A) (x, y) = (5, 10)
  - (B) y = z = 9 with x = 6
  - (C) x = 6, z = 5
  - (E) y = 10, z = 9

**74. Answer E (N is a perfect square is definitely false).**
- **Method:** with N = 10a + b, N + reverse = 11(a + b). This is a perfect square only if a + b = 11. So N is one of 29, 38, 47, 56, 65, 74, 83 and 92. None of these is a perfect square.
- **The others can hold:**
  - (A) 29, 47 and 83 are prime.
  - (B) 56 and 92 are divisible by 4.
  - (D) 65 is divisible by 13.
  - (C) is in fact always true, since the digit sum is 11.

**75. Answer A (400 m).**
- **Method:** swim at angle θ to the upstream direction. Crossing speed = 3 sin θ, and the downstream speed = 5 − 3 cos θ. The drift is 300(5 − 3 cos θ)/(3 sin θ). It is smallest when cos θ = 3/5, that is, when the swimmer's velocity relative to the water is perpendicular to her velocity over the ground. Then the drift = 300 × (5 − 1.8)/2.4 = 400 m.
- **Why she must drift:** the current is faster than she is, so she cannot land directly opposite.
- **Traps:**
  - (B) 500 m comes from swimming straight across.
  - (C) 200 m wrongly subtracts the speeds, 300 × (5 − 3)/3.
