# XAT 2027 PRACTICE — DECISION MAKING: WEAK-SPOT PRACTICE: Answers and explanations

**Candidate: Tiya Madan · Original practice paper**

### How XAT Decision Making is keyed

The correct answer is usually the option that:
1. takes a **direct, proportionate first step** before escalating (escalation is right only once a direct approach has failed, or when the stated rules send the matter elsewhere);
2. satisfies **every clause** of the question stem;
3. uses **proper channels and credible evidence**;
4. applies a **rule that covers everyone** rather than singling someone out;
5. fixes the **root cause or takes the long view**.

Wrong options usually fail on one flaw you can name. The ones used below are: **OFF** (off-target: true but irrelevant to the stated concern), **EXT** (extreme or punitive), **UNETH** (unethical or concealing), **STAKE** (sacrifices a stakeholder), **PASS** (passive, or hands the job to someone else), **COST** (cost or convenience, not merit), **RULE** (breaks a rule stated in the caselet), **FACT** (rests on weak or unverified facts), **ESC** (premature escalation), **PROXY** (a stand-in that looks related but does not bear on the point), **HALF** (covers only one half of a two-part concern), **TIME** (fails a deadline or timing fact), **SCOPE** (right kind of step, but it reaches only part of the problem), **CHANNEL** (right aim, but through a person or power that the caselet rules out), **ELSEWHERE** (evidence from another place or case that may not carry over).

**About this paper.** It drills four habits. (1) **Numbers questions:** before comparing profits, list every rule (capacity, a job that must run alone, a payment if something is left out, a cap on what a buyer takes) and test each option against every rule. In each set, one wrong option looks best only if you forget one rule. (2) **IF TRUE … weaken:** the key attacks the *link* in the argument (a missing precondition, an untouched root cause, another cause); proxies sound related but leave the link standing. (3) **Two-part aims:** the key must cover both parts; most rivals cover one. (4) **A new decision-maker:** Q3, Q9, Q12 and Q15 change who decides. Reread that person's stated concern and judge every option against it, not against the first person's problem.

**For the numbers caselets (2 and 3):** every figure below was brute-forced over all feasible plans in `verify/verify.py`.

| Q | Ans | Type | Difficulty |
|---|---|---|---|
| 1 | D | Best action under a stated rule (money/legal) | Hard |
| 2 | B | IF TRUE: weakens a proposal (other cause) | Hard |
| 3 | E | IF TRUE: reason to act, two-part aim (decision-maker shifts: regulator) | Hard |
| 4 | A | Best plan (allocation calculation) | Hard |
| 5 | C | Largest gain from one offer (calculation) | Hard |
| 6 | E | Best plan under a new constraint (calculation) | Moderate |
| 7 | B | Best plan (fixed vs per-unit cost calculation) | Moderate |
| 8 | D | IF TRUE: weakens a conclusion (calculation) | Hard |
| 9 | A | Best offer, two-part aim (decision-maker shifts; calculation) | Hard |
| 10 | C | IF TRUE: weakens a plan (precondition missing) | Hard |
| 11 | E | IF TRUE: strengthens, two-part aim | Moderate |
| 12 | B | Best action (decision-maker shifts: state department) | Moderate |
| 13 | A | Best first action (stop the breach, proper channel) | Moderate |
| 14 | D | IF TRUE: weakens a stated worry | Hard |
| 15 | C | Definitely NOT appropriate (decision-maker shifts: association) | Moderate |

**Key string:** 1D 2B 3E 4A 5C 6E 7B 8D 9A 10C 11E 12B 13A 14D 15C. Letter counts: A 3, B 3, C 3, D 3, E 3.

---

## Caselet 1: The gold-loan auction

**Q1. Answer: D.**
- **Why D:** test the auction against the three rules. Rule (ii), two newspapers with one in the local language at least 7 days ahead, is broken for *every* loan, but it can still be met: a Marathi advertisement by the 12th is 8 days before the 20th. Rule (i) is met for the 37 borrowers who received notices three weeks ago, but not for the nine whose notices came back; a fresh notice now cannot give them 14 days before the 20th. D is the only option that obeys every rule while still clearing most of the overdue loans this quarter. **Principle:** apply every stated rule to every case; go ahead where the rules allow, and fix what they require.
- **(B) TIME:** the closest rival. It is lawful and kind, but it gives up clearing 37 loans that can lawfully be auctioned this quarter, which the regional office wants, when only nine are blocked.
- **(A) RULE:** the English advertisement fails rule (ii), and the nine undelivered notices fail rule (i).
- **(C) RULE:** an extension needs the interest to be paid, and none of the eleven can pay it. The advertisement rule is still broken for the 35.
- **(E) CHANNEL / RULE:** the rule follows the Reserve Bank's norms; the regional office cannot waive it, and asking only delays a fix Rekha can make herself.

