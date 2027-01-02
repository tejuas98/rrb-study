/* Mathematics lessons — zero base, sprint core + full-prep extension */
(window.NTPC.lessons = window.NTPC.lessons || []).push(
  {
    id: "maths-percentage",
    track: "both",
    subject: "Maths",
    mustSprint: true,
    title: "Percentage from zero",
    subtitle: "The parent of profit–loss, interest, discount and data interpretation.",
    read: 8,
    intro: "Percentage simply means 'out of 100'. If you can understand fractions and multiply, you can do percentage. Almost every other arithmetic chapter uses it, so learn this slowly and do not move on until the examples make sense.",
    sections: [
      {
        h: "1 · What percent means",
        body: `<p><strong>x% = x/100.</strong> So 15% = 15/100 = 0.15. To find x% of a number N, multiply:</p>
<div class="formula">x% of N = (x/100) × N</div>
<div class="example"><strong>Example 1.</strong> 15% of 240 = (15/100) × 240 = 15 × 2.4 = <strong>36</strong>.<br>
<strong>Example 2.</strong> 2.5% of 400 = (2.5/100) × 400 = 2.5 × 4 = <strong>10</strong>.<br>
<strong>Example 3.</strong> 36 is what percent of 144? Write 36/144 × 100 = 1/4 × 100 = <strong>25%</strong>.</div>
<p>When the question says <em>"what percent of 80 is 20?"</em>, the base is 80: 20/80 × 100 = 25%. When it says <em>"20 is what percent of 80?"</em>, same thing. Always ask: <strong>the number after 'of' is the base.</strong></p>`
      },
      {
        h: "2 · Fractions ↔ percentages (learn this table)",
        body: `<table>
<thead><tr><th>Fraction</th><th>Percent</th><th>Fraction</th><th>Percent</th></tr></thead>
<tbody>
<tr><td>1/2</td><td>50%</td><td>1/8</td><td>12.5%</td></tr>
<tr><td>1/3</td><td>33⅓%</td><td>1/9</td><td>11⅑%</td></tr>
<tr><td>1/4</td><td>25%</td><td>1/10</td><td>10%</td></tr>
<tr><td>1/5</td><td>20%</td><td>1/12</td><td>8⅓%</td></tr>
<tr><td>1/6</td><td>16⅔%</td><td>1/15</td><td>6⅔%</td></tr>
<tr><td>1/7</td><td>14²⁄₇%</td><td>1/16</td><td>6.25%</td></tr>
<tr><td>1/20</td><td>5%</td><td>1/25</td><td>4%</td></tr>
</tbody>
</table>
<p><strong>Fraction → percent:</strong> multiply by 100. Example: 3/8 = 3/8 × 100 = 37.5%.<br>
<strong>Percent → fraction:</strong> divide by 100 and simplify. Example: 35% = 35/100 = 7/20.</p>
<div class="trap"><strong>Common mistake:</strong> 0.5% is not 50%. 0.5% = 0.5/100 = 0.005. And 1/2% = 0.5% = 0.005, not 50%.</div>`
      },
      {
        h: "3 · Increase and decrease",
        body: `<p>If a quantity increases by r%, multiply it by <strong>(1 + r/100)</strong>. If it decreases by r%, multiply by <strong>(1 − r/100)</strong>.</p>
<div class="example"><strong>Example 4.</strong> Price 250 increases by 20% → 250 × 1.20 = <strong>300</strong>.<br>
<strong>Example 5.</strong> Price 250 decreases by 20% → 250 × 0.80 = <strong>200</strong>.<br>
<strong>Example 6.</strong> A salary of ₹24,000 increases by 12.5%. 12.5% = 1/8, so increase = 3000; new salary = <strong>₹27,000</strong>.</div>
<p><strong>Find the percentage change:</strong></p>
<div class="formula">Percentage change = (New − Old) / Old × 100</div>
<p>If the answer is positive it is an increase; negative means a decrease.</p>`
      },
      {
        h: "4 · Successive percentage change",
        body: `<p>Two changes of a% and b% one after another are <strong>not</strong> a + b. Use:</p>
<div class="formula">Net % change = a + b + (a × b)/100</div>
<p>Use <strong>+</strong> for an increase and <strong>−</strong> for a decrease. Or multiply the factors: (1 + a/100)(1 + b/100).</p>
<div class="example"><strong>Example 7.</strong> Successive discounts of 20% and 10%:<br>
Net change = −20 − 10 + ((−20)(−10))/100 = −30 + 2 = <strong>−28%</strong>, i.e. a 28% discount. On ₹1000, price = 1000 × 0.8 × 0.9 = <strong>₹720</strong>.<br>
<strong>Example 8.</strong> Salary increases 20%, then decreases 20%:<br>
Net = +20 − 20 + (20 × −20)/100 = −4% → <strong>4% net decrease</strong>. On ₹10,000 → 10,000 × 1.2 × 0.8 = ₹9,600.</div>
<div class="trap"><strong>Trap:</strong> same percent up and down is always a net loss, not zero. Because the second percent acts on a different base.</div>`
      },
      {
        h: "5 · 'A is x% more than B' questions",
        body: `<p>Let B = 100. If A is 25% more than B, A = 125. Then B is less than A by:</p>
<p>(125 − 100)/125 × 100 = 25/125 × 100 = <strong>20%</strong>.</p>
<p><strong>Rule:</strong> if A is x% more than B, then B is less than A by <code>100x/(100 + x)</code> percent. If A is x% less than B, B is more than A by <code>100x/(100 − x)</code> percent.</p>
<div class="example"><strong>Example 9.</strong> A's income is 20% more than B's. By what percent is B's income less than A's?<br>
100×20/(100+20) = 2000/120 = <strong>16⅔%</strong>.</div>`
      }
    ],
    takeaways: [
      "x% = x/100. x% of N = (x/100) × N.",
      "The base is the number after 'of' or 'than'. Change % = (New − Old)/Old × 100.",
      "Increase r% → ×(1 + r/100). Decrease r% → ×(1 − r/100).",
      "Successive change: a + b + ab/100, using signs.",
      "Same % up then down = loss of (r²/100)%.",
      "A is 25% more than B → B is 20% less than A.",
      "Learn the fraction–percent table: 1/8 = 12.5%, 1/6 = 16⅔%, 1/3 = 33⅓%."
    ]
  },

  {
    id: "maths-pld",
    track: "both",
    subject: "Maths",
    mustSprint: true,
    title: "Profit, loss & discount",
    subtitle: "Cost price, selling price, marked price — and which one is the base.",
    read: 8,
    intro: "Profit and discount questions are formula questions once you identify the base. Profit/loss is calculated on cost price; discount is calculated on marked price. If you mix those two up, every answer goes wrong.",
    sections: [
      {
        h: "1 · The four prices",
        body: `<ul>
<li><strong>CP (Cost Price):</strong> what the shopkeeper pays.</li>
<li><strong>SP (Selling Price):</strong> what the customer pays after discount.</li>
<li><strong>MP (Marked Price / List Price):</strong> the labelled price before discount.</li>
<li><strong>Profit = SP − CP;</strong> <strong>Loss = CP − SP;</strong> <strong>Discount = MP − SP</strong>.</li>
</ul>
<div class="formula">
Profit% = (SP − CP)/CP × 100 &nbsp;·&nbsp; Loss% = (CP − SP)/CP × 100<br>
Discount% = (MP − SP)/MP × 100<br>
SP = CP × (1 + Profit%/100) &nbsp;·&nbsp; CP = SP × 100/(100 + Profit%)<br>
SP = MP × (1 − Discount%/100)
</div>
<p><strong>Memory hook:</strong> Profit/loss always looks back at <strong>CP</strong>; discount always looks back at <strong>MP</strong>.</p>`
      },
      {
        h: "2 · One-step examples",
        body: `<div class="example"><strong>Example 1.</strong> CP = ₹400, SP = ₹500. Profit = 500 − 400 = ₹100. Profit% = 100/400 × 100 = <strong>25%</strong>.<br>
<strong>Example 2.</strong> CP = ₹500, loss = 10%. SP = 500 × 0.90 = <strong>₹450</strong>.<br>
<strong>Example 3.</strong> An article bought for ₹800 is sold for ₹1,000. Profit% = 200/800 × 100 = <strong>25%</strong>.<br>
<strong>Example 4.</strong> A shopkeeper sells at ₹450 and loses 10%. What was CP? CP = 450 × 100/90 = <strong>₹500</strong>.</div>
<div class="trap"><strong>Trap:</strong> A profit of 25% on CP does not let you take 25% off SP to find CP. Use CP = SP × 100/125, not SP × 0.75.</div>`
      },
      {
        h: "3 · Marked price and discount",
        body: `<div class="example"><strong>Example 5.</strong> MP = ₹800, discount = 20%. SP = 800 × 0.80 = <strong>₹640</strong>.<br>
<strong>Example 6.</strong> MP = ₹1,200, SP = ₹1,000. Discount% = 200/1200 × 100 = <strong>16⅔%</strong>.</div>
<p><strong>Relation between MP and CP:</strong> if there is a profit of g% after a discount of d%, then</p>
<div class="formula">MP/CP = (100 + g)/(100 − d)</div>
<p>This one line solves many "marked price is how much above CP?" questions.</p>
<div class="example"><strong>Example 7.</strong> A shopkeeper marks his goods 40% above CP and gives a 25% discount. Find his profit%.<br>
Let CP = 100 → MP = 140 → SP = 140 × 0.75 = 105 → Profit = 5 → <strong>5%</strong>.</div>`
      },
      {
        h: "4 · Successive discounts",
        body: `<p>Two discounts of a% and b% give a net discount of:</p>
<div class="formula">Net discount% = a + b − ab/100</div>
<div class="example"><strong>Example 8.</strong> Successive discounts of 20% and 10% on ₹1000:<br>
Net = 20 + 10 − 200/100 = <strong>28%</strong>. SP = 1000 × 0.80 × 0.90 = <strong>₹720</strong>.<br>
<strong>Example 9.</strong> Successive discounts of 25% and 20%: net = 25 + 20 − 500/100 = <strong>40%</strong>.</div>
<p><strong>Shortcut:</strong> if an item has two successive discounts of 20% and 10%, it is not 30% off. It is 28% off. The second discount acts on the already-reduced price.</p>`
      },
      {
        h: "5 · Profit/loss on equal articles (full-prep extension)",
        body: `<p>If two articles are sold at the same SP — one at a gain of g% and one at a loss of l% — take the CP of each separately and add. Do not average the two percentages.</p>
<p>Total SP = 2S; total CP = S×100/(100+g) + S×100/(100−l). Compare total SP with total CP. For example, two articles sold at ₹990 each, one at 10% profit and one at 10% loss:</p>
<p>CP₁ = 990/1.1 = 900; CP₂ = 990/0.9 = 1100; total CP = 2000; total SP = 1980 → loss ₹20 → <strong>1% loss</strong>. When the profit% and loss% are equal (r%) and the selling prices are equal, there is always a net loss of <code>r²/100 %</code>. For 10%, loss = 1%.</p>
<div class="callout"><strong>Sprint advice:</strong> skip this extension if it confuses you. The basic formulas above are enough for direct exam questions.</div>`
      }
    ],
    takeaways: [
      "Profit/loss% is on CP; discount% is on MP.",
      "Profit = SP − CP; Discount = MP − SP.",
      "SP = CP(1 + g/100); CP = SP × 100/(100 + g); SP = MP(1 − d/100).",
      "MP/CP = (100 + profit%)/(100 − discount%).",
      "Successive discounts: net = a + b − ab/100; 20% + 10% = 28%.",
      "MP 40% above CP, 25% discount → 5% profit.",
      "Equal SP, one at +r% and one at −r% → net loss of r²/100 %."
    ]
  },

  {
    id: "maths-interest",
    track: "both",
    subject: "Maths",
    mustSprint: true,
    title: "Simple & compound interest",
    subtitle: "Two formulas, a few variations, and free marks if you read carefully.",
    read: 7,
    intro: "Simple interest (SI) is calculated only on the original principal. Compound interest (CI) is calculated on principal plus the interest already added. Exam questions are usually direct if you keep rate and time in the same units.",
    sections: [
      {
        h: "1 · Simple interest",
        body: `<div class="formula">SI = (P × R × T) / 100 &nbsp;·&nbsp; Amount A = P + SI</div>
<p>P = principal, R = rate per year, T = time in years. If time is in months, convert to years (8 months = 8/12 = 2/3 year). If rate is per half-year, T must be in half-years.</p>
<div class="example"><strong>Example 1.</strong> P = ₹5,000, R = 8%, T = 3 years.<br>
SI = 5000 × 8 × 3 / 100 = <strong>₹1,200</strong>; Amount = <strong>₹6,200</strong>.<br>
<strong>Example 2.</strong> At what rate will ₹4,000 become ₹5,200 in 4 years?<br>
SI = 5200 − 4000 = 1200. R = 100 × SI/(P × T) = 100 × 1200/(4000 × 4) = <strong>7.5%</strong>.<br>
<strong>Example 3.</strong> In how many years will a sum double at 12.5% SI?<br>
For doubling, SI = P. T = 100P/(P × R) = 100/12.5 = <strong>8 years</strong>.</div>`
      },
      {
        h: "2 · Compound interest",
        body: `<p>If interest is compounded annually:</p>
<div class="formula">A = P × (1 + R/100)ⁿ &nbsp;·&nbsp; CI = A − P</div>
<p>Here n = number of compounding periods.</p>
<ul>
<li><strong>Half-yearly:</strong> rate becomes R/2 per period; number of periods becomes 2n.</li>
<li><strong>Quarterly:</strong> rate becomes R/4; periods become 4n.</li>
</ul>
<div class="example"><strong>Example 4.</strong> P = ₹10,000, R = 10%, n = 2 years, compounded annually.<br>
A = 10,000 × (1.1)² = 10,000 × 1.21 = ₹12,100 → CI = <strong>₹2,100</strong>.<br>
<strong>Example 5.</strong> P = ₹8,000 at 10% compounded half-yearly for 1 year.<br>
Rate = 5% per half-year, periods = 2. A = 8000 × (1.05)² = 8000 × 1.1025 = ₹8,820 → CI = <strong>₹820</strong>.<br>
<strong>Example 6.</strong> P = 8,000, R = 10%, 2 years. CI = 8000 × 1.21 − 8000 = 9680 − 8000 = ₹1,680. SI = 8000 × 10 × 2/100 = ₹1,600. Difference = <strong>₹80</strong>.</div>`
      },
      {
        h: "3 · The 2-year CI − SI shortcut",
        body: `<p>For 2 years, compounded annually, with rate R%:</p>
<div class="formula">CI − SI = P × (R/100)²</div>
<p>Check with Example 6: 8000 × (10/100)² = 8000 × 0.01 = <strong>₹80</strong>. This is one of the most frequently tested shortcuts.</p>
<div class="example"><strong>Example 7.</strong> The difference between CI and SI on a sum for 2 years at 5% is ₹25. Find the sum.<br>
25 = P × (5/100)² = P × 1/400 → P = <strong>₹10,000</strong>.</div>
<p>For 3 years, the difference is <code>P × (R/100)² × (3 + R/100)</code>. Use it only if you remember it; otherwise calculate both and subtract.</p>`
      },
      {
        h: "4 · Half-yearly trap",
        body: `<p>When a question says "compounded half-yearly" at R% per annum for n years, never plug R and n directly into (1 + R/100)ⁿ. Convert <strong>both</strong>:</p>
<div class="formula">Half-yearly: A = P(1 + R/200)²ⁿ &nbsp;·&nbsp; Quarterly: A = P(1 + R/400)⁴ⁿ</div>
<div class="example"><strong>Example 8.</strong> ₹16,000 at 20% per annum compounded half-yearly for 1 year.<br>
Rate per half-year = 10%; periods = 2. A = 16000 × 1.1² = 16000 × 1.21 = <strong>₹19,360</strong>; CI = <strong>₹3,360</strong>.</div>
<div class="trap"><strong>Remember:</strong> for 1 year, CI equals SI only when interest is compounded annually. If compounded half-yearly, CI is slightly higher than annual SI.</div>`
      }
    ],
    takeaways: [
      "SI = PRT/100; A = P + SI. Convert months to fraction of a year.",
      "A = P(1 + R/100)ⁿ; CI = A − P.",
      "Half-yearly: rate R/2, periods 2n. Quarterly: rate R/4, periods 4n.",
      "2-year CI − SI = P(R/100)².",
      "Doubling at SI: T = 100/R years (e.g. 12.5% → 8 years).",
      "CI compound yearly equals SI for 1 year only."
    ]
  },

  {
    id: "maths-ratio-average",
    track: "both",
    subject: "Maths",
    mustSprint: true,
    title: "Ratio, average & ages",
    subtitle: "Turn words into a single 'unit' and solve most questions without algebra.",
    read: 8,
    intro: "Ratio questions become easy when you think in 'parts'. Average questions become easy when you remember Sum = Average × Number. Ages are just ratio/average questions with 'years ago' or 'years hence' tagged on.",
    sections: [
      {
        h: "1 · Ratio and proportion",
        body: `<p>A ratio a : b compares two quantities. If a : b = 3 : 4, think of 3 parts and 4 parts, total 7 parts. To share a total T in a : b, one part = T/(a + b).</p>
<div class="example"><strong>Example 1.</strong> Divide ₹84 in the ratio 3 : 4.<br>
Total parts = 7; one part = 84/7 = ₹12 → shares = 3 × 12 = <strong>₹36</strong> and 4 × 12 = <strong>₹48</strong>.<br>
<strong>Example 2.</strong> A : B = 2 : 3 and B : C = 4 : 5. Find A : B : C.<br>
Make B common (LCM of 3 and 4 = 12): A : B = 8 : 12; B : C = 12 : 15 → <strong>A : B : C = 8 : 12 : 15</strong>.</div>
<div class="formula">If a : b :: c : d, then a × d = b × c.<br>Fourth proportional to a, b, c = bc/a &nbsp;·&nbsp; Mean proportional between a and c = √(ac)</div>`
      },
      {
        h: "2 · Average",
        body: `<div class="formula">Average = Sum / Count &nbsp;·&nbsp; Sum = Average × Count</div>
<div class="example"><strong>Example 3.</strong> Average of 5 numbers is 28. Sum = 5 × 28 = 140.<br>
<strong>Example 4.</strong> The average of 5 numbers is 28. If one number is removed, the average of the remaining 4 becomes 25. Find the removed number.<br>
Sum of 5 = 140; sum of 4 = 4 × 25 = 100; removed = 140 − 100 = <strong>40</strong>.<br>
<strong>Example 5.</strong> Average of 4, 6, 8, 10 and 12 = (4+6+8+10+12)/5 = 40/5 = <strong>8</strong>.</div>
<p><strong>Average after replacement:</strong> if a person of weight x is replaced by a person of weight y, the new average changes by (y − x)/n.</p>
<div class="example"><strong>Example 6.</strong> The average weight of 10 people is 60 kg. A person weighing 55 kg leaves and a new person joins; the new average becomes 60.5 kg. Weight of the new person?<br>
Total increase = 10 × 0.5 = 5 kg → new person = 55 + 5 = <strong>60 kg</strong>.</div>`
      },
      {
        h: "3 · Ages",
        body: `<p>Set up equations from the words:</p>
<ul>
<li>"n years ago" → subtract n from <strong>both</strong> ages.</li>
<li>"n years hence / after n years" → add n to <strong>both</strong>.</li>
<li>"A is twice as old as B" → A = 2 × B.</li>
</ul>
<div class="example"><strong>Example 7.</strong> A is twice as old as B. Ten years ago, A was three times as old as B. Find their present ages.<br>
Let B = x, A = 2x. Ten years ago: 2x − 10 = 3(x − 10).<br>
2x − 10 = 3x − 30 → x = 20. So <strong>B = 20, A = 40</strong>. Check: 10 years ago 30 and 10; 30 = 3 × 10. ✓<br>
<strong>Example 8.</strong> The present ages of A and B are in ratio 3 : 4. After 4 years the ratio becomes 7 : 9. Find present ages.<br>
Let ages = 3x, 4x. (3x + 4)/(4x + 4) = 7/9 → 27x + 36 = 28x + 28 → x = 8 → ages <strong>24 and 32</strong>.</div>
<div class="trap"><strong>Trap:</strong> The <em>difference</em> between two ages stays the same. If A is 5 years older than B today, A will still be 5 years older after any number of years.</div>`
      },
      {
        h: "4 · Weighted average (useful for mixture and DI)",
        body: `<p>If two groups of sizes n₁ and n₂ have averages a₁ and a₂, the combined average is:</p>
<div class="formula">Combined average = (n₁a₁ + n₂a₂) / (n₁ + n₂)</div>
<div class="example"><strong>Example 9.</strong> A class of 20 students has average marks 60; another of 30 students has average 70. Combined average = (20×60 + 30×70)/50 = (1200 + 2100)/50 = 3300/50 = <strong>66</strong>.</div>
<p>Never average the two averages directly unless the group sizes are equal.</p>`
      }
    ],
    takeaways: [
      "Ratio = parts. Divide total by total parts; multiply by each share.",
      "a : b :: c : d → ad = bc. Mean proportional = √(ac).",
      "Average = Sum/Count; Sum = Average × Count.",
      "Removed number = old sum − new sum.",
      "Replacement: change in total = n × change in average.",
      "Ages: add/subtract years from both people; age difference stays constant.",
      "Combined average = total of both sums ÷ total count."
    ]
  },

  {
    id: "maths-time-work",
    track: "both",
    subject: "Maths",
    mustSprint: true,
    title: "Time & work, pipes & cisterns",
    subtitle: "The LCM method makes most of these one-minute questions.",
    read: 7,
    intro: "Never add days to find how long two people take together — add their one-day work. The LCM method turns fractions into whole units and is far easier to calculate under exam pressure.",
    sections: [
      {
        h: "1 · Rate of work",
        body: `<p>If A finishes a job in <strong>a</strong> days, A's one-day work = <strong>1/a</strong>. If B takes <strong>b</strong> days, B's one-day work = <strong>1/b</strong>. Together their one-day work is 1/a + 1/b, so:</p>
<div class="formula">Together time = ab / (a + b) days</div>
<div class="example"><strong>Example 1.</strong> A can do a job in 12 days, B in 18 days. Together?<br>
1/12 + 1/18 = 3/36 + 2/36 = 5/36 → time = 36/5 = <strong>7.2 days</strong>.<br>
Using the formula: 12×18/(12+18) = 216/30 = <strong>7.2 days</strong>.</div>`
      },
      {
        h: "2 · The LCM method (recommended)",
        body: `<p>Take total work = LCM of the days. Then efficiency (units/day) = total work ÷ days.</p>
<div class="example"><strong>Example 2 (same data).</strong> LCM of 12 and 18 = 36 units.<br>
A's efficiency = 36/12 = 3 units/day; B's = 36/18 = 2 units/day.<br>
Together = 5 units/day → time = 36/5 = <strong>7.2 days</strong>.<br>
<strong>Example 3.</strong> A and B together finish a job in 6 days; A alone takes 10 days. How long does B alone take?<br>
Total work = LCM(6,10) = 30 units. Together = 30/6 = 5 units/day; A = 30/10 = 3 units/day; B = 2 units/day → B alone = 30/2 = <strong>15 days</strong>.</div>
<p><strong>Why LCM wins:</strong> no fractions. Once you have total units and daily efficiencies, every question is simple arithmetic.</p>`
      },
      {
        h: "3 · Efficiency and wages",
        body: `<p>If A is "twice as efficient" as B, A takes <strong>half</strong> the time of B and does twice the work per day. Efficiency is inversely proportional to time.</p>
<div class="example"><strong>Example 4.</strong> A is twice as efficient as B. Together they finish a job in 12 days. How long would A alone take?<br>
Let B = 1 unit/day, A = 2 units/day; together = 3 units/day. Total = 3 × 12 = 36 units. A alone = 36/2 = <strong>18 days</strong>; B alone = 36/1 = <strong>36 days</strong>.</div>
<p><strong>Wages</strong> are shared in the ratio of work done (efficiency × time). If A and B work together for the same period, wages are shared in the ratio of their efficiencies.</p>`
      },
      {
        h: "4 · Pipes and cisterns",
        body: `<p>A filling pipe has positive work; a leaking/emptying pipe has negative work.</p>
<div class="formula">Net work per hour = (filling rates) − (emptying rates)</div>
<div class="example"><strong>Example 5.</strong> A pipe fills a tank in 6 hours; another empties it in 9 hours. If both are open, how long to fill?<br>
LCM of 6 and 9 = 18 units. Filling = 3 units/h; emptying = 2 units/h; net = 1 unit/h → time = <strong>18 hours</strong>.<br>
<strong>Example 6.</strong> Two pipes fill a tank in 10 and 15 hours. Both are open for 3 hours, then the first is closed. How long does the second take to fill the rest?<br>
Total = 30 units. Rates: 3 and 2 units/h. In 3 h: (3+2)×3 = 15 units done; remaining 15 units. Second pipe = 15/2 = <strong>7.5 hours</strong> more.</div>
<div class="trap"><strong>Traps:</strong> never add times (12 + 18 ≠ 30). If a pipe empties, subtract its rate. In "remaining work" questions, subtract work already done before applying the remaining pipe's rate.</div>`
      }
    ],
    takeaways: [
      "A in a days → 1/a work per day. Together = ab/(a+b).",
      "LCM method: total work = LCM of days; efficiency = total ÷ days.",
      "A is twice as efficient as B → A takes half the time of B.",
      "Pipes: filling positive, emptying negative. Add rates, not times.",
      "For remaining work: units done = net rate × time; remaining = total − done.",
      "Wages follow efficiency ratio when time is equal."
    ]
  },

  {
    id: "maths-speed",
    track: "both",
    subject: "Maths",
    mustSprint: true,
    title: "Speed, time, distance — trains & boats",
    subtitle: "One formula, careful units, and relative speed.",
    read: 8,
    intro: "Speed = Distance / Time. That is the whole chapter. The only extra ideas are unit conversion (km/h to m/s), relative speed for trains, and upstream/downstream for boats.",
    sections: [
      {
        h: "1 · Basic formula and unit conversion",
        body: `<div class="formula">Speed = Distance/Time &nbsp;·&nbsp; Distance = Speed × Time &nbsp;·&nbsp; Time = Distance/Speed<br>
km/h → m/s: multiply by 5/18 &nbsp;·&nbsp; m/s → km/h: multiply by 18/5</div>
<div class="example"><strong>Example 1.</strong> 54 km/h = 54 × 5/18 = <strong>15 m/s</strong>.<br>
<strong>Example 2.</strong> A car travels 180 km in 3 hours → speed = <strong>60 km/h</strong>.<br>
<strong>Example 3.</strong> A train runs at 72 km/h for 5 minutes. Distance = 72 × (5/60) = <strong>6 km</strong> (or 20 m/s × 300 s = 6000 m).</div>`
      },
      {
        h: "2 · Average speed",
        body: `<p>If a journey is covered at two different speeds for the <strong>same distance</strong>, average speed is the harmonic mean, not the simple average:</p>
<div class="formula">Equal distances: Average speed = 2xy / (x + y)</div>
<div class="example"><strong>Example 4.</strong> A car goes from A to B at 60 km/h and returns at 40 km/h. Average speed for the whole journey?<br>
2 × 60 × 40 / (60 + 40) = 4800/100 = <strong>48 km/h</strong>. (Not 50.)</div>
<p>If the two speeds are maintained for equal <strong>times</strong>, the average is simply (x + y)/2.</p>`
      },
      {
        h: "3 · Trains crossing poles, platforms and each other",
        body: `<p>When a train crosses a pole or a standing person, the distance covered is the <strong>train's own length</strong>. When it crosses a platform or bridge, distance = <strong>train length + platform length</strong>.</p>
<div class="formula">
Pole/person: Time = Train length / Speed<br>
Platform/bridge: Time = (Train length + Platform length) / Speed<br>
Two trains, opposite directions: Time = (L₁ + L₂) / (v₁ + v₂)<br>
Two trains, same direction: Time = (L₁ + L₂) / (v₁ − v₂)
</div>
<div class="example"><strong>Example 5.</strong> A 180 m train crosses a pole in 12 seconds. Find its speed.<br>
Speed = 180/12 = 15 m/s = 15 × 18/5 = <strong>54 km/h</strong>.<br>
<strong>Example 6.</strong> A 150 m train at 20 m/s crosses a 300 m bridge. Time?<br>
Distance = 150 + 300 = 450 m → time = 450/20 = <strong>22.5 s</strong>.<br>
<strong>Example 7.</strong> Two trains of lengths 120 m and 180 m run at 40 km/h and 50 km/h in opposite directions. Time to cross each other?<br>
Relative speed = 40 + 50 = 90 km/h = 90 × 5/18 = 25 m/s. Total length = 300 m → time = 300/25 = <strong>12 s</strong>.<br>
<strong>Example 8.</strong> Same trains in the same direction (faster chasing slower): relative speed = 50 − 40 = 10 km/h = 25/9 m/s; time = 300 ÷ (25/9) = <strong>108 s</strong>.</div>
<div class="trap"><strong>Unit trap:</strong> speeds are usually in km/h, while lengths are in metres. Convert speed to m/s before dividing metres by speed. Most wrong options in train questions come from skipping 5/18.</div>`
      },
      {
        h: "4 · Boats and streams",
        body: `<p>Let boat speed in still water = u, stream speed = v.</p>
<div class="formula">Downstream (with stream) = u + v &nbsp;·&nbsp; Upstream (against stream) = u − v<br>
u = (Downstream + Upstream)/2 &nbsp;·&nbsp; v = (Downstream − Upstream)/2</div>
<div class="example"><strong>Example 9.</strong> A boat goes 18 km/h downstream and 12 km/h upstream. Find its speed in still water and the stream speed.<br>
u = (18 + 12)/2 = <strong>15 km/h</strong>; v = (18 − 12)/2 = <strong>3 km/h</strong>.<br>
<strong>Example 10.</strong> A boat covers 24 km downstream in 2 hours and returns the same distance in 3 hours. Find still-water speed and stream speed.<br>
Downstream = 12 km/h; upstream = 8 km/h → u = 10 km/h, v = <strong>2 km/h</strong>.</div>`
      }
    ],
    takeaways: [
      "Speed = D/T. km/h → m/s: × 5/18; m/s → km/h: × 18/5.",
      "Equal-distance average speed = 2xy/(x+y), not (x+y)/2.",
      "Pole/person = train length. Bridge/platform = train + platform length.",
      "Opposite trains: add speeds. Same direction: subtract speeds.",
      "Boat: downstream = u+v, upstream = u−v; u = average, v = half-difference.",
      "Convert units before dividing. Most errors are unit errors."
    ]
  },

  {
    id: "maths-number-bodmas",
    track: "both",
    subject: "Maths",
    mustSprint: true,
    title: "Number system, BODMAS & simplification",
    subtitle: "The order of operations, divisibility shortcuts and calculation basics.",
    read: 8,
    intro: "You do not need advanced number theory. You need the order of operations, the divisibility tests, HCF/LCM, squares/cubes and a few identities. These make simplification questions quick and safe.",
    sections: [
      {
        h: "1 · BODMAS — the order that prevents silly mistakes",
        body: `<p><strong>B</strong>rackets → <strong>O</strong>rder (powers/roots) → <strong>D</strong>ivision and <strong>M</strong>ultiplication (left to right) → <strong>A</strong>ddition and <strong>S</strong>ubtraction (left to right).</p>
<div class="example"><strong>Example 1.</strong> 12 + 6 ÷ 3 × 2 − 4<br>
First division: 6 ÷ 3 = 2 → 12 + 2 × 2 − 4<br>
Then multiplication: 2 × 2 = 4 → 12 + 4 − 4 = <strong>12</strong>.<br>
<strong>Example 2.</strong> 6 ÷ 2 × 3 = 3 × 3 = <strong>9</strong> (not 1). Division and multiplication are done left to right at the same priority.<br>
<strong>Example 3.</strong> 8 − 3 + 2 = 5 + 2 = <strong>7</strong> (not 3). Same rule for + and −.</div>
<div class="trap"><strong>Trap:</strong> a bracket changes everything. 2(3 + 4) = 14, not 10. Work from the innermost bracket outward.</div>`
      },
      {
        h: "2 · Divisibility tests you should know",
        body: `<table>
<thead><tr><th>Divisible by</th><th>Rule</th></tr></thead>
<tbody>
<tr><td>2</td><td>Last digit is even (0,2,4,6,8).</td></tr>
<tr><td>3</td><td>Sum of digits is divisible by 3.</td></tr>
<tr><td>4</td><td>Last two digits form a number divisible by 4.</td></tr>
<tr><td>5</td><td>Last digit is 0 or 5.</td></tr>
<tr><td>6</td><td>Divisible by both 2 and 3.</td></tr>
<tr><td>8</td><td>Last three digits form a number divisible by 8.</td></tr>
<tr><td>9</td><td>Sum of digits is divisible by 9.</td></tr>
<tr><td>10</td><td>Last digit is 0.</td></tr>
<tr><td>11</td><td>Difference between sum of alternate digits is 0 or a multiple of 11.</td></tr>
</tbody>
</table>
<div class="example"><strong>Example 4.</strong> Is 4,728 divisible by 3? Digit sum = 4+7+2+8 = 21 → yes. By 9? 21 is not a multiple of 9 → no.<br>
<strong>Example 5.</strong> Is 1,232 divisible by 11? (1 + 3) − (2 + 2) = 4 − 4 = 0 → <strong>yes</strong>.</div>`
      },
      {
        h: "3 · HCF and LCM",
        body: `<p><strong>HCF</strong> = largest number that divides both; <strong>LCM</strong> = smallest number divisible by both. For two numbers a and b:</p>
<div class="formula">HCF × LCM = a × b</div>
<div class="example"><strong>Example 6.</strong> HCF of 24 and 36 = 12; LCM = 24 × 36/12 = <strong>72</strong>.<br>
<strong>Example 7.</strong> LCM of 12, 18 and 30: break into primes: 12 = 2²×3, 18 = 2×3², 30 = 2×3×5. LCM = 2² × 3² × 5 = <strong>180</strong>.</div>
<p><strong>Word-problem cues:</strong> "greatest number that divides…" → HCF; "least number that is exactly divisible…" or bells ringing together → LCM; "greatest number that divides leaving remainders" → subtract remainders first and take HCF.</p>`
      },
      {
        h: "4 · Squares, cubes and identities",
        body: `<table>
<thead><tr><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead>
<tbody>
<tr><td>n²</td><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td><td>49</td><td>64</td><td>81</td><td>100</td></tr>
<tr><td>n³</td><td>1</td><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1000</td></tr>
</tbody>
</table>
<p>Also learn 11²=121, 12²=144, 13²=169, 14²=196, 15²=225, 16²=256, 17²=289, 18²=324, 19²=361, 20²=400, 25²=625.</p>
<div class="formula">(a + b)² = a² + 2ab + b² &nbsp;·&nbsp; (a − b)² = a² − 2ab + b²<br>a² − b² = (a − b)(a + b)</div>
<div class="example"><strong>Example 8.</strong> √(272² − 128²) = √[(272 − 128)(272 + 128)] = √(144 × 400) = √57,600 = <strong>240</strong>.</div>
<p><strong>Sum formulas:</strong> 1 + 2 + … + n = n(n+1)/2; sum of squares = n(n+1)(2n+1)/6; sum of cubes = [n(n+1)/2]².</p>`
      },
      {
        h: "5 · Fractions, decimals and signs",
        body: `<ul>
<li>To compare fractions, cross-multiply: 3/5 vs 5/8 → 3×8 = 24, 5×5 = 25 → 3/5 &lt; 5/8.</li>
<li>Decimal → fraction: count decimal places. 0.75 = 75/100 = 3/4.</li>
<li>Minus × minus = plus; minus × plus = minus; plus × plus = plus.</li>
<li>In simplification, cancel common factors before multiplying big numbers.</li>
</ul>
<div class="example"><strong>Example 9.</strong> Simplify: 0.25 × 0.4 + 0.75 × 0.4 = 0.4 × (0.25 + 0.75) = 0.4 × 1 = <strong>0.4</strong> (take common factor).</div>`
      }
    ],
    takeaways: [
      "BODMAS: Brackets → Orders → Division/Multiplication (L→R) → Addition/Subtraction (L→R).",
      "6÷2×3 = 9, not 1. + and − also go left to right.",
      "Divisibility: 3 sum digits; 4 last two; 8 last three; 9 sum digits; 11 alternate-digit difference.",
      "HCF × LCM = product of two numbers.",
      "a² − b² = (a−b)(a+b). Use it for square-root simplification.",
      "Learn squares to 25 and cubes to 12 for faster estimation.",
      "Compare fractions by cross multiplication."
    ]
  },

  {
    id: "maths-mensuration",
    track: "both",
    subject: "Maths",
    mustSprint: true,
    title: "Mensuration, mean & easy DI",
    subtitle: "Formula recall + one careful look at units = direct marks.",
    read: 9,
    intro: "Mensuration questions rarely hide the formula — they test whether you remember it and whether you convert units. Learn the formulas below, do one example per shape, and do not spend time on proofs while practising.",
    sections: [
      {
        h: "1 · 2D shapes",
        body: `<table>
<thead><tr><th>Shape</th><th>Area</th><th>Perimeter</th></tr></thead>
<tbody>
<tr><td>Rectangle (l × b)</td><td>l × b</td><td>2(l + b)</td></tr>
<tr><td>Square (side a)</td><td>a²</td><td>4a</td></tr>
<tr><td>Triangle (base b, height h)</td><td>½ × b × h</td><td>Sum of sides</td></tr>
<tr><td>Right triangle</td><td>½ × base × height</td><td>Use Pythagoras: h² = a² + b²</td></tr>
<tr><td>Circle (radius r)</td><td>πr²</td><td>Circumference = 2πr</td></tr>
<tr><td>Parallelogram</td><td>base × height</td><td>2(a + b)</td></tr>
<tr><td>Rhombus (diagonals d₁, d₂)</td><td>½ × d₁ × d₂</td><td>4 × side</td></tr>
<tr><td>Trapezium</td><td>½ × (sum of parallel sides) × height</td><td>Sum of four sides</td></tr>
</tbody>
</table>
<div class="example"><strong>Example 1.</strong> Rectangle 12 cm × 8 cm → area = <strong>96 cm²</strong>, perimeter = <strong>40 cm</strong>.<br>
<strong>Example 2.</strong> Circle radius 7 cm → area = 22/7 × 7 × 7 = <strong>154 cm²</strong>; circumference = 2 × 22/7 × 7 = <strong>44 cm</strong>.<br>
<strong>Example 3.</strong> Triangle base 10 cm, height 6 cm → area = ½ × 10 × 6 = <strong>30 cm²</strong>.</div>
<p><strong>Heron's formula</strong> (if all three sides are given): s = (a+b+c)/2; area = √[s(s−a)(s−b)(s−c)].</p>`
      },
      {
        h: "2 · 3D shapes — volume and surface area",
        body: `<table>
<thead><tr><th>Solid</th><th>Volume</th><th>Surface area</th></tr></thead>
<tbody>
<tr><td>Cube side a</td><td>a³</td><td>Total SA = 6a²</td></tr>
<tr><td>Cuboid l×b×h</td><td>l b h</td><td>Total SA = 2(lb + bh + hl)</td></tr>
<tr><td>Cylinder radius r, height h</td><td>πr²h</td><td>CSA = 2πrh; TSA = 2πr(r + h)</td></tr>
<tr><td>Cone radius r, height h, slant l</td><td>⅓πr²h</td><td>CSA = πrl; TSA = πr(l + r)</td></tr>
<tr><td>Sphere radius r</td><td>4/3 πr³</td><td>4πr²</td></tr>
<tr><td>Hemisphere radius r</td><td>2/3 πr³</td><td>TSA = 3πr²; CSA = 2πr²</td></tr>
</tbody>
</table>
<div class="formula">Cone slant height: l = √(r² + h²). Volume units are cubic; surface area units are square.</div>
<div class="example"><strong>Example 4.</strong> Cube side 5 cm → volume = <strong>125 cm³</strong>; total surface area = 6 × 25 = <strong>150 cm²</strong>.<br>
<strong>Example 5.</strong> Cylinder r = 7 cm, h = 10 cm → volume = 22/7 × 49 × 10 = <strong>1540 cm³</strong>; CSA = 2 × 22/7 × 7 × 10 = <strong>440 cm²</strong>; TSA = 440 + 2 × 154 = <strong>748 cm²</strong>.<br>
<strong>Example 6.</strong> Cone r = 3 cm, h = 4 cm → l = √(9 + 16) = 5 cm; volume = ⅓ × π × 9 × 4 = 12π ≈ <strong>37.7 cm³</strong>; CSA = π × 3 × 5 = 15π ≈ <strong>47.1 cm²</strong>.<br>
<strong>Example 7.</strong> Sphere r = 7 cm → volume = 4/3 × 22/7 × 343 = <strong>1437.33 cm³</strong>; surface area = 4 × 22/7 × 49 = <strong>616 cm²</strong>.</div>
<div class="trap"><strong>Unit conversions:</strong> 1 m = 100 cm; 1 m² = 10,000 cm²; 1 m³ = 10,00,000 cm³; 1 litre = 1000 cm³. Convert BEFORE applying the formula. Radius vs diameter: if diameter is 14, r = 7.</div>`
      },
      {
        h: "3 · Mean, median and mode",
        body: `<div class="formula">Mean = Sum of values / Number of values<br>Median = middle value after sorting (or average of two middle values)<br>Mode = value that appears most often</div>
<div class="example"><strong>Example 8.</strong> Values: 4, 6, 8, 10, 12. Mean = 40/5 = <strong>8</strong>; median = <strong>8</strong>; there is no repeated value, so no mode.<br>
<strong>Example 9.</strong> Values: 2, 3, 3, 5, 7, 9. Mean = 29/6 ≈ <strong>4.83</strong>; median = (3+5)/2 = <strong>4</strong>; mode = <strong>3</strong>.</div>
<p>If a value is wrongly recorded, use: correct mean = old mean + (correct value − wrong value)/n.</p>`
      },
      {
        h: "4 · Data interpretation without fear",
        body: `<ul>
<li><strong>Table:</strong> read row and column headings first. Look for "total", "percentage of total", "ratio".</li>
<li><strong>Bar chart:</strong> compare lengths; the tallest bar is the maximum. Check the scale.</li>
<li><strong>Pie chart:</strong> the whole circle = 360° = 100%. A sector of 90° = 25%; 72° = 20%; 36° = 10%.</li>
<li><strong>Line graph:</strong> rising slope = increase; steepest slope = fastest increase.</li>
</ul>
<div class="example"><strong>Example 10.</strong> A pie chart shows 360° = ₹72,000. What does a 90° sector represent?<br>
90/360 × 72,000 = ¼ × 72,000 = <strong>₹18,000</strong>.</div>
<div class="callout"><strong>Sprint strategy:</strong> In the exam, attempt only the direct formula question or the single-step DI question. A five-question DI set with percentages and ratios can eat 8 minutes — leave it for Pass 2 or skip.</div>`
      }
    ],
    takeaways: [
      "Rectangle: lb, 2(l+b). Circle: πr², 2πr. Triangle: ½bh.",
      "Cube: a³, 6a². Cuboid: lbh, 2(lb+bh+hl).",
      "Cylinder: πr²h, CSA 2πrh, TSA 2πr(r+h).",
      "Cone: ⅓πr²h, CSA πrl, l = √(r²+h²). Sphere: 4/3πr³, 4πr².",
      "1 litre = 1000 cm³; 1 m² = 10,000 cm²; 1 m³ = 10,00,000 cm³.",
      "Mean = sum/count; median = middle after sorting; mode = most frequent.",
      "Pie: 90° = 25%, 72° = 20%, 36° = 10%. Whole = 360°."
    ]
  },

  {
    id: "maths-full-extra",
    track: "full",
    subject: "Maths",
    mustSprint: false,
    title: "Full Prep: algebra, geometry, trigonometry & probability",
    subtitle: "The extra chapters to master in Full Prep — with the formulas you will reuse.",
    read: 11,
    intro: "This lesson maps the extra chapters that appear in NTPC Maths but are easy to skip when time is short. Learn each one slowly in Full Prep Phase 1–2 — no cramming.",
    sections: [
      {
        h: "1 · Algebra",
        body: `<p><strong>Linear equation:</strong> isolate the variable. Example: 3x + 5 = 20 → 3x = 15 → x = 5.</p>
<p><strong>Quadratic equation:</strong> ax² + bx + c = 0. Roots:</p>
<div class="formula">x = [−b ± √(b² − 4ac)] / 2a &nbsp;·&nbsp; Sum of roots = −b/a &nbsp;·&nbsp; Product = c/a</div>
<p><strong>Identities:</strong> (a+b)², (a−b)², a²−b² as in the Number System lesson; plus a³ + b³ = (a+b)(a²−ab+b²), a³ − b³ = (a−b)(a²+ab+b²).</p>
<div class="example"><strong>Example 1.</strong> Solve x² − 5x + 6 = 0. Factor: (x−2)(x−3) = 0 → <strong>x = 2 or 3</strong>.<br>
<strong>Example 2.</strong> If x + 1/x = 3, find x² + 1/x². Square both sides: x² + 2 + 1/x² = 9 → <strong>7</strong>.</div>`
      },
      {
        h: "2 · Geometry",
        body: `<ul>
<li>Angles on a straight line add to 180°; around a point 360°. Vertically opposite angles are equal.</li>
<li>Parallel lines: corresponding angles equal; alternate interior angles equal; co-interior angles add to 180°.</li>
<li>Triangle angle sum = 180°. Exterior angle = sum of two opposite interior angles.</li>
<li>Pythagoras: in a right triangle, hypotenuse² = base² + height². Common triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25.</li>
<li>Sum of interior angles of an n-sided polygon = (n−2) × 180°; each exterior angle of a regular polygon = 360°/n.</li>
<li>Circle: angle at the centre = 2 × angle at the circumference on the same arc; angle in a semicircle = 90°; tangent is perpendicular to the radius at the point of contact.</li>
</ul>
<div class="example"><strong>Example 3.</strong> A regular hexagon (n = 6): interior sum = 4 × 180° = 720°; each interior angle = 120°; each exterior angle = 60°.<br>
<strong>Example 4.</strong> A triangle has angles in ratio 2 : 3 : 4. Sum = 9 parts = 180° → one part = 20° → angles <strong>40°, 60°, 80°</strong>.</div>`
      },
      {
        h: "3 · Trigonometry",
        body: `<table>
<thead><tr><th>θ</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr></thead>
<tbody>
<tr><td>sin θ</td><td>0</td><td>1/2</td><td>1/√2</td><td>√3/2</td><td>1</td></tr>
<tr><td>cos θ</td><td>1</td><td>√3/2</td><td>1/√2</td><td>1/2</td><td>0</td></tr>
<tr><td>tan θ</td><td>0</td><td>1/√3</td><td>1</td><td>√3</td><td>not defined</td></tr>
</tbody>
</table>
<div class="formula">sin²θ + cos²θ = 1 &nbsp;·&nbsp; 1 + tan²θ = sec²θ &nbsp;·&nbsp; 1 + cot²θ = cosec²θ<br>sin(90° − θ) = cos θ; tan(90° − θ) = cot θ</div>
<p><strong>Heights and distances:</strong> angle of elevation is measured upward from the horizontal; angle of depression is measured downward. For a tower of height h and angle of elevation θ, distance from the foot = h/tan θ.</p>
<div class="example"><strong>Example 5.</strong> A tower is 30 m high. The angle of elevation of its top from a point on the ground is 30°. Find the distance from the foot.<br>
tan 30° = height/distance → 1/√3 = 30/d → d = 30√3 ≈ <strong>51.96 m</strong>.</div>`
      },
      {
        h: "4 · Probability, permutation & combination basics",
        body: `<div class="formula">Probability = favourable outcomes / total outcomes (0 ≤ P ≤ 1)<br>nPr = n!/(n−r)! &nbsp;·&nbsp; nCr = n!/[r!(n−r)!]</div>
<div class="example"><strong>Example 6.</strong> One die is thrown. Probability of an even number = 3/6 = <strong>1/2</strong>.<br>
<strong>Example 7.</strong> Two coins are tossed. Probability of exactly one head = 2/4 = <strong>1/2</strong> (HT, TH).<br>
<strong>Example 8.</strong> From 5 people, number of ways to choose 2 = 5C2 = 10; number of ways to arrange 2 of them = 5P2 = 20.</div>`
      },
      {
        h: "5 · Mixture & alligation and advanced DI",
        body: `<p><strong>Alligation:</strong> to mix two solutions of concentrations p% and q% to get a mean concentration m%, the ratio of quantities is:</p>
<div class="formula">Quantity of cheaper : Quantity of dearer = (q − m) : (m − p)</div>
<div class="example"><strong>Example 9.</strong> Mix 20% and 50% solutions to get 30%. Ratio = (50 − 30) : (30 − 20) = 20 : 10 = <strong>2 : 1</strong>.</div>
<p><strong>Advanced DI:</strong> practise reading tables with percentages, ratios and "difference between two years" questions under a timer. Learn to approximate: if the question asks "approximately what percent", round numbers before dividing.</p>
<div class="callout"><strong>How to study this lesson in Full Prep:</strong> one chapter per week, 30–40 solved examples per chapter, then topic-wise PYQs. Do not read this lesson once and assume you know it — Maths is built by solving on paper.</div>`
      }
    ],
    takeaways: [
      "Quadratic formula: x = [−b ± √(b²−4ac)]/2a. Sum of roots = −b/a, product = c/a.",
      "Triangle angles sum 180°; polygon interior sum (n−2)×180°; exterior 360°/n.",
      "sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1. sin²θ + cos²θ = 1.",
      "Probability = favourable/total. nCr for selection, nPr for arrangement.",
      "Alligation ratio = (q − m) : (m − p).",
      "Full Prep: one chapter per week + 30–40 questions + PYQs. Do not just read."
    ]
  }
,

  {
    id: "maths-decimals-fractions",
    track: "full",
    subject: "Maths",
    mustSprint: false,
    title: "Decimals & fractions from zero",
    subtitle: "Place value, decimal operations, fraction types and comparison — the base of every calculation.",
    read: 11,
    intro: "Decimals and fractions are two ways of writing the same idea: parts of a whole. A decimal uses place value (0.5 means five tenths); a fraction uses a numerator and denominator (1/2 means one part out of two equal parts). If you can line up decimal points, convert between decimals and fractions, and compare fractions correctly, chapters like percentage, profit & loss, ratio, interest and mensuration become much easier. Work through every example with a pen — do not just read.",
    sections: [
      {
        h: "1 · Decimal place value",
        body: `<p>A decimal point separates the whole part from the fractional part. Each place to the right of the point is one-tenth of the place before it:</p>
<table>
<thead><tr><th>Place</th><th>Thousands</th><th>Hundreds</th><th>Tens</th><th>Ones</th><th>.</th><th>Tenths</th><th>Hundredths</th><th>Thousandths</th></tr></thead>
<tbody><tr><td>Value</td><td>1000</td><td>100</td><td>10</td><td>1</td><td>.</td><td>1/10 = 0.1</td><td>1/100 = 0.01</td><td>1/1000 = 0.001</td></tr></tbody>
</table>
<p>So <strong>47.285</strong> means 40 + 7 + 2/10 + 8/100 + 5/1000. The digit 2 is in the tenths place, 8 in the hundredths place, and 5 in the thousandths place.</p>
<p><strong>Annexing zeros:</strong> adding a zero at the end of a decimal does not change its value: 0.5 = 0.50 = 0.500. This is useful when comparing or subtracting.</p>
<p><strong>Comparing decimals:</strong> write both numbers with the same number of decimal places (or line up the decimal points) and compare from left to right, just like whole numbers.</p>
<div class="example"><strong>Example 1.</strong> Compare 0.7 and 0.65.<br>
Write 0.7 as 0.70. Compare tenths: 7 &gt; 6, so <strong>0.7 &gt; 0.65</strong>.<br>
<strong>Example 2.</strong> Arrange in increasing order: 0.5, 0.05, 0.55, 0.505.<br>
Write with three decimal places: 0.500, 0.050, 0.550, 0.505.<br>
Smallest is 0.050 → 0.05; then 0.500 → 0.5; then 0.505; largest 0.550 → 0.55.<br>
Answer: <strong>0.05 &lt; 0.5 &lt; 0.505 &lt; 0.55</strong>.</div>
<div class="trap"><strong>Trap:</strong> 0.7 is <em>not</em> smaller than 0.65 just because 65 looks bigger. A longer decimal is not automatically larger; 0.65 has only 65 hundredths, while 0.7 is 70 hundredths.</div>`
      },
      {
        h: "2 · Converting between decimals and fractions",
        body: `<p><strong>Decimal → fraction:</strong> count the digits after the decimal point. If there are 1, 2, 3 digits, put 10, 100, 1000 in the denominator, then simplify.</p>
<div class="example"><strong>Example 3.</strong> 0.7 = 7/10.<br>
<strong>Example 4.</strong> 0.125 = 125/1000. Divide numerator and denominator by 125 → <strong>1/8</strong>.<br>
<strong>Example 5.</strong> 2.75 = 275/100 = 11/4 = 2¾.</div>
<p><strong>Fraction → decimal:</strong> divide the numerator by the denominator. Many exam fractions give terminating decimals; some repeat.</p>
<table>
<thead><tr><th>Fraction</th><th>Decimal</th><th>Fraction</th><th>Decimal</th></tr></thead>
<tbody>
<tr><td>1/2</td><td>0.5</td><td>1/3</td><td>0.333… = 0.3̄</td></tr>
<tr><td>1/4</td><td>0.25</td><td>2/3</td><td>0.666… = 0.6̄</td></tr>
<tr><td>3/4</td><td>0.75</td><td>1/6</td><td>0.1666… = 0.16̄</td></tr>
<tr><td>1/5</td><td>0.2</td><td>1/7</td><td>0.142857142857…</td></tr>
<tr><td>1/8</td><td>0.125</td><td>1/9</td><td>0.111… = 0.1̄</td></tr>
<tr><td>3/8</td><td>0.375</td><td>1/11</td><td>0.0909… = 0.09̄</td></tr>
</tbody>
</table>
<div class="example"><strong>Example 6.</strong> Write 7/20 as a decimal.<br>
Multiply numerator and denominator by 5: 7/20 = 35/100 = <strong>0.35</strong>.<br>
<strong>Example 7.</strong> Write 5/6 as a decimal.<br>
5 ÷ 6 = 0.8333… (the 3 repeats).<br>
<strong>Example 8.</strong> Which is greater: 3/8 or 0.4?<br>
3/8 = 0.375; 0.375 &lt; 0.400 → <strong>0.4 is greater</strong>.</div>`
      },
      {
        h: "3 · Decimal arithmetic without mistakes",
        body: `<p><strong>Addition and subtraction:</strong> line up the decimal points, fill missing places with zeros, then add or subtract normally.</p>
<p><strong>Multiplication:</strong> ignore the decimal points and multiply as whole numbers. Count the total digits after the decimal point in both numbers; put the decimal point that many places from the right in the answer.</p>
<p><strong>Division:</strong> make the divisor a whole number by shifting the decimal point the same number of places in both the divisor and the dividend, then divide.</p>
<p><strong>Multiply/divide by 10, 100, 1000:</strong> move the decimal point right for multiplication, left for division. For ×10 move 1 place, ×100 move 2 places, ×1000 move 3 places. Divide by 1000? Move 3 places left: 4.5 ÷ 1000 = 0.0045.</p>
<div class="example"><strong>Example 9.</strong> 14.6 + 7.85 = ?<br>
Write 14.60 + 7.85. Add: 14.60 + 7.85 = <strong>22.45</strong>.<br>
<strong>Example 10.</strong> 20.5 − 8.75 = ?<br>
20.50 − 8.75 = <strong>11.75</strong>.<br>
<strong>Example 11.</strong> 0.25 × 0.4 = ?<br>
25 × 4 = 100. There are 2 + 1 = 3 decimal places in the question → 0.100 = <strong>0.1</strong>.<br>
<strong>Example 12.</strong> 7.2 ÷ 0.08 = ?<br>
Shift 2 places: 720 ÷ 8 = <strong>90</strong>.<br>
<strong>Example 13 (BODMAS).</strong> 4.5 + 3.2 × 0.5.<br>
Multiplication first: 3.2 × 0.5 = 1.6. Then 4.5 + 1.6 = <strong>6.1</strong>.</div>
<div class="trap"><strong>Trap:</strong> 0.5 × 0.2 = 0.1, not 1.0 (1 decimal place + 1 decimal place = 2 decimal places: 10/100 = 0.1). And 3.6 ÷ 0.4 = 36 ÷ 4 = 9, not 0.9. Shifting the decimal in the divisor is the step most students skip.</div>`
      },
      {
        h: "4 · Fractions: meaning, types and equivalence",
        body: `<p>A fraction <code>a/b</code> has numerator <em>a</em> (parts taken) and denominator <em>b</em> (equal parts in the whole). The denominator can never be zero.</p>
<ul>
<li><strong>Proper fraction:</strong> numerator &lt; denominator (3/5). Value less than 1.</li>
<li><strong>Improper fraction:</strong> numerator ≥ denominator (7/4). Value 1 or more.</li>
<li><strong>Mixed number:</strong> whole number + proper fraction (1¾). Convert to improper: multiply whole × denominator + numerator → 1¾ = (4+3)/4 = 7/4.</li>
<li><strong>Equivalent fractions:</strong> multiply or divide numerator and denominator by the same non-zero number (2/3 = 4/6 = 6/9).</li>
<li><strong>Simplest form:</strong> divide numerator and denominator by their HCF.</li>
</ul>
<div class="example"><strong>Example 14.</strong> Simplify 42/56.<br>
HCF of 42 and 56 is 14. 42 ÷ 14 = 3; 56 ÷ 14 = 4 → <strong>3/4</strong>.<br>
<strong>Example 15.</strong> Convert 3⅖ to an improper fraction: (3 × 5 + 2)/5 = <strong>17/5</strong>.<br>
Convert 19/6 to a mixed number: 19 ÷ 6 = 3 remainder 1 → <strong>3⅙</strong>.</div>
<p><strong>Comparing fractions:</strong> if denominators are the same, the larger numerator gives the larger fraction. If denominators are different, either make them equal (LCM) or cross-multiply: compare <code>a/b</code> and <code>c/d</code> by comparing <strong>a × d</strong> with <strong>b × c</strong>.</p>
<div class="example"><strong>Example 16.</strong> Compare 3/5 and 5/8.<br>
Cross-multiply: 3 × 8 = 24; 5 × 5 = 25. Since 24 &lt; 25, <strong>3/5 &lt; 5/8</strong>.<br>
<strong>Example 17.</strong> Arrange 2/3, 3/4, 5/6, 7/12 in increasing order.<br>
LCM of denominators 3, 4, 6, 12 is 12. Convert: 8/12, 9/12, 10/12, 7/12.<br>
Order: 7/12 &lt; 8/12 &lt; 9/12 &lt; 10/12 → <strong>7/12 &lt; 2/3 &lt; 3/4 &lt; 5/6</strong>.</div>`
      },
      {
        h: "5 · Fraction operations step by step",
        body: `<p><strong>Addition and subtraction:</strong> find the LCM of the denominators, convert each fraction to that denominator, then add or subtract numerators. Convert mixed numbers to improper fractions first.</p>
<p><strong>Multiplication:</strong> multiply numerators together and denominators together. Cancel common factors before multiplying to keep numbers small.</p>
<p><strong>Division:</strong> divide by a fraction = multiply by its reciprocal (flip the second fraction).</p>
<div class="example"><strong>Example 18.</strong> 2/3 + 1/4.<br>
LCM of 3 and 4 is 12. 2/3 = 8/12; 1/4 = 3/12. Sum = 8/12 + 3/12 = <strong>11/12</strong>.<br>
<strong>Example 19.</strong> 5/6 − 3/8.<br>
LCM of 6 and 8 is 24. 5/6 = 20/24; 3/8 = 9/24. Difference = <strong>11/24</strong>.<br>
<strong>Example 20.</strong> 3/4 × 8/9.<br>
(3 × 8)/(4 × 9) = 24/36 = 2/3. Or cancel: 3 with 9 → 1/3; 8 with 4 → 2/1; multiply → <strong>2/3</strong>.<br>
<strong>Example 21.</strong> 2/5 ÷ 4/15.<br>
2/5 × 15/4 = (2 × 15)/(5 × 4) = 30/20 = <strong>3/2 = 1½</strong>.<br>
<strong>Example 22.</strong> 2½ + 1⅔.<br>
5/2 + 5/3; LCM 6 → 15/6 + 10/6 = 25/6 = <strong>4⅙</strong>.</div>
<div class="callout"><strong>Rule to remember:</strong> dividing by a fraction smaller than 1 makes the answer <em>larger</em> (2/5 ÷ 4/15 = 1.5 &gt; 0.4). Multiplying by a fraction smaller than 1 makes the answer <em>smaller</em>. This helps you check whether your answer is reasonable.</div>`
      },
      {
        h: "6 · Mixed forms, estimation and exam traps",
        body: `<p>In an exam question, the same quantity may be given as a fraction in one line and a decimal in the next. Convert everything to one form before comparing or calculating. Usually decimals are easiest for addition, subtraction and money; fractions are faster for multiplication, division and percentages.</p>
<div class="example"><strong>Example 23.</strong> Which is largest: 3/5, 0.65, 7/10, 0.6?<br>
Convert to decimals: 3/5 = 0.6; 0.65; 7/10 = 0.7; 0.6. Largest = <strong>7/10 (0.7)</strong>.<br>
<strong>Example 24.</strong> A shop gives 1/4 off a ₹1,200 shirt. What do you pay?<br>
Discount = 1/4 × 1200 = 300; pay = 1200 − 300 = <strong>₹900</strong>. (Or pay 3/4 × 1200 = 900.)</div>
<div class="trap"><strong>Trap list:</strong> (1) <strong>0.5% is not 0.5</strong> — 0.5% = 0.5/100 = 0.005. (2) <strong>1/2% = 0.5% = 0.005</strong>, not 50%. (3) Cross-multiplication only compares fractions; do not add by cross-multiplying. (4) When subtracting decimals, align the points, not the last digits. (5) In 1/2 + 1/3, the answer is 5/6, not 2/5. (6) A mixed number like 2½ means 2 + 1/2, not 2 × 1/2.</div>`
      },
      {
        h: "7 · A repeatable method for word problems",
        body: `<ol>
<li><strong>Read and identify the quantities:</strong> what is the whole, what part is taken, or what operation is described?</li>
<li><strong>Convert to one form:</strong> decimals for money/length/weight addition; fractions for "part of a whole" multiplication.</li>
<li><strong>Estimate first:</strong> is the answer more or less than the original? If a fraction less than 1 is taken, the remaining part is smaller.</li>
<li><strong>Calculate carefully</strong> with the decimal point or LCM written down.</li>
<li><strong>Check units and reasonableness:</strong> pieces, rupees, kg, metres, remaining quantity.</li>
</ol>
<div class="example"><strong>Example 25.</strong> A 2.4 m ribbon is cut into pieces of 0.15 m each. How many pieces are made?<br>
Number = 2.4 ÷ 0.15. Shift 2 places: 240 ÷ 15 = <strong>16 pieces</strong>.<br>
<strong>Example 26.</strong> Ravi spent 3/8 of ₹4,800 on books. How much money is left?<br>
Spent = 3/8 × 4800 = 3 × 600 = ₹1,800. Left = 4800 − 1800 = <strong>₹3,000</strong>.<br>
<strong>Example 27.</strong> A tank is 2/5 full. After adding 12 litres it becomes 3/4 full. What is the capacity of the tank?<br>
Difference = 3/4 − 2/5 = 15/20 − 8/20 = 7/20. So 7/20 of capacity = 12 litres.<br>
Capacity = 12 × 20/7 = 240/7 ≈ 34.29 litres. (Check: 7/20 = 0.35; 12 ÷ 0.35 ≈ 34.29.)</div>`
      }
    ],
    takeaways: [
      "Decimal places: tenths 0.1, hundredths 0.01, thousandths 0.001. Add trailing zeros to compare.",
      "Decimal → fraction: count decimal places and put 10/100/1000; simplify. Fraction → decimal: divide numerator by denominator.",
      "Add/subtract decimals: align decimal points. Multiply: count total decimal places. Divide: shift decimal in divisor and dividend.",
      "Proper < 1, improper ≥ 1, mixed = whole + fraction. Improper = (whole × denominator + numerator)/denominator.",
      "Compare fractions by cross-multiplication: a/b vs c/d → compare ad with bc.",
      "Add/subtract fractions using LCM; multiply numerators and denominators; divide by flipping the second fraction.",
      "Common values: 1/8 = 0.125, 3/8 = 0.375, 1/3 = 0.333…, 2/3 = 0.666…, 1/7 = 0.142857…",
      "0.5% = 0.005, not 0.5; dividing by a fraction below 1 increases the value."
    ]
  },

  {
    id: "maths-algebra",
    track: "full",
    subject: "Maths",
    mustSprint: false,
    title: "Elementary algebra from zero",
    subtitle: "Variables, expressions, identities, linear equations, word problems and quadratic basics.",
    read: 12,
    intro: "Algebra simply uses letters for unknown numbers so that we can write a rule once and apply it to many numbers. You already do algebra mentally when you say \"the number plus 5 is 12\". This chapter turns that instinct into a reliable method: form expressions, simplify them, solve equations step by step, and translate word problems into equations. Everything is explained from the meaning of a variable, so no previous algebra is assumed.",
    sections: [
      {
        h: "1 · Why letters appear in maths",
        body: `<p>A <strong>constant</strong> is a fixed number (7, −3, 2.5). A <strong>variable</strong> is a letter that stands for a number we do not yet know or that can change (x, y, a, n). An <strong>algebraic expression</strong> is a combination of variables, constants and operations — for example <code>3x + 5</code>, <code>2a − 3b</code>, <code>x/4</code>.</p>
<p>In <strong>3x + 5</strong>: 3 is the <strong>coefficient</strong> of x (3 copies of x), x is the variable, 5 is a constant. The expression has two <strong>terms</strong>: 3x and 5. Terms with the same variable part are <strong>like terms</strong>: 5x and −2x are like terms; 5x and 5y are not.</p>
<p>An <strong>equation</strong> says two expressions are equal (<code>3x + 5 = 20</code>). An <strong>identity</strong> is true for every value of the variable (<code>x + x = 2x</code>; <code>(x+1)² = x² + 2x + 1</code>).</p>
<p><strong>Writing expressions from words:</strong></p>
<ul>
<li>"five more than a number" → x + 5</li>
<li>"twice a number, decreased by 3" → 2x − 3</li>
<li>"one-third of a number" → x/3</li>
<li>"a number multiplied by itself" → x × x = x²</li>
<li>"consecutive integers" → x, x+1, x+2 (or three consecutive even integers: x, x+2, x+4)</li>
</ul>
<div class="example"><strong>Example 1.</strong> Evaluate 3x + 2 when x = 4.<br>
Substitute x = 4: 3 × 4 + 2 = 12 + 2 = <strong>14</strong>.<br>
<strong>Example 2.</strong> Evaluate 2a − 3b when a = 5 and b = 2.<br>
2 × 5 − 3 × 2 = 10 − 6 = <strong>4</strong>.<br>
<strong>Example 3.</strong> Evaluate 4x² − 2x + 1 when x = 3.<br>
4 × 3² − 2 × 3 + 1 = 4 × 9 − 6 + 1 = 36 − 6 + 1 = <strong>31</strong>. (Square first; then multiply.)</div>`
      },
      {
        h: "2 · Simplifying expressions",
        body: `<p><strong>Collect like terms:</strong> add or subtract only the coefficients of terms with the same variable part.</p>
<p><strong>Distributive law:</strong> <code>a(b + c) = ab + ac</code> and <code>a(b − c) = ab − ac</code>. Every term inside the bracket is multiplied by the number outside.</p>
<div class="example"><strong>Example 4.</strong> Simplify 5x + 3x − 2.<br>
5x + 3x = 8x, so the answer is <strong>8x − 2</strong>.<br>
<strong>Example 5.</strong> Simplify 3(2x − 4) + 5x.<br>
3 × 2x = 6x; 3 × (−4) = −12 → 6x − 12 + 5x = <strong>11x − 12</strong>.<br>
<strong>Example 6.</strong> Simplify 2(x + 3) − (x − 5).<br>
2(x + 3) = 2x + 6. The minus sign outside the bracket changes both signs inside: −(x − 5) = −x + 5.<br>
So 2x + 6 − x + 5 = <strong>x + 11</strong>.<br>
<strong>Example 7.</strong> Simplify (2x)(3x²).<br>
Multiply coefficients 2 × 3 = 6; multiply powers x × x² = x³ → <strong>6x³</strong>.<br>
<strong>Example 8.</strong> Multiply (x + 2)(x + 3).<br>
Use each term of the first bracket with each term of the second: x·x + x·3 + 2·x + 2·3 = x² + 3x + 2x + 6 = <strong>x² + 5x + 6</strong>.</div>
<div class="trap"><strong>Sign trap:</strong> a minus sign before a bracket applies to every term inside: <code>−(x − 5) = −x + 5</code>, not −x − 5. And <code>x + x = 2x</code>, but <code>x · x = x²</code> — addition and multiplication are not the same. Also <code>2x + 3</code> cannot be simplified to 5x.</div>`
      },
      {
        h: "3 · Algebraic identities (useful shortcuts)",
        body: `<p>An identity is an equation true for all values of the variables. Learn these five and you can square numbers and factorise quickly:</p>
<div class="formula">(a + b)² = a² + 2ab + b²<br>(a − b)² = a² − 2ab + b²<br>(a + b)(a − b) = a² − b²<br>(x + a)(x + b) = x² + (a + b)x + ab<br>(a + b)³ = a³ + 3a²b + 3ab² + b³</div>
<div class="example"><strong>Example 9.</strong> Find 101² using an identity.<br>
101² = (100 + 1)² = 100² + 2 × 100 × 1 + 1² = 10000 + 200 + 1 = <strong>10,201</strong>.<br>
<strong>Example 10.</strong> Find 99².<br>
(100 − 1)² = 10000 − 200 + 1 = <strong>9,801</strong>.<br>
<strong>Example 11.</strong> Find 103 × 97.<br>
(100 + 3)(100 − 3) = 100² − 3² = 10000 − 9 = <strong>9,991</strong>.<br>
<strong>Example 12.</strong> Find 52 × 48.<br>
(50 + 2)(50 − 2) = 50² − 2² = 2500 − 4 = <strong>2,496</strong>.</div>
<p><strong>Factorisation:</strong> the reverse of expansion. Always check for a common factor first; then test identities.</p>
<div class="example"><strong>Example 13.</strong> Factorise 6x² + 9x.<br>
Common factor 3x: 3x(2x + 3).<br>
<strong>Example 14.</strong> Factorise x² − 25.<br>
Difference of squares: x² − 5² = <strong>(x + 5)(x − 5)</strong>.<br>
<strong>Example 15.</strong> Factorise x² + 7x + 12.<br>
Find two numbers whose product is 12 and sum is 7: 3 and 4. So x² + 7x + 12 = <strong>(x + 3)(x + 4)</strong>.<br>
<strong>Example 16.</strong> Factorise x² − 5x + 6.<br>
Product +6, sum −5 → numbers −2 and −3 → <strong>(x − 2)(x − 3)</strong>.</div>`
      },
      {
        h: "4 · Linear equations in one variable",
        body: `<p>An equation is like a balance: whatever you do to the left side, do to the right side. Goal: isolate the variable (get x alone on one side).</p>
<ol>
<li>Remove brackets using the distributive law.</li>
<li>Clear fractions by multiplying every term by the LCM of denominators.</li>
<li>Collect all variable terms on one side and constants on the other (move a term across the equals sign and change its sign).</li>
<li>Combine like terms.</li>
<li>Divide by the coefficient of the variable.</li>
<li>Check the answer by substituting it back into the original equation.</li>
</ol>
<div class="example"><strong>Example 17.</strong> Solve 3x + 5 = 20.<br>
3x = 20 − 5 = 15 → x = 15/3 = <strong>5</strong>. Check: 3(5) + 5 = 20 ✓.<br>
<strong>Example 18.</strong> Solve 5(x − 2) = 2x + 8.<br>
5x − 10 = 2x + 8 → 5x − 2x = 8 + 10 → 3x = 18 → <strong>x = 6</strong>. Check: 5(4) = 20; 2(6)+8 = 20 ✓.<br>
<strong>Example 19.</strong> Solve x/2 + x/3 = 10.<br>
LCM of 2 and 3 is 6. Multiply every term by 6: 3x + 2x = 60 → 5x = 60 → <strong>x = 12</strong>.<br>
<strong>Example 20.</strong> Solve (2x − 3)/4 = 5.<br>
Multiply both sides by 4: 2x − 3 = 20 → 2x = 23 → <strong>x = 11.5</strong>.<br>
<strong>Example 21.</strong> Solve 4(2x − 1) − 3(x − 2) = 2(x + 5).<br>
Left: 8x − 4 − 3x + 6 = 5x + 2. Right: 2x + 10.<br>
5x + 2 = 2x + 10 → 3x = 8 → <strong>x = 8/3</strong>.</div>
<div class="trap"><strong>Trap:</strong> when a fraction is equal to a number, multiply the whole other side by the denominator. And when moving a term across the equals sign, change its sign: x + 7 = 12 becomes x = 12 − 7, not 12 + 7.</div>`
      },
      {
        h: "5 · Word problems turned into equations",
        body: `<p><strong>Method:</strong> (1) Read the problem twice. (2) Choose a variable for the unknown quantity the question asks for. (3) Write every other quantity in terms of that variable. (4) Translate the condition into an equation. (5) Solve and check against the story and units.</p>
<div class="example"><strong>Example 22.</strong> The sum of a number and five times the same number is 48. Find the number.<br>
Let the number be x. x + 5x = 48 → 6x = 48 → <strong>x = 8</strong>.<br>
<strong>Example 23.</strong> The sum of three consecutive even numbers is 54. Find them.<br>
Let them be x, x + 2, x + 4.<br>
x + x + 2 + x + 4 = 54 → 3x + 6 = 54 → 3x = 48 → x = 16.<br>
Numbers: <strong>16, 18, 20</strong>. Check: 16 + 18 + 20 = 54 ✓.<br>
<strong>Example 24.</strong> A father is 3 times as old as his son. After 10 years, he will be twice as old as his son. Find their present ages.<br>
Let son = x, father = 3x. After 10 years: father 3x + 10, son x + 10.<br>
3x + 10 = 2(x + 10) → 3x + 10 = 2x + 20 → x = 10.<br>
Son = <strong>10 years</strong>, father = <strong>30 years</strong>. Check: after 10 years, 40 = 2 × 20 ✓.<br>
<strong>Example 25.</strong> The length of a rectangle is 3 cm more than its breadth. Its perimeter is 46 cm. Find length and breadth.<br>
Let breadth = x, length = x + 3. Perimeter = 2(length + breadth) = 2(x + 3 + x) = 2(2x + 3) = 4x + 6.<br>
4x + 6 = 46 → 4x = 40 → x = 10. Breadth = <strong>10 cm</strong>, length = <strong>13 cm</strong>. Check: 2(10 + 13) = 46 ✓.<br>
<strong>Example 26.</strong> A number is increased by 20% and the result is 360. Find the number.<br>
Let the number be x. x × 1.20 = 360 → x = 360/1.2 = <strong>300</strong>.</div>
<div class="callout"><strong>Word-problem habit:</strong> write "Let … = x" explicitly, and write what every expression represents. Most mistakes come from translating the wrong quantity, not from solving the equation.</div>`
      },
      {
        h: "6 · Two variables and quadratic basics",
        body: `<p><strong>Linear equations in two variables</strong> have the form ax + by = c. A single equation has many solutions; two independent equations can be solved together.</p>
<p><strong>Substitution method:</strong> express one variable from one equation, substitute into the other. <strong>Elimination method:</strong> make coefficients of one variable equal (or opposite), then add or subtract the equations.</p>
<div class="example"><strong>Example 27.</strong> Solve x + y = 10 and x − y = 2.<br>
Add the equations: 2x = 12 → x = 6. Then 6 + y = 10 → y = 4. Answer: <strong>x = 6, y = 4</strong>.<br>
<strong>Example 28.</strong> Solve 2x + 3y = 12 and x − y = 1.<br>
From second: x = y + 1. Substitute: 2(y + 1) + 3y = 12 → 2y + 2 + 3y = 12 → 5y = 10 → y = 2. Then x = 3. Answer: <strong>x = 3, y = 2</strong>.</div>
<p><strong>Quadratic equations</strong> have the form <code>ax² + bx + c = 0</code> (a ≠ 0). A quadratic can have two, one or no real roots. To solve by factorisation, split the middle term; to solve by formula:</p>
<div class="formula">x = [−b ± √(b² − 4ac)] / 2a &nbsp;·&nbsp; Discriminant D = b² − 4ac<br>D &gt; 0: two distinct real roots · D = 0: equal roots · D &lt; 0: no real roots</div>
<div class="example"><strong>Example 29.</strong> Solve x² − 5x + 6 = 0.<br>
Product +6, sum −5 → −2 and −3: (x − 2)(x − 3) = 0 → <strong>x = 2 or x = 3</strong>.<br>
<strong>Example 30.</strong> Solve x² + 5x + 6 = 0.<br>
Product 6, sum +5 → 2 and 3: (x + 2)(x + 3) = 0 → <strong>x = −2 or x = −3</strong>.<br>
<strong>Example 31.</strong> Solve 2x² − 7x + 3 = 0.<br>
Product 2 × 3 = 6; sum −7 → −6 and −1: 2x² − 6x − x + 3 = 2x(x − 3) − 1(x − 3) = (2x − 1)(x − 3) = 0.<br>
So x = <strong>1/2 or 3</strong>.<br>
<strong>Example 32 (formula).</strong> Solve x² − 4x + 1 = 0.<br>
a = 1, b = −4, c = 1; D = 16 − 4 = 12.<br>
x = [4 ± √12]/2 = [4 ± 2√3]/2 = <strong>2 ± √3</strong> (≈ 3.73 or 0.27).</div>`
      },
      {
        h: "7 · Traps and a reliable exam method",
        body: `<ul>
<li><strong>Unlike terms:</strong> 3x + 2y cannot become 5xy. Only like terms combine.</li>
<li><strong>Negative signs:</strong> −2(x − 3) = −2x + 6. Multiply both terms.</li>
<li><strong>Exponents:</strong> x² · x³ = x⁵ (add exponents); (x²)³ = x⁶ (multiply); 2x² means 2 × x², not (2x)².</li>
<li><strong>Equations with fractions:</strong> multiply <em>every</em> term by the LCM, not just the fractions.</li>
<li><strong>Quadratic signs:</strong> (x − 2)(x + 3) = 0 gives x = 2 or x = −3 (set each factor to zero, then change the sign).</li>
<li><strong>Word problems:</strong> check the answer satisfies the original words, not just your equation.</li>
</ul>
<p><strong>Exam method:</strong> for simplification, do brackets → powers → multiplication → collect terms. For equations, isolate x in the same order every time. For word problems, define the variable in words before algebra. In objective papers, you can also substitute the answer options into the equation — especially useful for ages, numbers and quadratic roots — but learn the direct method first.</p>
<div class="example"><strong>Example 33 (option check).</strong> If 3(x − 2) = x + 8, which option works: x = 5, 7, 8, 9?<br>
Direct: 3x − 6 = x + 8 → 2x = 14 → x = 7.<br>
Check x = 7: 3(5) = 15 and 7 + 8 = 15 ✓.</div>`
      }
    ],
    takeaways: [
      "Variable = unknown number; coefficient = number multiplying it; only like terms can be added or subtracted.",
      "Distributive law: a(b ± c) = ab ± ac. A minus before a bracket flips every sign inside.",
      "(a+b)² = a²+2ab+b²; (a−b)² = a²−2ab+b²; a²−b² = (a+b)(a−b).",
      "Linear equation steps: remove brackets → clear fractions by LCM → variables one side, constants other → divide → check.",
      "Word problems: define the variable, write other quantities in terms of it, translate the condition, solve, verify units.",
      "Two equations: add/subtract (elimination) or substitute; solve the pair together.",
      "Quadratic ax²+bx+c=0: factorise or use x = [−b ± √(b²−4ac)]/2a; D tells the nature of roots.",
      "Check answers by substituting back — especially signs, fractions and word-problem conditions."
    ]
  },

  {
    id: "maths-geometry-trig",
    track: "full",
    subject: "Maths",
    mustSprint: false,
    title: "Geometry & trigonometry from zero",
    subtitle: "Angles, triangles, circles, polygons, coordinate basics and right-triangle trigonometry with heights & distances.",
    read: 13,
    intro: "Geometry is the study of shapes, sizes and positions. Trigonometry uses the sides of a right-angled triangle to connect angles with lengths. NTPC questions are usually direct: use an angle property, apply Pythagoras, find a circle's area, or use sin/cos/tan in a height-and-distance figure. This chapter explains every term from the beginning and shows the exact step-by-step method for each question type. Draw a rough diagram for every example — geometry is learned with the hand, not only the eyes.",
    sections: [
      {
        h: "1 · Lines, angles and parallel lines",
        body: `<p><strong>Basic terms:</strong> a <em>point</em> has position only; a <em>line</em> extends endlessly both ways; a <em>ray</em> starts at one point and goes on; a <em>line segment</em> has two endpoints. An <strong>angle</strong> is formed where two rays meet at a vertex. We measure angles in degrees (°); a full turn is 360°.</p>
<table>
<thead><tr><th>Type of angle</th><th>Measure</th></tr></thead>
<tbody>
<tr><td>Acute</td><td>Between 0° and 90°</td></tr>
<tr><td>Right</td><td>Exactly 90°</td></tr>
<tr><td>Obtuse</td><td>Between 90° and 180°</td></tr>
<tr><td>Straight</td><td>Exactly 180°</td></tr>
<tr><td>Reflex</td><td>Between 180° and 360°</td></tr>
</tbody>
</table>
<p><strong>Angle facts:</strong></p>
<ul>
<li><strong>Complementary angles</strong> add up to 90° (complement of 35° = 55°).</li>
<li><strong>Supplementary angles</strong> add up to 180° (supplement of 35° = 145°).</li>
<li><strong>Vertically opposite angles</strong> (formed by two crossing lines) are equal.</li>
<li>Angles on a straight line add to 180°; angles around a point add to 360°.</li>
<li><strong>Parallel lines cut by a transversal:</strong> corresponding angles are equal; alternate interior angles are equal; co-interior (same-side interior) angles add to 180°.</li>
</ul>
<div class="example"><strong>Example 1.</strong> Two supplementary angles are in the ratio 2 : 3. Find them.<br>
Let them be 2x and 3x. 2x + 3x = 180 → 5x = 180 → x = 36.<br>
Angles = <strong>72° and 108°</strong>.<br>
<strong>Example 2.</strong> One angle of a linear pair is 65°. Find the other.<br>
They add to 180° → 180 − 65 = <strong>115°</strong>.<br>
<strong>Example 3.</strong> Two parallel lines are cut by a transversal. One interior angle is 70°. Find its alternate interior angle and its co-interior angle.<br>
Alternate interior = <strong>70°</strong> (equal); co-interior = 180 − 70 = <strong>110°</strong> (supplementary).</div>`
      },
      {
        h: "2 · Triangles and their properties",
        body: `<p>A triangle has three sides and three angles. <strong>By sides:</strong> equilateral (all 3 equal), isosceles (2 equal), scalene (all unequal). <strong>By angles:</strong> acute (all angles &lt; 90°), right (one 90°), obtuse (one &gt; 90°).</p>
<p><strong>Key properties:</strong></p>
<ul>
<li>Sum of angles = 180°.</li>
<li>An <strong>exterior angle</strong> equals the sum of the two opposite interior angles.</li>
<li>Angles opposite equal sides are equal (isosceles: base angles are equal), and sides opposite equal angles are equal.</li>
<li><strong>Triangle inequality:</strong> the sum of any two sides is greater than the third side; the difference of two sides is less than the third side.</li>
<li><strong>Congruence</strong> (exactly same shape and size): SSS, SAS, ASA, AAS, RHS. <strong>Similarity</strong> (same shape, proportional size): AA (or AAA), SSS ratio, SAS ratio. In similar triangles corresponding angles are equal and corresponding sides are in the same ratio.</li>
<li><strong>Pythagoras theorem</strong> (only right-angled triangles): <code>hypotenuse² = base² + height²</code> (c² = a² + b²).</li>
</ul>
<p><strong>Common Pythagorean triples:</strong> 3-4-5, 5-12-13, 6-8-10, 7-24-25, 8-15-17, 9-12-15, 9-40-41, 12-16-20, 20-21-29. Multiples of a triple are also triples.</p>
<p><strong>Area:</strong> <code>Area = ½ × base × height</code>. For a right triangle, the two perpendicular legs can be taken as base and height. <strong>Heron's formula</strong> (when all three sides are known): <code>s = (a+b+c)/2; Area = √[s(s−a)(s−b)(s−c)]</code>.</p>
<div class="example"><strong>Example 4.</strong> The angles of a triangle are 2x, 3x and 4x. Find the largest angle.<br>
2x + 3x + 4x = 180 → 9x = 180 → x = 20.<br>
Angles = 40°, 60°, 80° → largest = <strong>80°</strong>.<br>
<strong>Example 5.</strong> In an isosceles triangle the vertex angle is 40°. Find each base angle.<br>
The two base angles are equal. Sum of base angles = 180 − 40 = 140° → each = <strong>70°</strong>.<br>
<strong>Example 6.</strong> A right triangle has legs 9 cm and 12 cm. Find the hypotenuse.<br>
c² = 9² + 12² = 81 + 144 = 225 → c = √225 = <strong>15 cm</strong>.<br>
<strong>Example 7.</strong> A ladder leans against a wall. Its foot is 6 m from the wall and the ladder is 10 m long. How high does it reach?<br>
height² + 6² = 10² → height² = 100 − 36 = 64 → height = <strong>8 m</strong>.<br>
<strong>Example 8.</strong> Triangles PQR and XYZ are similar. PQ = 3 cm, QR = 4 cm, PR = 5 cm and XY = 6 cm. Find XZ.<br>
Scale factor = 6/3 = 2. Corresponding side XZ = 2 × PR = <strong>10 cm</strong>.</div>`
      },
      {
        h: "3 · Quadrilaterals, circles and polygons",
        body: `<p><strong>Quadrilaterals:</strong> four-sided figures; sum of angles = 360°.</p>
<table>
<thead><tr><th>Shape</th><th>Key properties</th></tr></thead>
<tbody>
<tr><td>Parallelogram</td><td>Opposite sides equal and parallel; opposite angles equal; diagonals bisect each other. Area = base × height.</td></tr>
<tr><td>Rectangle</td><td>Parallelogram with all angles 90°; diagonals equal. Area = length × breadth; Perimeter = 2(l + b).</td></tr>
<tr><td>Square</td><td>All sides equal, all angles 90°; diagonals equal and perpendicular. Area = side²; Perimeter = 4 × side; diagonal = side√2.</td></tr>
<tr><td>Rhombus</td><td>All sides equal; opposite angles equal; diagonals bisect each other at 90°. Area = ½ × d₁ × d₂.</td></tr>
<tr><td>Trapezium</td><td>One pair of opposite sides parallel. Area = ½ × (sum of parallel sides) × height.</td></tr>
</tbody>
</table>
<p><strong>Circles:</strong> centre O; radius r = distance from centre to any point on the circle; diameter d = 2r; chord = segment joining two points on the circle; arc = part of the circle; tangent = line touching the circle at exactly one point; secant = line cutting the circle at two points. A tangent is perpendicular to the radius at the point of contact.</p>
<div class="formula">Circumference = 2πr = πd &nbsp;·&nbsp; Area = πr² &nbsp;·&nbsp; Diameter = 2r<br>Use π = 22/7 when the radius/diameter is a multiple of 7; otherwise use π ≈ 3.14.</div>
<p><strong>Polygons:</strong> a polygon with n sides has interior-angle sum = <code>(n − 2) × 180°</code>; exterior-angle sum = 360° (for any convex polygon). For a regular polygon, each exterior angle = 360°/n and each interior angle = 180° − 360°/n.</p>
<div class="example"><strong>Example 9.</strong> Each exterior angle of a regular polygon is 24°. Find the number of sides.<br>
n = 360/24 = <strong>15 sides</strong>. (Interior angle = 180 − 24 = 156°.)<br>
<strong>Example 10.</strong> Find the sum of interior angles of a pentagon.<br>
n = 5 → (5 − 2) × 180 = 3 × 180 = <strong>540°</strong>.<br>
<strong>Example 11.</strong> Find the area and circumference of a circle of radius 7 cm (π = 22/7).<br>
Area = (22/7) × 7 × 7 = 22 × 7 = <strong>154 cm²</strong>.<br>
Circumference = 2 × (22/7) × 7 = 2 × 22 = <strong>44 cm</strong>.<br>
<strong>Example 12.</strong> The diameter of a circle is 14 cm. Find its area (π = 22/7).<br>
r = 7 cm → area = <strong>154 cm²</strong>.<br>
<strong>Example 13.</strong> A cyclic quadrilateral has one angle 75°. Find the opposite angle.<br>
Opposite angles of a cyclic quadrilateral add to 180° → 180 − 75 = <strong>105°</strong>.</div>`
      },
      {
        h: "4 · Coordinate geometry basics",
        body: `<p>A <strong>Cartesian plane</strong> has a horizontal x-axis and a vertical y-axis meeting at the origin (0, 0). A point is written as (x, y): x tells how far right/left, y tells how far up/down. The axes divide the plane into four quadrants:</p>
<ul>
<li>Quadrant I: (+, +)</li>
<li>Quadrant II: (−, +)</li>
<li>Quadrant III: (−, −)</li>
<li>Quadrant IV: (+, −)</li>
</ul>
<div class="formula">Distance between (x₁, y₁) and (x₂, y₂) = √[(x₂ − x₁)² + (y₂ − y₁)²]<br>Distance from origin (0,0) = √(x² + y²)<br>Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2)</div>
<div class="example"><strong>Example 14.</strong> Find the distance of (3, 4) from the origin.<br>
√(3² + 4²) = √(9 + 16) = √25 = <strong>5 units</strong>.<br>
<strong>Example 15.</strong> Find the distance between (0, 0) and (6, 8).<br>
√(6² + 8²) = √(36 + 64) = √100 = <strong>10 units</strong>.<br>
<strong>Example 16.</strong> Find the midpoint of (2, 6) and (8, 10).<br>
((2+8)/2, (6+10)/2) = (10/2, 16/2) = <strong>(5, 8)</strong>.<br>
<strong>Example 17.</strong> In which quadrant does (−4, 5) lie?<br>
x negative, y positive → <strong>Quadrant II</strong>.</div>`
      },
      {
        h: "5 · Trigonometry: ratios in a right triangle",
        body: `<p>In a right-angled triangle, choose an acute angle θ. Label the three sides <em>relative to θ</em>:</p>
<ul>
<li><strong>Hypotenuse</strong> — side opposite the right angle (the longest side).</li>
<li><strong>Opposite</strong> — side facing angle θ.</li>
<li><strong>Adjacent</strong> — the remaining side, touching θ.</li>
</ul>
<p>The three basic ratios are remembered by <strong>SOH CAH TOA</strong>:</p>
<div class="formula">sin θ = Opposite / Hypotenuse &nbsp;·&nbsp; cos θ = Adjacent / Hypotenuse &nbsp;·&nbsp; tan θ = Opposite / Adjacent<br>Reciprocals: cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ</div>
<p><strong>Standard values (memorise the table):</strong></p>
<table>
<thead><tr><th>Angle θ</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr></thead>
<tbody>
<tr><td>sin θ</td><td>0</td><td>1/2</td><td>1/√2</td><td>√3/2</td><td>1</td></tr>
<tr><td>cos θ</td><td>1</td><td>√3/2</td><td>1/√2</td><td>1/2</td><td>0</td></tr>
<tr><td>tan θ</td><td>0</td><td>1/√3</td><td>1</td><td>√3</td><td>not defined</td></tr>
</tbody>
</table>
<p><strong>Useful identities:</strong> sin²θ + cos²θ = 1; tan θ = sin θ / cos θ; sin(90° − θ) = cos θ; cos(90° − θ) = sin θ. Remember √3 ≈ 1.732 and √2 ≈ 1.414.</p>
<div class="example"><strong>Example 18.</strong> In a right triangle, the sides opposite and adjacent to θ are 3 and 4; the hypotenuse is 5. Find sin θ, cos θ and tan θ.<br>
sin θ = 3/5 = 0.6; cos θ = 4/5 = 0.8; tan θ = 3/4 = 0.75.<br>
<strong>Example 19.</strong> If sin θ = 5/13 in a right triangle, find cos θ and tan θ.<br>
sin = opposite/hypotenuse = 5/13. Let opposite = 5, hypotenuse = 13. Adjacent = √(13² − 5²) = √(169 − 25) = √144 = 12.<br>
cos θ = 12/13; tan θ = 5/12.<br>
<strong>Example 20.</strong> Find the value of tan 45° + sin 30°.<br>
tan 45° = 1; sin 30° = 1/2 → 1 + 1/2 = <strong>3/2 = 1.5</strong>.<br>
<strong>Example 21.</strong> Simplify sin² 30° + cos² 30°.<br>
Using sin²θ + cos²θ = 1, the value is <strong>1</strong> (check: (1/2)² + (√3/2)² = 1/4 + 3/4 = 1).</div>
<div class="trap"><strong>Which ratio should I use?</strong> Look at what you know and what you want: known opposite + want hypotenuse → sin; known adjacent + want hypotenuse → cos; known opposite + want adjacent → tan. Write SOH CAH TOA at the top of your rough sheet.</div>`
      },
      {
        h: "6 · Heights and distances",
        body: `<p><strong>Angle of elevation</strong> is the angle between the horizontal and the line of sight when you look <em>up</em> at an object. <strong>Angle of depression</strong> is the angle between the horizontal and the line of sight when you look <em>down</em> at an object. The angle of elevation from A to B equals the angle of depression from B to A (alternate angles).</p>
<p><strong>Method:</strong> (1) Draw a right triangle with the ground/horizontal line and the vertical height. (2) Mark the given angle at the correct corner. (3) Label known side and unknown side relative to that angle. (4) Choose sin/cos/tan and solve. (5) Attach units; use √3 ≈ 1.732 when a decimal is needed.</p>
<div class="example"><strong>Example 22.</strong> From a point 30 m away from the foot of a tower, the angle of elevation of the top is 45°. Find the height of the tower.<br>
The horizontal distance is adjacent = 30 m; height is opposite = h; angle = 45°.<br>
tan 45° = opposite/adjacent = h/30 → 1 = h/30 → <strong>h = 30 m</strong>.<br>
<strong>Example 23.</strong> A ladder 10 m long makes an angle of 60° with the ground. How high up the wall does it reach?<br>
Ladder is hypotenuse = 10 m; height is opposite to 60°.<br>
sin 60° = h/10 → h = 10 × (√3/2) = 5√3 ≈ 5 × 1.732 = <strong>8.66 m</strong>.<br>
<strong>Example 24.</strong> From the top of a 20 m tall building, the angle of depression to a car on the ground is 30°. How far is the car from the foot of the building?<br>
Height is opposite to the 30° angle at the car? Better: at the car, the angle of elevation to the top is 30° (alternate angle). Height = 20 m = opposite; distance d = adjacent.<br>
tan 30° = 20/d → 1/√3 = 20/d → d = 20√3 ≈ 20 × 1.732 = <strong>34.64 m</strong>.<br>
<strong>Example 25.</strong> A pole casts a shadow 10 m long on the ground when the sun's elevation is 60°. Find the height of the pole.<br>
Height h = opposite; shadow = adjacent = 10; tan 60° = h/10 → h = 10√3 ≈ <strong>17.32 m</strong>.</div>`
      },
      {
        h: "7 · Exam strategy & traps",
        body: `<ul>
<li><strong>Draw a diagram first.</strong> Label angles and sides; mark the right angle. A neat diagram prevents most mistakes.</li>
<li><strong>Do not confuse similarity with congruence.</strong> Congruent = same size and shape; similar = same shape, sides proportional.</li>
<li><strong>Pythagoras only works in right triangles.</strong> Check for the right-angle symbol before using it.</li>
<li><strong>Radius vs diameter:</strong> area uses r, so halve the diameter first. Circumference uses 2πr or πd.</li>
<li><strong>π choice:</strong> if radius is 7, 14, 21, 3.5 use 22/7 to cancel; otherwise use 3.14. Read whether the question says π = 22/7.</li>
<li><strong>Trigonometric ratios:</strong> always label opposite/adjacent relative to the given angle; the opposite side can change if you switch angles.</li>
<li><strong>Units:</strong> convert metres to cm (1 m = 100 cm) or km to m (1 km = 1000 m) before calculating; areas use square units, volumes cubic units.</li>
<li><strong>Estimate:</strong> a ladder's height cannot exceed its own length; a tower's height should be positive; an angle in a triangle cannot be ≥ 180°.</li>
</ul>
<div class="callout"><strong>Study tip:</strong> write the formula, draw one example, and solve it with the formula immediately. Geometry and trigonometry become easy only after your hand has drawn the figure and labelled the sides a few times.</div>`
      }
    ],
    takeaways: [
      "Complementary angles sum to 90°; supplementary to 180°; angles on a straight line 180°; around a point 360°.",
      "Triangle angle sum = 180°; exterior angle = sum of opposite interior angles; Pythagorean triples 3-4-5, 5-12-13, 8-15-17.",
      "Similar triangles: corresponding angles equal, corresponding sides proportional. Congruent: identical size and shape.",
      "Quadrilateral angle sum = 360°; polygon interior sum = (n−2)×180°; exterior sum = 360°.",
      "Circle: circumference = 2πr, area = πr²; diameter = 2r; use π = 22/7 for multiples of 7.",
      "Distance = √[(x₂−x₁)²+(y₂−y₁)²]; midpoint = average of coordinates.",
      "SOH CAH TOA: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.",
      "Standard values: sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2; tan 45° = 1; sin²θ + cos²θ = 1.",
      "Heights & distances: draw the right triangle, use elevation/depression angle, choose the ratio connecting known and unknown sides."
    ]
  },

  {
    id: "maths-statistics",
    track: "full",
    subject: "Maths",
    mustSprint: false,
    title: "Elementary statistics & probability",
    subtitle: "Mean, median, mode, range, frequency tables, chart reading and basic probability — step by step.",
    read: 11,
    intro: "Statistics collects, organises and summarises data. The three most important averages are the mean, median and mode; the simplest measure of spread is the range. Probability measures how likely an event is, as a number from 0 to 1. Both topics are easy marks once you learn the exact definitions and the order of steps. Every formula here is explained with an example you can copy on paper.",
    sections: [
      {
        h: "1 · Data and frequency tables",
        body: `<p><strong>Data</strong> is a collection of facts or numbers. A single number in the data is an <strong>observation</strong>. <strong>Raw data</strong> is unorganised; when arranged in order it is called an array.</p>
<p>A <strong>frequency table</strong> shows how many times each value occurs. The <strong>frequency (f)</strong> of a value is its count; the total frequency is the number of observations. <strong>Cumulative frequency</strong> is the running total of frequencies.</p>
<div class="example"><strong>Example 1.</strong> Marks scored by 10 students: 4, 6, 6, 8, 9, 4, 6, 10, 8, 6.<br>
Frequency table: 4 → 2; 6 → 4; 8 → 2; 9 → 1; 10 → 1.<br>
Check total: 2 + 4 + 2 + 1 + 1 = <strong>10 observations</strong> (matches 10 students).<br>
Cumulative frequencies: 2, 6, 8, 9, 10.</div>
<div class="callout"><strong>Exam habit:</strong> before calculating any average, count the observations. For a frequency table, sum the frequencies (Σf = n) — the number of rows is not n.</div>`
      },
      {
        h: "2 · Mean (average)",
        body: `<p>The <strong>mean</strong> is the sum of all observations divided by the number of observations.</p>
<div class="formula">Mean = Sum of observations / Number of observations = Σx / n<br>From a frequency table: Mean = Σ(f × x) / Σf<br>Combined mean of two groups: (n₁ × mean₁ + n₂ × mean₂) / (n₁ + n₂)</div>
<div class="example"><strong>Example 2.</strong> Find the mean of 12, 18, 25, 30, 15.<br>
Sum = 12 + 18 + 25 + 30 + 15 = 100; n = 5 → mean = 100/5 = <strong>20</strong>.<br>
<strong>Example 3.</strong> Find the mean of the first 10 natural numbers.<br>
Sum = 1 + 2 + … + 10 = 10 × 11/2 = 55; n = 10 → mean = 55/10 = <strong>5.5</strong>.<br>
<strong>Example 4.</strong> The mean of 5 numbers is 18. One number, 20, is removed. Find the mean of the remaining numbers.<br>
Total sum = 5 × 18 = 90. Remaining sum = 90 − 20 = 70; remaining count = 4 → mean = 70/4 = <strong>17.5</strong>.<br>
<strong>Example 5.</strong> From the frequency table in Example 1, find the mean.<br>
Σfx = 4×2 + 6×4 + 8×2 + 9×1 + 10×1 = 8 + 24 + 16 + 9 + 10 = 67; Σf = 10.<br>
Mean = 67/10 = <strong>6.7</strong>.<br>
<strong>Example 6 (combined mean).</strong> Class A has 20 students with mean marks 60; Class B has 30 students with mean marks 70. Find the combined mean.<br>
Total = 20 × 60 + 30 × 70 = 1200 + 2100 = 3300; total students = 50 → mean = 3300/50 = <strong>66</strong>.</div>
<p><strong>Properties of mean:</strong> it uses every observation; it can be a decimal not present in the data; it is affected strongly by very large or very small values (outliers). If every observation is multiplied by k, the mean is multiplied by k; if a constant is added to every observation, the mean increases by that constant.</p>`
      },
      {
        h: "3 · Median and mode",
        body: `<p><strong>Median</strong> is the middle value when the data is arranged in ascending or descending order.</p>
<div class="formula">n odd → median = value at position (n + 1)/2<br>n even → median = average of the two middle values at positions n/2 and (n/2 + 1)</div>
<p><strong>Mode</strong> is the value that occurs most frequently. A data set can have one mode (unimodal), more than one mode (bimodal/multimodal), or no mode if every value occurs equally often.</p>
<div class="example"><strong>Example 7.</strong> Find the median of 7, 3, 9, 5, 11.<br>
Arrange ascending: 3, 5, 7, 9, 11. n = 5 (odd) → middle position (5+1)/2 = 3rd → median = <strong>7</strong>.<br>
<strong>Example 8.</strong> Find the median of 12, 7, 15, 9, 20, 11.<br>
Arrange: 7, 9, 11, 12, 15, 20. n = 6 (even) → middle values 3rd and 4th = 11 and 12 → median = (11 + 12)/2 = <strong>11.5</strong>.<br>
<strong>Example 9.</strong> Find the mode of 3, 5, 5, 7, 9, 5, 2.<br>
5 occurs three times, more than any other value → mode = <strong>5</strong>.<br>
<strong>Example 10.</strong> Find the median from the frequency table in Example 1: values 4, 6, 8, 9, 10 with frequencies 2, 4, 2, 1, 1.<br>
n = 10 (even), positions 5 and 6. Cumulative frequencies: 4 appears at positions 1–2; 6 at 3–6; so both 5th and 6th values are 6 → median = (6 + 6)/2 = <strong>6</strong>.<br>
<strong>Example 11.</strong> Find the median and mode of 2, 4, 4, 6, 8, 8, 10.<br>
n = 7 → median = 4th value = 6. Both 4 and 8 occur twice → modes = <strong>4 and 8</strong> (bimodal).</div>
<div class="trap"><strong>Never find the median without sorting.</strong> In 12, 7, 15, 9, 20, 11 the middle written number (15) is not the median. Also, the mode is about <em>frequency</em>, not size: the largest number is not automatically the mode.</div>`
      },
      {
        h: "4 · Range and reading charts",
        body: `<p><strong>Range</strong> = largest value − smallest value. It shows how spread out the data is; a small range means values are close together.</p>
<div class="formula">Range = Maximum − Minimum<br>Pie chart: whole circle = 360° = 100% · Value of a sector = (angle/360°) × total<br>Central angle for a category = (value/total) × 360°</div>
<div class="example"><strong>Example 12.</strong> Find the range of 14, 22, 9, 31, 18.<br>
Maximum = 31, minimum = 9 → range = 31 − 9 = <strong>22</strong>.<br>
<strong>Example 13.</strong> A pie chart represents 720 students. What does a 90° sector represent?<br>
90/360 × 720 = 1/4 × 720 = <strong>180 students</strong>.<br>
<strong>Example 14.</strong> In a pie chart of 3,600 people, 25% belong to category A. Find the central angle and the number of people.<br>
Angle = 25% of 360° = 90°. Number = 25% of 3600 = <strong>900</strong>.<br>
<strong>Example 15.</strong> A 60° sector represents 300 items. Find the total.<br>
If 60° = 300, then 1° = 300/60 = 5, and 360° = 360 × 5 = <strong>1800 items</strong>.</div>
<p><strong>Reading a bar graph or line graph:</strong> first check the title and the scale on each axis. In a bar graph, compare bar heights; in a line graph, a rising line means increase and the steepest rise is the fastest increase. In a pie chart, angles (or percentages) are proportional to values. For a cumulative frequency graph (ogive), the median is the value at half the total frequency (n/2).</p>`
      },
      {
        h: "5 · Probability basics",
        body: `<p><strong>Probability</strong> measures the chance of an event. For equally likely outcomes:</p>
<div class="formula">P(Event) = Number of favourable outcomes / Total number of possible outcomes<br>0 ≤ P(Event) ≤ 1 · P(not E) = 1 − P(E) · P(sure event) = 1 · P(impossible event) = 0</div>
<p><strong>Standard sample spaces:</strong> one coin: {H, T} (2 outcomes); two coins: {HH, HT, TH, TT} (4 outcomes); one die: {1, 2, 3, 4, 5, 6} (6 outcomes); two dice: 36 outcomes (6 × 6). Playing cards: 52 cards = 26 red + 26 black; 4 suits (hearts, diamonds — red; spades, clubs — black); 13 cards per suit; 12 face cards (J, Q, K — 4 each); 4 aces.</p>
<div class="example"><strong>Example 16.</strong> A fair die is rolled once. Find the probability of getting an even number.<br>
Even outcomes = 2, 4, 6 → 3 favourable out of 6 → P = 3/6 = <strong>1/2</strong>.<br>
<strong>Example 17.</strong> Find the probability of getting a prime number on one roll of a fair die.<br>
Prime outcomes = 2, 3, 5 (note 1 is not prime) → P = 3/6 = <strong>1/2</strong>.<br>
<strong>Example 18.</strong> Two coins are tossed. Find the probability of getting at least one head.<br>
Sample space: HH, HT, TH, TT. At least one head = HH, HT, TH → P = <strong>3/4</strong>.<br>
<strong>Example 19.</strong> A bag has 4 red, 5 blue and 6 green balls. One ball is drawn at random. Find the probability that it is green.<br>
Total = 4 + 5 + 6 = 15; green = 6 → P = 6/15 = <strong>2/5</strong>.<br>
<strong>Example 20.</strong> From a standard deck of 52 cards, one card is drawn. Find the probability of getting a red card or an ace? Let us do "an ace": 4 aces/52 = <strong>1/13</strong>. "A red card": 26/52 = <strong>1/2</strong>.<br>
<strong>Example 21.</strong> If the probability that it will rain tomorrow is 0.35, what is the probability that it will not rain?<br>
P(not rain) = 1 − 0.35 = <strong>0.65</strong>.</div>
<div class="trap"><strong>Probability traps:</strong> probability cannot be negative or greater than 1; "at least one" is easiest via 1 − P(none); when drawing without replacement, the total decreases after the first draw (for a second draw); 1 is not a prime number; in two-coin questions HT and TH are two different outcomes.</div>`
      },
      {
        h: "6 · Statistics in exam questions & traps",
        body: `<p><strong>Word-problem method:</strong></p>
<ol>
<li>Identify whether the question asks for mean, median, mode, range, chart value or probability.</li>
<li>For mean: find the sum and the count; or use total = mean × count when the mean and count are given.</li>
<li>For median: sort the values first; count carefully for odd/even n.</li>
<li>For mode: count frequencies; do not confuse with median.</li>
<li>For charts: match the angle/percentage/bar height to the correct category and read the scale.</li>
<li>For probability: list the sample space or count favourable and total outcomes; simplify the fraction.</li>
</ol>
<div class="example"><strong>Example 22.</strong> The average of 7 numbers is 24. What is their sum?<br>
Sum = 7 × 24 = <strong>168</strong>.<br>
<strong>Example 23.</strong> The average of 5 numbers is 15. If one number is 19, find the average of the remaining four.<br>
Total = 5 × 15 = 75; remaining sum = 75 − 19 = 56; remaining average = 56/4 = <strong>14</strong>.<br>
<strong>Example 24.</strong> A student's marks are 40, 60, 50, 70. What marks must she get in the fifth test to make the average exactly 60?<br>
Required total for 5 tests = 5 × 60 = 300. Current total = 40 + 60 + 50 + 70 = 220.<br>
Required marks = 300 − 220 = <strong>80</strong>.<br>
<strong>Example 25.</strong> The mean of 10 observations was calculated as 25. Later it was found that one observation was wrongly read as 40 instead of 30. Find the correct mean.<br>
Old sum = 10 × 25 = 250. Correct sum = 250 − 40 + 30 = 240. Correct mean = 240/10 = <strong>24</strong>.<br>
(Shortcut: correct mean = old mean + (correct value − wrong value)/n = 25 + (30 − 40)/10 = 25 − 1 = 24.)</div>
<div class="trap"><strong>Common traps:</strong> (1) Mean of a frequency table divides by Σf, not by the number of distinct rows. (2) Median requires sorting; the value written in the middle may be wrong. (3) When an observation is removed, both sum and count change. (4) "Average" usually means mean unless median/mode is specified. (5) In pie charts, total angle is 360°, not 100; do not add percentages and degrees together. (6) Probability must be written between 0 and 1; simplify fractions but compare options carefully (1/2 = 0.5 = 50%).</div>`
      }
    ],
    takeaways: [
      "Mean = sum of values ÷ number of values; from a frequency table, mean = Σfx ÷ Σf.",
      "Median: arrange in order; odd n → middle value; even n → average of the two middle values.",
      "Mode = most frequent value; can be more than one or none. Range = maximum − minimum.",
      "If mean and count are known, total = mean × count; removing one value changes both sum and count.",
      "Pie chart: 360° = 100% = total; sector value = (angle/360) × total; angle = (value/total) × 360°.",
      "Probability = favourable outcomes ÷ total outcomes; 0 ≤ P ≤ 1; P(not E) = 1 − P(E).",
      "Two coins: 4 outcomes; one die: 6 outcomes; two dice: 36 outcomes; cards: 52 with 26 red, 26 black, 4 aces, 12 face cards.",
      "Sort data before median; count frequencies before mode; use total = mean × count in word problems."
    ]
  }
);
