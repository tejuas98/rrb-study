# Elementary statistics & probability

> Mean, median, mode, range, frequency tables, chart reading and basic probability — step by step.

**Subject:** Maths · **Chapter 13 of 13** · **Read time:** 11 min

Statistics collects, organises and summarises data. The three most important averages are the mean, median and mode; the simplest measure of spread is the range. Probability measures how likely an event is, as a number from 0 to 1. Both topics are easy marks once you learn the exact definitions and the order of steps. Every formula here is explained with an example you can copy on paper.

## 1 · Data and frequency tables

**Data** is a collection of facts or numbers. A single number in the data is an **observation**. **Raw data** is unorganised; when arranged in order it is called an array.

A **frequency table** shows how many times each value occurs. The **frequency (f)** of a value is its count; the total frequency is the number of observations. **Cumulative frequency** is the running total of frequencies.

> 📝 **Worked example**
> **Example 1.** Marks scored by 10 students: 4, 6, 6, 8, 9, 4, 6, 10, 8, 6.
> Frequency table: 4 → 2; 6 → 4; 8 → 2; 9 → 1; 10 → 1.
> Check total: 2 + 4 + 2 + 1 + 1 = **10 observations** (matches 10 students).
> Cumulative frequencies: 2, 6, 8, 9, 10.

> 💡 **Exam habit:** before calculating any average, count the observations. For a frequency table, sum the frequencies (Σf = n) — the number of rows is not n.

## 2 · Mean (average)

The **mean** is the sum of all observations divided by the number of observations.

> 🧮 **Formula**
> Mean = Sum of observations / Number of observations = Σx / n
> From a frequency table: Mean = Σ(f × x) / Σf
> Combined mean of two groups: (n₁ × mean₁ + n₂ × mean₂) / (n₁ + n₂)

> 📝 **Worked example**
> **Example 2.** Find the mean of 12, 18, 25, 30, 15.
> Sum = 12 + 18 + 25 + 30 + 15 = 100; n = 5 → mean = 100/5 = **20**.
> **Example 3.** Find the mean of the first 10 natural numbers.
> Sum = 1 + 2 + … + 10 = 10 × 11/2 = 55; n = 10 → mean = 55/10 = **5.5**.
> **Example 4.** The mean of 5 numbers is 18. One number, 20, is removed. Find the mean of the remaining numbers.
> Total sum = 5 × 18 = 90. Remaining sum = 90 − 20 = 70; remaining count = 4 → mean = 70/4 = **17.5**.
> **Example 5.** From the frequency table in Example 1, find the mean.
> Σfx = 4×2 + 6×4 + 8×2 + 9×1 + 10×1 = 8 + 24 + 16 + 9 + 10 = 67; Σf = 10.
> Mean = 67/10 = **6.7**.
> **Example 6 (combined mean).** Class A has 20 students with mean marks 60; Class B has 30 students with mean marks 70. Find the combined mean.
> Total = 20 × 60 + 30 × 70 = 1200 + 2100 = 3300; total students = 50 → mean = 3300/50 = **66**.

**Properties of mean:** it uses every observation; it can be a decimal not present in the data; it is affected strongly by very large or very small values (outliers). If every observation is multiplied by k, the mean is multiplied by k; if a constant is added to every observation, the mean increases by that constant.

## 3 · Median and mode

**Median** is the middle value when the data is arranged in ascending or descending order.

> 🧮 **Formula**
> n odd → median = value at position (n + 1)/2
> n even → median = average of the two middle values at positions n/2 and (n/2 + 1)

**Mode** is the value that occurs most frequently. A data set can have one mode (unimodal), more than one mode (bimodal/multimodal), or no mode if every value occurs equally often.