**Q2. Answer: B.**
- **Why B:** the manager's argument links *size of loan* to *repayment*. If smaller loans fell overdue just as often, mostly where crops failed, then repayment depends on the harvest, not on how much is owed. Lending less would not reduce defaults. **Principle:** to weaken a cause-and-effect claim, show that the outcome follows another cause.
- **(E) PROXY:** the closest rival. It sounds like evidence about loan size, but if most loans are made at 75%, most overdue loans will be at 75% too. Without the overdue *rate* for smaller loans it shows nothing, and if anything it seems to support the manager.
- **(A) OFF:** losing customers is a business cost, not evidence about whether borrowers repay.
- **(C) OFF:** what the loan can buy says nothing about repayment behaviour.
- **(D) OFF:** better recovery at auction is a different benefit; the claim is about fewer loans falling overdue.

**Q3. Answer: E.**
- **Why E:** Ms. Shaikh has two aims: surplus on time, and no extra cost that lenders pass on. If every loan was paid into the borrower's own account, every lender already has the details and can credit the surplus at once without waiting for the borrower to come in (on time), and the transfers cost nothing (no cost to pass on). E alone covers both parts. **Principle:** with a two-part aim, the key must cover both parts.
- **(B) HALF / ELSEWHERE:** the closest rival. It shows direct credit can be fast, but says nothing about cost, and it comes from large lenders in other states, not every lender in this region.
- **(A) HALF:** it shows the present system is bad, not that this direction would work without cost.
- **(C) HALF:** a cost exists, and only "most of the larger" lenders would absorb it, so smaller lenders may pass it on; it does not address timeliness.
- **(D) OFF:** opposition to past rules says nothing about this rule's merits.

## Caselet 2: Kumaran Offset (calculation set)

**Set-up.** The six jobs need 74 press-hours and the presses have 78, so on hours alone everything nearly fits. What stops it is the confidentiality rule: the university stationery (8 hours) takes a whole press for itself. Leaving the textbooks costs their ₹18,000 price *plus* the ₹12,000 payment, so they are worth ₹30,000 to print.

**Q4. Answer: A (diaries, textbooks, calendars, stationery, wedding cards on all three presses: ₹64,000).**
- **Why A:** a loading exists: Press 1 diaries + calendars (34 of 36 hours), Press 2 textbooks + wedding cards (26 of 28), Press 3 the stationery alone (8 of 14). Prices: 46 + 18 + 34 + 24 + 24 = ₹1,46,000. Presses: 38 + 28 + 16 = ₹82,000. Profit = **₹64,000**. Brute force over every assignment confirms it is the unique best plan; the next best earns ₹56,000. **Principle:** check every option against every rule before comparing profits.
- **(B) ₹54,000:** the closest rival. ₹1,20,000 − ₹54,000 (Presses 1 and 3) − ₹12,000 for leaving the textbooks. It looks like ₹66,000, better than A, **only if you forget the ₹12,000 payment**.
- **(C) not allowed:** all six jobs fit only if the stationery shares Press 3 with the matchbox labels. Forgetting the confidentiality rule makes this look like ₹80,000.
- **(D) ₹56,000:** ₹1,22,000 − ₹66,000. Saving Press 3's ₹16,000 gives up the stationery's ₹24,000.
- **(E) ₹56,000:** ₹1,38,000 − ₹82,000. The matchbox labels (₹16,000) replace the wedding cards (₹24,000).

**Q5. Answer: C (+₹13,000).**
- **Why C:** with 32 hours, Press 2 can take textbooks + wedding cards + matchbox labels (exactly 32 hours), so all six jobs are printed with the stationery still alone on Press 3: ₹1,62,000 − ₹82,000 − ₹3,000 overtime = **₹77,000**, a gain of ₹13,000. The 4 hours let the last job in. **Principle:** an offer is worth only what it changes in the best plan.
- **(E) +₹6,000:** the closest rival. A borrowed 8-hour press for ₹10,000 can take the stationery alone, so Press 3 (₹16,000) stays idle: ₹70,000. The labels still fit nowhere.
- **(A) +₹2,000:** without the payment, the best plan drops textbooks and stationery: diaries + wedding cards + labels on Press 1 (36 hours) and calendars on Press 3: ₹1,20,000 − ₹54,000 = ₹66,000.
- **(B) +₹0:** the trap. Press 3 carries only the stationery, which must be alone, so extra hours on Press 3 can hold nothing else.
- **(D) +₹2,000:** sharing lets all six jobs run (₹80,000), but the supervisor costs ₹14,000: ₹66,000.

