/* Reasoning lessons — zero base, sprint core + full-prep extras */
(window.NTPC.lessons = window.NTPC.lessons || []).push(
  {
    id: "reason-analogy-odd",
    track: "both",
    subject: "Reasoning",
    mustSprint: true,
    title: "Analogy & odd one out",
    subtitle: "Find the relationship first; then apply the same relationship.",
    read: 7,
    intro: "Analogy asks: A is related to B in the same way C is related to what? Odd one out asks: which item does not belong to the group? Both are pattern-recognition questions, and both can be solved in under 30 seconds once you know what to look for.",
    sections: [
      {
        h: "1 · Word analogies",
        body: `<p>Read the pair as a sentence: <strong>"A is the ___ of B."</strong> Common relationships:</p>
<table>
<thead><tr><th>Relationship</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Worker : workplace</td><td>Doctor : Hospital :: Teacher : School</td></tr>
<tr><td>Object : function</td><td>Book : Read :: Food : Eat</td></tr>
<tr><td>Part : whole</td><td>Wheel : Car :: Leaf : Tree</td></tr>
<tr><td>Cause : effect</td><td>Fire : Smoke :: Rain : Wet</td></tr>
<tr><td>Product : raw material</td><td>Paper : Wood :: Bread : Flour</td></tr>
<tr><td>Synonym / antonym</td><td>Happy : Joyful :: Brave : Courageous</td></tr>
<tr><td>Worker : tool</td><td>Carpenter : Saw :: Painter : Brush</td></tr>
</tbody>
</table>
<div class="example"><strong>Example 1.</strong> BOOK : READ :: FOOD : ? → Sentence: a book is read; food is <strong>eaten</strong>.<br>
<strong>Example 2.</strong> DOCTOR : HOSPITAL :: TEACHER : ? → Worker : workplace → <strong>SCHOOL</strong>.</div>`
      },
      {
        h: "2 · Number analogies",
        body: `<p>Look for square, cube, product, sum, difference, digit sum, prime, or a constant operation.</p>
<div class="example"><strong>Example 3.</strong> 5 : 25 :: 9 : ? → 5² = 25, so 9² = <strong>81</strong>.<br>
<strong>Example 4.</strong> 7 : 56 :: 9 : ? → 7 × 8 = 56, so 9 × 8 = <strong>72</strong>.<br>
<strong>Example 5.</strong> 12 : 144 :: 13 : ? → 13² = <strong>169</strong>.</div>
<div class="trap"><strong>Trap:</strong> Check the relationship on both numbers before choosing. 5 : 25 could be "square" or "+20"; test the options — only one will fit the same rule.</div>`
      },
      {
        h: "3 · Letter analogies",
        body: `<p>Write the alphabet with positions. Learn <strong>EJOTY</strong>: E=5, J=10, O=15, T=20, Y=25. Reverse position = 27 − position (A=26, Z=1).</p>
<div class="formula">A=1 B=2 C=3 D=4 E=5 F=6 G=7 H=8 I=9 J=10 K=11 L=12 M=13<br>N=14 O=15 P=16 Q=17 R=18 S=19 T=20 U=21 V=22 W=23 X=24 Y=25 Z=26</div>
<div class="example"><strong>Example 6.</strong> ABC : DEF :: GHI : ? → Each letter moves +3: G→J, H→K, I→L → <strong>JKL</strong>.<br>
<strong>Example 7.</strong> AZ : BY :: CX : ? → First letter +1, second letter −1: C→D, X→W → <strong>DW</strong>.</div>`
      },
      {
        h: "4 · Odd one out",
        body: `<p>Ask: what do three of these share that the fourth does not? Check categories in this order:</p>
<ol>
<li><strong>Words:</strong> fruit / vegetable / animal / colour / tool / institution.</li>
<li><strong>Numbers:</strong> square, cube, prime, composite, even/odd, divisible by a number, digit sum.</li>
<li><strong>Letter groups:</strong> vowel/consonant count, gaps between letters, mirror pairs, position parity.</li>
<li><strong>Pairs:</strong> check whether each pair follows the same relationship.</li>
</ol>
<div class="example"><strong>Example 8.</strong> 121, 144, 169, 150 → 121=11², 144=12², 169=13²; <strong>150 is not a perfect square</strong>.<br>
<strong>Example 9.</strong> Apple, Mango, Banana, Potato → first three are fruits; <strong>Potato is a vegetable</strong> (we eat the underground stem, not the fruit).<br>
<strong>Example 10.</strong> 2, 3, 5, 9 → 2, 3, 5 are prime; <strong>9 is composite</strong>.</div>
<div class="callout"><strong>Method:</strong> do not stare at the items. Say the category aloud in your head: "square? prime? fruit? vowel count? +2, +3?" The first rule that fits three options gives the answer.</div>`
      }
    ],
    takeaways: [
      "Analogy: make a sentence — worker:workplace, object:function, part:whole, cause:effect.",
      "Numbers: test square, cube, ×n, ±n, digit sum.",
      "Letters: write A=1…Z=26; EJOTY = 5,10,15,20,25; reverse = 27 − pos.",
      "Odd one out: find the category shared by three, not the weird one.",
      "Check relationships on both members of the pair before choosing."
    ]
  },

  {
    id: "reason-series",
    track: "both",
    subject: "Reasoning",
    mustSprint: true,
    title: "Number & letter series",
    subtitle: "Check differences first; then ratios, squares and alternating patterns.",
    read: 8,
    intro: "A series is a sequence with a hidden rule. Most NTPC series use only five rules: add a changing number, multiply, squares/cubes, primes, or alternate between two series. If you check in the right order, you will not waste 60 seconds guessing.",
    sections: [
      {
        h: "1 · Number series — the 5-step checklist",
        body: `<ol>
<li><strong>Differences:</strong> subtract consecutive terms. If the first difference is constant → arithmetic. If the differences change in a pattern → check second differences.</li>
<li><strong>Ratios:</strong> if terms grow quickly, test ×2, ×3, or ×2 ± n.</li>
<li><strong>Squares / cubes:</strong> compare each term to n², n³, n² ± 1, n³ ± 1.</li>
<li><strong>Primes:</strong> 2, 3, 5, 7, 11, 13, 17, 19, 23…</li>
<li><strong>Alternating series:</strong> odd positions and even positions may follow two separate rules.</li>
</ol>
<div class="example"><strong>Example 1.</strong> 2, 6, 12, 20, 30, ?<br>
Differences: +4, +6, +8, +10 → next difference +12 → 30 + 12 = <strong>42</strong>.<br>
<strong>Example 2.</strong> 3, 6, 12, 24, ? → ratios ×2 → <strong>48</strong>.<br>
<strong>Example 3.</strong> 1, 4, 9, 16, 25, ? → squares 1², 2², 3², 4², 5² → <strong>36</strong>.<br>
<strong>Example 4.</strong> 2, 3, 5, 7, 11, ? → primes → <strong>13</strong>.<br>
<strong>Example 5.</strong> 5, 11, 23, 47, ? → ×2 + 1 each time: 5×2+1=11, 11×2+1=23, 23×2+1=47 → 47×2+1 = <strong>95</strong>.</div>`
      },
      {
        h: "2 · Alternating and mixed series",
        body: `<div class="example"><strong>Example 6.</strong> 2, 10, 4, 20, 6, 30, ?<br>
Odd positions: 2, 4, 6 → next 8. Even positions: 10, 20, 30 → next 40. Next term is in odd position → <strong>8</strong>.<br>
<strong>Example 7.</strong> 7, 14, 28, 56, ? → ×2 → <strong>112</strong>.<br>
<strong>Example 8.</strong> 1, 2, 6, 24, 120, ? → ×2, ×3, ×4, ×5 → next ×6 = <strong>720</strong> (factorials).</div>
<p><strong>Missing middle term:</strong> sometimes the question has a blank in the middle, e.g. 4, 9, ?, 25, 36. Check both directions: squares 2², 3², <strong>16</strong>, 5², 6². Always verify the rule with terms on both sides of the blank.</p>`
      },
      {
        h: "3 · Letter series",
        body: `<p>Write the position numbers under each letter. Then check the jumps.</p>
<div class="example"><strong>Example 9.</strong> A, C, F, J, O, ?<br>
Positions: 1, 3, 6, 10, 15. Jumps: +2, +3, +4, +5 → next +6 = 21 → <strong>U</strong>.<br>
<strong>Example 10.</strong> B, D, G, K, P, ?<br>
Positions: 2, 4, 7, 11, 16. Jumps: +2, +3, +4, +5 → next +6 = 22 → <strong>V</strong>.<br>
<strong>Example 11.</strong> Z, X, U, Q, ?<br>
Positions: 26, 24, 21, 17. Jumps: −2, −3, −4 → next −5 = 12 → <strong>L</strong>.<br>
<strong>Example 12.</strong> AZ, BY, CX, ?<br>
First letter +1: A, B, C, D. Second letter −1: Z, Y, X, W → <strong>DW</strong>.</div>
<div class="trap"><strong>Traps:</strong> the alphabet wraps around Z → A. If the jump looks irregular, check alternating +n/−m or two interleaved series. Do not waste more than 45 seconds on a letter series without writing positions.</div>`
      },
      {
        h: "4 · Alphanumeric series (quick exposure)",
        body: `<p>You may see a mixed string like <code>5 R T 7 # A 9 &amp; K 2</code> followed by "How many numbers are immediately preceded by a letter and immediately followed by a symbol?"</p>
<ol>
<li>Write only the elements that matter in a filtered row, preserving order.</li>
<li>Mark each candidate that matches the exact pattern: <em>letter → number → symbol</em>.</li>
<li>Count carefully. Do not count overlapping patterns unless they satisfy the full condition.</li>
</ol>
<div class="callout"><strong>Exam advice:</strong> These are easy marks if you slow down for 20 seconds and use your rough sheet. They become silly mistakes if you try to eyeball the whole string at once.</div>`
      }
    ],
    takeaways: [
      "Number series order: differences → ratios → squares/cubes → primes → alternating.",
      "Check the pattern on both sides of a missing term.",
      "Letter series: write positions, not letters; look for +n/−n or alternating jumps.",
      "Remember A=1, Z=26; alphabet wraps Z→A.",
      "Alphanumeric counting: filter or mark the exact pattern; don't eyeball.",
      "45-second rule: if no rule appears, mark and move."
    ]
  },

  {
    id: "reason-coding",
    track: "both",
    subject: "Reasoning",
    mustSprint: true,
    title: "Coding–decoding",
    subtitle: "Letter shifts, reverse alphabet, digit codes and substitutions.",
    read: 8,
    intro: "Coding–decoding looks scary because it is a jumble of letters. Underneath, there are only a few patterns. Write the letters with their positions and test each pattern one by one.",
    sections: [
      {
        h: "1 · Letter shift coding",
        body: `<p>Each letter is moved forward or backward by a fixed number of places, or by a pattern (+1, +2, +3…).</p>
<div class="example"><strong>Example 1.</strong> If CAT is coded as DBU (each letter +1), how is DOG coded?<br>
D→E, O→P, G→H → <strong>EPH</strong>.<br>
<strong>Example 2.</strong> If MOTHER is coded as NPUIFS, how is FATHER coded?<br>
Each letter +1: F→G, A→B, T→U, H→I, E→F, R→S → <strong>GBUIFS</strong>.<br>
<strong>Example 3.</strong> If FISH is coded as GJTI, how is BIRD coded?<br>
B→C, I→J, R→S, D→E → <strong>CJSE</strong>.</div>
<p><strong>Check the direction:</strong> jump from the first letter to the first coded letter. If A became C, the shift is +2. If the letters are in increasing jumps, test the next jump on the second letter.</p>`
      },
      {
        h: "2 · Reverse alphabet coding",
        body: `<p>Each letter is replaced by the letter at the opposite end of the alphabet:</p>
<div class="formula">Reverse position = 27 − original position<br>A↔Z, B↔Y, C↔X, D↔W, E↔V, F↔U, G↔T, H↔S, I↔R, J↔Q, K↔P, L↔O, M↔N</div>
<div class="example"><strong>Example 4.</strong> If CAT is coded by the reverse alphabet, C→X, A→Z, T→G → <strong>XZG</strong>.<br>
<strong>Example 5.</strong> If DOG → WLT, how is CAT coded? Same reverse rule → <strong>XZG</strong>.</div>`
      },
      {
        h: "3 · Letter–digit substitution",
        body: `<p>Common letters in two words give you the common digits. Match carefully; the unmatched letter belongs to the unmatched digit.</p>
<div class="example"><strong>Example 6.</strong> If PINK is coded as 1234 and NECK is coded as 3546, what is PECK?<br>
Compare: PINK = P1, I2, N3, K4. NECK = N3, E5, C6, K4.<br>
P = 1, E = 5, C = 6, K = 4 → PECK = <strong>1564</strong>.</div>
<div class="trap"><strong>Trap:</strong> The order of letters in the second word is different. Always match letters, not positions. Write the mapping explicitly.</div>`
      },
      {
        h: "4 · Substitution coding",
        body: `<p>A word is replaced by another word, and the question asks for the coded name of an object. Read the substitution carefully — do not answer the real name.</p>
<div class="example"><strong>Example 7.</strong> If 'red' is called 'blue', 'blue' is called 'green', 'green' is called 'yellow', and 'yellow' is called 'black', what is the colour of the sky?<br>
The sky is really blue; blue is called green → answer <strong>green</strong>.<br>
<strong>Example 8.</strong> If 'water' is called 'milk', 'milk' is called 'tea', and 'tea' is called 'coffee', what do we drink as water?<br>
We drink milk → milk is called tea → answer <strong>tea</strong>.</div>`
      },
      {
        h: "5 · Number and mixed coding",
        body: `<p>Sometimes letters are coded as their position numbers, or as sums/products of positions:</p>
<div class="example"><strong>Example 9.</strong> If A=1, B=2, …, Z=26, then the code for 'BAD' is <strong>2-1-4</strong>.<br>
<strong>Example 10.</strong> If 'PEN' = 16 + 5 + 14 = 35, find the code for 'INK'. I=9, N=14, K=11 → 9+14+11 = <strong>34</strong>.</div>
<p><strong>Method for new patterns:</strong> check all four letters against the code. If three fit a rule and one does not, the rule is wrong. Use the options to verify: only one option will match every letter.</p>`
      }
    ],
    takeaways: [
      "Shift coding: write positions, find +n/−n, apply to every letter.",
      "Reverse alphabet: 27 − position; A↔Z, B↔Y, M↔N.",
      "Letter–digit: match common letters in different words; the odd letter gets the odd digit.",
      "Substitution: answer with the substituted name, not the real object.",
      "Position coding: sometimes sum the positions of the letters.",
      "Verify the rule on every letter — not just the first one."
    ]
  },

  {
    id: "reason-blood-direction",
    track: "both",
    subject: "Reasoning",
    mustSprint: true,
    title: "Blood relations & direction sense",
    subtitle: "Draw a family tree. Draw an axis. Never solve these in your head.",
    read: 9,
    intro: "These two topics are diagram questions. If you try to hold the relationships or directions in your head, you will make a careless error. Draw once and the answer is obvious.",
    sections: [
      {
        h: "1 · Blood relations — build a family tree",
        body: `<p>Use simple symbols on your rough sheet:</p>
<ul>
<li>♂ = male, ♀ = female. A horizontal line = marriage/partners; a vertical drop = child.</li>
<li>Brother/sister = same generation; uncle/aunt = parent's sibling; cousin = uncle/aunt's child; nephew/niece = sibling's child.</li>
<li>Do not assume gender from a name. "Only son", "only daughter", "only child" are important clues.</li>
<li>Husband/wife are not blood relatives; they are in-laws.</li>
</ul>
<div class="example"><strong>Example 1.</strong> A is the father of B. B is the sister of C. C is the son of D (female). How is A related to D?<br>
D is the mother of B and C; A is the father of B and C → A is the <strong>husband of D</strong>.<br>
<strong>Example 2.</strong> Pointing to a photograph, Ravi said, "She is the daughter of my grandfather's only son." How is she related to Ravi?<br>
Grandfather's only son = Ravi's father. His daughter = Ravi's <strong>sister</strong>.<br>
<strong>Example 3.</strong> P is the brother of Q. Q is the mother of R. R is the sister of S. How is P related to S?<br>
Q is S's mother; P is Q's brother → P is S's <strong>maternal uncle</strong>.</div>`
      },
      {
        h: "2 · Coded blood relations",
        body: `<p>If the question defines symbols, replace them one by one before drawing.</p>
<div class="example"><strong>Example 4.</strong> If 'A + B' means A is the father of B, 'A − B' means A is the sister of B, and 'A × B' means A is the husband of B, then in P + Q − R × S, how is Q related to S?<br>
P is father of Q; Q is sister of R; R is husband of S. Q is R's sister → Q is the <strong>sister-in-law</strong> of S.</div>
<p><strong>Method:</strong> write the chain with arrows or words, then answer exactly what is asked ("how is X related to Y" — direction matters: X is the ___ of Y).</p>`
      },
      {
        h: "3 · Direction sense — use coordinates",
        body: `<p>Fix North = up (+y), South = down (−y), East = right (+x), West = left (−x). Track (x, y) after every move. Right/left depends on the direction you are facing at that moment.</p>
<table>
<thead><tr><th>Facing</th><th>Right turn → faces</th><th>Left turn → faces</th></tr></thead>
<tbody>
<tr><td>North</td><td>East</td><td>West</td></tr>
<tr><td>East</td><td>South</td><td>North</td></tr>
<tr><td>South</td><td>West</td><td>East</td></tr>
<tr><td>West</td><td>North</td><td>South</td></tr>
</tbody>
</table>
<div class="example"><strong>Example 5.</strong> A walks 5 km north, turns right and walks 3 km, then turns right and walks 5 km. Where is A from the start?<br>
Start (0,0) → (0,5) → (3,5) → (3,0) → <strong>3 km east</strong> of the start.<br>
<strong>Example 6.</strong> Ravi walks 4 km east, then 3 km north. How far is he from the start?<br>
Distance = √(4² + 3²) = √25 = <strong>5 km</strong> (north-east).<br>
<strong>Example 7.</strong> A is facing south. He turns 90° clockwise, then 180°, then 90° anticlockwise. Which direction is he facing now?<br>
South → clockwise (right) = West → 180° = East → anticlockwise 90° = North → <strong>North</strong>.</div>
<div class="trap"><strong>Trap:</strong> "Right turn" while facing south is west, not east. Always check the facing direction before turning. For shortest distance, use Pythagoras or triples 3-4-5, 5-12-13, 8-15-17.</div>`
      },
      {
        h: "4 · Shadow and distance questions",
        body: `<ul>
<li>In the morning, the sun is in the east, so a person's shadow falls towards the <strong>west</strong>. In the evening, the sun is in the west, so the shadow falls towards the <strong>east</strong>.</li>
<li>If a person is facing north in the morning, their shadow is to their <strong>left</strong> (west). If facing south, shadow is to the right.</li>
<li>For "distance and direction" questions, draw the path and connect the final point to the start. The question may ask for the direction from start to final or final to start — read carefully.</li>
</ul>
<div class="callout"><strong>Method:</strong> one rough diagram per question. It takes 10 seconds and prevents almost all mistakes in these two topics.</div>`
      }
    ],
    takeaways: [
      "Blood relations: draw a tree; ♂/♀, horizontal = partners, vertical = children.",
      "Only son/daughter/child are strong clues; don't assume gender from names.",
      "Direction: fix N up, track (x, y); right/left depends on current facing.",
      "Morning shadow falls west; evening shadow falls east.",
      "Shortest distance = √(x² + y²); use 3-4-5, 5-12-13 triples.",
      "Coded relations: translate symbols first, then draw."
    ]
  },

  {
    id: "reason-ranking-ops",
    track: "both",
    subject: "Reasoning",
    mustSprint: true,
    title: "Ranking & mathematical operations",
    subtitle: "Two formulas for ranks; strict BODMAS after symbol substitution.",
    read: 7,
    intro: "Ranking questions are pure formula questions once you visualise the row. Mathematical operations questions are BODMAS questions in disguise — the only new step is replacing the symbols before solving.",
    sections: [
      {
        h: "1 · Ranking in a row",
        body: `<div class="formula">
Rank from right = Total − Rank from left + 1<br>
Total = Rank from left + Rank from right − 1<br>
Number between A and B = |Position of A − Position of B| − 1
</div>
<div class="example"><strong>Example 1.</strong> In a row of 40 students, A is 12th from the left. Find A's rank from the right.<br>
40 − 12 + 1 = <strong>29th from the right</strong>.<br>
<strong>Example 2.</strong> In a class, Rahul is 7th from the top and 18th from the bottom. How many students are in the class?<br>
Total = 7 + 18 − 1 = <strong>24</strong>.<br>
<strong>Example 3.</strong> In a row of 50 students, A is 15th from the left and B is 20th from the right. How many students are between them?<br>
B's position from left = 50 − 20 + 1 = 31. Between = 31 − 15 − 1 = <strong>15</strong>.</div>
<div class="trap"><strong>Trap:</strong> Why subtract 1? Because the person is counted in both "from left" and "from right" totals. Always test with a tiny row: 3 people, middle person is 2nd from both sides → 2 + 2 − 1 = 3. ✓</div>`
      },
      {
        h: "2 · Interchanging positions (if asked)",
        body: `<p>A common variation: "In a row of 40, A is 12th from left and B is 15th from right. If they interchange places, A becomes 25th from left. Find B's new position from right."</p>
<p>After interchange, B takes A's old place. A's new position from left (25th) is B's old position from left. So B was 25th from left; B's old position from right = 40 − 25 + 1 = 16th. This equals A's old position from right. Read the question carefully: "new position" vs "old position".</p>
<p><strong>Method:</strong> draw a simple line with positions; mark the people; then interchange their labels.</p>`
      },
      {
        h: "3 · Mathematical operations",
        body: `<p>If symbols are redefined, replace every symbol with its new operation <strong>first</strong>, then apply BODMAS strictly.</p>
<div class="example"><strong>Example 4.</strong> If '+' means ×, '−' means ÷, '×' means −, and '÷' means +, find:<br>
8 + 4 − 2 × 6 ÷ 3<br>
Replace: 8 × 4 ÷ 2 − 6 + 3<br>
BODMAS: 8 × 4 = 32 → 32 ÷ 2 = 16 → 16 − 6 = 10 → 10 + 3 = <strong>13</strong>.<br>
<strong>Example 5.</strong> If '+' means ÷, '÷' means −, '−' means ×, and '×' means +, find:<br>
12 + 6 ÷ 2 − 3 × 4<br>
Replace: 12 ÷ 6 − 2 × 3 + 4<br>
BODMAS: 2 − 6 + 4 = <strong>0</strong>.</div>
<div class="trap"><strong>Trap:</strong> do not solve the original expression and then change the answer. Write the new expression on your rough sheet. Also, do not do × before ÷ or + before − incorrectly: both pairs go left to right.</div>`
      },
      {
        h: "4 · Which two signs should be interchanged?",
        body: `<p>These questions give an equation with a wrong sign and ask which interchange makes it correct. Test each option by actually rewriting and evaluating with BODMAS. Do not try to "see" it mentally.</p>
<div class="example"><strong>Example 6.</strong> Which two signs should be interchanged to make 8 × 4 + 2 − 6 ÷ 3 = 13 correct?<br>
Original: 8 × 4 + 2 − 6 ÷ 3 = 32 + 2 − 2 = 32, not 13.<br>
Test interchanging + and ÷: 8 × 4 ÷ 2 − 6 + 3 = 16 − 6 + 3 = <strong>13</strong> ✓. So the answer is <strong>+ and ÷</strong>.</div>
<div class="callout"><strong>Sprint strategy:</strong> symbol-substitution questions are usually quick marks. "Which two signs" questions can be time-consuming if the numbers do not work out; give them 45 seconds, then mark and move.</div>`
      }
    ],
    takeaways: [
      "Rank from right = Total − rank from left + 1.",
      "Total = left rank + right rank − 1.",
      "Between two people = difference of positions − 1.",
      "Test ranking formulas on a 3-person row to remember the −1.",
      "Math operations: replace symbols first, then strict BODMAS.",
      "Division/multiplication go left to right; addition/subtraction go left to right.",
      "Sign-interchange questions: test options on paper; 45-second limit."
    ]
  },

  {
    id: "reason-syllogism-alphabet",
    track: "both",
    subject: "Reasoning",
    mustSprint: true,
    title: "Syllogism, alphabet & word formation",
    subtitle: "Venn diagrams for logic; careful filtering for letter–symbol questions.",
    read: 8,
    intro: "Syllogism is about what must be true in every possible case, not what is likely. Alphabet and word-formation questions are punctuation marks: easy if you slow down and follow the exact instruction.",
    sections: [
      {
        h: "1 · Syllogism — the Venn method",
        body: `<p>Translate each statement:</p>
<ul>
<li><strong>All A are B:</strong> circle A sits completely inside circle B.</li>
<li><strong>Some A are B:</strong> circles overlap; at least one A is B.</li>
<li><strong>No A is B:</strong> circles are separate.</li>
<li><strong>Some A are not B:</strong> at least one A lies outside B; do not assume any A is B.</li>
</ul>
<p><strong>Rule:</strong> a conclusion follows only if it is true in every possible Venn diagram that satisfies the statements.</p>
<div class="example"><strong>Example 1.</strong> Statements: All cats are dogs. All dogs are animals.<br>
Conclusions: I. All cats are animals. II. Some animals are cats.<br>
Cat ⊂ Dog ⊂ Animal. Both are true → <strong>Both I and II follow</strong>.<br>
<strong>Example 2.</strong> Statements: All roses are flowers. Some flowers fade.<br>
Conclusions: I. Some roses fade. II. All flowers are roses.<br>
The flowers that fade may be roses or may not be. I is only a possibility, not certain. II reverses "all roses are flowers" incorrectly. → <strong>Neither follows</strong>.<br>
<strong>Example 3.</strong> Statements: Some pens are books. All books are pages.<br>
Conclusion: Some pens are pages.<br>
The pens that are books are also pages → <strong>follows</strong>.</div>
<div class="trap"><strong>Common traps:</strong> "Some + All" can produce "Some"; "Some + Some" gives no definite conclusion. "No" statements are reversible: No A is B → No B is A. "All" is not reversible into "All" (All A are B does not mean All B are A).</div>`
      },
      {
        h: "2 · Possibility conclusions (exam phrasing)",
        body: `<p>If the conclusion says "It is possible that…", it only needs to be compatible with the statements (not necessarily always true). If a standard conclusion is asked, it must follow definitely.</p>
<p>Most NTPC syllogism questions have 2 statements and 2 conclusions. Draw one diagram for each statement, combine, and test each conclusion separately. Do not assume real-world knowledge (e.g., "all pencils are red" — ignore whether it is actually true).</p>`
      },
      {
        h: "3 · Alphabet tests",
        body: `<p>Write A=1 … Z=26. Remember EJOTY (5, 10, 15, 20, 25). For "arrange letters alphabetically", write the letters in order and compare positions carefully.</p>
<div class="example"><strong>Example 4.</strong> Arrange the letters of TRAIN alphabetically. Which letter is in the middle?<br>
A, I, N, R, T → middle letter = <strong>N</strong>.<br>
<strong>Example 5.</strong> How many letters of the word BANANA remain in the same position when its letters are arranged alphabetically?<br>
Original: B A N A N A; sorted: A A A B N N. Compare positions: 1 B≠A; 2 A=A ✓; 3 N≠A; 4 A≠B; 5 N=N ✓; 6 A≠N → <strong>2 letters</strong> remain unchanged.</div>`
      },
      {
        h: "4 · Word formation",
        body: `<p>The new word must use only the letters available in the original word, and not more copies of a letter than exist.</p>
<div class="example"><strong>Example 6.</strong> Which word can be formed from the letters of INTEGRAL?<br>
Letters: I, N, T, E, G, R, A, L. TRIANGLE uses T, R, I, A, N, G, L, E — all available → <strong>TRIANGLE</strong>.<br>
<strong>Example 7.</strong> From GENERATION, which can be formed: NATION or GARDEN?<br>
NATION = N, A, T, I, O, N (two Ns are available in GENERATION) → yes. GARDEN needs D, which is absent → no.</div>`
      },
      {
        h: "5 · Letter–number–symbol counting",
        body: `<p>You may get a string like <code>7 R # 4 A M 2 @ K 9</code> and a condition such as "number immediately preceded by a symbol and immediately followed by a letter".</p>
<ol>
<li>Write the condition as a pattern: symbol → number → letter.</li>
<li>Scan left to right; mark only positions that satisfy every part.</li>
<li>Do not count the same element for two patterns unless the question allows it.</li>
<li>If the question says "arranged in a new order", rewrite the sequence first, then count.</li>
</ol>
<div class="callout"><strong>Exam habit:</strong> underline the condition words: <em>immediately, preceded, followed, not, only</em>. One missed word changes the count.</div>`
      }
    ],
    takeaways: [
      "All A are B: A inside B. Some A are B: overlap. No A is B: separate.",
      "A conclusion must be true in every valid diagram; a 'possible' conclusion is weaker.",
      "No is reversible; All is not reversible; Some + Some gives no conclusion.",
      "All roses are flowers + Some flowers fade does NOT give Some roses fade.",
      "Alphabet: write positions; EJOTY = 5,10,15,20,25.",
      "Word formation: only available letters, proper counts.",
      "Counting: write the exact pattern (e.g., symbol–number–letter) and scan."
    ]
  },

  {
    id: "reason-puzzles",
    track: "both",
    subject: "Reasoning",
    mustSprint: false,
    title: "Seating arrangement & puzzles",
    subtitle: "For Full Prep: draw slots, use definite clues first, eliminate.",
    read: 9,
    intro: "When time is short, long puzzles are a time trap: one 5-person puzzle can eat 5–8 minutes and give one mark. For Full Prep, though, puzzles are learnable and can become reliable marks. This lesson gives you the basic framework; build speed with daily practice later.",
    sections: [
      {
        h: "1 · Linear seating",
        body: `<p>Draw slots: _ _ _ _ _. Fix the ends first. If facing North, left = your left; if facing South, left/right are reversed. "Immediately left" means adjacent; "second to the left" means one person in between.</p>
<div class="example"><strong>Example 1.</strong> Five friends P, Q, R, S, T sit in a row facing north. T sits at the extreme left. Q sits exactly in the middle. R sits immediately right of Q. S does not sit at either end. Who sits at the extreme right?<br>
Slots 1–5: T = 1; Q = 3; R = 4. Remaining slots 2 and 5 for S and P. S is not at an end → S = 2; P = 5. <strong>P sits at the extreme right.</strong></div>
<p><strong>Method:</strong> position the definite clues first (T at end, Q middle), then place immediate neighbours, then use negative clues ("S not at end") to eliminate. Do not start with a vague clue.</p>`
      },
      {
        h: "2 · Circular seating",
        body: `<p>Draw a circle with as many slots as people. For a person facing the <strong>centre</strong>: left = clockwise, right = anticlockwise. For a person facing <strong>outside</strong>: left = anticlockwise, right = clockwise.</p>
<div class="example"><strong>Example 2 (basic).</strong> Four people A, B, C, D sit around a circular table facing the centre. A sits opposite C. B sits to the immediate right of A. Who sits to the immediate left of A?<br>
Facing centre, immediate right = anticlockwise; so B is one step anticlockwise from A. The remaining seat D is one step clockwise from A = immediate left of A. Answer: <strong>D</strong>.</div>
<p><strong>Method:</strong> fix one person at the top or bottom; use "opposite" to place another; then fill immediate neighbours. Keep track of facing direction for every person — if some face outside, their left/right reverses.</p>`
      },
      {
        h: "3 · Scheduling puzzles (days/months/floors)",
        body: `<p>Make a grid: rows = people, columns = days/floors, or vice versa. Fill only definite cells; use ticks and crosses for elimination.</p>
<ul>
<li><strong>"Only"</strong> means no one else can occupy that slot.</li>
<li><strong>"Immediately before/after"</strong> = adjacent slots.</li>
<li><strong>"Neither … nor"</strong> = put crosses in both.</li>
<li><strong>"Two people between"</strong> = gap of 3 positions (A _ _ B).</li>
</ul>
<div class="example"><strong>Example 3 (mini-grid).</strong> Five people are scheduled on Monday to Friday, one per day. A is on Wednesday. B is immediately after A. C is on Monday. D is not on Friday. Who is on Friday?<br>
A = Wed, B = Thu, C = Mon. Remaining days Tue and Fri for D and E. D is not Friday → D = Tue, E = Friday. Answer: <strong>E</strong>.</div>`
      },
      {
        h: "4 · When to attempt puzzles in the exam",
        body: `<p>In a 90-minute paper, a 5-question puzzle set can be gold or a grave:</p>
<ul>
<li><strong>Good set:</strong> direct clues, many definite placements. Solve; you may get 5 marks in 4 minutes.</li>
<li><strong>Bad set:</strong> many "either/or" possibilities. Skip; do one-line reasoning instead.</li>
<li><strong>Rule:</strong> spend 45 seconds reading the clues. If you cannot place at least two items definitely, skip the set.</li>
</ul>
<div class="callout"><strong>Sprint plan:</strong> skip this lesson if you have not finished the core reasoning lessons. <strong>Full Prep plan:</strong> from Phase 1–2, solve 2 easy puzzles per day, then 1 moderate set under a timer; always review the clue that cracked it.</div>`
      }
    ],
    takeaways: [
      "Linear: draw slots; fixed clues first; facing south reverses left/right.",
      "Circular facing centre: left = clockwise, right = anticlockwise; outside reverses.",
      "Scheduling: grid with rows/columns; use ticks and crosses.",
      "Immediately before/after = adjacent. Two between = one slot between.",
      "45-second set test: if two items cannot be placed, skip the set.",
      "Full Prep: 2 easy puzzles daily; puzzles become reliable marks with steady practice."
    ]
  },

  {
    id: "reason-full-extra",
    track: "full",
    subject: "Reasoning",
    mustSprint: false,
    title: "Full Prep: calendar, clock, Venn & non-verbal",
    subtitle: "The remaining Reasoning chapters — formulas, rules and a practice plan.",
    read: 10,
    intro: "These topics appear in NTPC reasoning at basic-to-moderate level. They are not worth cramming; learn them one at a time in Full Prep after your core arithmetic and one-line reasoning are strong.",
    sections: [
      {
        h: "1 · Calendar",
        body: `<p>An ordinary year has 365 days = 52 weeks + <strong>1 odd day</strong>. A leap year has 366 days = 52 weeks + <strong>2 odd days</strong>. Odd days tell you how many weekdays the extra days advance.</p>
<ul>
<li>100 years = 5 odd days; 200 years = 3 odd days; 300 years = 1 odd day; 400 years = 0 odd days.</li>
<li>A year is a leap year if divisible by 4, except century years must be divisible by 400.</li>
<li>Day codes: 0 = Sunday, 1 = Monday, 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday.</li>
</ul>
<div class="example"><strong>Example 1.</strong> 1 January 2027 is Friday. What day is 1 January 2028?<br>
2027 is an ordinary year → 1 odd day → Friday + 1 = <strong>Saturday</strong>.<br>
<strong>Example 2.</strong> If 15 August 1947 was Friday, what day was 15 August 1948?<br>
The period 15 Aug 1947 → 15 Aug 1948 includes 29 February 1948 (1948 is a leap year), so it has 366 days = 2 odd days. Friday + 2 = <strong>Sunday</strong>.</div>
<div class="trap"><strong>Trap:</strong> leap-year extra day matters only if 29 February falls between the two dates. When counting across years, note which years are leap years.</div>`
      },
      {
        h: "2 · Clock",
        body: `<p>The minute hand moves 360° in 60 minutes → <strong>6° per minute</strong>. The hour hand moves 30° per hour → <strong>0.5° per minute</strong>. Relative speed = 5.5° per minute.</p>
<div class="formula">Angle between hands = |30H − 5.5M| degrees (if more than 180°, subtract from 360°)</div>
<div class="example"><strong>Example 3.</strong> Angle at 3:15 → |30×3 − 5.5×15| = |90 − 82.5| = <strong>7.5°</strong>.<br>
<strong>Example 4.</strong> Angle at 6:00 → |180 − 0| = <strong>180°</strong>.<br>
<strong>Example 5.</strong> Angle at 12:30 → |30×12 − 5.5×30| = |360 − 165| = 195°. Since 195° &gt; 180°, the smaller angle is 360 − 195 = <strong>165°</strong>.</div>
<p>Other facts: hands coincide 11 times in 12 hours; the minute hand gains 55 minutes on the hour hand every 60 minutes; in 12 hours the hands are at right angles 22 times.</p>`
      },
      {
        h: "3 · Venn diagrams",
        body: `<div class="formula">n(A ∪ B) = n(A) + n(B) − n(A ∩ B)<br>Only A = n(A) − n(A ∩ B); Neither = Total − n(A ∪ B)</div>
<div class="example"><strong>Example 6.</strong> In a class of 30 students, 18 like Maths, 15 like Science and 8 like both. How many like at least one? How many like neither?<br>
At least one = 18 + 15 − 8 = 25; neither = 30 − 25 = <strong>5</strong>. Only Maths = 18 − 8 = 10; only Science = 15 − 8 = 7.</div>
<p><strong>Three sets:</strong> n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(C∩A) + n(A∩B∩C). For three-set questions, draw the Venn diagram and fill from the centre (all three) outward.</p>`
      },
      {
        h: "4 · Non-verbal reasoning",
        body: `<ul>
<li><strong>Mirror image:</strong> left and right swap; top and bottom stay. Imagine a vertical mirror beside the figure.</li>
<li><strong>Water image:</strong> top and bottom swap; left and right stay. Imagine the figure reflected in water below it.</li>
<li><strong>Paper folding / cutting:</strong> trace the fold and unfold; a hole punched through folded paper appears symmetrically on both sides of the fold.</li>
<li><strong>Figure counting:</strong> count smallest triangles/squares, then size-2, size-3 combinations systematically; do not just guess.</li>
<li><strong>Embedded figure:</strong> find the exact outline hidden inside the complex figure; rotate mentally if needed.</li>
</ul>
<div class="callout"><strong>Full Prep plan:</strong> one topic per week, 20–30 questions per topic, then a mixed reasoning sectional. Start with mirror/water images (quick marks) before complex paper folding.</div>`
      }
    ],
    takeaways: [
      "Ordinary year = 1 odd day; leap year = 2 odd days.",
      "100/200/300/400 years = 5/3/1/0 odd days.",
      "Minute hand 6°/min; hour hand 0.5°/min; relative 5.5°/min.",
      "Angle = |30H − 5.5M|; take the smaller angle if >180°.",
      "n(A∪B) = n(A) + n(B) − n(A∩B); neither = total − union.",
      "Mirror swaps left-right; water swaps top-bottom.",
      "Full Prep: topic-wise practice + PYQs; learn steadily rather than cramming."
    ]
  }
,

  {
    id: "reason-analytical",
    track: "full",
    subject: "Reasoning",
    mustSprint: false,
    title: "Analytical reasoning from zero",
    subtitle: "Ordering, grouping, matching and truth-teller puzzles solved with tables and elimination — no guesswork.",
    read: 12,
    intro: "Analytical reasoning asks you to arrange the facts given in a puzzle and find what must be true. It looks hard only because the clues are mixed up. The fix is mechanical: make a table or line, mark fixed positions, write negative clues with crosses, and test each possibility. No special talent is needed — just a clean method and checking every condition. We start with one-line ordering and build up to selection and truth-teller puzzles.",
    sections: [
      {
        h: "1 · What makes a puzzle 'analytical'",
        body: `<p>In an analytical reasoning question you get a situation (people in a row, floors of a building, a team being selected) and a list of conditions. You must find an arrangement or a fact that is <strong>necessarily true</strong>. There may be many ways to guess; the method is to find the one arrangement (or the limited possibilities) that satisfies <em>every</em> condition.</p>
<p><strong>The 5-step method:</strong></p>
<ol>
<li><strong>Draw the frame:</strong> a line of numbered positions, a floor diagram, or a blank table (rows = people, columns = attribute).</li>
<li><strong>Mark direct clues first:</strong> "A is third from the left" goes straight into position 3.</li>
<li><strong>Convert relative clues:</strong> "B is two places to the right of A" becomes B = A + 2.</li>
<li><strong>Mark negative clues with ✗:</strong> "C is not on floor 2" — do not leave it in your head.</li>
<li><strong>Test each leftover option and reject anything that violates a clue.</strong> If only one arrangement survives, that is the answer.</li>
</ol>
<p><strong>Two reading habits that prevent most errors:</strong></p>
<ul>
<li><strong>Facing direction matters.</strong> In a row facing north, "left" is the lower position number and "right" is the higher position number as you look at the page. If people face south, left and right reverse.</li>
<li><strong>"Between" can be immediate or not.</strong> "Between" usually means somewhere in the middle; "immediately between" or "next to" means adjacent. Read the exact word.</li>
</ul>
<div class="callout"><strong>Golden rule:</strong> every condition must be used and every condition must hold in your final arrangement. If one clue is not checked, the answer is not proved.</div>`
      },
      {
        h: "2 · Ordering and ranking puzzles",
        body: `<p>Ordering puzzles ask you to arrange people by height, marks, age, floor or position. Start with the extremes (highest/lowest, top/bottom) because they are easiest to pin down.</p>
<div class="example"><strong>Example 1.</strong> Five friends P, Q, R, S and T scored different marks. P scored more than Q but less than R. S scored less than only T. Who scored the highest, and who scored third?<br>
<strong>Step 1:</strong> "S scored less than only T" means T is above S and S is above everyone else → T &gt; S &gt; …<br>
<strong>Step 2:</strong> "P more than Q but less than R" → R &gt; P &gt; Q.<br>
<strong>Step 3:</strong> Combine: T &gt; S &gt; R &gt; P &gt; Q.<br>
<strong>Answer:</strong> Highest = <strong>T</strong>; third = <strong>R</strong>.</div>
<div class="example"><strong>Example 2.</strong> A lives on the 3rd floor. B lives exactly two floors above A. C lives on the floor immediately below B. D lives on the top floor, two floors above B. How many floors does the building have?<br>
A = 3. B = 3 + 2 = 5. C = 4. D = 5 + 2 = 7, and D is on the top floor.<br>
<strong>Answer:</strong> <strong>7 floors</strong>.</div>
<div class="example"><strong>Example 3 (linear row).</strong> A, B, C, D and E sit in a row facing north. D is at the extreme left and A at the extreme right. E sits between B and C. B is not adjacent to D. Find the order from left to right.<br>
<strong>Step 1:</strong> Positions 1 to 5. D = 1, A = 5. Spots 2, 3, 4 remain for B, C, E.<br>
<strong>Step 2:</strong> E between B and C → B–E–C or C–E–B.<br>
<strong>Step 3:</strong> B is not adjacent to D, so B cannot be at position 2. Therefore C = 2, E = 3, B = 4.<br>
<strong>Answer:</strong> <strong>D – C – E – B – A</strong>.</div>
<div class="trap"><strong>Trap:</strong> "E sits between B and C" does not tell whether B is to the left or right of E. You must use the remaining clue (B not adjacent to D) to choose the order. Never settle the first arrangement that fits some clues.</div>`
      },
      {
        h: "3 · Grouping and selection puzzles",
        body: `<p>Selection questions give a pool of people and conditions on who can be chosen together. Translate each condition into a short rule, then test the options — or build the team.</p>
<p><strong>Common condition translations:</strong></p>
<ul>
<li>"If A is selected, B must be selected" → A → B (A without B is impossible).</li>
<li>"A and B cannot be together" → not both.</li>
<li>"At least one of A and B must be selected" → A or B (or both).</li>
<li>"If C is not selected, D must be selected" → not C → D.</li>
<li>"Exactly two from A, B, C" → pick two and reject the third.</li>
</ul>
<div class="example"><strong>Example 4.</strong> A team of 3 is to be chosen from A, B, C, D, E, F. Conditions: (i) If A is chosen, B must be chosen. (ii) C and D cannot be together. (iii) At least one of E and F must be chosen. (iv) If C is chosen, E must be chosen. Which of these teams is valid?<br>
Test <strong>{A, B, C}</strong>: violates (iii) no E or F — reject.<br>
Test <strong>{C, E, F}</strong>: (ii) ok, (iii) ok, (iv) C with E ok, no A — <strong>valid</strong>.<br>
Test <strong>{A, C, E}</strong>: violates (i) A needs B — reject.<br>
Test <strong>{C, D, E}</strong>: violates (ii) C and D together — reject.<br>
<strong>Answer:</strong> {C, E, F}.</div>
<div class="example"><strong>Example 5.</strong> From A, B, C, D, E, choose 3 members. A and B must be together. C cannot go with E. If D is chosen, E must be chosen. Which team is valid?<br>
Try {A, B, C}: A and B together ✓; C without E ✓; no D ✓ → <strong>valid</strong>.<br>
Check another {A, B, D}: D chosen so E must be chosen, but no E → reject.<br>
{A, B, E}: valid too? C not there, D not there → also valid. So a question must ask "which of the following" with one option that fits all clues — options are tested, not all teams listed.</div>
<div class="callout"><strong>Exam shortcut:</strong> in "which team is valid" questions, test the options against the clues instead of building every possible team. Reject an option the moment it breaks any condition.</div>`
      },
      {
        h: "4 · Matching puzzles with a table",
        body: `<p>When people have different cities, professions, colours or hobbies, draw a grid. Put a ✓ for a confirmed match and ✗ for an impossible one. Every time you place a ✓, cross out the rest of that row and column.</p>
<div class="example"><strong>Example 6.</strong> A, B, C and D live in different cities — Delhi, Mumbai, Kolkata, Chennai — and have different professions — Teacher, Doctor, Engineer, Lawyer.<br>
Clues: (1) A is not from Delhi or Mumbai. (2) B is a doctor. (3) The engineer lives in Mumbai. (4) C is a teacher and lives neither in Delhi nor Chennai. (5) D is not an engineer. Find who lives where and does what.<br>
<strong>Step 1:</strong> C is a teacher and lives in Mumbai or Kolkata. But the Mumbai person is the engineer (clue 3), so C is not in Mumbai → <strong>C = teacher, Kolkata</strong>.<br>
<strong>Step 2:</strong> A is not Delhi or Mumbai and Kolkata is taken → <strong>A = Chennai</strong>. A cannot be engineer (Chennai) → A's profession is Lawyer (C teacher, B doctor).<br>
<strong>Step 3:</strong> Engineer is in Mumbai; not A, not C, not B (doctor) → <strong>D = engineer, Mumbai</strong>.<br>
<strong>Step 4:</strong> Remaining: <strong>B = doctor, Delhi</strong>.<br>
<strong>Answer:</strong> A – Chennai – Lawyer; B – Delhi – Doctor; C – Kolkata – Teacher; D – Mumbai – Engineer.</div>
<div class="trap"><strong>Trap:</strong> "The engineer lives in Mumbai" means the person in Mumbai is the engineer. Do not read it as "the engineer may live in Mumbai". In matching puzzles, every clue is exact.</div>`
      },
      {
        h: "5 · Truth-tellers, liars and logic statements",
        body: `<p>Some puzzles give people who always speak the truth or always lie. Do not guess — <strong>assume a person truthful, work out the consequences, and look for a contradiction</strong>. If a contradiction appears, that assumption was wrong; try the opposite.</p>
<div class="example"><strong>Example 7.</strong> A says: "Exactly one of B and C is lying." B says: "A is lying." C says: "B is lying." Who is telling the truth?<br>
<strong>Assume B is truthful.</strong> Then A is lying (from B's statement) and C is lying (since B says C's claim "B is lying" is false). B truthful + C lying = exactly one liar. That makes A's statement ("exactly one of B and C is lying") TRUE — but we assumed A is lying. Contradiction.<br>
<strong>Assume B is lying.</strong> Then A is truthful and C is truthful (C's claim "B is lying" is true). A's statement: exactly one of B and C is lying → B lying, C truthful → exactly one ✓. Consistent.<br>
<strong>Answer:</strong> <strong>A and C tell the truth; B lies.</strong></div>
<div class="example"><strong>Example 8.</strong> Three boxes have labels: "Apples", "Oranges", "Mixed". All three labels are wrong. You may pick one fruit from one box. Which box should you pick from to identify all boxes?<br>
Pick from the box labelled <strong>"Mixed"</strong>, because its label is wrong, so it contains only apples or only oranges. If you draw an apple, that box is "Apples"; then the box labelled "Oranges" cannot be oranges (label wrong) and cannot be apples (already found), so it is "Mixed"; the remaining box is "Oranges". If you draw an orange, reverse the names.<br>
<strong>Answer:</strong> Pick from the box labelled <strong>"Mixed"</strong>.</div>
<div class="callout"><strong>Contradiction test:</strong> when a puzzle asks "who is lying", test each person as truthful. The correct assumption never produces a contradiction.</div>`
      },
      {
        h: "6 · Exam strategy and common traps",
        body: `<ul>
<li><strong>Do not over-solve.</strong> Read the question first (who is being asked), then arrange only as much as needed.</li>
<li><strong>Use symbols.</strong> Write <code>A &gt; B</code> for "A is taller than B", <code>A → B</code> for "if A then B", and ✗ for "not".</li>
<li><strong>Left/right reversal:</strong> facing south reverses left and right. If the question says "facing north", left = smaller position.</li>
<li><strong>"Only", "exactly", "at least", "at most":</strong> these words change the logic completely. "S scored less than only T" means S is second, not that T is the only one who scored less.</li>
<li><strong>Do not assume unstated facts:</strong> no extra people, no equal scores unless stated, no "must" from a possibility.</li>
<li><strong>Two possible arrangements?</strong> If the question asks "which must be true", the answer must hold in every valid arrangement. If the question asks "which may be true", it needs to hold in at least one valid arrangement.</li>
<li><strong>Time control:</strong> a long puzzle is worth the same one mark as a one-line question. If the table is not resolving after a minute, mark for review and return later.</li>
</ul>
<div class="example"><strong>Example 9 (possibility vs certainty).</strong> In Example 3's row D–C–E–B–A, "C sits to the left of B" — is it certainly true or possibly true? The arrangement is unique, so it is <strong>certainly true</strong>. If two arrangements survived and C was left of B in only one, it would be only "possible".</div>
<div class="callout"><strong>Remember this:</strong> analytical reasoning rewards a clean layout more than speed. Draw the frame, mark fixed clues, convert relations, and eliminate contradictions. A neat table is worth ten guesses.</div>`
      }
    ],
    takeaways: [
      "Analytical method: draw the frame → fill direct clues → convert relative clues → mark negatives → test and eliminate.",
      "Use positions or a table; every clue must be satisfied by the final arrangement.",
      "In a row facing north, left = lower position; facing south reverses left and right.",
      "Selection clues: 'if A then B' (A → B), 'not both', 'at least one', 'exactly two'.",
      "Matching puzzles: place ✓ then cross out the rest of that row and column.",
      "Truth-teller puzzles: assume each person truthful; the right assumption never contradicts itself.",
      "Read the exact words: only, exactly, at least, immediately between — they change the answer.",
      "For 'must be true' questions, the fact must hold in every valid arrangement."
    ]
  },

  {
    id: "reason-jumbling",
    track: "full",
    subject: "Reasoning",
    mustSprint: false,
    title: "Jumbling: words, sentences & paragraphs",
    subtitle: "Unscramble letter groups into words, jumbled sentence parts into a sentence, and paragraphs into a logical order.",
    read: 11,
    intro: "Jumbling questions come in three forms: jumbled letters that make a word, jumbled parts of one sentence, and jumbled sentences of a paragraph. Each has a fixed method. For words, use letter patterns and vowels; for sentences, find the subject–verb core and connecting words; for paragraphs, find the opening sentence, the closing sentence and mandatory pairs (links that must stay together). This chapter teaches all three with worked examples and checking habits.",
    sections: [
      {
        h: "1 · Word jumbling: letters to a meaningful word",
        body: `<p>You are given a set of letters (or a code) and asked which meaningful word can be formed, or which letter is the middle one. English words follow patterns:</p>
<ul>
<li><strong>Every word needs a vowel</strong> (a, e, i, o, u) or sometimes y. Count vowels first — a set with no vowel rarely makes a word.</li>
<li><strong>Common endings:</strong> -tion, -sion, -ment, -ness, -ing, -ed, -er, -ly, -ful, -ous, -ity.</li>
<li><strong>Common beginnings:</strong> con-, com-, pro-, pre-, re-, dis-, un-, in-, ex-, st-, tr-, pl-, br-.</li>
<li><strong>Try the given letters in a dictionary order</strong> (alphabetical) if you cannot see the word.</li>
</ul>
<div class="example"><strong>Example 1.</strong> Rearrange S, U, H, O, E to form a meaningful word.<br>
Vowels O, U, E. Common word with these letters: <strong>HOUSE</strong>. Check: H-O-U-S-E uses each letter once ✓.</div>
<div class="example"><strong>Example 2.</strong> Rearrange R, E, T, A, W to form a meaningful word.<br>
Try ending -er? W-A-T-E-R = <strong>WATER</strong> ✓ uses all five letters.</div>
<div class="example"><strong>Example 3.</strong> Rearrange L, O, V, E, D to form a meaningful word.<br>
<strong>LOVED</strong> — L-O-V-E-D ✓. (Many letters can form more than one word; in the exam, check the options — only one valid word will be listed.)</div>
<div class="example"><strong>Example 4 (middle letter).</strong> The letters of the word <strong>DELHI</strong> are arranged in alphabetical order: D, E, H, I, L. Which letter is in the middle?<br>
Five letters → 3rd position = <strong>H</strong>.</div>
<div class="trap"><strong>Trap:</strong> do not drop or repeat a letter. If the set has one E, the word cannot use two E's. Count the letters of your candidate word against the given set before choosing.</div>`
      },
      {
        h: "2 · Jumbled sentence parts: the idea",
        body: `<p>A sentence is cut into parts (usually P, Q, R, S) and you must find the correct order. Do not read all parts again and again — look for <strong>grammar signals</strong>:</p>
<ol>
<li><strong>The opening part</strong> usually has a full subject and no connecting word at the start. It introduces who or what.</li>
<li><strong>The closing part</strong> completes the verb/meaning and usually does not need anything after it.</li>
<li><strong>Connectors bind pairs:</strong> "although … yet", "not only … but also", "so … that", "too … to", "either … or", "neither … nor", "because … therefore". The connector's partner must follow it.</li>
<li><strong>Pronouns point back:</strong> "he", "she", "this", "these", "it" must come <em>after</em> the noun they refer to.</li>
<li><strong>Articles:</strong> "a/an/the" usually signals a noun phrase and cannot start a sentence part after a connector like "and".</li>
<li><strong>Subject–verb agreement:</strong> a singular subject takes a singular verb; match the verb to its subject.</li>
</ol>
<div class="example"><strong>Example 5.</strong> Arrange P, Q, R, S to form a meaningful sentence.<br>
P: He immediately called the fire brigade.<br>
Q: One evening, a shopkeeper noticed smoke coming out of his godown.<br>
R: The fire was brought under control within an hour.<br>
S: Within minutes, the fire engine arrived.<br>
<strong>Step 1:</strong> Q introduces the person and event → Q is first ("One evening…").<br>
<strong>Step 2:</strong> What did he do? "He" refers to the shopkeeper → P follows Q (called the fire brigade).<br>
<strong>Step 3:</strong> After calling, the engine arrives → S.<br>
<strong>Step 4:</strong> Final result → R.<br>
<strong>Answer:</strong> <strong>Q P S R</strong>.</div>
<div class="example"><strong>Example 6.</strong> Arrange P, Q, R, S.<br>
P: because it improves concentration<br>
Q: Many students play chess<br>
R: and helps them think logically<br>
S: in their free time<br>
<strong>Step 1:</strong> Q has the subject and main verb → Q first.<br>
<strong>Step 2:</strong> "in their free time" completes "play chess" → S.<br>
<strong>Step 3:</strong> "because" gives the reason → P.<br>
<strong>Step 4:</strong> "and helps them think logically" is parallel to "improves concentration" → R.<br>
<strong>Answer:</strong> <strong>Q S P R</strong>: "Many students play chess in their free time because it improves concentration and helps them think logically."</div>
<div class="trap"><strong>Trap:</strong> A part beginning with "because", "but", "and" or "which" can almost never be the first part. A part ending with "is", "are", "was" or "not only" cannot be the last part.</div>`
      },
      {
        h: "3 · Paragraph jumbling: finding the order",
        body: `<p>In paragraph jumbling, sentences are labelled (often A–F or P–S) and you must choose the correct sequence from the options. Use these signals in order:</p>
<ol>
<li><strong>Opening sentence:</strong> broad, introduces the topic, uses a full noun (not a pronoun), and does not begin with a connector (but, however, therefore, moreover, also, this).</li>
<li><strong>Closing sentence:</strong> concludes, gives a result, suggestion or summary; often begins with "Thus", "Therefore", "In short", "Hence".</li>
<li><strong>Mandatory pairs (links):</strong> two sentences that must stay together. Examples: a question followed by its answer; a general statement followed by an example ("For example"); a problem followed by a solution; a noun followed by a pronoun referring to it.</li>
<li><strong>Chronological or logical flow:</strong> past → present → future; cause → effect; problem → cause → solution.</li>
<li><strong>Eliminate options using the pairs</strong> rather than re-reading the full passage.</li>
</ol>
<div class="example"><strong>Example 7.</strong> Arrange the sentences to form a coherent paragraph.<br>
A: However, it also brings problems such as pollution and congestion.<br>
B: Industrialisation is an important part of modern development.<br>
C: Therefore, governments must balance growth with environmental protection.<br>
D: Factories create jobs and raise incomes for millions of people.<br>
<strong>Step 1:</strong> B introduces the topic and has no connector → B first.<br>
<strong>Step 2:</strong> Why is it important? D explains the benefits → B–D.<br>
<strong>Step 3:</strong> A gives the opposite side with "However" → B–D–A.<br>
<strong>Step 4:</strong> C concludes with "Therefore" → last.<br>
<strong>Answer:</strong> <strong>B D A C</strong>.</div>
<div class="example"><strong>Example 8.</strong> Arrange P, Q, R, S.<br>
P: For example, mangrove forests protect coastal villages from cyclones.<br>
Q: Forests play a vital role in protecting the environment.<br>
R: They also support the livelihoods of millions of people.<br>
S: In addition, they help regulate rainfall and climate.<br>
<strong>Step 1:</strong> Q is the topic sentence → first.<br>
<strong>Step 2:</strong> P gives the example of protection named in Q ("protecting the environment") → Q–P.<br>
<strong>Step 3:</strong> R ("They also…") adds a second role → Q–P–R.<br>
<strong>Step 4:</strong> S ("In addition…") adds another → last.<br>
<strong>Answer:</strong> <strong>Q P R S</strong>.</div>
<div class="callout"><strong>Pair check:</strong> "For example" must come immediately after the general statement it illustrates. "However" must follow a point it contrasts with. If your order separates such a pair, it is wrong.</div>`
      },
      {
        h: "4 · Linking words that decide the order",
        body: `<p>Learn these connector groups — they are the signposts of every jumbled paragraph:</p>
<table>
<thead><tr><th>Purpose</th><th>Words</th><th>Where they point</th></tr></thead>
<tbody>
<tr><td>Opening / addition</td><td>first, firstly, to begin with, moreover, in addition, also, furthermore</td><td>After the topic sentence; never first in a paragraph</td></tr>
<tr><td>Contrast</td><td>however, but, on the other hand, nevertheless, although, yet</td><td>After a point it contradicts or balances</td></tr>
<tr><td>Cause</td><td>because, since, due to, owing to</td><td>After the effect it explains</td></tr>
<tr><td>Result</td><td>therefore, thus, hence, as a result, consequently</td><td>After the cause; often near the end</td></tr>
<tr><td>Example</td><td>for example, for instance, such as</td><td>Immediately after the general idea</td></tr>
<tr><td>Conclusion</td><td>in conclusion, to sum up, in short, overall</td><td>Last sentence</td></tr>
<tr><td>Time</td><td>then, later, after that, meanwhile, finally</td><td>In chronological order</td></tr>
</tbody>
</table>
<div class="example"><strong>Example 9.</strong> Why can C ("Therefore, governments must…") not be the first sentence of a paragraph?<br>
Because "Therefore" needs a reason before it. A result word cannot open a paragraph — this one check often removes two wrong options immediately.</div>
<div class="example"><strong>Example 10.</strong> P: "This discovery changed medicine forever." Q: "In 1928, Alexander Fleming noticed that mould had killed bacteria in a dish." Which comes first?<br>
"This discovery" refers to Fleming's observation, so <strong>Q must come before P</strong>. A pronoun/demonstrative cannot go before the noun it points to.</div>`
      },
      {
        h: "5 · Practice method and traps",
        body: `<p><strong>Method for any jumbling question:</strong></p>
<ol>
<li>Read all parts once quickly to get the general idea.</li>
<li>Identify the fixed parts: opening, closing, mandatory pairs, connector pairs.</li>
<li>Use the options to eliminate: if an option splits a mandatory pair, reject it.</li>
<li>Read your chosen order as one full sentence or paragraph to check grammar and meaning.</li>
</ol>
<div class="trap"><strong>Common traps:</strong>
<ul>
<li><strong>Rebuilding the meaning but breaking grammar:</strong> the right option must be both grammatical and meaningful.</li>
<li><strong>Ignoring pronoun reference:</strong> "he/she/they/this" must follow the noun.</li>
<li><strong>Missing the connector partner:</strong> "not only" needs "but also"; "although" needs "yet/still" or a main clause.</li>
<li><strong>Forcing your own story:</strong> the given parts decide the order, not what you think happened. Choose the option supported by the connectors.</li>
<li><strong>Letter word traps:</strong> in letter jumbling, make sure your word uses exactly the given letters, no more, no fewer.</li>
<li><strong>Two links both look fine:</strong> check which full option is grammatically complete and read it once.</li>
</ul>
</div>
<div class="callout"><strong>Remember this:</strong> words → letter patterns and vowels; sentence → subject first, connectors and pronouns bind pairs; paragraph → opening, mandatory pairs, closer. Let the linking words decide, not your reading flow.</div>`
      }
    ],
    takeaways: [
      "Word jumbling: count vowels, spot common prefixes/suffixes (-tion, -ment, -ing, re-, dis-), and check that every given letter is used exactly once.",
      "Sentence jumbling: the opening part has a full subject; parts starting with and/but/because/which are rarely first or last.",
      "Connector pairs must stay adjacent: not only…but also, although…yet, so…that, too…to, either…or.",
      "Paragraph jumbling: topic sentence first (no connector, full noun), conclusion sentence last (therefore, thus, in short).",
      "Mandatory pairs: example follows the general statement; pronoun follows its noun; contrast follows the point it opposes.",
      "Result words (therefore, hence) cannot open a paragraph; addition words (also, moreover) cannot either.",
      "Final check: read your chosen order as one continuous sentence or paragraph for grammar and sense.",
      "Let the options eliminate: reject any option that splits a mandatory pair."
    ]
  },

  {
    id: "reason-data-sufficiency",
    track: "full",
    subject: "Reasoning",
    mustSprint: false,
    title: "Data sufficiency from zero",
    subtitle: "Decide whether the given statements are enough to answer the question — without fully solving it.",
    read: 11,
    intro: "Data sufficiency does not ask you for the answer — it asks whether the information given is enough to find a single answer. You get a question and two statements I and II. The skill is to test each statement alone, then both together, and to stop as soon as you know. This chapter teaches the standard five options, the exact checking method, and the traps that make people choose 'both needed' unnecessarily.",
    sections: [
      {
        h: "1 · The five standard answer choices",
        body: `<p>Every data sufficiency question in this exam uses the same five choices. Learn them as a block:</p>
<table>
<thead><tr><th>Option</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><strong>A</strong></td><td>Statement I alone is sufficient, but statement II alone is not.</td></tr>
<tr><td><strong>B</strong></td><td>Statement II alone is sufficient, but statement I alone is not.</td></tr>
<tr><td><strong>C</strong></td><td>Both statements together are necessary / sufficient, but neither alone is sufficient.</td></tr>
<tr><td><strong>D</strong></td><td>Even both statements together are not sufficient.</td></tr>
<tr><td><strong>E</strong></td><td>Either statement I alone or statement II alone is sufficient.</td></tr>
</tbody>
</table>
<p><strong>What 'sufficient' means:</strong> using the statement and the facts in the question, you can reach <strong>exactly one answer</strong>. If two different answers are possible, the statement is not sufficient.</p>
<div class="callout"><strong>Key habit:</strong> do not carry information from Statement I into Statement II when testing II alone. Treat each statement as if it is the only extra information you have. Only if both fail alone do you combine them.</div>
<p><strong>Order of testing:</strong> (1) Question + Statement I → enough? (2) Question + Statement II → enough? (3) If both are 'no', combine I + II → enough?</p>`
      },
      {
        h: "2 · Testing Statement I and Statement II separately",
        body: `<p>Ask: "With this statement alone, can I get one definite value/yes-no?" If you can think of two possible cases giving different answers, the statement is <strong>not</strong> sufficient.</p>
<div class="example"><strong>Example 1.</strong> Question: What is Ravi's age?<br>
I. Ravi is 5 years older than his sister.<br>
II. His sister is 20 years old.<br>
<strong>Test I alone:</strong> Ravi = sister + 5. Sister's age unknown → many possible ages (e.g., 25, 30). Not sufficient.<br>
<strong>Test II alone:</strong> sister = 20, but we do not know Ravi's relation to her without I → not sufficient.<br>
<strong>Combine:</strong> Ravi = 20 + 5 = 25 → unique answer.<br>
<strong>Answer: C</strong> (both together are necessary).</div>
<div class="example"><strong>Example 2.</strong> Question: Is x &gt; y?<br>
I. x = 10.<br>
II. y = 12.<br>
<strong>Test I alone:</strong> we do not know y → cannot decide. Not sufficient.<br>
<strong>Test II alone:</strong> we do not know x → cannot decide. Not sufficient.<br>
<strong>Combine:</strong> x = 10, y = 12 → x &gt; y is false → definite "No".<br>
<strong>Answer: C.</strong></div>
<div class="example"><strong>Example 3.</strong> Question: Is the number even?<br>
I. It is divisible by 3.<br>
II. It is divisible by 6.<br>
<strong>Test I alone:</strong> 9 is divisible by 3 but odd; 12 is divisible by 3 and even → cannot decide. Not sufficient.<br>
<strong>Test II alone:</strong> divisible by 6 → divisible by 2 → definitely even. Sufficient.<br>
<strong>Answer: B</strong> (II alone is sufficient).</div>
<div class="example"><strong>Example 4.</strong> Question: What is the two-digit number?<br>
I. The sum of its digits is 9.<br>
II. The number is a multiple of 9.<br>
<strong>Test I alone:</strong> 18, 27, 36, 45, 54, 63, 72, 81, 90 all have digit sum 9. Not sufficient.<br>
<strong>Test II alone:</strong> 18, 27, 36 … many multiples. Not sufficient.<br>
<strong>Combine:</strong> every multiple of 9 has digit sum 9, so II adds nothing new. Still many answers.<br>
<strong>Answer: D</strong> (even both together are not sufficient).</div>
<div class="trap"><strong>Trap:</strong> a statement that looks helpful may be redundant. If it gives no new restriction beyond the other statement, the answer is D, not C.</div>`
      },
      {
        h: "3 · Equations, roots and the 'unique answer' rule",
        body: `<p>In algebra questions, one independent equation can find one unknown; two unknowns usually need two independent equations. But watch for squares: <code>x² = 16</code> gives two values (4 and −4) unless a condition fixes the sign.</p>
<div class="example"><strong>Example 5.</strong> Question: Find x if x² = 16.<br>
I. x is a positive integer.<br>
II. x is even.<br>
<strong>Test I alone:</strong> x positive → x = 4 only. Sufficient.<br>
<strong>Test II alone:</strong> x = 4 or x = −4, both even → not unique. Not sufficient.<br>
<strong>Answer: A.</strong></div>
<div class="example"><strong>Example 6.</strong> Question: Find the value of x.<br>
I. 2x + y = 10.<br>
II. x − y = 2.<br>
<strong>Test I alone:</strong> two unknowns, one equation → many pairs. Not sufficient.<br>
<strong>Test II alone:</strong> same → not sufficient.<br>
<strong>Combine:</strong> add the equations: 3x = 12 → x = 4 unique. (Then y = 2.)<br>
<strong>Answer: C.</strong></div>
<div class="example"><strong>Example 7.</strong> Question: Find the two-digit number x.<br>
I. x + y = 15, where y is another number.<br>
II. y = 6.<br>
<strong>Test I alone:</strong> cannot find x. <strong>II alone:</strong> cannot find x. <strong>Combine:</strong> x = 9, unique → sufficient. <strong>Answer: C.</strong></div>
<div class="callout"><strong>One unknown, one equation:</strong> sufficient (usually). <strong>Two unknowns, one equation:</strong> not sufficient unless the question asks for a combination like x + y (sometimes a single equation can give x + y directly — read what is asked!).</div>`
      },
      {
        h: "4 · Data sufficiency in reasoning topics",
        body: `<p>Data sufficiency is not only arithmetic. It appears with directions, blood relations, ages, time–speed–distance and arrangements. The method is the same: test each statement alone.</p>
<div class="example"><strong>Example 8 (directions).</strong> Question: How far is point A from point B?<br>
I. A is 5 km north of C.<br>
II. B is 3 km east of C.<br>
<strong>Test I alone:</strong> no information about B. Not sufficient.<br>
<strong>Test II alone:</strong> no information about A. Not sufficient.<br>
<strong>Combine:</strong> triangle with legs 5 km and 3 km; A is north of C and B is east of C → right angle at C → AB = √(5² + 3²) = √34 km → unique distance.<br>
<strong>Answer: C.</strong></div>
<div class="example"><strong>Example 9 (blood relations).</strong> Question: How is P related to Q?<br>
I. P is the brother of R.<br>
II. R is the son of Q.<br>
<strong>Test I alone:</strong> no link to Q. <strong>II alone:</strong> no link to P. <strong>Combine:</strong> R is Q's son, P is R's brother → P is also Q's son (assuming standard family relations) → answer: son.<br>
<strong>Answer: C.</strong></div>
<div class="example"><strong>Example 10 (speed).</strong> Question: How long does a train take to cover 120 km?<br>
I. The train's speed is 60 km/h.<br>
II. The train leaves at 9 a.m. and reaches at 11 a.m.<br>
<strong>Test I alone:</strong> time = 120/60 = 2 hours → sufficient (we do not need the actual clock time).<br>
<strong>Test II alone:</strong> 9 a.m. to 11 a.m. = 2 hours → sufficient.<br>
<strong>Answer: E</strong> (either statement alone is sufficient).</div>
<div class="trap"><strong>Trap:</strong> read what is asked. If the question asks "how long" (duration), Statement II alone gives 2 hours directly. If it asked "at what time did it reach", Statement I would not be sufficient.</div>`
      },
      {
        h: "5 · 'Either alone' (E) and 'both needed' (C) — telling them apart",
        body: `<p>These two options confuse students most. Compare:</p>
<ul>
<li><strong>C (both needed):</strong> Statement I gives only part of the answer, Statement II gives the other part, and no single statement is complete.</li>
<li><strong>E (either alone):</strong> Statement I by itself gives the unique answer, AND Statement II by itself also gives the unique answer — possibly by a different route.</li>
</ul>
<div class="example"><strong>Example 11.</strong> Question: A and B together can finish a job in 6 days. How many days will A alone take?<br>
I. B alone takes 18 days.<br>
II. A is twice as fast as B.<br>
<strong>Test I alone:</strong> 1/A = 1/6 − 1/18 = 3/18 − 1/18 = 2/18 = 1/9 → A = 9 days. Sufficient.<br>
<strong>Test II alone:</strong> speed ratio A : B = 2 : 1. Together they do 1/6 per day, so A does 2/3 of it = 1/9 per day → A alone = 9 days. Sufficient.<br>
Both alone work → <strong>E</strong>.</div>
<div class="example"><strong>Example 12.</strong> Question: What is the area of a rectangle?<br>
I. Length = 8 cm.<br>
II. Perimeter = 24 cm.<br>
<strong>Test I alone:</strong> breadth unknown. Not sufficient.<br>
<strong>Test II alone:</strong> 2(l + b) = 24 → l + b = 12, many pairs. Not sufficient.<br>
<strong>Combine:</strong> l = 8 → b = 4 → area = 32 cm². Sufficient.<br>
<strong>Answer: C.</strong></div>
<div class="callout"><strong>Check for E:</strong> before choosing C, quickly ask "Could I get the answer from II alone, by a different method?" If yes, the answer is E.</div>`
      },
      {
        h: "6 · Traps and exam strategy",
        body: `<ul>
<li><strong>Do not solve more than needed.</strong> Once a statement gives a unique answer, mark <em>sufficient</em> and move on — save time.</li>
<li><strong>Do not use outside assumptions:</strong> "x is a natural number", "ages are whole years", "the figure is drawn to scale" — only if stated or mathematically implied.</li>
<li><strong>Two values = not sufficient.</strong> x² = 25 gives x = 5 or −5, so not unique unless sign is fixed.</li>
<li><strong>Yes/No questions:</strong> a definite "No" is still sufficient! In Example 2, both statements gave a definite "No" and that counted as sufficient.</li>
<li><strong>Redundant statements:</strong> if both say the same thing in different words, combining them adds nothing → D.</li>
<li><strong>Units and hidden information:</strong> "two-digit number" already limits x to 10–99; "prime number" limits possibilities; "positive" removes negatives. Use facts from the question itself.</li>
<li><strong>Don't mix testing order:</strong> test I alone, then II alone, only then together. Keep I's information out of II's test.</li>
<li><strong>Time:</strong> DS questions are usually quick (30–45 seconds). If you are solving a full equation, pause and ask if you only needed to know <em>whether</em> it can be solved.</li>
</ul>
<div class="example"><strong>Example 13 (definite 'No' is sufficient).</strong> Question: Is the number a multiple of 10?<br>
I. The number ends in 5.<br>
A number ending in 5 is never a multiple of 10 → definite "No" → Statement I alone is sufficient.</div>
<div class="callout"><strong>Remember this:</strong> sufficient = one definite answer, yes or no. Test I alone → test II alone → only then combine. Choose E when either alone works, C when both are needed, D when even both fail.</div>`
      }
    ],
    takeaways: [
      "A = I alone sufficient; B = II alone sufficient; C = both together necessary; D = even both not sufficient; E = either alone sufficient.",
      "'Sufficient' means exactly one answer (or a definite Yes/No), not necessarily a numerical value.",
      "Test each statement independently with no information from the other; combine only if both fail alone.",
      "A definite 'No' is still a sufficient answer in Yes/No questions.",
      "Two unknowns need two independent equations; a square can give two roots, so not unique unless sign is fixed.",
      "If both statements give the same information, combining adds nothing → D.",
      "If either statement alone yields the answer (even by different routes) → E, not C.",
      "Check what is asked: duration vs clock time, area vs perimeter, x vs x + y."
    ]
  },

  {
    id: "reason-statement-conclusion",
    track: "full",
    subject: "Reasoning",
    mustSprint: false,
    title: "Statement & conclusion from zero",
    subtitle: "Decide which conclusions logically follow from a statement — using strict logic, not opinion.",
    read: 11,
    intro: "A statement–conclusion question gives a short statement (a fact, report or announcement) and two or more conclusions. You must decide which conclusion follows from the statement alone. 'Follows' has a strict meaning: if the statement is true, the conclusion must also be true. Your personal opinion, general knowledge or likely consequences do not count unless the statement logically forces them. This chapter builds that strict habit with clear rules and worked examples.",
    sections: [
      {
        h: "1 · What 'follows' means",
        body: `<p>A <strong>statement</strong> is a piece of information given as true. A <strong>conclusion</strong> is a claim derived from it. A conclusion <strong>follows</strong> only when it is necessarily true whenever the statement is true.</p>
<p><strong>The standard answer options</strong> (usually):</p>
<ul>
<li>Only conclusion I follows</li>
<li>Only conclusion II follows</li>
<li>Both I and II follow</li>
<li>Neither I nor II follows</li>
</ul>
<p><strong>Three tests for a conclusion:</strong></p>
<ol>
<li><strong>Does it need extra information?</strong> If yes → does not follow.</li>
<li><strong>Is it an extreme claim?</strong> Words like <em>all, only, never, completely, definitely, every</em> usually go beyond the statement → does not follow.</li>
<li><strong>Is it a possible but not certain result?</strong> "May" conclusions are usually not treated as following unless the statement makes the possibility a logical necessity. In this exam, stick to what must be true.</li>
</ol>
<div class="callout"><strong>Golden rule:</strong> assume the statement is 100% true, and assume nothing else. Do not ask "is this realistic?" Ask "does the statement force this?"</div>`
      },
      {
        h: "2 · Conclusions that simply restate or paraphrase",
        body: `<p>The easiest conclusion to accept is one that repeats the statement in different words, or gives its direct logical meaning. These almost always follow.</p>
<div class="example"><strong>Example 1.</strong> Statement: "All the trains of Northern Railway are running late due to dense fog."<br>
Conclusions: I. Trains are running late. II. The fog is dense in the area where the trains run.<br>
<strong>I:</strong> direct restatement → follows.<br>
<strong>II:</strong> the statement itself says the delay is due to dense fog → follows.<br>
<strong>Answer: Both I and II follow.</strong></div>
<div class="example"><strong>Example 2.</strong> Statement: "The railway authority has increased the number of trains on the route during the festival season."<br>
Conclusions: I. More passengers are expected during the festival season. II. Existing trains were running late.<br>
<strong>I:</strong> extra trains are added when more passengers are expected → follows.<br>
<strong>II:</strong> lateness is not mentioned → does not follow.<br>
<strong>Answer: Only I follows.</strong></div>`
      },
      {
        h: "3 · Conclusions that go too far",
        body: `<p>Examiners create wrong conclusions by adding certainty, scope or a reason the statement never gave.</p>
<div class="example"><strong>Example 3.</strong> Statement: "The government has decided to ban all diesel vehicles in the capital from next year."<br>
Conclusions: I. Pollution levels in the capital may decrease. II. All diesel vehicle owners will switch to petrol vehicles.<br>
<strong>I:</strong> banning diesel vehicles is aimed at reducing pollution, and "may decrease" is a reasonable direct implication — usually taken as following in exam logic.<br>
<strong>II:</strong> "all owners will switch to petrol" is extreme and assumes owners' behaviour → does not follow.<br>
<strong>Answer: Only I follows.</strong></div>
<div class="example"><strong>Example 4.</strong> Statement: "A large number of students from that college failed to get jobs last year."<br>
Conclusions: I. The quality of education in the college is poor. II. The students did not study well.<br>
<strong>I:</strong> the statement gives no reason for unemployment — it could be the job market, not college quality → does not follow.<br>
<strong>II:</strong> blames students without any evidence → does not follow.<br>
<strong>Answer: Neither I nor II follows.</strong></div>
<div class="trap"><strong>Trap:</strong> do not supply a cause. The statement says <em>what</em> happened, not <em>why</em>. Any conclusion that invents a reason is usually wrong.</div>`
      },
      {
        h: "4 · Statements with numbers, percentages and comparisons",
        body: `<p>When the statement has numbers, conclusions often twist them — reversing the comparison, turning a rise into a fall, or treating a percentage as an absolute number.</p>
<div class="example"><strong>Example 5.</strong> Statement: "Company X has reported a 25% rise in profits this quarter."<br>
Conclusions: I. The company's profit this quarter is higher than in the previous quarter. II. The company will pay higher dividends to shareholders.<br>
<strong>I:</strong> a 25% rise means profit is higher → follows.<br>
<strong>II:</strong> dividend policy is not mentioned → does not follow.<br>
<strong>Answer: Only I follows.</strong></div>
<div class="example"><strong>Example 6.</strong> Statement: "In a school, 60% of the students are girls and 40% are boys. All girls play chess."<br>
Conclusions: I. Some chess players are girls. II. All chess players are girls.<br>
<strong>I:</strong> all girls play chess and there are girls → some chess players are girls → follows.<br>
<strong>II:</strong> boys may also play chess; the statement does not say only girls play → does not follow.<br>
<strong>Answer: Only I follows.</strong></div>
<div class="example"><strong>Example 7.</strong> Statement: "A is taller than B and B is taller than C."<br>
Conclusions: I. A is taller than C. II. C is the shortest of the three.<br>
<strong>I:</strong> A &gt; B &gt; C → A &gt; C → follows.<br>
<strong>II:</strong> C is below both A and B → shortest of the three → follows.<br>
<strong>Answer: Both follow.</strong></div>
<div class="trap"><strong>Trap:</strong> "Some" conclusions from "all" statements: if all A are B, then some B are A follows, but "all B are A" does not. Reverse is not automatic.</div>`
      },
      {
        h: "5 · 'Only', 'all', 'some' and syllogism-style conclusions",
        body: `<p>Some statement–conclusion questions use categorical sentences (all, some, no). Treat them exactly like syllogism:</p>
<ul>
<li>"All A are B" → every A is inside B. It does <em>not</em> mean all B are A.</li>
<li>"Some A are B" → at least one A is B; it is reversible: some B are A.</li>
<li>"No A is B" → no overlap; it is reversible: no B is A.</li>
<li>Chain: All A are B, all B are C → all A are C (valid); some A are C (valid).</li>
</ul>
<div class="example"><strong>Example 8.</strong> Statement: "All artists are creative. All creative people are imaginative."<br>
Conclusions: I. All artists are imaginative. II. Some imaginative people are artists.<br>
<strong>I:</strong> artists ⊂ creative ⊂ imaginative → follows.<br>
<strong>II:</strong> all artists are imaginative and there are artists → at least some imaginative people are artists → follows.<br>
<strong>Answer: Both follow.</strong></div>
<div class="example"><strong>Example 9.</strong> Statement: "Only good athletes are selected for the national camp."<br>
Conclusions: I. All good athletes will be selected. II. Some good athletes are selected.<br>
"Only good athletes are selected" means: selected → good athlete (good athlete is necessary, not sufficient).<br>
<strong>I:</strong> reverses it (all good athletes selected) → does not follow.<br>
<strong>II:</strong> whether any athletes are selected is not stated → does not follow.<br>
<strong>Answer: Neither follows.</strong></div>
<div class="callout"><strong>Only X are Y:</strong> means "every Y is X". It never means "every X is Y". Write it as Y → X and check the direction of every conclusion.</div>`
      },
      {
        h: "6 · Worked mixed set and exam strategy",
        body: `<p><strong>Step method:</strong></p>
<ol>
<li>Read the statement once and summarise its exact fact in one line (who did what, what changed).</li>
<li>Read each conclusion separately and write ✓ or ✗ with a one-word reason: restatement, direct result, extra cause, extreme, reverse.</li>
<li>Choose the option matching your ✓ list.</li>
</ol>
<div class="example"><strong>Example 10.</strong> Statement: "Due to heavy rain, the annual sports meet of the college has been postponed to next week."<br>
Conclusions: I. The sports meet will now be held next week. II. It rained heavily.<br>
<strong>I:</strong> the statement directly says it is postponed to next week → follows.<br>
<strong>II:</strong> the statement gives heavy rain as the reason → follows.<br>
<strong>Answer: Both follow.</strong></div>
<div class="example"><strong>Example 11.</strong> Statement: "The price of onions has doubled in the last one month."<br>
Conclusions: I. The price of onions is higher than it was a month ago. II. Onion farmers will become rich.<br>
<strong>I:</strong> doubling means higher than before → follows.<br>
<strong>II:</strong> farmers' income depends on many things (costs, crop, middlemen); not forced → does not follow.<br>
<strong>Answer: Only I follows.</strong></div>
<div class="trap"><strong>Common traps to remember:</strong>
<ul>
<li><strong>Extra reason trap:</strong> "because" conclusions not supported by the statement.</li>
<li><strong>Extreme word trap:</strong> all, only, never, completely, every.</li>
<li><strong>Future prediction trap:</strong> "will definitely happen" from a current report.</li>
<li><strong>Reversal trap:</strong> "all A are B" does not mean "all B are A".</li>
<li><strong>Opinion trap:</strong> what seems desirable is not what follows logically.</li>
</ul>
</div>
<div class="callout"><strong>Remember this:</strong> a conclusion follows only if the statement forces it. Accept restatements and direct results; reject invented causes, extreme words and reversals.</div>`
      }
    ],
    takeaways: [
      "'Follows' means necessarily true whenever the statement is true — no outside knowledge or opinion.",
      "Conclusions that restate the statement or give its direct result usually follow.",
      "Reject conclusions that invent a cause, predict the future with certainty, or use extreme words (all, only, never, completely).",
      "A definite 'may' that is directly aimed at by the statement can follow; a random possibility does not.",
      "'All A are B' never gives 'All B are A'; 'some' is reversible; 'no' is reversible.",
      "'Only X are Y' means every Y is X, not every X is Y.",
      "For numerical statements, check exact direction: rise vs fall, percentage vs absolute.",
      "Write a one-word reason for each conclusion (restatement / direct result / extra cause / extreme / reverse)."
    ]
  },

  {
    id: "reason-courses-action",
    track: "full",
    subject: "Reasoning",
    mustSprint: false,
    title: "Statement & courses of action",
    subtitle: "Choose actions that are practical, relevant and proportionate — reject extreme or unrelated ones.",
    read: 10,
    intro: "A courses-of-action question gives a statement describing a problem or situation, followed by two suggested actions. You must decide which action logically follows — meaning it is a practical, relevant and proportionate step to deal with the situation. This is not about what you would personally like to do; it is about which action actually addresses the problem. Learn the tests, and the answer usually becomes obvious in one reading.",
    sections: [
      {
        h: "1 · What a 'course of action' must satisfy",
        body: `<p>The statement tells you something that has happened or is happening. A <strong>course of action</strong> is a step proposed to solve, reduce or handle the situation. An action follows if it passes these tests:</p>
<ol>
<li><strong>Practical:</strong> it can actually be done (not impossible or imaginary).</li>
<li><strong>Relevant:</strong> it deals with the problem described in the statement, not something else.</li>
<li><strong>Proportionate:</strong> it is not extreme or excessive for the size of the problem.</li>
<li><strong>Addresses the cause or gives immediate relief:</strong> it should prevent the problem or reduce its effect.</li>
<li><strong>Within proper authority / appropriate:</strong> the person or body asked to act is the right one.</li>
<li><strong>Not merely a comment, promise or blame:</strong> "should be ashamed", "should think", "should apologise" are not actions.</li>
</ol>
<p><strong>Standard answer choices:</strong></p>
<ul>
<li>Only I follows</li>
<li>Only II follows</li>
<li>Both I and II follow</li>
<li>Neither I nor II follows</li>
</ul>
<div class="callout"><strong>Key habit:</strong> test each action separately against the statement. If the action solves the stated problem or clearly reduces it, it follows. If it goes beyond the problem, is extreme, or is unrelated, it does not.</div>`
      },
      {
        h: "2 · Actions that follow: direct solutions and remedies",
        body: `<div class="example"><strong>Example 1.</strong> Statement: "The number of road accidents at a busy junction has increased sharply in the last two months."<br>
Actions: I. The traffic police should deploy additional personnel at the junction and investigate the causes of the accidents. II. The junction should be permanently closed to all traffic.<br>
<strong>I:</strong> practical, relevant, and directly addresses the rise in accidents → follows.<br>
<strong>II:</strong> extreme — closing a busy junction permanently punishes all traffic and is not proportionate → does not follow.<br>
<strong>Answer: Only I follows.</strong></div>
<div class="example"><strong>Example 2.</strong> Statement: "The railway has received many complaints about dirty coaches and unclean toilets on a route."<br>
Actions: I. The railway should deploy more cleaning staff and conduct regular inspections on that route. II. Passengers should stop travelling on that route.<br>
<strong>I:</strong> directly improves cleanliness and checks it → follows.<br>
<strong>II:</strong> asking passengers to stop travelling does not solve the railway's service problem and is unreasonable → does not follow.<br>
<strong>Answer: Only I follows.</strong></div>
<div class="example"><strong>Example 3.</strong> Statement: "A large number of trees in the city are being cut down illegally."<br>
Actions: I. The civic authority should increase patrolling and take strict action against those felling trees illegally. II. Citizens should plant trees on their rooftops.<br>
<strong>I:</strong> directly stops illegal felling → follows.<br>
<strong>II:</strong> planting trees is good in general but does not address <em>illegal cutting</em> described in the statement → does not follow.<br>
<strong>Answer: Only I follows.</strong></div>
<div class="trap"><strong>Trap:</strong> a "good" action is not automatically a following action. It must tackle the exact problem in the statement. Rooftop plantation is good, but the problem is illegal felling.</div>`
      },
      {
        h: "3 · When both actions follow",
        body: `<p>Both follow when each action is independently practical and together they handle different aspects of the same problem (for example, immediate action and long-term remedy, or stopping a violation and preventing its repetition).</p>
<div class="example"><strong>Example 4.</strong> Statement: "A factory is releasing untreated chemical waste into a river, polluting the water used by nearby villages."<br>
Actions: I. The pollution control board should immediately inspect the factory and take action against it. II. The factory should be directed to install a water treatment plant before discharging waste.<br>
<strong>I:</strong> immediate enforcement against the violation → follows.<br>
<strong>II:</strong> long-term remedy that prevents future pollution → follows.<br>
Both actions are practical, relevant and complementary.<br>
<strong>Answer: Both I and II follow.</strong></div>
<div class="example"><strong>Example 5.</strong> Statement: "Many passengers are falling ill after eating stale food sold by unauthorised vendors at a railway station."<br>
Actions: I. The railway administration should immediately remove unauthorised vendors and check the quality of food sold at the station. II. Passengers should be made aware through announcements and notices to buy food only from authorised stalls.<br>
<strong>I:</strong> stops the immediate source of illness → follows.<br>
<strong>II:</strong> reduces risk by informing passengers → follows.<br>
<strong>Answer: Both I and II follow.</strong></div>
<div class="callout"><strong>Both-follow clue:</strong> one action is usually immediate (stop/check/punish) and the other is preventive or awareness-based (train, install, inform). If both pass the tests, choose "both".</div>`
      },
      {
        h: "4 · When neither follows",
        body: `<div class="example"><strong>Example 6.</strong> Statement: "Some employees of a company often arrive late to work."<br>
Actions: I. The company should immediately dismiss all such employees. II. The company should reduce the salaries of all employees.<br>
<strong>I:</strong> extreme — dismissal for lateness is disproportionate; warning or inquiry should come first → does not follow.<br>
<strong>II:</strong> punishes everyone, including those who are punctual, and does not address lateness → does not follow.<br>
<strong>Answer: Neither I nor II follows.</strong></div>
<div class="example"><strong>Example 7.</strong> Statement: "The prices of vegetables have risen sharply in the past week."<br>
Actions: I. The government should immediately ban the sale of all vegetables. II. Consumers should stop eating vegetables.<br>
<strong>I:</strong> extreme and impractical — banning essential food does not solve the price problem → does not follow.<br>
<strong>II:</strong> unreasonable and does not address the cause → does not follow.<br>
<strong>Answer: Neither I nor II follows.</strong></div>
<div class="example"><strong>Example 8.</strong> Statement: "A bridge on the highway has developed cracks and heavy vehicles pass over it daily."<br>
Actions: I. The highway authority should immediately restrict heavy vehicles and repair the bridge. II. Drivers should ignore the cracks.<br>
<strong>I:</strong> practical, prevents an accident, fixes the problem → follows.<br>
<strong>II:</strong> unsafe and irresponsible → does not follow.<br>
<strong>Answer: Only I follows.</strong></div>`
      },
      {
        h: "5 · The elimination checklist",
        body: `<p>For each proposed action, ask:</p>
<table>
<thead><tr><th>If the action…</th><th>Then it…</th></tr></thead>
<tbody>
<tr><td>directly stops, reduces or solves the stated problem</td><td><strong>follows</strong></td></tr>
<tr><td>is a practical preventive or awareness step related to the problem</td><td><strong>follows</strong></td></tr>
<tr><td>is extreme (dismiss all, ban everything, permanently close, punish everyone)</td><td>does not follow</td></tr>
<tr><td>is unrelated to the problem</td><td>does not follow</td></tr>
<tr><td>is a mere comment, regret, promise or blame</td><td>does not follow</td></tr>
<tr><td>depends on something impossible or unverifiable</td><td>does not follow</td></tr>
<tr><td>is less effective than an available alternative but still sane? (Exam usually accepts any practical positive step)</td><td>usually follows</td></tr>
</tbody>
</table>
<div class="example"><strong>Example 9.</strong> Statement: "Many students in a school are failing in mathematics." Actions: I. The school should arrange remedial classes and identify weak students. II. The mathematics teacher should be suspended.<br>
I is direct and practical → follows. II is punitive without inquiry and extreme → does not follow. <strong>Answer: Only I follows.</strong></div>
<div class="example"><strong>Example 10.</strong> Statement: "A crowded train was delayed for six hours in summer and passengers suffered from lack of water." Actions: I. The railway should ensure drinking water is available and keep passengers informed during such delays. II. The railway should immediately cancel all trains on the route in summer.<br>
I is practical and addresses suffering → follows. II is extreme and would create more hardship → does not follow. <strong>Answer: Only I follows.</strong></div>
<div class="trap"><strong>Common traps:</strong>
<ul>
<li><strong>Extreme words:</strong> "all", "immediately dismiss", "permanently ban", "close down" — usually wrong.</li>
<li><strong>Blame action:</strong> "the concerned officer should be transferred/suspended" without any inquiry — usually wrong.</li>
<li><strong>Unrelated good idea:</strong> looks nice but does not solve the stated problem.</li>
<li><strong>Passing the duty:</strong> "the public should…" when the problem needs the authority to act, unless awareness is genuinely part of the solution.</li>
</ul>
</div>
<div class="callout"><strong>Remember this:</strong> for courses of action ask three questions — Can it be done? Does it target this exact problem? Is it proportionate? If yes to all three, the action follows.</div>`
      }
    ],
    takeaways: [
      "A course of action follows if it is practical, relevant, proportionate, within proper authority, and actually deals with the stated problem.",
      "Direct corrective steps (repair, inspect, deploy staff, enforce rules) usually follow.",
      "Preventive and awareness steps related to the problem can also follow; both I and II may follow.",
      "Reject extreme actions (ban everything, dismiss all, permanently close), blame, mere comments, and unrelated good ideas.",
      "Test each action independently against the statement, not against your personal preference.",
      "Ask: Can it be done? Does it target this exact problem? Is it proportionate?",
      "Good-sounding is not enough — the action must connect to the specific problem in the statement.",
      "Passing the duty to the public is usually wrong unless awareness is directly part of the remedy."
    ]
  },

  {
    id: "reason-decision-making",
    track: "full",
    subject: "Reasoning",
    mustSprint: false,
    title: "Decision making from zero",
    subtitle: "Pick the most appropriate response to a real-life situation — lawful, practical, timely and people-first.",
    read: 10,
    intro: "Decision making questions give you a situation and a few possible responses. You must choose the best and most appropriate course of action — the one a sensible, honest and responsible person in that position would take. There is usually one option that is lawful, practical, timely and protects people, while the others are careless, extreme, selfish or dishonest. This chapter gives a clear priority order, railway-flavoured examples, and the traps that make a wrong option look attractive.",
    sections: [
      {
        h: "1 · What makes a decision 'most appropriate'",
        body: `<p>There is rarely a perfect option. You must choose the <strong>best among the given options</strong>. Judge each option on five tests:</p>
<ol>
<li><strong>Safety and human welfare first:</strong> protect life, health and dignity. In an emergency, act immediately to prevent harm.</li>
<li><strong>Lawful and ethical:</strong> follow rules and honesty; refuse bribes, cheating and shortcuts.</li>
<li><strong>Practical and within your authority:</strong> do what a person in your role can actually do; escalate to the right authority when needed.</li>
<li><strong>Timely:</strong> a delayed response to an emergency is a wrong response.</li>
<li><strong>Addresses the cause fairly:</strong> listen, verify facts, then act proportionately — do not punish the innocent or act on anger.</li>
</ol>
<div class="callout"><strong>Priority ladder (use it when two options look good):</strong> <strong>Life/safety</strong> &gt; <strong>Law and integrity</strong> &gt; <strong>Service to the public</strong> &gt; <strong>Fixing the problem at its cause</strong> &gt; <strong>Keeping everyone happy</strong>.</div>
<p><strong>Typical wrong options:</strong> ignoring the problem; acting beyond your power; extreme punishment; dishonesty or personal favour; passing the blame; doing something unrelated.</p>`
      },
      {
        h: "2 · Emergency and safety situations",
        body: `<p>When there is danger to life, the correct decision is <strong>immediate protective action + informing the right authorities</strong>. Do not stop to argue, blame or protect property.</p>
<div class="example"><strong>Example 1.</strong> You are a station master and hear that gas is leaking in a crowded coach.<br>
Options: A) Evacuate passengers from the coach and nearby area, stop the train, and inform emergency services and senior authorities. B) Announce that passengers should remain calm and continue normal operations. C) Start an inquiry into who caused the leak.<br>
<strong>A</strong> puts safety first and is immediate and practical. B ignores danger; C delays action. <strong>Answer: A.</strong></div>
<div class="example"><strong>Example 2.</strong> You notice smoke and sparks from an electrical panel in your office.<br>
Options: A) Switch off the main power, raise the alarm, evacuate people and call the fire service. B) Throw water on the panel. C) Finish your work and leave quietly.<br>
<strong>A</strong> is safe and immediate. Water on an electrical panel can cause electrocution (B wrong); ignoring is dangerous (C wrong). <strong>Answer: A.</strong></div>
<div class="example"><strong>Example 3.</strong> A passenger suddenly collapses on a platform and is not breathing.<br>
Options: A) Call the railway medical helpline/emergency ambulance, inform station staff, and give first aid if trained. B) Wait for the passenger to recover on their own. C) Move the passenger to a nearby shop and continue your duty.<br>
<strong>A</strong> is the only timely, helpful action. <strong>Answer: A.</strong></div>`
      },
      {
        h: "3 · Integrity at work",
        body: `<p>When honesty and efficiency seem to conflict, the right option <strong>follows rules and verifies facts</strong>. Helping someone by breaking rules is wrong; punishing someone without evidence is also wrong.</p>
<div class="example"><strong>Example 4.</strong> A colleague asks you to approve a bill without proper supporting documents because the deadline is today.<br>
Options: A) Politely refuse and ask for the required documents; if urgent, escalate the matter to your superior as per procedure. B) Approve it to help your colleague meet the deadline. C) Report your colleague to the police immediately.<br>
<strong>A</strong> is honest and practical. B is improper; C is extreme. <strong>Answer: A.</strong></div>
<div class="example"><strong>Example 5.</strong> A person offers you money to get their pending file cleared first.<br>
Options: A) Refuse the money, explain that the file will be processed in turn, and report the offer to your superior if repeated. B) Accept the money since the file will be cleared anyway. C) Take the money and delete the file.<br>
<strong>A</strong> upholds integrity and is practical. <strong>Answer: A.</strong></div>
<div class="example"><strong>Example 6.</strong> You find a wallet with money and an identity card on a train seat after passengers have left.<br>
Options: A) Hand it over to the station master or railway police with a record, so it can be returned to the owner. B) Keep it because no one saw you. C) Leave it on the seat.<br>
<strong>A</strong> is honest and responsible. <strong>Answer: A.</strong></div>
<div class="trap"><strong>Trap:</strong> "Help the colleague" sounds kind, but breaking procedure is not a good decision. Kindness never means dishonesty or unsafe shortcuts.</div>`
      },
      {
        h: "4 · Handling people and conflicts",
        body: `<p>With angry or conflicting people, the best option is usually to <strong>stay calm, listen, verify and solve according to rules</strong> — not to shout, threaten or surrender the rules.</p>
<div class="example"><strong>Example 7.</strong> Two passengers in a reserved coach are arguing loudly because both claim the same seat.<br>
Options: A) Intervene calmly, check both tickets, and politely ask the passenger without the valid ticket to move, offering help to find their correct seat. B) Shout at both and ask them to leave the coach. C) Ignore them because it is not your duty.<br>
<strong>A</strong> resolves the conflict fairly and calmly → best. <strong>Answer: A.</strong></div>
<div class="example"><strong>Example 8.</strong> A train is delayed for several hours in summer and angry passengers surround you, demanding answers.<br>
Options: A) Listen patiently, apologise for the inconvenience, explain the reason clearly, arrange drinking water, and give regular updates. B) Tell them to complain to the head office and walk away. C) Promise a large compensation that you are not authorised to give.<br>
<strong>A</strong> is transparent, practical and service-oriented. C makes a false promise → wrong. <strong>Answer: A.</strong></div>
<div class="example"><strong>Example 9.</strong> A ticketless passenger says she boarded the train in an emergency and could not buy a ticket. You are the ticket examiner.<br>
Options: A) Verify her statement politely, explain the rule, and take the action permitted under rules (such as issuing a ticket with the applicable charge), treating her with dignity. B) Humiliate her and force her to get off at the next station regardless of circumstances. C) Let her travel without any ticket or record.<br>
<strong>A</strong> balances rules with humanity. B is harsh and unlawful in procedure; C breaks the rules. <strong>Answer: A.</strong></div>`
      },
      {
        h: "5 · Supervision and fairness",
        body: `<div class="example"><strong>Example 10.</strong> An employee in your team is consistently late for work.<br>
Options: A) Talk to the employee privately to find out the reason, remind them of the rules, and take formal action if the problem continues. B) Immediately suspend the employee. C) Ignore the behaviour because everyone has problems.<br>
<strong>A</strong> is fair, lawful and addresses the cause. B is premature; C fails your duty. <strong>Answer: A.</strong></div>
<div class="example"><strong>Example 11.</strong> A junior employee makes a mistake that causes a small delay, and your manager asks what happened.<br>
Options: A) Report the facts truthfully, take responsibility for the team, and propose a way to avoid the mistake in future. B) Blame the junior employee completely so that you are not held responsible. C) Hide the mistake and hope nobody notices.<br>
<strong>A</strong> is honest and constructive. <strong>Answer: A.</strong></div>
<div class="example"><strong>Example 12.</strong> You are supervising a queue and notice someone trying to enter from the side without waiting.<br>
Options: A) Politely direct the person to the end of the queue and ensure orderly entry for everyone. B) Push the person out. C) Allow them because they look in a hurry.<br>
<strong>A</strong> is calm, fair and maintains order. <strong>Answer: A.</strong></div>
<div class="callout"><strong>Public-service mindset:</strong> in railway and government situations, the best options combine courtesy with firmness: help the public, follow the rule, keep safety, and never take personal revenge or favours.</div>`
      },
      {
        h: "6 · Elimination method and traps",
        body: `<p><strong>Method:</strong> read the situation and identify the main problem (safety? dishonesty? conflict? service?). Then eliminate options that are:</p>
<ul>
<li><strong>Passive:</strong> ignore, delay, wait, leave it.</li>
<li><strong>Extreme or violent:</strong> shout, push, dismiss immediately, punish everyone.</li>
<li><strong>Unauthorised:</strong> promise money, close the office, give orders beyond your role.</li>
<li><strong>Dishonest or unfair:</strong> take a bribe, blame a junior, hide a mistake, break a rule for a friend.</li>
<li><strong>Out of scope:</strong> unrelated activity or passing the blame to someone else.</li>
</ul>
<p>Among the remaining serious options, choose the one that is most immediate, lawful and practical for your position.</p>
<div class="example"><strong>Example 13.</strong> You are a clerk and notice that a file contains a spelling error in a name after it has been submitted. Options: A) Inform your superior and correct it as per procedure. B) Ignore it because it is small. C) Change the document secretly without informing anyone.<br>
<strong>A</strong> is transparent and correct. B risks problems later; C is improper recording practice. <strong>Answer: A.</strong></div>
<div class="example"><strong>Example 14.</strong> A customer is rude to you despite your best efforts. Options: A) Stay calm, listen, and try to solve the actual issue; involve a senior if the behaviour becomes abusive. B) Reply rudely. C) Refuse to help them at all.<br>
<strong>A</strong> is professional. <strong>Answer: A.</strong></div>
<div class="trap"><strong>Traps to avoid:</strong>
<ul>
<li><strong>Looks helpful but breaks rules:</strong> favouring someone or bypassing documents.</li>
<li><strong>Looks strict but is excessive:</strong> punishment before inquiry.</li>
<li><strong>Looks safe but is inactive:</strong> "inform the police" when immediate evacuation is needed first.</li>
<li><strong>Feels satisfying but is emotional:</strong> scolding, arguing or taking revenge.</li>
<li><strong>Promises what you cannot deliver:</strong> compensation or exceptions beyond your authority.</li>
</ul>
</div>
<div class="callout"><strong>Remember this:</strong> the best decision protects life first, follows the law, acts immediately where needed, respects people, and remedies the real problem within your authority.</div>`
      }
    ],
    takeaways: [
      "Pick the best among the given options — there is no perfect option, only the most appropriate one.",
      "Priority ladder: life/safety > law and integrity > public service > fixing the cause > keeping everyone happy.",
      "In emergencies: act immediately to protect people, raise the alarm, call the right help, and inform authorities.",
      "Integrity: never accept favours or bribes; refuse to bypass rules; report honestly.",
      "Conflict: stay calm, listen, verify facts, follow rules, treat people with dignity.",
      "Supervision: inquire before punishing; take responsibility; be fair to everyone.",
      "Eliminate passive, extreme, unauthorised, dishonest or unrelated options.",
      "Never make promises (like compensation) beyond your authority."
    ]
  },

  {
    id: "reason-maps",
    track: "full",
    subject: "Reasoning",
    mustSprint: false,
    title: "Maps: directions, scale & routes",
    subtitle: "Read map symbols and scale, find relative directions, trace routes and calculate real distances.",
    read: 10,
    intro: "Map questions test whether you can read a simple map: its directions, symbols, scale, and positions of places. You do not need to memorise any map. You only need four skills: (1) know that on a standard map north is at the top, (2) find the direction of one place from another, (3) use the scale to convert map distance to real distance, and (4) follow a route with turns. This chapter teaches each skill with examples.",
    sections: [
      {
        h: "1 · Map basics: directions, legend and scale",
        body: `<p>A <strong>map</strong> is a drawing of an area as seen from above. Every good map has three things you must check before answering:</p>
<ul>
<li><strong>Direction:</strong> by convention, <strong>north is at the top</strong> of the map, south at the bottom, west on the left and east on the right. A compass rose or arrow marked N confirms it. If an arrow marks north in another direction, rotate the map in your mind so north is up.</li>
<li><strong>Legend (key):</strong> explains symbols — for example, a cross for a hospital, a flag for a school, a dashed line for a footpath, a thick line for a highway, blue for water, green for forest.</li>
<li><strong>Scale</strong> tells how map distance relates to real distance: for example <strong>1 cm = 5 km</strong>, or a ratio like 1 : 500,000.</li>
</ul>
<table>
<thead><tr><th>Term</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>Cardinal directions</td><td>North (N), South (S), East (E), West (W)</td></tr>
<tr><td>Ordinal directions</td><td>North-East (NE), North-West (NW), South-East (SE), South-West (SW)</td></tr>
<tr><td>Scale</td><td>Ratio of map distance to actual distance (e.g., 1 cm = 10 km)</td></tr>
<tr><td>Route</td><td>The path followed from one place to another along roads/lines shown on the map</td></tr>
</tbody>
</table>
<div class="example"><strong>Example 1.</strong> On a map, 1 cm represents 5 km. What real distance is represented by 4.6 cm?<br>
Real distance = 4.6 × 5 = <strong>23 km</strong>.<br>
<strong>Example 2.</strong> A map has scale 1 cm = 20 km. The distance between two towns on the map is 3.5 cm. What is the actual distance?<br>
3.5 × 20 = <strong>70 km</strong>.</div>
<div class="trap"><strong>Trap:</strong> check the units of the scale. "1 cm = 10 km" and "1 cm = 10 m" are very different. Multiply the map distance by the value of 1 cm, and give the answer in the unit asked.</div>`
      },
      {
        h: "2 · Finding relative directions on a map",
        body: `<p>To find the direction of B from A, draw a small plus (+) at A with north up. See which arm B falls in:</p>
<ul>
<li>B is above A and to the right → NE; above and left → NW.</li>
<li>B is below A and to the right → SE; below and left → SW.</li>
<li>B is straight up → N; straight down → S; right → E; left → W.</li>
</ul>
<p><strong>Reading a grid map:</strong> letters along the bottom name the columns from west to east; numbers along the side name the rows from north to south. So cell <code>C2</code> is in the 3rd column from the west and the 2nd row from the north.</p>
<div class="example"><strong>Example 3.</strong> In a grid map, the Station is at A3 and the Hospital is at B2. In which direction is the Hospital from the Station?<br>
<strong>Step 1:</strong> B is to the east of A (column increases). Row 2 is north of row 3 (row number decreases upward).<br>
<strong>Step 2:</strong> East + north = <strong>north-east</strong>.<br>
<strong>Example 4.</strong> A map shows: A is 4 km west of B; C is 3 km south of A. Find the direction of C from B.<br>
<strong>Step 1:</strong> Put A at (−4, 0), B at (0, 0). C is south of A → C = (−4, −3).<br>
<strong>Step 2:</strong> From B, C is to the west (negative x) and south (negative y) → <strong>south-west</strong>.<br>
<strong>Example 5.</strong> In the same map, how far is C from B?<br>
Distance = √[(0 − (−4))² + (0 − (−3))²] = √(16 + 9) = √25 = <strong>5 km</strong>.</div>
<div class="callout"><strong>Grid tip:</strong> east always increases the column letter; north always decreases the row number (because row 1 is at the top).</div>`
      },
      {
        h: "3 · Turns, routes and final direction",
        body: `<p>Route questions describe a person moving on a map: "walks 3 km north, turns right, walks 4 km…". Solve them by drawing the path on rough paper and tracking both <strong>position</strong> and <strong>facing direction</strong>.</p>
<p><strong>Right/left turns depend on the direction you face:</strong></p>
<table>
<thead><tr><th>Facing</th><th>Right turn →</th><th>Left turn →</th></tr></thead>
<tbody>
<tr><td>North</td><td>East</td><td>West</td></tr>
<tr><td>East</td><td>South</td><td>North</td></tr>
<tr><td>South</td><td>West</td><td>East</td></tr>
<tr><td>West</td><td>North</td><td>South</td></tr>
</tbody>
</table>
<div class="example"><strong>Example 6.</strong> A person starts at a point, walks 3 km north, then turns right and walks 4 km. How far is he from the starting point and in which direction?<br>
<strong>Step 1:</strong> Draw: 3 km up, then right (east) 4 km.<br>
<strong>Step 2:</strong> The path forms a right triangle with legs 3 and 4 → distance = √(3² + 4²) = √25 = <strong>5 km</strong>.<br>
<strong>Step 3:</strong> Final position is north and east of the start → <strong>north-east</strong>.</div>
<div class="example"><strong>Example 7.</strong> A person starts facing north, turns 90° clockwise, then 180°, then 90° anticlockwise. Which direction is he facing now?<br>
Start N → 90° clockwise = E → 180° = W → 90° anticlockwise = <strong>South</strong>.</div>
<div class="example"><strong>Example 8.</strong> A person walks 5 km east, turns right and walks 5 km, then turns right and walks 5 km. How far is he from the start?<br>
Start (0,0). East 5 → (5,0). Facing east, right = south → (5, −5). Facing south, right = west → (0, −5).<br>
Distance from (0,0) = 5 km, direction = <strong>south</strong>.</div>
<div class="example"><strong>Example 9 (route on map with speed).</strong> On a map with scale 1 cm = 15 km, a bus route from A to B measures 2 cm. If the bus travels at 30 km/h, how long does the journey take?<br>
Real distance = 2 × 15 = 30 km. Time = distance/speed = 30/30 = <strong>1 hour</strong>.</div>`
      },
      {
        h: "4 · Reading a simple grid map",
        body: `<p>Here is a small grid map. Columns A–D go from west to east; rows 1–4 go from north to south.</p>
<table>
<thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead>
<tbody>
<tr><th>1</th><td>School</td><td>—</td><td>Park</td><td>—</td></tr>
<tr><th>2</th><td>—</td><td>Hospital</td><td>—</td><td>Market</td></tr>
<tr><th>3</th><td>Station</td><td>—</td><td>Library</td><td>—</td></tr>
<tr><th>4</th><td>—</td><td>Bank</td><td>—</td><td>Lake</td></tr>
</tbody>
</table>
<p>(Each grid cell is 2 km × 2 km.)</p>
<div class="example"><strong>Example 10.</strong> The Hospital is at B2 and the Station is at A3. In which direction is the Hospital from the Station?<br>
From A3 to B2: column increases (east), row decreases (north) → <strong>north-east</strong>.<br>
<strong>Example 11.</strong> The Library is at C3 and the Bank is at B4. In which direction is the Bank from the Library?<br>
B is west of C; row 4 is south of row 3 → <strong>south-west</strong>.<br>
<strong>Example 12.</strong> What is the straight-line distance between the School (A1) and the Library (C3)?<br>
Move 2 columns east (4 km) and 2 rows south (4 km) → right triangle legs 4 km and 4 km → distance = √(16 + 16) = √32 ≈ <strong>5.66 km</strong>.<br>
<strong>Example 13.</strong> Which place is farthest north-east of the Station (A3)?<br>
North-east means higher column and lower row number than A3. Candidates: Hospital B2, Park C1, Market D2. Distances: Hospital B2 → 1 column east (2 km) + 1 row north (2 km) → √8 ≈ 2.83 km; Park C1 → 2 columns east (4 km) + 2 rows north (4 km) → √32 ≈ 5.66 km; Market D2 → 3 columns east (6 km) + 1 row north (2 km) → √40 ≈ 6.32 km. So <strong>Market (D2)</strong> is the farthest.</div>`
      },
      {
        h: "5 · Symbols, legends and scales in exam questions",
        body: `<p>Map questions often describe symbols in words, for example: "On a map, a red cross stands for a hospital, a blue circle for a pond, and a black line for a road." Treat this as a matching task: convert every sentence into a symbol–meaning pair. If a map is described as using a scale like "1 cm = 2 km" and a road is "3.5 cm long", multiply.</p>
<div class="example"><strong>Example 14.</strong> A map uses a scale of 1 : 100,000. Two villages are 4 cm apart on the map. What is the actual distance in kilometres?<br>
1 cm on map = 100,000 cm actual = 1 km (since 100,000 cm = 1 km). So 4 cm = <strong>4 km</strong>.</div>
<div class="example"><strong>Example 15.</strong> On a map, the distance from A to B is 2.5 cm and from B to C is 1.5 cm in the same straight line. If 1 cm = 8 km, what is the actual distance from A to C?<br>
Map distance = 2.5 + 1.5 = 4 cm → real distance = 4 × 8 = <strong>32 km</strong>.</div>
<div class="trap"><strong>Trap:</strong> In scale 1 : 100,000, convert carefully: 100,000 cm = 1,000 m = 1 km. In 1 : 50,000, 1 cm = 0.5 km. Always convert cm to km by dividing by 100,000.</div>`
      },
      {
        h: "6 · Exam method and traps",
        body: `<ul>
<li><strong>Draw a compass at the start point</strong> for every direction question. Never answer from memory.</li>
<li><strong>Use coordinates</strong> (take the start as (0, 0)) and write + for east/north, − for west/south.</li>
<li><strong>Pythagoras for straight-line distance:</strong> √(east–west difference² + north–south difference²).</li>
<li><strong>Distance from start is not total path length.</strong> A person who walks 3 km north and 4 km east has travelled 7 km but is only 5 km from the start.</li>
<li><strong>Right/left turns:</strong> always use the direction the person is currently facing, not the direction on the page.</li>
<li><strong>Units:</strong> m to km (÷1000), cm to km on 1 : 100,000 scale mapping. Read whether the answer should be in km, m or hours.</li>
<li><strong>Grid maps:</strong> row numbers increase downward (south), columns increase rightward (east). Double-check the row direction if it is given from bottom to top.</li>
<li><strong>Legend questions:</strong> match each symbol to its meaning carefully; do not confuse similar shapes (a temple and a mosque symbol, a metalled and unmetalled road).</li>
</ul>
<div class="callout"><strong>Remember this:</strong> north up, east right; grid row number increases southward; scale multiplies map distance; turns depend on facing direction; straight-line distance uses Pythagoras. Sketch first — always.</div>`
      }
    ],
    takeaways: [
      "Standard map: north at top, south at bottom, west left, east right.",
      "Legend explains symbols; scale converts map distance to actual distance (actual = map distance × scale value).",
      "To find direction of B from A, place a compass at A and see where B lies: e.g., above-right = NE, below-left = SW.",
      "On a grid map, columns increase eastward and row numbers increase southward.",
      "Right/left turns depend on the direction currently facing; track position and facing separately.",
      "Straight-line distance from start = √(horizontal displacement² + vertical displacement²), not the total path walked.",
      "Scale 1 : 100,000 means 1 cm = 1 km; 1 : 50,000 means 1 cm = 0.5 km.",
      "Always sketch a rough map and write coordinates before choosing the answer."
    ]
  },

  {
    id: "reason-graphs-di",
    track: "full",
    subject: "Reasoning",
    mustSprint: false,
    title: "Interpretation of graphs & data",
    subtitle: "Read tables, bar graphs, line graphs and pie charts; compute average, percentage, ratio and difference quickly.",
    read: 11,
    intro: "Graph and data interpretation questions give you information in a table, bar chart, line graph or pie chart and ask a short calculation: total, average, percentage, ratio, difference or highest/lowest. You do not need any advanced maths — only careful reading and the percentage/ratio/average skills you already know. The marks are lost in reading the wrong column, forgetting a unit like 'in thousands', or dividing by the wrong number. This chapter shows how to read each graph type and how to solve the common question types step by step.",
    sections: [
      {
        h: "1 · Read the graph before calculating",
        body: `<p>Before touching a calculation, spend ten seconds checking these five things:</p>
        <ol>
<li><strong>Title:</strong> what and where the data is about.</li>
<li><strong>Units:</strong> numbers may be in hundreds, thousands, lakhs, rupees, kg or percent. Write the unit at the top of your rough work.</li>
<li><strong>Scale:</strong> in bar and line graphs, one grid step may equal 10, 20 or 50 units. A bar stopping at the 3rd tick may mean 150, not 3.</li>
<li><strong>Labels/legend:</strong> which bar or line belongs to which category or year.</li>
<li><strong>What is asked:</strong> total, average, difference, percentage increase, ratio, or highest/lowest.</li>
</ol>
<div class="callout"><strong>Habit:</strong> if the data is "in thousands", write all values with the same unit, do the calculation, then multiply the final answer by 1000 only at the end. Never mix units in the middle.</div>
<p>The four main question formulas:</p>
<div class="formula">Average = total ÷ number of items<br>Percentage = (part ÷ total) × 100<br>Percentage increase = (increase ÷ original) × 100<br>Ratio = first : second (simplify by common factor)</div>`
      },
      {
        h: "2 · Tables",
        body: `<p>A table is the simplest form of data presentation. Read the row and column headings carefully; the required value is at the intersection of the right row and column.</p>
<p><strong>Table: Passengers (in hundreds) using three modes over four months</strong></p>
<table>
<thead><tr><th>Month</th><th>Bus</th><th>Train</th><th>Metro</th></tr></thead>
<tbody>
<tr><td>January</td><td>45</td><td>60</td><td>30</td></tr>
<tr><td>February</td><td>50</td><td>55</td><td>35</td></tr>
<tr><td>March</td><td>40</td><td>70</td><td>40</td></tr>
<tr><td>April</td><td>55</td><td>65</td><td>45</td></tr>
</tbody>
</table>
<div class="example"><strong>Example 1.</strong> What is the total number of passengers in April?<br>
April row: Bus 55 + Train 65 + Metro 45 = 165 (in hundreds) = <strong>16,500 passengers</strong>.<br>
<strong>Example 2.</strong> What is the average number of train passengers per month?<br>
Train total = 60 + 55 + 70 + 65 = 250 (in hundreds); months = 4 → average = 250/4 = 62.5 (in hundreds) = <strong>6,250 passengers</strong>.<br>
<strong>Example 3.</strong> Which mode carried the highest total number of passengers over the four months?<br>
Bus total = 45 + 50 + 40 + 55 = 190; Train = 250; Metro = 30 + 35 + 40 + 45 = 150 → <strong>Train</strong>.<br>
<strong>Example 4.</strong> What is the ratio of metro passengers in April to bus passengers in April?<br>
45 : 55 → divide by 5 → <strong>9 : 11</strong>.<br>
<strong>Example 5.</strong> By what percentage did bus passengers increase from January to February?<br>
Increase = 50 − 45 = 5 (hundreds). Original = 45. Percentage = (5/45) × 100 = <strong>11.11%</strong> (approx).</div>
<div class="trap"><strong>Trap:</strong> the increase from 45 to 50 is 5, but the percentage is 5/45, not 5/50. Percentage increase always divides by the <em>original</em> value.</div>`
      },
      {
        h: "3 · Bar graphs",
        body: `<p>In a bar graph, the height (or length) of each bar represents the value. In a <strong>grouped bar graph</strong>, two or more bars stand side by side for each category; use the legend to match each bar to its series. Read the bar height against the vertical scale, not the number written above it alone.</p>
<p><strong>Bar graph data: Books sold by a shop in four quarters (in copies)</strong></p>
<table>
<thead><tr><th>Quarter</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Q4</th></tr></thead>
<tbody><tr><td>Books sold</td><td>120</td><td>150</td><td>180</td><td>210</td></tr></tbody>
</table>
<div class="example"><strong>Example 6.</strong> What is the average number of books sold per quarter?<br>
Total = 120 + 150 + 180 + 210 = 660; quarters = 4 → average = 660/4 = <strong>165 books</strong>.<br>
<strong>Example 7.</strong> By what percentage did sales increase from Q1 to Q4?<br>
Increase = 210 − 120 = 90; original = 120 → (90/120) × 100 = <strong>75%</strong>.<br>
<strong>Example 8.</strong> What percent of total sales occurred in Q3?<br>
Q3 = 180; total = 660 → (180/660) × 100 = (3/11) × 100 ≈ <strong>27.27%</strong>.<br>
<strong>Example 9.</strong> What is the ratio of sales in Q2 to sales in Q3?<br>
150 : 180 → divide by 30 → <strong>5 : 6</strong>.</div>
<div class="trap"><strong>Trap:</strong> some bar graphs start the vertical axis above zero (a break in the axis). Then a bar that is twice as tall does not necessarily mean twice the value — always read the actual scale values.</div>`
      },
      {
        h: "4 · Line graphs",
        body: `<p>A line graph shows how a quantity changes over time. A rising line = increase, a falling line = decrease, the steepest line = the fastest change. Read each point against both axes.</p>
<p><strong>Line graph data: Temperature of a city at different times (°C)</strong></p>
<table>
<thead><tr><th>Time</th><th>6 am</th><th>9 am</th><th>12 noon</th><th>3 pm</th><th>6 pm</th><th>9 pm</th></tr></thead>
<tbody><tr><td>Temperature (°C)</td><td>20</td><td>26</td><td>34</td><td>36</td><td>30</td><td>24</td></tr></tbody>
</table>
<div class="example"><strong>Example 10.</strong> At what time was the temperature highest, and what was it?<br>
Highest value = 36°C at <strong>3 pm</strong>.<br>
<strong>Example 11.</strong> What is the range of temperature over the recorded times?<br>
Range = maximum − minimum = 36 − 20 = <strong>16°C</strong>.<br>
<strong>Example 12.</strong> What is the average temperature of the six readings?<br>
Sum = 20 + 26 + 34 + 36 + 30 + 24 = 170; count = 6 → average = 170/6 ≈ <strong>28.33°C</strong>.<br>
<strong>Example 13.</strong> By how many degrees did the temperature rise from 9 am to 12 noon, and what is this rise as a percentage of the 9 am temperature?<br>
Rise = 34 − 26 = 8°C. Percentage = (8/26) × 100 ≈ <strong>30.77%</strong>.<br>
<strong>Example 14.</strong> Between which two consecutive readings was the fall steepest?<br>
Falls: 3 pm → 6 pm = 6°C; 6 pm → 9 pm = 6°C. Both equal 6°C per 3-hour interval, so both are equally steep. (If one is larger, that is the steepest.)</div>`
      },
      {
        h: "5 · Pie charts",
        body: `<p>A pie chart divides a whole (360° = 100%) into sectors proportional to the values. Key relations:</p>
<div class="formula">Value of a sector = (central angle ÷ 360°) × total<br>Central angle = (value ÷ total) × 360°<br>Percentage = (central angle ÷ 360°) × 100 = (value ÷ total) × 100</div>
<p><strong>Pie chart data: Monthly expenditure of a family = ₹36,000</strong></p>
<table>
<thead><tr><th>Item</th><th>Food</th><th>Rent</th><th>Education</th><th>Transport</th><th>Savings</th></tr></thead>
<tbody><tr><td>Central angle</td><td>120°</td><td>90°</td><td>60°</td><td>45°</td><td>45°</td></tr></tbody>
</table>
<p>Check: 120 + 90 + 60 + 45 + 45 = 360° ✓</p>
<div class="example"><strong>Example 15.</strong> How much is spent on food?<br>
Food = (120/360) × 36,000 = (1/3) × 36,000 = <strong>₹12,000</strong>.<br>
<strong>Example 16.</strong> How much is saved per month?<br>
Savings = (45/360) × 36,000 = (1/8) × 36,000 = <strong>₹4,500</strong>.<br>
<strong>Example 17.</strong> Education is what percentage of total expenditure?<br>
(60/360) × 100 = <strong>16.67%</strong>.<br>
<strong>Example 18.</strong> What is the ratio of rent to savings?<br>
90 : 45 = <strong>2 : 1</strong>.<br>
<strong>Example 19.</strong> By how much does the food expenditure exceed the rent expenditure?<br>
Food − Rent = (120 − 90)/360 × 36,000 = (30/360) × 36,000 = (1/12) × 36,000 = <strong>₹3,000</strong>.</div>
<div class="trap"><strong>Trap:</strong> pie chart angles and percentages are two different units. 90° = 25%, 60° = 16.67%, 45° = 12.5%. Convert degrees to percentage by multiplying by 100/360, not by dividing by 100.</div>`
      },
      {
        h: "6 · Mixed calculations and exam shortcuts",
        body: `<p><strong>Quick estimation:</strong> in objective exams, look at the options first. If they are far apart (e.g., 18%, 25%, 33%, 42%), estimate: 180 out of 660 is a bit more than 1/4 (25%), less than 1/3 (33%) → about 27%. This saves long division.</p>
<p><strong>Question types you will meet:</strong></p>
<ul>
<li><strong>Total/average:</strong> add all relevant values, divide by the number of values (check whether the question says per month/per quarter).</li>
<li><strong>Difference:</strong> subtract the smaller from the larger for the same unit.</li>
<li><strong>Ratio:</strong> write both with the same unit, divide by HCF.</li>
<li><strong>Percentage:</strong> part/total × 100.</li>
<li><strong>Percentage change:</strong> change/original × 100 — up or down.</li>
<li><strong>Comparison:</strong> "how many times", "A is what percent more than B" → (A − B)/B × 100.</li>
</ul>
<div class="example"><strong>Example 20.</strong> Using the table in Section 2, train passengers in March were what percent more than train passengers in February?<br>
March = 70, February = 55. Difference = 15. Percentage more = (15/55) × 100 ≈ <strong>27.27%</strong> (<em>not</em> 15/70).<br>
<strong>Example 21.</strong> In the same table, April's total passengers were how many times February's total?<br>
February total = 50 + 55 + 35 = 140. April total = 165. Ratio = 165/140 ≈ <strong>1.18 times</strong>.<br>
<strong>Example 22.</strong> From the temperature table, what was the percentage fall from 3 pm to 6 pm?<br>
Fall = 36 − 30 = 6; original = 36 → (6/36) × 100 = <strong>16.67%</strong>.</div>
<div class="trap"><strong>Common traps in DI:</strong>
<ul>
<li><strong>Unit trap:</strong> "in hundreds/thousands" — multiply at the end.</li>
<li><strong>Wrong base:</strong> A is what percent of B (divide by B) vs A is what percent more than B (divide the difference by B).</li>
<li><strong>Wrong denominator in average:</strong> divide by the number of months/items actually represented, not by the number in the last column.</li>
<li><strong>Two series:</strong> check the legend so you do not subtract the wrong bar.</li>
<li><strong>Percentage points vs percent:</strong> a rise from 20% to 25% is 5 percentage points, but a 25% increase (5/20).</li>
<li><strong>Scale multiplier:</strong> a line at the 4th grid mark with 1 tick = 25 means 100, not 4.</li>
</ul>
</div>
<div class="callout"><strong>Remember this:</strong> read title, units, scale and legend first; write the formula; keep the unit to the end; check the base for every percentage. Careful reading earns more marks here than speed.</div>`
      }
    ],
    takeaways: [
      "Before calculating, check title, units (in hundreds/thousands), scale, legend and what is asked.",
      "Average = total ÷ number of items; percentage = part/total × 100; percentage change = change/original × 100.",
      "In tables, read the correct row–column intersection; totals and averages must use the right count.",
      "In bar graphs, read height against the scale; beware a broken or non-zero starting axis.",
      "In line graphs, rising = increase, falling = decrease, steepest = fastest change; range = max − min.",
      "Pie chart: sector value = (angle/360) × total; angle = (value/total) × 360°; 90° = 25%, 60° = 16.67%.",
      "For 'A is what percent more than B', divide the difference by B — the original/base value.",
      "Estimate from the options when they are far apart, and carry units like 'in thousands' to the final answer."
    ]
  }
);