> 📝 **Worked example**
> **Example 7.** Find the median of 7, 3, 9, 5, 11.
> Arrange ascending: 3, 5, 7, 9, 11. n = 5 (odd) → middle position (5+1)/2 = 3rd → median = **7**.
> **Example 8.** Find the median of 12, 7, 15, 9, 20, 11.
> Arrange: 7, 9, 11, 12, 15, 20. n = 6 (even) → middle values 3rd and 4th = 11 and 12 → median = (11 + 12)/2 = **11.5**.
> **Example 9.** Find the mode of 3, 5, 5, 7, 9, 5, 2.
> 5 occurs three times, more than any other value → mode = **5**.
> **Example 10.** Find the median from the frequency table in Example 1: values 4, 6, 8, 9, 10 with frequencies 2, 4, 2, 1, 1.
> n = 10 (even), positions 5 and 6. Cumulative frequencies: 4 appears at positions 1–2; 6 at 3–6; so both 5th and 6th values are 6 → median = (6 + 6)/2 = **6**.
> **Example 11.** Find the median and mode of 2, 4, 4, 6, 8, 8, 10.
> n = 7 → median = 4th value = 6. Both 4 and 8 occur twice → modes = **4 and 8** (bimodal).

> ⚠️ **Never find the median without sorting.** In 12, 7, 15, 9, 20, 11 the middle written number (15) is not the median. Also, the mode is about *frequency*, not size: the largest number is not automatically the mode.

## 4 · Range and reading charts

**Range** = largest value − smallest value. It shows how spread out the data is; a small range means values are close together.

> 🧮 **Formula**
> Range = Maximum − Minimum
> Pie chart: whole circle = 360° = 100% · Value of a sector = (angle/360°) × total
> Central angle for a category = (value/total) × 360°

> 📝 **Worked example**
> **Example 12.** Find the range of 14, 22, 9, 31, 18.
> Maximum = 31, minimum = 9 → range = 31 − 9 = **22**.
> **Example 13.** A pie chart represents 720 students. What does a 90° sector represent?
> 90/360 × 720 = 1/4 × 720 = **180 students**.
> **Example 14.** In a pie chart of 3,600 people, 25% belong to category A. Find the central angle and the number of people.
> Angle = 25% of 360° = 90°. Number = 25% of 3600 = **900**.
> **Example 15.** A 60° sector represents 300 items. Find the total.
> If 60° = 300, then 1° = 300/60 = 5, and 360° = 360 × 5 = **1800 items**.

**Reading a bar graph or line graph:** first check the title and the scale on each axis. In a bar graph, compare bar heights; in a line graph, a rising line means increase and the steepest rise is the fastest increase. In a pie chart, angles (or percentages) are proportional to values. For a cumulative frequency graph (ogive), the median is the value at half the total frequency (n/2).

## 5 · Probability basics

**Probability** measures the chance of an event. For equally likely outcomes:

> 🧮 **Formula**
> P(Event) = Number of favourable outcomes / Total number of possible outcomes
> 0 ≤ P(Event) ≤ 1 · P(not E) = 1 − P(E) · P(sure event) = 1 · P(impossible event) = 0

**Standard sample spaces:** one coin: {H, T} (2 outcomes); two coins: {HH, HT, TH, TT} (4 outcomes); one die: {1, 2, 3, 4, 5, 6} (6 outcomes); two dice: 36 outcomes (6 × 6). Playing cards: 52 cards = 26 red + 26 black; 4 suits (hearts, diamonds — red; spades, clubs — black); 13 cards per suit; 12 face cards (J, Q, K — 4 each); 4 aces.