**Q6. Answer: E (overtime; diaries + calendars on Press 1, textbooks + wedding cards + labels on Press 2: ₹66,000).**
- **Why E:** with only two presses, the stationery would need a whole press to itself, so it is dropped. With overtime Press 2 holds 36 hours, enough for textbooks + wedding cards + labels (32). ₹1,38,000 − ₹38,000 − ₹34,000 (₹28,000 + ₹6,000 overtime) = **₹66,000**, the unique best plan. **Principle:** re-run every rule under the new constraint.
- **(B) ₹56,000:** the closest rival. ₹1,22,000 − ₹66,000: no overtime, so the labels (₹16,000) are lost to save ₹6,000.
- **(A) ₹42,000:** ₹1,20,000 − ₹66,000 − ₹12,000; it leaves out the textbooks and pays the corporation.
- **(C) not allowed:** it puts the stationery on Press 2 with two other jobs.
- **(D) ₹32,000:** ₹1,10,000 − ₹66,000 − ₹12,000; a whole press for the stationery displaces calendars and textbooks.

## Caselet 3: Annapurna Dal Mill (calculation set)

**Set-up.** The ₹300 premium is earned only on sorted dal the chain takes, at most 1,200 quintals a month. Job-work costs ₹160 a quintal in all (₹140 + ₹20) and is capped at 1,000 quintals a month. The lease costs ₹4,50,000 for the three months plus ₹60,000 installation = ₹5,10,000 fixed, plus ₹30 a quintal.

**Q7. Answer: B (lease, sort 1,200 a month: ₹4,62,000).**
- **Why B:** 3 × (1,200 × ₹300 − 1,200 × ₹30) − ₹5,10,000 = 3 × ₹3,24,000 − ₹5,10,000 = **₹4,62,000**. Brute force over every combination confirms it is the unique best plan. **Principle:** a fixed cost pays off only when the volume that earns the margin is large enough.
- **(A) ₹4,20,000:** the closest rival. 3 × 1,000 × (₹300 − ₹160). Job-work has no fixed cost, but the 1,000-quintal cap leaves 200 quintals a month of premium unearned.
- **(C) ₹4,26,000:** sorting the extra 400 quintals costs ₹30 each and earns no premium: ₹4,62,000 − 3 × 400 × ₹30. It looks best (₹7,86,000) **only if you forget that the chain takes at most 1,200**.
- **(D) not allowed:** Imran's unit takes at most 1,000 quintals a month. Forgetting the cap makes this look like ₹5,04,000.
- **(E) ₹72,000:** paying the full lease to sort only 200 quintals: 3 × (₹3,60,000 − ₹1,60,000 − ₹6,000) − ₹5,10,000.

**Q8. Answer: D.**
- **Why D:** free transport cuts job-work to ₹140 a quintal: 3 × 1,000 × ₹160 = **₹4,80,000**, beating the lease's ₹4,62,000. It is the only option that overturns the conclusion. **Principle:** for a numbers "weaken", recompute both sides; only the change that reverses the comparison weakens it decisively.
- **(C) lease still ahead:** the closest rival. At ₹40 a quintal the lease earns 3 × (₹3,60,000 − ₹48,000) − ₹5,10,000 = ₹4,26,000, still ₹6,000 above job-work's ₹4,20,000. It narrows the gap but does not reverse it.
- **(B) lease still ahead:** ₹4,62,000 − ₹30,000 = ₹4,32,000 > ₹4,20,000.
- **(E) lease still ahead:** a lower premium hurts both options: lease ₹3,90,000 vs job-work ₹3,60,000.
- **(A) strengthens:** with 1,400 quintals taken, the lease earns ₹6,24,000, while job-work stays capped at ₹4,20,000.

**Q9. Answer: A.**
- **Why A:** the decision-maker is now Imran, with two aims: Annapurna must prefer him to the lease (more than ₹4,62,000 for the mill), and he must earn at least ₹2,50,000. Offer A: the mill earns 3 × 1,200 × (₹300 − ₹160) = **₹5,04,000** > ₹4,62,000; Imran earns 3 × (1,200 × (₹140 − ₹60) − ₹10,000) = **₹2,58,000** ≥ ₹2,50,000. Both aims met. **Principle:** test every option against both parts of the new decision-maker's aim.
- **(B) HALF:** the closest rival. The mill earns 3 × 1,000 × ₹155 = ₹4,65,000, so it beats the lease, but Imran earns only 3 × 1,000 × ₹65 = ₹1,95,000.
- **(C) HALF:** the present offer: the mill earns ₹4,20,000 and leases instead.
- **(D) HALF:** sorting 1,600 quintals when the chain takes 1,200: the mill earns 3 × (₹3,60,000 − 1,600 × ₹155) = ₹3,36,000, so it leases.
- **(E) HALF:** Imran would earn ₹3,12,000, but the mill earns 3 × 1,200 × ₹125 = ₹4,50,000, below the lease.

