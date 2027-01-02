# Analytical reasoning from zero

> Ordering, grouping, matching and truth-teller puzzles solved with tables and elimination — no guesswork.

**Subject:** Reasoning · **Chapter 9 of 16** · **Read time:** 12 min

Analytical reasoning asks you to arrange the facts given in a puzzle and find what must be true. It looks hard only because the clues are mixed up. The fix is mechanical: make a table or line, mark fixed positions, write negative clues with crosses, and test each possibility. No special talent is needed — just a clean method and checking every condition. We start with one-line ordering and build up to selection and truth-teller puzzles.

## 1 · What makes a puzzle 'analytical'

In an analytical reasoning question you get a situation (people in a row, floors of a building, a team being selected) and a list of conditions. You must find an arrangement or a fact that is **necessarily true**. There may be many ways to guess; the method is to find the one arrangement (or the limited possibilities) that satisfies *every* condition.

**The 5-step method:**

1. **Draw the frame:** a line of numbered positions, a floor diagram, or a blank table (rows = people, columns = attribute).
2. **Mark direct clues first:** "A is third from the left" goes straight into position 3.
3. **Convert relative clues:** "B is two places to the right of A" becomes B = A + 2.
4. **Mark negative clues with ✗:** "C is not on floor 2" — do not leave it in your head.
5. **Test each leftover option and reject anything that violates a clue.** If only one arrangement survives, that is the answer.

**Two reading habits that prevent most errors:**

- **Facing direction matters.** In a row facing north, "left" is the lower position number and "right" is the higher position number as you look at the page. If people face south, left and right reverse.
- **"Between" can be immediate or not.** "Between" usually means somewhere in the middle; "immediately between" or "next to" means adjacent. Read the exact word.

> 💡 **Golden rule:** every condition must be used and every condition must hold in your final arrangement. If one clue is not checked, the answer is not proved.

## 2 · Ordering and ranking puzzles

Ordering puzzles ask you to arrange people by height, marks, age, floor or position. Start with the extremes (highest/lowest, top/bottom) because they are easiest to pin down.

> 📝 **Worked example**
> **Example 1.** Five friends P, Q, R, S and T scored different marks. P scored more than Q but less than R. S scored less than only T. Who scored the highest, and who scored third?
> **Step 1:** "S scored less than only T" means T is above S and S is above everyone else → T > S > …
> **Step 2:** "P more than Q but less than R" → R > P > Q.
> **Step 3:** Combine: T > S > R > P > Q.
> **Answer:** Highest = **T**; third = **R**.

> 📝 **Worked example**
> **Example 2.** A lives on the 3rd floor. B lives exactly two floors above A. C lives on the floor immediately below B. D lives on the top floor, two floors above B. How many floors does the building have?
> A = 3. B = 3 + 2 = 5. C = 4. D = 5 + 2 = 7, and D is on the top floor.
> **Answer:** **7 floors**.

> 📝 **Worked example**
> **Example 3 (linear row).** A, B, C, D and E sit in a row facing north. D is at the extreme left and A at the extreme right. E sits between B and C. B is not adjacent to D. Find the order from left to right.
> **Step 1:** Positions 1 to 5. D = 1, A = 5. Spots 2, 3, 4 remain for B, C, E.
> **Step 2:** E between B and C → B–E–C or C–E–B.
> **Step 3:** B is not adjacent to D, so B cannot be at position 2. Therefore C = 2, E = 3, B = 4.
> **Answer:** **D – C – E – B – A**.

> ⚠️ **Trap:** "E sits between B and C" does not tell whether B is to the left or right of E. You must use the remaining clue (B not adjacent to D) to choose the order. Never settle the first arrangement that fits some clues.

## 3 · Grouping and selection puzzles

Selection questions give a pool of people and conditions on who can be chosen together. Translate each condition into a short rule, then test the options — or build the team.

**Common condition translations:**

- "If A is selected, B must be selected" → A → B (A without B is impossible).
- "A and B cannot be together" → not both.
- "At least one of A and B must be selected" → A or B (or both).
- "If C is not selected, D must be selected" → not C → D.
- "Exactly two from A, B, C" → pick two and reject the third.

> 📝 **Worked example**
> **Example 4.** A team of 3 is to be chosen from A, B, C, D, E, F. Conditions: (i) If A is chosen, B must be chosen. (ii) C and D cannot be together. (iii) At least one of E and F must be chosen. (iv) If C is chosen, E must be chosen. Which of these teams is valid?
> Test **{A, B, C}**: violates (iii) no E or F — reject.
> Test **{C, E, F}**: (ii) ok, (iii) ok, (iv) C with E ok, no A — **valid**.
> Test **{A, C, E}**: violates (i) A needs B — reject.
> Test **{C, D, E}**: violates (ii) C and D together — reject.
> **Answer:** {C, E, F}.

> 📝 **Worked example**
> **Example 5.** From A, B, C, D, E, choose 3 members. A and B must be together. C cannot go with E. If D is chosen, E must be chosen. Which team is valid?
> Try {A, B, C}: A and B together ✓; C without E ✓; no D ✓ → **valid**.
> Check another {A, B, D}: D chosen so E must be chosen, but no E → reject.
> {A, B, E}: valid too? C not there, D not there → also valid. So a question must ask "which of the following" with one option that fits all clues — options are tested, not all teams listed.

