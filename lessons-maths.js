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
    intro: "Mensuration questions rarely hide the formula — they test whether you remember it and whether you convert units. Learn the formulas below, do one example per shape, and do not go into proofs before 5 January.",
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
    subtitle: "The chapters to learn after 5 January — with the formulas you will reuse.",
    read: 11,
    intro: "Do not try to cram this lesson before 5 January. It is your map for the next cycle: the extra chapters that appear in NTPC Maths but were ruthlessly skipped in the 4-day sprint. Learn each one slowly in Full Prep Phase 1–2.",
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
);
