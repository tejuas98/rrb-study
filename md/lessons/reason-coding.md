# Coding–decoding

> Letter shifts, reverse alphabet, digit codes and substitutions.

**Subject:** Reasoning · **Chapter 3 of 16** · **Read time:** 8 min

Coding–decoding looks scary because it is a jumble of letters. Underneath, there are only a few patterns. Write the letters with their positions and test each pattern one by one.

## 1 · Letter shift coding

Each letter is moved forward or backward by a fixed number of places, or by a pattern (+1, +2, +3…).

> 📝 **Worked example**
> **Example 1.** If CAT is coded as DBU (each letter +1), how is DOG coded?
> D→E, O→P, G→H → **EPH**.
> **Example 2.** If MOTHER is coded as NPUIFS, how is FATHER coded?
> Each letter +1: F→G, A→B, T→U, H→I, E→F, R→S → **GBUIFS**.
> **Example 3.** If FISH is coded as GJTI, how is BIRD coded?
> B→C, I→J, R→S, D→E → **CJSE**.

**Check the direction:** jump from the first letter to the first coded letter. If A became C, the shift is +2. If the letters are in increasing jumps, test the next jump on the second letter.

## 2 · Reverse alphabet coding

Each letter is replaced by the letter at the opposite end of the alphabet:

> 🧮 **Formula**
> Reverse position = 27 − original position
> A↔Z, B↔Y, C↔X, D↔W, E↔V, F↔U, G↔T, H↔S, I↔R, J↔Q, K↔P, L↔O, M↔N

> 📝 **Worked example**
> **Example 4.** If CAT is coded by the reverse alphabet, C→X, A→Z, T→G → **XZG**.
> **Example 5.** If DOG → WLT, how is CAT coded? Same reverse rule → **XZG**.

## 3 · Letter–digit substitution

Common letters in two words give you the common digits. Match carefully; the unmatched letter belongs to the unmatched digit.

> 📝 **Worked example**
> **Example 6.** If PINK is coded as 1234 and NECK is coded as 3546, what is PECK?
> Compare: PINK = P1, I2, N3, K4. NECK = N3, E5, C6, K4.
> P = 1, E = 5, C = 6, K = 4 → PECK = **1564**.

> ⚠️ **Trap:** The order of letters in the second word is different. Always match letters, not positions. Write the mapping explicitly.

## 4 · Substitution coding

A word is replaced by another word, and the question asks for the coded name of an object. Read the substitution carefully — do not answer the real name.

> 📝 **Worked example**
> **Example 7.** If 'red' is called 'blue', 'blue' is called 'green', 'green' is called 'yellow', and 'yellow' is called 'black', what is the colour of the sky?
> The sky is really blue; blue is called green → answer **green**.
> **Example 8.** If 'water' is called 'milk', 'milk' is called 'tea', and 'tea' is called 'coffee', what do we drink as water?
> We drink milk → milk is called tea → answer **tea**.

## 5 · Number and mixed coding

Sometimes letters are coded as their position numbers, or as sums/products of positions:

> 📝 **Worked example**
> **Example 9.** If A=1, B=2, …, Z=26, then the code for 'BAD' is **2-1-4**.
> **Example 10.** If 'PEN' = 16 + 5 + 14 = 35, find the code for 'INK'. I=9, N=14, K=11 → 9+14+11 = **34**.

**Method for new patterns:** check all four letters against the code. If three fit a rule and one does not, the rule is wrong. Use the options to verify: only one option will match every letter.

## Remember this

- Shift coding: write positions, find +n/−n, apply to every letter.
- Reverse alphabet: 27 − position; A↔Z, B↔Y, M↔N.
- Letter–digit: match common letters in different words; the odd letter gets the odd digit.
- Substitution: answer with the substituted name, not the real object.
- Position coding: sometimes sum the positions of the letters.
- Verify the rule on every letter — not just the first one.

---

## Chapter practice — 4 questions

> **How to do this:** attempt each question on paper (or in your head) first, then check **Answer** and **How to solve**. Every solution is written step by step, so you learn the method — not just the answer.

### Q1. If CAT is coded as 3120 (using A = 1, B = 2, …, Z = 26), how will DOG be coded?

- **A.** 4167
- **B.** 3157
- **C.** 4157
- **D.** 4127

**Answer: C — 4157**
**How to solve:** C=3, A=1, T=20 → 3120. So D=4, O=15, G=7 → 4157. Write each letter's position one after another.

### Q2. In a certain code, BOOK is written as CPPL. How is PEN written in that code?

- **A.** PFO
- **B.** QGO
- **C.** QFN
- **D.** QFO

**Answer: D — QFO**
**How to solve:** Each letter moves one step forward: B→C, O→P, O→P, K→L. Apply the same: P→Q, E→F, N→O → QFO.

### Q3. If 'red' is called 'blue', 'blue' is called 'green', 'green' is called 'yellow' and 'yellow' is called 'black', what is the colour of a clear sky?

- **A.** Blue
- **B.** Yellow
- **C.** Green
- **D.** Black

**Answer: C — Green**
**How to solve:** The real colour of a clear sky is blue. In the question's code, 'blue' is called 'green', so the answer is green. (First find the real thing, then apply the code.)

### Q4. If FRIEND is written as HTKGPF, how is CANDLE written in the same code?

- **A.** ECPGNF
- **B.** EBPFNG
- **C.** ECPFMG
- **D.** ECPFNG

**Answer: D — ECPFNG**
**How to solve:** Each letter of FRIEND moves +2: F→H, R→T, I→K, E→G, N→P, D→F. Apply +2 to CANDLE: C→E, A→C, N→P, D→F, L→N, E→G → ECPFNG.

---

## Optional lecture — only if stuck

> **This is completely optional.** The lesson and step-by-step solutions above are enough on their own. If one topic still feels unclear, watch one lecture, then return and redo the chapter practice. Do not replace solving questions with watching videos.

- [Find a free lecture for this chapter on YouTube](https://www.youtube.com/results?search_query=RRB+NTPC+reasoning+coding+decoding)
- [Maths Mania — Complete Reasoning playlist](https://www.youtube.com/playlist?list=PLWoFohRKBLPt23tnesBrDFBoRGQRZd2qk)

---

**Previous chapter:** [Number & letter series](reason-series.md) · **Next chapter:** [Blood relations & direction sense](reason-blood-direction.md) · **Subject index:** [Reasoning — Zero to Top](../RRB-NTPC-Reasoning-Zero-to-Top.md) · [All files & how to use](../../README.md)
