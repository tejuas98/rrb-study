/* Quiz bank — General Intelligence & Reasoning (40 questions with worked explanations) */
(window.NTPC.quiz = window.NTPC.quiz || []).push(
  {
    id: "r01", subject: "Reasoning", topic: "Analogy", level: "Easy", tags: ["sprint"],
    q: "Book : Pages :: Ladder : ?",
    options: ["Wood", "Rungs", "Height", "Climb"],
    answer: 1,
    explain: "A book is made up of pages; a ladder is made up of rungs (steps). The relation is 'whole : parts'."
  },
  {
    id: "r02", subject: "Reasoning", topic: "Analogy", level: "Easy", tags: ["sprint"],
    q: "Doctor : Hospital :: Teacher : ?",
    options: ["Students", "Book", "School", "Lesson"],
    answer: 2,
    explain: "A doctor works in a hospital; a teacher works in a school. The relation is 'person : workplace'."
  },
  {
    id: "r03", subject: "Reasoning", topic: "Odd One Out", level: "Easy", tags: ["sprint"],
    q: "Find the odd one out: 3, 5, 7, 9",
    options: ["3", "5", "7", "9"],
    answer: 3,
    explain: "3, 5 and 7 are prime numbers (divisible only by 1 and themselves). 9 = 3 × 3 is composite, so 9 is the odd one out."
  },
  {
    id: "r04", subject: "Reasoning", topic: "Odd One Out", level: "Easy", tags: ["sprint"],
    q: "Find the odd one out: Rose, Lily, Lotus, Mango",
    options: ["Rose", "Lily", "Lotus", "Mango"],
    answer: 3,
    explain: "Rose, Lily and Lotus are flowers; Mango is a fruit. So Mango is the odd one out."
  },
  {
    id: "r05", subject: "Reasoning", topic: "Number Series", level: "Easy", tags: ["sprint"],
    q: "Find the next number: 2, 6, 12, 20, 30, ?",
    options: ["36", "40", "42", "44"],
    answer: 2,
    explain: "Differences are +4, +6, +8, +10 — increasing by 2 each time. Next difference = +12, so 30 + 12 = 42. (Pattern: n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42.)"
  },
  {
    id: "r06", subject: "Reasoning", topic: "Number Series", level: "Easy", tags: ["sprint"],
    q: "Find the next number: 3, 7, 15, 31, ?",
    options: ["47", "61", "63", "65"],
    answer: 2,
    explain: "Each term is 2 × previous + 1: 3×2+1=7, 7×2+1=15, 15×2+1=31. Next = 31×2+1 = 63. (Differences 4, 8, 16, 32 double each time.)"
  },
  {
    id: "r07", subject: "Reasoning", topic: "Number Series", level: "Medium", tags: ["sprint"],
    q: "Find the next number: 5, 11, 23, 47, ?",
    options: ["94", "95", "93", "96"],
    answer: 1,
    explain: "Each term is 2 × previous + 1: 5×2+1=11, 11×2+1=23, 23×2+1=47. Next = 47×2+1 = 95."
  },
  {
    id: "r08", subject: "Reasoning", topic: "Letter Series", level: "Easy", tags: ["sprint"],
    q: "Find the next letter: A, C, F, J, O, ?",
    options: ["P", "Q", "T", "U"],
    answer: 3,
    explain: "Positions: A=1, C=3, F=6, J=10, O=15. Differences are +2, +3, +4, +5; next is +6 → 15 + 6 = 21 = U."
  },
  {
    id: "r09", subject: "Reasoning", topic: "Letter Series", level: "Easy", tags: ["sprint"],
    q: "Find the next term: AZ, BY, CX, ?",
    options: ["DV", "DW", "EW", "DX"],
    answer: 1,
    explain: "First letters move forward A, B, C, D; second letters move backward Z, Y, X, W. So the next term is DW."
  },
  {
    id: "r10", subject: "Reasoning", topic: "Coding–Decoding", level: "Medium", tags: ["sprint"],
    q: "If CAT is coded as 3120 (using A = 1, B = 2, …, Z = 26), how will DOG be coded?",
    options: ["4157", "4167", "3157", "4127"],
    answer: 0,
    explain: "C=3, A=1, T=20 → 3120. So D=4, O=15, G=7 → 4157. Write each letter's position one after another."
  },
  {
    id: "r11", subject: "Reasoning", topic: "Coding–Decoding", level: "Easy", tags: ["sprint"],
    q: "In a certain code, BOOK is written as CPPL. How is PEN written in that code?",
    options: ["QFO", "PFO", "QGO", "QFN"],
    answer: 0,
    explain: "Each letter moves one step forward: B→C, O→P, O→P, K→L. Apply the same: P→Q, E→F, N→O → QFO."
  },
  {
    id: "r12", subject: "Reasoning", topic: "Coding–Decoding", level: "Easy", tags: ["sprint"],
    q: "If 'red' is called 'blue', 'blue' is called 'green', 'green' is called 'yellow' and 'yellow' is called 'black', what is the colour of a clear sky?",
    options: ["Blue", "Green", "Yellow", "Black"],
    answer: 1,
    explain: "The real colour of a clear sky is blue. In the question's code, 'blue' is called 'green', so the answer is green. (First find the real thing, then apply the code.)"
  },
  {
    id: "r13", subject: "Reasoning", topic: "Coding–Decoding", level: "Easy", tags: ["sprint"],
    q: "If FRIEND is written as HTKGPF, how is CANDLE written in the same code?",
    options: ["ECPFNG", "ECPGNF", "EBPFNG", "ECPFMG"],
    answer: 0,
    explain: "Each letter of FRIEND moves +2: F→H, R→T, I→K, E→G, N→P, D→F. Apply +2 to CANDLE: C→E, A→C, N→P, D→F, L→N, E→G → ECPFNG."
  },
  {
    id: "r14", subject: "Reasoning", topic: "Blood Relations", level: "Easy", tags: ["sprint"],
    q: "Pointing to a photograph, a man said, 'She is the daughter of my grandfather's only son.' How is the girl in the photograph related to him?",
    options: ["Cousin", "Sister", "Niece", "Aunt"],
    answer: 1,
    explain: "Grandfather's only son = the man's father. The daughter of the man's father is his sister (or the man's own daughter? No — his father's daughter is his sister). So she is his sister."
  },
  {
    id: "r15", subject: "Reasoning", topic: "Blood Relations", level: "Easy", tags: ["sprint"],
    q: "A is B's brother. C is B's mother. D is C's father. How is A related to D?",
    options: ["Grandson", "Grandfather", "Son", "Nephew"],
    answer: 0,
    explain: "C is A's mother too (since A and B are siblings). D is C's father, so D is A's grandfather. A is male (B's brother), so A is D's grandson."
  },
  {
    id: "r16", subject: "Reasoning", topic: "Blood Relations", level: "Medium", tags: ["sprint"],
    q: "If P + Q means 'P is the father of Q', P − Q means 'P is the mother of Q', P × Q means 'P is the brother of Q' and P ÷ Q means 'P is the sister of Q', which expression shows that A is the maternal uncle of B?",
    options: ["A + M × B", "A × M − B", "A − M × B", "A ÷ M + B"],
    answer: 1,
    explain: "Maternal uncle = mother's brother. We need A to be the brother of M (A × M) and M to be the mother of B (M − B): A × M − B. Check option 1: A is father of M, M is brother of B — wrong. Option 3: A is mother of M — wrong. Option 4: A is sister of M, M is father of B — wrong."
  },
  {
    id: "r17", subject: "Reasoning", topic: "Direction Sense", level: "Easy", tags: ["sprint"],
    q: "A man walks 5 km north, turns right and walks 3 km, then turns right again and walks 5 km. How far and in which direction is he from the starting point?",
    options: ["3 km east", "3 km west", "5 km north", "8 km east"],
    answer: 0,
    explain: "Start (0,0). 5 km north → (0,5). Right turn = east, 3 km → (3,5). Right turn = south, 5 km → (3,0). He is 3 km east of the start."
  },
  {
    id: "r18", subject: "Reasoning", topic: "Direction Sense", level: "Easy", tags: ["sprint"],
    q: "A person walks 10 m south, turns left and walks 6 m, then turns left again and walks 10 m. In which direction is he from the starting point?",
    options: ["East", "West", "North", "South"],
    answer: 0,
    explain: "Facing south, a left turn means east. Path: 10 m south → (0,−10); 6 m east → (6,−10); left turn while facing east = north, 10 m → (6,0). He is 6 m east of the start, so the direction is east."
  },
  {
    id: "r19", subject: "Reasoning", topic: "Direction Sense", level: "Easy", tags: ["sprint"],
    q: "Sunita walks 4 km north, turns right and walks 3 km, then turns right again and walks 4 km. How far is she from the starting point?",
    options: ["3 km", "4 km", "5 km", "7 km"],
    answer: 0,
    explain: "Start (0,0) → north (0,4) → right (east) (3,4) → right (south) (3,0). She is 3 km from the start (3-4-5 triangle applies when you need the diagonal, but here she ends due east at 3 km)."
  },
  {
    id: "r20", subject: "Reasoning", topic: "Ranking", level: "Easy", tags: ["sprint"],
    q: "In a class of 40 students, Ravi is 12th from the top. What is his rank from the bottom?",
    options: ["28th", "29th", "30th", "27th"],
    answer: 1,
    explain: "Rank from bottom = Total − Rank from top + 1 = 40 − 12 + 1 = 29th."
  },
  {
    id: "r21", subject: "Reasoning", topic: "Ranking", level: "Medium", tags: ["sprint"],
    q: "In a row of 35 children, A is 11th from the left end and B is 15th from the right end. How many children are sitting between A and B?",
    options: ["8", "9", "10", "11"],
    answer: 1,
    explain: "B's position from the left = 35 − 15 + 1 = 21st. A is 11th. Children between them = 21 − 11 − 1 = 9."
  },
  {
    id: "r22", subject: "Reasoning", topic: "Ranking", level: "Hard", tags: ["sprint"],
    q: "In a row of students, X is 7th from the left and Y is 9th from the right. If X and Y interchange their places, X becomes 15th from the left. How many students are there in the row?",
    options: ["22", "23", "24", "25"],
    answer: 1,
    explain: "After interchange, X occupies Y's old place, which is 15th from the left AND 9th from the right. Total = 15 + 9 − 1 = 23. (The '7th from left' detail is extra; it only helps locate X's original place.)"
  },
  {
    id: "r23", subject: "Reasoning", topic: "Mathematical Operations", level: "Medium", tags: ["sprint"],
    q: "If '+' means '×', '−' means '+', '×' means '÷' and '÷' means '−', then what is the value of 8 + 4 − 6 × 2 ÷ 3?",
    options: ["28", "30", "32", "36"],
    answer: 2,
    explain: "Replace the signs first: 8 × 4 + 6 ÷ 2 − 3. Now apply BODMAS: 6 ÷ 2 = 3. So 32 + 3 − 3 = 32."
  },
  {
    id: "r24", subject: "Reasoning", topic: "Mathematical Operations", level: "Easy", tags: ["sprint"],
    q: "If '#' means '+', '@' means '−' and '$' means '×', what is the value of 12 # 6 @ 4 $ 3?",
    options: ["42", "6", "18", "24"],
    answer: 1,
    explain: "Replace: 12 + 6 − 4 × 3. Multiplication first: 4 × 3 = 12. Then 12 + 6 − 12 = 6."
  },
  {
    id: "r25", subject: "Reasoning", topic: "Missing Number", level: "Easy", tags: ["sprint"],
    q: "Find the missing number: (2, 5, 10), (3, 4, 12), (5, 6, ?)",
    options: ["25", "30", "35", "36"],
    answer: 1,
    explain: "In each pair, the third number is the product of the first two: 2 × 5 = 10, 3 × 4 = 12. So 5 × 6 = 30."
  },
  {
    id: "r26", subject: "Reasoning", topic: "Syllogism", level: "Medium", tags: ["sprint"],
    q: "Statements: All pens are books. All books are papers. Conclusions: I. All pens are papers. II. Some papers are pens.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither follows"],
    answer: 2,
    explain: "All pens → books and all books → papers, so all pens are papers (I follows). If all pens are papers, then at least some papers are pens (II follows by conversion). Hence both follow."
  },
  {
    id: "r27", subject: "Reasoning", topic: "Syllogism", level: "Medium", tags: ["sprint"],
    q: "Statements: Some cats are dogs. All dogs are animals. Conclusions: I. Some cats are animals. II. All animals are dogs.",
    options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
    answer: 0,
    explain: "The cats that are dogs are also animals, so some cats are animals (I follows). 'All dogs are animals' does not mean 'all animals are dogs' — the reverse is not valid (II does not follow)."
  },
  {
    id: "r28", subject: "Reasoning", topic: "Syllogism", level: "Hard", tags: ["sprint"],
    q: "Statements: All roses are flowers. Some flowers fade quickly. Conclusions: I. Some roses fade quickly. II. All flowers are roses.",
    options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
    answer: 3,
    explain: "The flowers that fade quickly may be other flowers (not roses), so I does not definitely follow. 'All roses are flowers' does not convert to 'all flowers are roses', so II is false. Neither follows."
  },
  {
    id: "r29", subject: "Reasoning", topic: "Alphabet Test", level: "Easy", tags: ["sprint"],
    q: "Which letter is 7th to the right of the 10th letter from the left in the English alphabet?",
    options: ["P", "Q", "R", "S"],
    answer: 1,
    explain: "The 10th letter from the left is J (A=1 … J=10). Moving 7 places to the right: 10 + 7 = 17 → Q. (Shortcut: 'right' means add when both counts are from the left.)"
  },
  {
    id: "r30", subject: "Reasoning", topic: "Word Formation", level: "Medium", tags: ["sprint"],
    q: "Which of the following words CANNOT be formed using the letters of the word 'ADMINISTRATION' (each letter only as many times as it appears)?",
    options: ["TRAIN", "STATION", "MINISTER", "NATION"],
    answer: 2,
    explain: "ADMINISTRATION has no letter 'E', so MINISTER cannot be formed. TRAIN, STATION and NATION can all be made from its letters (A, D, M, I, N, I, S, T, R, A, T, I, O, N)."
  },
  {
    id: "r31", subject: "Reasoning", topic: "Word Formation", level: "Easy", tags: ["sprint"],
    q: "How many meaningful English words can be formed from the letters T, A and R, using each letter exactly once?",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explain: "The meaningful words are ART, RAT and TAR — three words. (All three use T, A, R once each.)"
  },
  {
    id: "r32", subject: "Reasoning", topic: "Seating Arrangement", level: "Easy", tags: ["sprint"],
    q: "Five friends A, B, C, D and E sit in a straight row facing north. A sits at the extreme left. C sits second to the right of A. B sits immediately right of C. E sits at the extreme right. Who sits exactly in the middle?",
    options: ["B", "C", "D", "A"],
    answer: 1,
    explain: "Positions 1 to 5 from left: A at 1; C is second to the right of A → position 3; B is immediate right of C → position 4; E at 5; D takes the remaining position 2. Row: A, D, C, B, E. Middle (position 3) = C."
  },
  {
    id: "r33", subject: "Reasoning", topic: "Seating Arrangement", level: "Medium", tags: ["sprint"],
    q: "A, B, C and D sit around a circular table facing the centre. A is opposite C and B is immediately to the right of A. Who is immediately to the left of C?",
    options: ["A", "B", "D", "Cannot be determined"],
    answer: 1,
    explain: "Fix A at the south, facing north (centre). B is immediate right of A → east seat. A is opposite C → C at north. Remaining seat (west) = D. C faces south (centre), so C's left is east → B. Therefore B is immediately to the left of C."
  },
  {
    id: "r34", subject: "Reasoning", topic: "Seating Arrangement", level: "Easy", tags: ["sprint"],
    q: "Five persons M, N, O, P and Q sit in a row facing north. M sits in the middle. N sits second to the left of M. O sits at the extreme right. P sits immediately right of M. Who sits second to the right of N?",
    options: ["M", "P", "Q", "O"],
    answer: 0,
    explain: "Positions 1–5: M = 3; N = second to the left of M = 1; O = 5; P = immediate right of M = 4; remaining Q = 2. Row: N, Q, M, P, O. Second to the right of N (position 1 + 2 = 3) is M."
  },
  {
    id: "r35", subject: "Reasoning", topic: "Syllogism", level: "Easy", tags: ["sprint"],
    q: "Statements: All teachers are graduates. Some graduates are doctors. Conclusions: I. Some teachers are doctors. II. Some doctors are graduates.",
    options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
    answer: 1,
    explain: "The graduates who are doctors need not be teachers, so I does not definitely follow. 'Some graduates are doctors' converts directly to 'some doctors are graduates', so II follows."
  },
  {
    id: "r36", subject: "Reasoning", topic: "Calendar", level: "Medium", tags: ["full"],
    q: "If 1 January 2027 is a Friday, what day of the week will be 1 February 2027?",
    options: ["Saturday", "Sunday", "Monday", "Tuesday"],
    answer: 2,
    explain: "January has 31 days. 31 ÷ 7 = 4 weeks + 3 odd days. So 1 February is 3 days after Friday → Monday."
  },
  {
    id: "r37", subject: "Reasoning", topic: "Calendar", level: "Easy", tags: ["full"],
    q: "On which day of the week did India celebrate its first Independence Day, 15 August 1947?",
    options: ["Thursday", "Friday", "Saturday", "Sunday"],
    answer: 1,
    explain: "15 August 1947 was a Friday. (Useful landmark: 15 August 1947 = Friday; 26 January 1950 = Thursday.)"
  },
  {
    id: "r38", subject: "Reasoning", topic: "Clock", level: "Easy", tags: ["full"],
    q: "What is the angle between the hour hand and the minute hand of a clock at 3:30?",
    options: ["75°", "90°", "105°", "60°"],
    answer: 0,
    explain: "Minute hand at 30 minutes = 6 × 30 = 180°. Hour hand at 3:30 = 3.5 × 30 = 105°. Difference = 180° − 105° = 75°. (Formula: |30H − 5.5M| = |90 − 165| = 75°.)"
  },
  {
    id: "r39", subject: "Reasoning", topic: "Clock", level: "Medium", tags: ["full"],
    q: "At what time between 4 and 5 o'clock will the hour and minute hands coincide?",
    options: ["4:20", "4:21 9/11 minutes", "4:25", "4:22 minutes"],
    answer: 1,
    explain: "At 4:00 the minute hand is 20 minute-spaces behind the hour hand. The minute hand gains 55 minute-spaces in 60 minutes, so it gains 20 spaces in 20 × 60/55 = 240/11 = 21 9/11 minutes. They coincide at 4:21 9/11."
  },
  {
    id: "r40", subject: "Reasoning", topic: "Venn Diagram", level: "Easy", tags: ["full"],
    q: "In a group of 60 students, 35 play cricket, 30 play football and 10 play both. How many students play neither game?",
    options: ["5", "10", "15", "0"],
    answer: 0,
    explain: "Number who play at least one game = 35 + 30 − 10 = 55. Neither = 60 − 55 = 5."
  }
);