## Caselet 4: Jalgaon's property tax

**Q10. Answer: C.**
- **Why C:** the claim is that a larger rebate will bring *non-payers* to pay. If most non-payers owe arrears, and only owners with no arrears can claim the rebate, it cannot reach the people it is meant to move. A missing precondition breaks the plan. **Principle:** a plan fails if the people it targets cannot respond to it.
- **(A) OFF:** the closest rival. It shows the rebate wastes money on owners who would pay anyway (a cost point), but says nothing about whether non-payers would start paying.
- **(B) OFF:** who benefits is a fairness complaint, not evidence about non-payers' behaviour.
- **(D) OFF:** if anything it suggests the rebate has fallen behind and could be raised.
- **(E) OFF:** a better portal makes paying easier; it does not weaken the claim.

**Q11. Answer: E.**
- **Why E:** the aims are (1) more collection *this financial year* and (2) *no added cost*. Existing clerks working in normal hours add no cost, and billing this year meets the timing. **Principle:** only the option covering both parts of the aim strengthens the case.
- **(A) HALF:** the closest rival. It shows the prize is large, but not that it can be won this year or without cost.
- **(B) HALF / COST:** it is fast, but the ₹3 crore fee adds to costs.
- **(C) PROXY / ELSEWHERE:** another city's result, with nothing on time or cost.
- **(D) OFF:** a fairness argument, not evidence on either aim.

**Q12. Answer: B.**
- **Why B:** the department's concern is fairness and *no room for favouritism by ward staff*. One published formula, applied everywhere, takes discretion out of the assessment, and appeals heard by an outside officer check the staff who made it. The caselet says rules on assessment are the department's to set. **Principle:** a universal rule that removes discretion answers a worry about favouritism.
- **(A) SCOPE:** the closest rival. A deadline and a count push corporations to act, but do nothing for fairness or against favouritism.
- **(C) STAKE:** it hands the whole decision to the staff whose favouritism is the worry.
- **(D) FACT / STAKE:** an agency paid by the tax it finds is rewarded for over-assessing owners.
- **(E) EXT / FACT:** it punishes on complaints alone, after the harm, and prevents nothing.

## Caselet 5: The pre-launch advertisement

**Q13. Answer: A.**
- **Why A:** the breach is still going on: the advertisement runs and money is still being taken, both barred by law. Stopping both is the proportionate first step and within a sales head's job. The facts (the advertisement and the list of cheques, rather than the clerk's "about twenty") go to the compliance officer, the channel company policy names. **Principle:** stop the harm, gather the facts, use the stated channel.
- **(B) CHANNEL / UNETH:** the closest rival, because refunds put buyers right. But about twenty cheques of ₹51,000 come to about ₹10 lakh, above the ₹5 lakh that only the managing director can authorise, and "before anyone learns" is concealment.
- **(C) FACT:** only the agency says the deputy approved the wording, and suspending him does not stop the advertisement or the collections.
- **(D) RULE / UNETH:** holding buyers' cheques is still accepting money before registration.
- **(E) RULE:** the law bars advertising the project at all before registration, whatever the wording.

**Q14. Answer: D.**
- **Why D:** the worry is that registration will be *refused*. If the authority may refuse only for defects in title, approvals or escrow, and deals with early advertising through fines, the advertisement cannot be grounds for refusal. **Principle:** the strongest weakener answers the exact fear raised.
- **(B) PROXY / ELSEWHERE:** the closest rival. Two cases where early advertisers were registered do not show that the authority knew about their advertisements, or that it lacks the power to refuse.
- **(A) OFF:** buyers' patience bears on sales, not on the authority's decision.
- **(C) OFF:** who is to blame matters for the company's dealings with the agency, not for registration.
- **(E) OFF:** undeposited cheques make refunds easy, but do not show that the authority cannot refuse.

**Q15. Answer: C (definitely NOT appropriate).**
- **Why C:** the decision-maker is now the association, and its aim is to keep members within the law and protect buyers. Routing buyers' deposits through agencies is a way round the law: it is still taking money for flats in an unregistered project, and it leaves buyers' money with a third party. It defeats both parts of the aim. **Principle:** a step that evades a rule is never appropriate, however it is labelled.
- **(D)** the closest rival: it may look self-serving, but asking the authority for published timelines is a lawful request that helps members avoid launching early. Appropriate.
- **(A)** prior clearance of advertisements prevents a repeat: appropriate.
- **(B)** a guide for members and agencies tackles the cause: appropriate.
- **(E)** reporting and refunding protects buyers and keeps members within the law: appropriate.
