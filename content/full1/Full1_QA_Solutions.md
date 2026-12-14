## Section C: Quantitative Ability and Data Interpretation. Answers and explanations

Every key below was checked by brute force or exact computation (`verify/qa_verify.py`). In "cannot be true" and "definitely false" items, each option that *can* hold has an example that satisfies it.

| Q | Ans | Topic | Difficulty |
|---|---|---|---|
| 48 | B | Sets: minimum triple overlap | Moderate |
| 49 | D | Data sufficiency (number theory) | Moderate |
| 50 | A | Mensuration: uniform path | Easy |
| 51 | E | Coordinate geometry: reflection (minimum) | Difficult |
| 52 | C | Mensuration: minimum containers | Easy |
| 53 | B | Heights and distances | Easy |
| 54 | A | Triangle: altitude by Heron's formula | Easy |
| 55 | D | Number system: divisibility by 36 | Moderate |
| 56 | E | Number system: invariant (cannot appear) | Moderate |
| 57 | B | Logarithms: domain trap | Easy |
| 58 | C | DI caselet: area | Easy |
| 59 | A | DI caselet: maximum loan | Easy |
| 60 | E | DI caselet: minimum fencing | Moderate |
| 61 | D | Constrained maximum (integer) | Moderate |
| 62 | B | Successive discounts: maximum d | Moderate |
| 63 | C | Pipes and cistern | Easy |
| 64 | A | Mixtures (alligation) | Easy |
| 65 | E | Conditional probability | Moderate |
| 66 | C | DI reasoning: maximum under caps | Moderate |
| 67 | B | DI reasoning: minimum | Moderate |
| 68 | D | DI reasoning: cannot be true | Moderate |
| 69 | A | Bounded distributions | Moderate |
| 70 | C | Statistics: definitely false | Difficult |
| 71 | E | LCM | Easy |
| 72 | B | Linear equations ("cannot be determined" decoy) | Easy |
| 73 | D | Tournament logic | Moderate |
| 74 | A | Tournament logic: tie-break | Easy |
| 75 | C | Tournament logic: definitely true | Moderate |

---

**48. Answer B (50).**
- **Method:** with no one outside all three groups, each person who is *not* in all three is missing from at least one group. The total number of absences is (200−160) + (200−150) + (200−140) = 150. So at most 150 people miss a group, and at least 200 − 150 = 50 are in all three. A valid arrangement achieves 50.
- **Traps:**
  - (A) 40 is the two-set overlap, 160 + 150 − 200 − 70.
  - (D) and (E) misuse the pairwise sums.

**49. Answer D (either statement alone is sufficient).**
- **Statement I:** if 4 | n and 6 | n, then LCM(4, 6) = 12 divides n. Sufficient.
- **Statement II:** 48 = 16 × 3 divides n². Since 3 is prime, 3 | n. Since 16 | n², 4 | n. So 12 | n. Sufficient.
- **Trap:** candidates check that 4 × 6 = 24 doesn't divide n, or doubt II because they don't break it into prime factors.

**50. Answer A (5 m).**
- **Method:** the inner rectangle is (50 − 2w)(40 − 2w) = 60% of 2000 = 1200. This gives w² − 45w + 200 = 0, so w = 5 or 40. The value 40 is impossible.
- **Trap:** 10 m comes from treating the path as lying *outside* the garden.

**51. Answer E (5√2).**
- **Method:** A(1, 2) and B(3, 4) lie on the same side of x + y = 10. Reflect B in the line: B′ = (10 − 4, 10 − 3) = (6, 7). The minimum of PA + PB is AB′ = √(25 + 25) = 5√2.
- **Trap:** (A) 2√2 is just the distance AB.

**52. Answer C (25).**
- **Method:** volume = (22/7) × 0.49 × 2 = 3.08 m³. Each cube holds 0.125 m³, and 3.08 ÷ 0.125 = 24.64, so you need 25 containers.
- **Trap:** (A) 24 rounds down. (E) 62 is a unit slip.

**53. Answer B (20 m).**
- **Method:** the distance between the bases is 30 ÷ tan 60° = 10√3. The height difference to the top of the tower is 10√3 × tan 30° = 10. So the tower is 30 − 10 = 20 m.
- **Trap:** (A) 10 m is the height *difference*, not the height.

**54. Answer A (12 cm).**
- **Method:** s = 21, so area = √(21 × 8 × 7 × 6) = 84. The altitude to BC is 2 × 84 ÷ 14 = 12.
- **Trap:** (E) 84/13 divides by the wrong side.

**55. Answer D (6).**
- **Divisible by 4:** the last two digits are b2, so b must be odd (12, 32, 52, 72 and 92 are all divisible by 4).
- **Divisible by 9:** 13 + a + b must be a multiple of 9, so a + b = 5 or 14.
- **Valid pairs:** (4, 1), (2, 3), (0, 5), (9, 5), (7, 7), (5, 9). That is 6 pairs.
- **Trap:** (B) 5 forgets that b = 5 allows both a = 0 and a = 9.

**56. Answer E (48).**
- **Invariant:** look at the number mod 3. Starting from 7 ≡ 1, doubling swaps residues 1 and 2, and adding 6 keeps the residue the same. So the number can never become a multiple of 3, and 48 is impossible.
- **The other options are reachable:**
  - 26 = 7 → 13 → 26
  - 34 = 7 → 14 → 28 → 34
  - 52 = 26 → 52
  - 64 is reachable too, as a search confirms.