> 📝 **Worked example**
> **Example 16.** A fair die is rolled once. Find the probability of getting an even number.
> Even outcomes = 2, 4, 6 → 3 favourable out of 6 → P = 3/6 = **1/2**.
> **Example 17.** Find the probability of getting a prime number on one roll of a fair die.
> Prime outcomes = 2, 3, 5 (note 1 is not prime) → P = 3/6 = **1/2**.
> **Example 18.** Two coins are tossed. Find the probability of getting at least one head.
> Sample space: HH, HT, TH, TT. At least one head = HH, HT, TH → P = **3/4**.
> **Example 19.** A bag has 4 red, 5 blue and 6 green balls. One ball is drawn at random. Find the probability that it is green.
> Total = 4 + 5 + 6 = 15; green = 6 → P = 6/15 = **2/5**.
> **Example 20.** From a standard deck of 52 cards, one card is drawn. Find the probability of getting a red card or an ace? Let us do "an ace": 4 aces/52 = **1/13**. "A red card": 26/52 = **1/2**.
> **Example 21.** If the probability that it will rain tomorrow is 0.35, what is the probability that it will not rain?
> P(not rain) = 1 − 0.35 = **0.65**.

> ⚠️ **Probability traps:** probability cannot be negative or greater than 1; "at least one" is easiest via 1 − P(none); when drawing without replacement, the total decreases after the first draw (for a second draw); 1 is not a prime number; in two-coin questions HT and TH are two different outcomes.

## 6 · Statistics in exam questions & traps

**Word-problem method:**

1. Identify whether the question asks for mean, median, mode, range, chart value or probability.
2. For mean: find the sum and the count; or use total = mean × count when the mean and count are given.
3. For median: sort the values first; count carefully for odd/even n.
4. For mode: count frequencies; do not confuse with median.
5. For charts: match the angle/percentage/bar height to the correct category and read the scale.
6. For probability: list the sample space or count favourable and total outcomes; simplify the fraction.

> 📝 **Worked example**
> **Example 22.** The average of 7 numbers is 24. What is their sum?
> Sum = 7 × 24 = **168**.
> **Example 23.** The average of 5 numbers is 15. If one number is 19, find the average of the remaining four.
> Total = 5 × 15 = 75; remaining sum = 75 − 19 = 56; remaining average = 56/4 = **14**.
> **Example 24.** A student's marks are 40, 60, 50, 70. What marks must she get in the fifth test to make the average exactly 60?
> Required total for 5 tests = 5 × 60 = 300. Current total = 40 + 60 + 50 + 70 = 220.
> Required marks = 300 − 220 = **80**.
> **Example 25.** The mean of 10 observations was calculated as 25. Later it was found that one observation was wrongly read as 40 instead of 30. Find the correct mean.
> Old sum = 10 × 25 = 250. Correct sum = 250 − 40 + 30 = 240. Correct mean = 240/10 = **24**.
> (Shortcut: correct mean = old mean + (correct value − wrong value)/n = 25 + (30 − 40)/10 = 25 − 1 = 24.)

> ⚠️ **Common traps:** (1) Mean of a frequency table divides by Σf, not by the number of distinct rows. (2) Median requires sorting; the value written in the middle may be wrong. (3) When an observation is removed, both sum and count change. (4) "Average" usually means mean unless median/mode is specified. (5) In pie charts, total angle is 360°, not 100; do not add percentages and degrees together. (6) Probability must be written between 0 and 1; simplify fractions but compare options carefully (1/2 = 0.5 = 50%).

## Remember this

- Mean = sum of values ÷ number of values; from a frequency table, mean = Σfx ÷ Σf.
- Median: arrange in order; odd n → middle value; even n → average of the two middle values.
- Mode = most frequent value; can be more than one or none. Range = maximum − minimum.
- If mean and count are known, total = mean × count; removing one value changes both sum and count.
- Pie chart: 360° = 100% = total; sector value = (angle/360) × total; angle = (value/total) × 360°.
- Probability = favourable outcomes ÷ total outcomes; 0 ≤ P ≤ 1; P(not E) = 1 − P(E).
- Two coins: 4 outcomes; one die: 6 outcomes; two dice: 36 outcomes; cards: 52 with 26 red, 26 black, 4 aces, 12 face cards.
- Sort data before median; count frequencies before mode; use total = mean × count in word problems.

---

## Chapter practice — 8 questions

> **How to do this:** attempt each question on paper (or in your head) first, then check **Answer** and **How to solve**. Every solution is written step by step, so you learn the method — not just the answer.

