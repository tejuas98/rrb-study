# Data sufficiency from zero

> Decide whether the given statements are enough to answer the question — without fully solving it.

**Subject:** Reasoning · **Chapter 11 of 16** · **Read time:** 11 min

Data sufficiency does not ask you for the answer — it asks whether the information given is enough to find a single answer. You get a question and two statements I and II. The skill is to test each statement alone, then both together, and to stop as soon as you know. This chapter teaches the standard five options, the exact checking method, and the traps that make people choose 'both needed' unnecessarily.

## 1 · The five standard answer choices

Every data sufficiency question in this exam uses the same five choices. Learn them as a block:

| Option | Meaning |
| --- | --- |
| **A** | Statement I alone is sufficient, but statement II alone is not. |
| **B** | Statement II alone is sufficient, but statement I alone is not. |
| **C** | Both statements together are necessary / sufficient, but neither alone is sufficient. |
| **D** | Even both statements together are not sufficient. |
| **E** | Either statement I alone or statement II alone is sufficient. |

**What 'sufficient' means:** using the statement and the facts in the question, you can reach **exactly one answer**. If two different answers are possible, the statement is not sufficient.

> 💡 **Key habit:** do not carry information from Statement I into Statement II when testing II alone. Treat each statement as if it is the only extra information you have. Only if both fail alone do you combine them.

**Order of testing:** (1) Question + Statement I → enough? (2) Question + Statement II → enough? (3) If both are 'no', combine I + II → enough?

## 2 · Testing Statement I and Statement II separately

Ask: "With this statement alone, can I get one definite value/yes-no?" If you can think of two possible cases giving different answers, the statement is **not** sufficient.

> 📝 **Worked example**
> **Example 1.** Question: What is Ravi's age?
> I. Ravi is 5 years older than his sister.
> II. His sister is 20 years old.
> **Test I alone:** Ravi = sister + 5. Sister's age unknown → many possible ages (e.g., 25, 30). Not sufficient.
> **Test II alone:** sister = 20, but we do not know Ravi's relation to her without I → not sufficient.
> **Combine:** Ravi = 20 + 5 = 25 → unique answer.
> **Answer: C** (both together are necessary).

> 📝 **Worked example**
> **Example 2.** Question: Is x > y?
> I. x = 10.
> II. y = 12.
> **Test I alone:** we do not know y → cannot decide. Not sufficient.
> **Test II alone:** we do not know x → cannot decide. Not sufficient.
> **Combine:** x = 10, y = 12 → x > y is false → definite "No".
> **Answer: C.**

> 📝 **Worked example**
> **Example 3.** Question: Is the number even?
> I. It is divisible by 3.
> II. It is divisible by 6.
> **Test I alone:** 9 is divisible by 3 but odd; 12 is divisible by 3 and even → cannot decide. Not sufficient.
> **Test II alone:** divisible by 6 → divisible by 2 → definitely even. Sufficient.
> **Answer: B** (II alone is sufficient).

> 📝 **Worked example**
> **Example 4.** Question: What is the two-digit number?
> I. The sum of its digits is 9.
> II. The number is a multiple of 9.
> **Test I alone:** 18, 27, 36, 45, 54, 63, 72, 81, 90 all have digit sum 9. Not sufficient.
> **Test II alone:** 18, 27, 36 … many multiples. Not sufficient.
> **Combine:** every multiple of 9 has digit sum 9, so II adds nothing new. Still many answers.
> **Answer: D** (even both together are not sufficient).

> ⚠️ **Trap:** a statement that looks helpful may be redundant. If it gives no new restriction beyond the other statement, the answer is D, not C.

## 3 · Equations, roots and the 'unique answer' rule

In algebra questions, one independent equation can find one unknown; two unknowns usually need two independent equations. But watch for squares: `x² = 16` gives two values (4 and −4) unless a condition fixes the sign.

> 📝 **Worked example**
> **Example 5.** Question: Find x if x² = 16.
> I. x is a positive integer.
> II. x is even.
> **Test I alone:** x positive → x = 4 only. Sufficient.
> **Test II alone:** x = 4 or x = −4, both even → not unique. Not sufficient.
> **Answer: A.**

> 📝 **Worked example**
> **Example 6.** Question: Find the value of x.
> I. 2x + y = 10.
> II. x − y = 2.
> **Test I alone:** two unknowns, one equation → many pairs. Not sufficient.
> **Test II alone:** same → not sufficient.
> **Combine:** add the equations: 3x = 12 → x = 4 unique. (Then y = 2.)
> **Answer: C.**

> 📝 **Worked example**
> **Example 7.** Question: Find the two-digit number x.
> I. x + y = 15, where y is another number.
> II. y = 6.
> **Test I alone:** cannot find x. **II alone:** cannot find x. **Combine:** x = 9, unique → sufficient. **Answer: C.**

> 💡 **One unknown, one equation:** sufficient (usually). **Two unknowns, one equation:** not sufficient unless the question asks for a combination like x + y (sometimes a single equation can give x + y directly — read what is asked!).