> 💡 **Exam shortcut:** in "which team is valid" questions, test the options against the clues instead of building every possible team. Reject an option the moment it breaks any condition.

## 4 · Matching puzzles with a table

When people have different cities, professions, colours or hobbies, draw a grid. Put a ✓ for a confirmed match and ✗ for an impossible one. Every time you place a ✓, cross out the rest of that row and column.

> 📝 **Worked example**
> **Example 6.** A, B, C and D live in different cities — Delhi, Mumbai, Kolkata, Chennai — and have different professions — Teacher, Doctor, Engineer, Lawyer.
> Clues: (1) A is not from Delhi or Mumbai. (2) B is a doctor. (3) The engineer lives in Mumbai. (4) C is a teacher and lives neither in Delhi nor Chennai. (5) D is not an engineer. Find who lives where and does what.
> **Step 1:** C is a teacher and lives in Mumbai or Kolkata. But the Mumbai person is the engineer (clue 3), so C is not in Mumbai → **C = teacher, Kolkata**.
> **Step 2:** A is not Delhi or Mumbai and Kolkata is taken → **A = Chennai**. A cannot be engineer (Chennai) → A's profession is Lawyer (C teacher, B doctor).
> **Step 3:** Engineer is in Mumbai; not A, not C, not B (doctor) → **D = engineer, Mumbai**.
> **Step 4:** Remaining: **B = doctor, Delhi**.
> **Answer:** A – Chennai – Lawyer; B – Delhi – Doctor; C – Kolkata – Teacher; D – Mumbai – Engineer.

> ⚠️ **Trap:** "The engineer lives in Mumbai" means the person in Mumbai is the engineer. Do not read it as "the engineer may live in Mumbai". In matching puzzles, every clue is exact.

## 5 · Truth-tellers, liars and logic statements

Some puzzles give people who always speak the truth or always lie. Do not guess — **assume a person truthful, work out the consequences, and look for a contradiction**. If a contradiction appears, that assumption was wrong; try the opposite.