**57. Answer B (1).**
- **Method:** (x − 1)(x − 3) = 8 gives x² − 4x − 5 = 0, so x = 5 or x = −1. The logs need x > 3, which leaves only x = 5.
- **Trap:** (C) 2 forgets the domain.

**58. Answer C (7,384 m²).**
- **Method:** 9,600 − 1,600 (patch) − 616 (pond, (22/7) × 14²) = 7,384.
- **Traps:**
  - (A) ignores the pond.
  - (B) uses the diameter as the radius (π × 7²).
  - (D) doubles the radius.

**59. Answer A (₹1,84,600).**
- **Method:** 7,384 m² × ₹25 = ₹1,84,600. The interest rate is a red herring for the *loan amount*.
- **Traps:**
  - (C) adds a year's interest.
  - (E) is the interest alone.
  - (B) uses 8,000 m².

**60. Answer E (₹8,400).**
- **Method:** two sides of the patch already lie on the boundary fence, so only its two inner sides need new fencing (2 × 40 = 80 m). The pond needs 2 × (22/7) × 14 = 88 m. That's 168 m × ₹50 = ₹8,400.
- *Audit note:* an earlier draft said "fence… separately", which made ₹12,400 arguable. The stem now says to use the existing boundary fence wherever possible.
- **Traps:**
  - (C) fences all four sides of the patch.
  - (A) fences the pond only.

**61. Answer D (₹30 lakh).**
- **Method:** the vertex is at x = 6, beyond the capacity of 5, and P increases for x < 6. So the maximum is at x = 5: −50 + 120 − 40 = 30.
- **Trap:** (B) 32 is the unconstrained vertex value.

**62. Answer B (11).**
- **Method:** 1.4 × 0.9 × (1 − d/100) ≥ 1.12 gives 1 − d/100 ≥ 0.8889, so d ≤ 11.11. The largest whole number is 11.
- **Trap:** (C) 12 rounds the boundary up.

**63. Answer C (8.4 hours).**
- **Method:** all three together fill 1/12 + 1/18 − 1/36 = 1/9 of the tank per hour. In 6 hours that's 2/3. The remaining 1/3, at 5/36 per hour, takes 2.4 hours. Total: 8.4 hours.

**64. Answer A (2 : 3).**
- **Method:** the milk fractions are A = 0.625, B = 0.667 and target = 0.65. By alligation, A : B = (0.667 − 0.65) : (0.65 − 0.625) = 2 : 3.
- **Trap:** (B) reverses the ratio.

**65. Answer E (1/5).**
- **Method:** P(both red) = 12/90. P(at least one red) = 1 − 30/90 = 60/90. So the conditional probability is 12/60 = 1/5.
- **Trap:** (A) 2/15 is the unconditional probability.

**66. Answer C (9).**
- **Method:** with every other group at its minimum of 2, Pune Operations would need 24 − 10 = 14. Its cap is ⌊18/2⌋ = 9, so the maximum is 9. A full arrangement summing to 24 exists.
- **Trap:** (A) 14 ignores the cap.

**67. Answer B (6).**
- **Method:** Pune can hold at most 9 + 7 + 3 = 19, so Indore needs at least 5. But Indore's own minimums are 2 + 2 + 2 = 6, so 6 is binding.
- **Trap:** (A) 5.

**68. Answer D.**
- **Why D:** Indore's maximum is 6 + 4 + 2 = 12, so 13 is impossible.
- **The others are possible:**
  - (A) Pune 18 with Indore 6.
  - (B), (C) and (E) each have valid arrangements.

**69. Answer A (7).**
- **Method:** solve a + b + c = 6 with 1 ≤ each ≤ 3. The solutions are the 6 orderings of (1, 2, 3) plus (2, 2, 2), which makes 7.
- **Trap:** (C) 10 ignores the cap of 3.

**70. Answer C ("the highest score is 14" is definitely false).**
- **Why C:** the median is 13, so the 4th score is 13. The only mode is 15, so 15 must appear at least twice, and both 15s must sit above the median. So the highest score is at least 15.
- **Examples showing the other options can hold:**
  - (A) highest 20 and (D) exactly two 15s: 6, 7, 8, 13, 15, 15, 20.
  - (B) lowest 0: 0, 10, 11, 13, 15, 15, 20.
  - (E) three lowest summing to 21: 6, 7, 8, 13, 15, 15, 20.

**71. Answer E (12:48 p.m.).**
- **Method:** LCM(18, 24, 32) = 288 minutes = 4 h 48 min after 8:00 a.m.

**72. Answer B (5).**
- **Method:** c + w = 20 and 4c − w = 55 give c = 15 and w = 5.
- **Trap:** (E) is a decoy. The number left unattempted isn't needed, because she attempted exactly 20.

**73–75. Tournament.**
- **Each team plays 4 matches.**
- **P** won all 4.
- **R** lost to P and Q, and has 4 points, so R beat S and T.
- **S** lost to P, R and T, and has 2 points, so S's only win is **against Q**.
- **Q** lost to P and S, and has 4 points, so Q beat R and T.
- **T** lost to P, R and Q, and beat S. That gives T 2 points, as stated.
- **This arrangement is the only one possible** (confirmed by brute force).

**73. Answer D (Q).**

**74. Answer A (Q).**
- **Why A:** Q and R are level on 4 points, and Q beat R, so Q finishes second.

**75. Answer C (R beat T).**
- **The others are false:** T lost to Q, R beat S, S beat Q, and P won all its matches.