## 4 · Data sufficiency in reasoning topics

Data sufficiency is not only arithmetic. It appears with directions, blood relations, ages, time–speed–distance and arrangements. The method is the same: test each statement alone.

> 📝 **Worked example**
> **Example 8 (directions).** Question: How far is point A from point B?
> I. A is 5 km north of C.
> II. B is 3 km east of C.
> **Test I alone:** no information about B. Not sufficient.
> **Test II alone:** no information about A. Not sufficient.
> **Combine:** triangle with legs 5 km and 3 km; A is north of C and B is east of C → right angle at C → AB = √(5² + 3²) = √34 km → unique distance.
> **Answer: C.**

> 📝 **Worked example**
> **Example 9 (blood relations).** Question: How is P related to Q?
> I. P is the brother of R.
> II. R is the son of Q.
> **Test I alone:** no link to Q. **II alone:** no link to P. **Combine:** R is Q's son, P is R's brother → P is also Q's son (assuming standard family relations) → answer: son.
> **Answer: C.**

> 📝 **Worked example**
> **Example 10 (speed).** Question: How long does a train take to cover 120 km?
> I. The train's speed is 60 km/h.
> II. The train leaves at 9 a.m. and reaches at 11 a.m.
> **Test I alone:** time = 120/60 = 2 hours → sufficient (we do not need the actual clock time).
> **Test II alone:** 9 a.m. to 11 a.m. = 2 hours → sufficient.
> **Answer: E** (either statement alone is sufficient).

> ⚠️ **Trap:** read what is asked. If the question asks "how long" (duration), Statement II alone gives 2 hours directly. If it asked "at what time did it reach", Statement I would not be sufficient.

## 5 · 'Either alone' (E) and 'both needed' (C) — telling them apart

These two options confuse students most. Compare:

- **C (both needed):** Statement I gives only part of the answer, Statement II gives the other part, and no single statement is complete.
- **E (either alone):** Statement I by itself gives the unique answer, AND Statement II by itself also gives the unique answer — possibly by a different route.

> 📝 **Worked example**
> **Example 11.** Question: A and B together can finish a job in 6 days. How many days will A alone take?
> I. B alone takes 18 days.
> II. A is twice as fast as B.
> **Test I alone:** 1/A = 1/6 − 1/18 = 3/18 − 1/18 = 2/18 = 1/9 → A = 9 days. Sufficient.
> **Test II alone:** speed ratio A : B = 2 : 1. Together they do 1/6 per day, so A does 2/3 of it = 1/9 per day → A alone = 9 days. Sufficient.
> Both alone work → **E**.

> 📝 **Worked example**
> **Example 12.** Question: What is the area of a rectangle?
> I. Length = 8 cm.
> II. Perimeter = 24 cm.
> **Test I alone:** breadth unknown. Not sufficient.
> **Test II alone:** 2(l + b) = 24 → l + b = 12, many pairs. Not sufficient.
> **Combine:** l = 8 → b = 4 → area = 32 cm². Sufficient.
> **Answer: C.**

> 💡 **Check for E:** before choosing C, quickly ask "Could I get the answer from II alone, by a different method?" If yes, the answer is E.

## 6 · Traps and exam strategy

- **Do not solve more than needed.** Once a statement gives a unique answer, mark *sufficient* and move on — save time.
- **Do not use outside assumptions:** "x is a natural number", "ages are whole years", "the figure is drawn to scale" — only if stated or mathematically implied.
- **Two values = not sufficient.** x² = 25 gives x = 5 or −5, so not unique unless sign is fixed.
- **Yes/No questions:** a definite "No" is still sufficient! In Example 2, both statements gave a definite "No" and that counted as sufficient.
- **Redundant statements:** if both say the same thing in different words, combining them adds nothing → D.
- **Units and hidden information:** "two-digit number" already limits x to 10–99; "prime number" limits possibilities; "positive" removes negatives. Use facts from the question itself.
- **Don't mix testing order:** test I alone, then II alone, only then together. Keep I's information out of II's test.
- **Time:** DS questions are usually quick (30–45 seconds). If you are solving a full equation, pause and ask if you only needed to know *whether* it can be solved.

> 📝 **Worked example**
> **Example 13 (definite 'No' is sufficient).** Question: Is the number a multiple of 10?
> I. The number ends in 5.
> A number ending in 5 is never a multiple of 10 → definite "No" → Statement I alone is sufficient.

> 💡 **Remember this:** sufficient = one definite answer, yes or no. Test I alone → test II alone → only then combine. Choose E when either alone works, C when both are needed, D when even both fail.

## Remember this

- A = I alone sufficient; B = II alone sufficient; C = both together necessary; D = even both not sufficient; E = either alone sufficient.
- 'Sufficient' means exactly one answer (or a definite Yes/No), not necessarily a numerical value.
- Test each statement independently with no information from the other; combine only if both fail alone.
- A definite 'No' is still a sufficient answer in Yes/No questions.
- Two unknowns need two independent equations; a square can give two roots, so not unique unless sign is fixed.
- If both statements give the same information, combining adds nothing → D.
- If either statement alone yields the answer (even by different routes) → E, not C.
- Check what is asked: duration vs clock time, area vs perimeter, x vs x + y.