> 📝 **Worked example**
> **Example 7.** A says: "Exactly one of B and C is lying." B says: "A is lying." C says: "B is lying." Who is telling the truth?
> **Assume B is truthful.** Then A is lying (from B's statement) and C is lying (since B says C's claim "B is lying" is false). B truthful + C lying = exactly one liar. That makes A's statement ("exactly one of B and C is lying") TRUE — but we assumed A is lying. Contradiction.
> **Assume B is lying.** Then A is truthful and C is truthful (C's claim "B is lying" is true). A's statement: exactly one of B and C is lying → B lying, C truthful → exactly one ✓. Consistent.
> **Answer:** **A and C tell the truth; B lies.**

> 📝 **Worked example**
> **Example 8.** Three boxes have labels: "Apples", "Oranges", "Mixed". All three labels are wrong. You may pick one fruit from one box. Which box should you pick from to identify all boxes?
> Pick from the box labelled **"Mixed"**, because its label is wrong, so it contains only apples or only oranges. If you draw an apple, that box is "Apples"; then the box labelled "Oranges" cannot be oranges (label wrong) and cannot be apples (already found), so it is "Mixed"; the remaining box is "Oranges". If you draw an orange, reverse the names.
> **Answer:** Pick from the box labelled **"Mixed"**.

> 💡 **Contradiction test:** when a puzzle asks "who is lying", test each person as truthful. The correct assumption never produces a contradiction.

## 6 · Exam strategy and common traps

- **Do not over-solve.** Read the question first (who is being asked), then arrange only as much as needed.
- **Use symbols.** Write `A > B` for "A is taller than B", `A → B` for "if A then B", and ✗ for "not".
- **Left/right reversal:** facing south reverses left and right. If the question says "facing north", left = smaller position.
- **"Only", "exactly", "at least", "at most":** these words change the logic completely. "S scored less than only T" means S is second, not that T is the only one who scored less.
- **Do not assume unstated facts:** no extra people, no equal scores unless stated, no "must" from a possibility.
- **Two possible arrangements?** If the question asks "which must be true", the answer must hold in every valid arrangement. If the question asks "which may be true", it needs to hold in at least one valid arrangement.
- **Time control:** a long puzzle is worth the same one mark as a one-line question. If the table is not resolving after a minute, mark for review and return later.

> 📝 **Worked example**
> **Example 9 (possibility vs certainty).** In Example 3's row D–C–E–B–A, "C sits to the left of B" — is it certainly true or possibly true? The arrangement is unique, so it is **certainly true**. If two arrangements survived and C was left of B in only one, it would be only "possible".

> 💡 **Remember this:** analytical reasoning rewards a clean layout more than speed. Draw the frame, mark fixed clues, convert relations, and eliminate contradictions. A neat table is worth ten guesses.

## Remember this

- Analytical method: draw the frame → fill direct clues → convert relative clues → mark negatives → test and eliminate.
- Use positions or a table; every clue must be satisfied by the final arrangement.
- In a row facing north, left = lower position; facing south reverses left and right.
- Selection clues: 'if A then B' (A → B), 'not both', 'at least one', 'exactly two'.
- Matching puzzles: place ✓ then cross out the rest of that row and column.
- Truth-teller puzzles: assume each person truthful; the right assumption never contradicts itself.
- Read the exact words: only, exactly, at least, immediately between — they change the answer.
- For 'must be true' questions, the fact must hold in every valid arrangement.

---

## Chapter practice — 6 questions

> **How to do this:** attempt each question on paper (or in your head) first, then check **Answer** and **How to solve**. Every solution is written step by step, so you learn the method — not just the answer.

### Q1. A, B, C, D and E sit in a row facing north. A is at the extreme left and E at the extreme right. C sits between B and D, and B is not adjacent to A. What is the order from left to right?

- **A.** A–D–C–B–E
- **B.** A–B–C–D–E
- **C.** A–C–D–B–E
- **D.** A–D–B–C–E

**Answer: A — A–D–C–B–E**
**How to solve:** Step 1 — A is position 1 and E is position 5. Spots 2, 3, 4 remain for B, C, D. Step 2 — C is between B and D, so the order is either B–C–D or D–C–B. Step 3 — B is not adjacent to A, so B cannot be at position 2. Therefore B must be at position 4, C at position 3 and D at position 2. The order is A–D–C–B–E. Check: C is between D (pos 2) and B (pos 4) ✓; B at 4 is not adjacent to A at 1 ✓.

### Q2. A lives on the 2nd floor. B lives 3 floors above A. C lives on the floor immediately below B. D lives on the top floor, one floor above B. How many floors does the building have?

- **A.** 5
- **B.** 6
- **C.** 7
- **D.** 8

**Answer: B — 6**
**How to solve:** A = floor 2. B = 2 + 3 = floor 5. C = floor 4. D = 5 + 1 = floor 6, and D is on the top floor. So the building has 6 floors.

### Q3. Among five students P, Q, R, S and T, R scored higher than only T. P scored higher than Q but lower than S. Who scored the second highest?

- **A.** S
- **B.** Q
- **C.** R
- **D.** P

**Answer: D — P**
**How to solve:** Step 1 — 'R scored higher than only T' means R is 4th and T is 5th. Step 2 — P > Q but P < S gives S > P > Q. Step 3 — Combined order: S > P > Q > R > T. The second highest is P.

### Q4. A team of 3 is to be chosen from A, B, C, D and E. Conditions: if A is chosen, B must be chosen; C and D cannot be chosen together; at least one of D and E must be chosen. Which team is valid?

- **A.** A, B, C
- **B.** A, B, E
- **C.** C, D, E
- **D.** A, C, E

**Answer: B — A, B, E**
**How to solve:** Test each option. {A, B, C} has neither D nor E → violates 'at least one of D and E'. {C, D, E} has C and D together → violates rule 2. {A, C, E} has A without B → violates rule 1. {A, B, E}: A with B ✓, C and D absent ✓, E present ✓ → valid.

### Q5. A, B, C and D have different professions — Doctor, Teacher, Engineer and Lawyer. A is neither a doctor nor a lawyer. B is a doctor. C is a teacher. Who is the lawyer?

- **A.** D
- **B.** A
- **C.** B
- **D.** C

**Answer: A — D**
**How to solve:** Step 1 — B = Doctor, C = Teacher. Step 2 — A is neither doctor nor lawyer, and doctor and teacher are taken → A = Engineer. Step 3 — The only profession left for D is Lawyer. Answer: D.

### Q6. A says: 'B is lying.' B says: 'C is lying.' C says: 'A and B are both telling the truth.' Who is telling the truth?

- **A.** Only A
- **B.** Only B
- **C.** Only C
- **D.** All of them

**Answer: B — Only B**
**How to solve:** Test A truthful: A truth → B lying. B lying makes 'C is lying' false → C truthful. C truthful says A and B are both truthful, but B is lying → contradiction. So A lies. A lying makes 'B is lying' false → B is truthful. B truthful makes 'C is lying' true → C lies. Check C's lie: 'A and B are both truthful' is false because A lies ✓. Consistent: only B tells the truth.

---

## Optional lecture — only if stuck

> **This is completely optional.** The lesson and step-by-step solutions above are enough on their own. If one topic still feels unclear, watch one lecture, then return and redo the chapter practice. Do not replace solving questions with watching videos.

- [Find a free lecture for this chapter on YouTube](https://www.youtube.com/results?search_query=analytical+reasoning+for+competitive+exams)
- [Maths Mania — Complete Reasoning playlist](https://www.youtube.com/playlist?list=PLWoFohRKBLPt23tnesBrDFBoRGQRZd2qk)

---

**Previous chapter:** [Calendar, clock, Venn & non-verbal](reason-full-extra.md) · **Next chapter:** [Jumbling: words, sentences & paragraphs](reason-jumbling.md) · **Subject index:** [Reasoning — Zero to Top](../RRB-NTPC-Reasoning-Zero-to-Top.md) · [All files & how to use](../../README.md)