### Q1. Find the mean of 12, 18, 25, 30, 15.

- **A.** 18
- **B.** 20
- **C.** 22
- **D.** 25

**Answer: B — 20**
**How to solve:** Step 1 — Sum = 12 + 18 + 25 + 30 + 15 = 100. Step 2 — Number of observations = 5. Step 3 — Mean = 100/5 = 20.

### Q2. Find the median of 12, 7, 15, 9, 20, 11.

- **A.** 11.5
- **B.** 11
- **C.** 12
- **D.** 15

**Answer: A — 11.5**
**How to solve:** Step 1 — Arrange in ascending order: 7, 9, 11, 12, 15, 20. Step 2 — n = 6 (even), so take the average of the 3rd and 4th values: 11 and 12. Step 3 — Median = (11 + 12)/2 = 11.5. Never use the middle written number without sorting.

### Q3. Find the mode of 3, 5, 5, 7, 9, 5, 2.

- **A.** 2
- **B.** 5
- **C.** 7
- **D.** 9

**Answer: B — 5**
**How to solve:** 5 occurs three times, more than any other value. Mode = 5. The mode is the most frequent value, not the largest.

### Q4. Find the range of 14, 22, 9, 31, 18.

- **A.** 9
- **B.** 18
- **C.** 31
- **D.** 22

**Answer: D — 22**
**How to solve:** Range = maximum − minimum = 31 − 9 = 22.

### Q5. A pie chart represents 720 students. What does a 90° sector represent?

- **A.** 90 students
- **B.** 120 students
- **C.** 180 students
- **D.** 240 students

**Answer: C — 180 students**
**How to solve:** Step 1 — 90° is 90/360 = 1/4 of the whole circle. Step 2 — 1/4 × 720 = 180 students.

### Q6. A fair die is rolled once. Find the probability of getting an even number.

- **A.** 1/6
- **B.** 1/3
- **C.** 1/2
- **D.** 2/3

**Answer: C — 1/2**
**How to solve:** Even outcomes = 2, 4, 6 → 3 favourable outcomes. Total outcomes = 6. P(even) = 3/6 = 1/2.

### Q7. Two coins are tossed together. Find the probability of getting at least one head.

- **A.** 1/4
- **B.** 1/2
- **C.** 3/4
- **D.** 1

**Answer: C — 3/4**
**How to solve:** Step 1 — Sample space: HH, HT, TH, TT (4 outcomes). Step 2 — At least one head = HH, HT, TH (3 outcomes). Step 3 — P = 3/4. (HT and TH are different outcomes.)

### Q8. The mean of 5 numbers is 18. If the number 20 is removed, find the mean of the remaining numbers.

- **A.** 16
- **B.** 17
- **C.** 17.5
- **D.** 18

**Answer: C — 17.5**
**How to solve:** Step 1 — Total sum = mean × count = 5 × 18 = 90. Step 2 — Remaining sum = 90 − 20 = 70; remaining count = 4. Step 3 — New mean = 70/4 = 17.5. Removing a value changes both the sum and the count.

---

## Optional lecture — only if stuck

> **This is completely optional.** The lesson and step-by-step solutions above are enough on their own. If one topic still feels unclear, watch one lecture, then return and redo the chapter practice. Do not replace solving questions with watching videos.

- [Find a free lecture for this chapter on YouTube](https://www.youtube.com/results?search_query=statistics+and+probability+for+competitive+exams)
- [Maths Mania — Complete Arithmetic playlist](https://www.youtube.com/playlist?list=PLWoFohRKBLPvncUnyjgJctjJ02fhR30aI)

---

**Previous chapter:** [Geometry & trigonometry from zero](maths-geometry-trig.md) · **Next chapter:** [Analogy & odd one out](reason-analogy-odd.md) · **Subject index:** [Mathematics — Zero to Top](../RRB-NTPC-Maths-Zero-to-Top.md) · [All files & how to use](../../README.md)