---

## Chapter practice — 6 questions

> **How to do this:** attempt each question on paper (or in your head) first, then check **Answer** and **How to solve**. Every solution is written step by step, so you learn the method — not just the answer.

### Q1. What is the age of Meera? I. Meera is 4 years older than her brother. II. Her brother is 16 years old.

- **A.** Only I is sufficient
- **B.** Only II is sufficient
- **C.** Both together are necessary
- **D.** Even both are not sufficient
- **E.** Either alone is sufficient

**Answer: C — Both together are necessary**
**How to solve:** I alone gives Meera = brother + 4, but brother's age is unknown → not sufficient. II alone gives brother = 16, but no link to Meera → not sufficient. Together: Meera = 16 + 4 = 20 → unique answer. So both statements together are necessary.

### Q2. Is x positive? I. x² = 16. II. x is an integer.

- **A.** Only I is sufficient
- **B.** Only II is sufficient
- **C.** Both together are necessary
- **D.** Even both are not sufficient
- **E.** Either alone is sufficient

**Answer: D — Even both are not sufficient**
**How to solve:** I alone: x = 4 or x = −4 → cannot decide. II alone: many integers, positive and negative → cannot decide. Both: x = 4 or −4, and both are integers → still two possibilities (positive 4 and negative −4). Even together they are not sufficient. Answer: D.

### Q3. Is a certain number even? I. It is divisible by 4. II. It is divisible by 8.

- **A.** Only I is sufficient
- **B.** Only II is sufficient
- **C.** Both together are necessary
- **D.** Even both are not sufficient
- **E.** Either alone is sufficient

**Answer: E — Either alone is sufficient**
**How to solve:** I alone: a number divisible by 4 is always even (e.g., 8, 12) → definite Yes, sufficient. II alone: a number divisible by 8 is also always even → definite Yes, sufficient. Since either statement alone is sufficient, the answer is E.

### Q4. What is the two-digit number? I. The sum of its digits is 7. II. The number is a prime number.

- **A.** Only I is sufficient
- **B.** Only II is sufficient
- **C.** Both together are necessary
- **D.** Even both are not sufficient
- **E.** Either alone is sufficient

**Answer: D — Even both are not sufficient**
**How to solve:** I alone: 16, 25, 34, 43, 52, 61, 70 → many numbers, not sufficient. II alone: 11, 13, 17, 19 … many primes, not sufficient. Together: two-digit numbers with digit sum 7 are 16, 25, 34, 43, 52, 61, 70; the primes among them are 43 and 61 — two possibilities remain. So even together they are not sufficient → D.

### Q5. What is the area of a rectangle? I. Its length is 10 cm. II. Its perimeter is 36 cm.

- **A.** Only I is sufficient
- **B.** Only II is sufficient
- **C.** Both together are necessary
- **D.** Even both are not sufficient
- **E.** Either alone is sufficient

**Answer: C — Both together are necessary**
**How to solve:** I alone: breadth unknown → not sufficient. II alone: 2(l + b) = 36 → l + b = 18, many pairs (1,17), (2,16) … → not sufficient. Together: l = 10 → b = 8 → area = 10 × 8 = 80 cm² → unique. Both needed → C.

### Q6. How long does a train take to travel from station A to station B? I. The train leaves A at 10 a.m. and reaches B at 1 p.m. II. The train's average speed is 60 km/h.

- **A.** Only I is sufficient
- **B.** Only II is sufficient
- **C.** Both together are necessary
- **D.** Even both are not sufficient
- **E.** Either alone is sufficient

**Answer: A — Only I is sufficient**
**How to solve:** The question asks 'how long' (duration), not the distance. I alone gives 10 a.m. to 1 p.m. = 3 hours → sufficient. II alone gives speed only; we cannot find time without distance → not sufficient. Answer: A. (This is the trap: you do not need speed when the departure and arrival times are given.)

---

## Optional lecture — only if stuck

> **This is completely optional.** The lesson and step-by-step solutions above are enough on their own. If one topic still feels unclear, watch one lecture, then return and redo the chapter practice. Do not replace solving questions with watching videos.

- [Find a free lecture for this chapter on YouTube](https://www.youtube.com/results?search_query=data+sufficiency+reasoning+for+competitive+exams)
- [Maths Mania — Complete Reasoning playlist](https://www.youtube.com/playlist?list=PLWoFohRKBLPt23tnesBrDFBoRGQRZd2qk)

---

**Previous chapter:** [Jumbling: words, sentences & paragraphs](reason-jumbling.md) · **Next chapter:** [Statement & conclusion from zero](reason-statement-conclusion.md) · **Subject index:** [Reasoning — Zero to Top](../RRB-NTPC-Reasoning-Zero-to-Top.md) · [All files & how to use](../../README.md)
