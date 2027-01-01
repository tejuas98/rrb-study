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
    intro: "In the 4-day sprint, long puzzles are a time trap: one 5-person puzzle can eat 5–8 minutes and give one mark. For Full Prep, though, puzzles are learnable and can become reliable marks. This lesson gives you the basic framework; build speed with daily practice later.",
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
<div class="callout"><strong>Sprint plan (before 5 Jan):</strong> skip this lesson if you have not finished the core reasoning lessons. <strong>Full Prep plan:</strong> from Phase 1–2, solve 2 easy puzzles per day, then 1 moderate set under a timer; always review the clue that cracked it.</div>`
      }
    ],
    takeaways: [
      "Linear: draw slots; fixed clues first; facing south reverses left/right.",
      "Circular facing centre: left = clockwise, right = anticlockwise; outside reverses.",
      "Scheduling: grid with rows/columns; use ticks and crosses.",
      "Immediately before/after = adjacent. Two between = one slot between.",
      "45-second set test: if two items cannot be placed, skip the set.",
      "Full Prep: 2 easy puzzles daily; do not learn puzzles in the last 4 days."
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
    intro: "These topics appear in NTPC reasoning at basic-to-moderate level. They are not worth cramming before 5 January; learn them one at a time in Full Prep after your core arithmetic and one-line reasoning are strong.",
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
      "Full Prep: topic-wise practice + PYQs; don't cram before 5 Jan."
    ]
  }
);
