/* Railway Prep — core data: exam map, plans, research synthesis, resource library */
window.NTPC = {
  meta: {
    appName: "Railway Prep",
    tagline: "Zero to selected.",
    examName: "RRB NTPC UG CBT-1",
    examDate: "2027-01-05T00:00:00+05:30",
    examDateLabel: "CBT-1 · CEN 07/2026",
    version: "1.0",
    built: "1 January 2027"
  },

  tracks: {
    sprint: {
      id: "sprint",
      label: "Sprint",
      short: "Sprint",
      title: "4-Day Sprint",
      subtitle: "Maximise sure marks with a ruthless four-day plan.",
      description: "A ruthless zero-base plan: high-yield only, no blind guesses, and enough revision loops to make the easy 50–60% of the paper stick."
    },
    full: {
      id: "full",
      label: "Full Prep",
      short: "Full Prep",
      title: "Full Prep: Zero to Top",
      subtitle: "The complete system for the next NTPC UG attempt.",
      description: "Learn concepts from zero, finish the full syllabus, build speed with PYQs and mocks, and track every mistake until the next exam."
    }
  },

  /* ---------- PLANS ---------- */
  plan: {
    sprint: {
      days: [
        {
          id: "day1",
          label: "Day 1 · Start here",
          short: "Day 1",
          title: "Foundations: Percentage + Reasoning basics",
          focus: "Start where marks are cheapest: percentage, one-line reasoning and art & culture.",
          tasks: [
            { id: "d1-1", time: "Now–1:00 pm", tag: "Strategy", title: "Read the game plan + Art & Culture", detail: "Open the Playbook lesson, then read the Art & Culture lesson. Put the rule on a sticky note: no blind guesses.", lesson: "exam-map" },
            { id: "d1-2", time: "1:00–2:30 pm", tag: "Maths", title: "Percentage from zero", detail: "Read the Percentage lesson; do every solved example on paper; then solve 15–20 very easy questions.", lesson: "maths-percentage" },
            { id: "d1-3", time: "2:40–4:10 pm", tag: "Reasoning", title: "Analogy, odd one out & series", detail: "Learn the three step-by-step methods. Do 25 questions slowly; write the reason for every answer.", lesson: "reason-analogy-odd" },
            { id: "d1-4", time: "4:30–6:00 pm", tag: "GA", title: "Art, History & Polity sprint", detail: "Read the Art & Culture, History and Polity lessons once. Highlight names you have never heard before.", lesson: "ga-polity" },
            { id: "d1-5", time: "7:00–8:30 pm", tag: "Maths", title: "BODMAS, simplification & average", detail: "Read the Number System/BODMAS lesson and the Average section of Ratio & Average. Solve 20 easy questions.", lesson: "maths-number-bodmas" },
            { id: "d1-6", time: "8:45–10:00 pm", tag: "Reasoning", title: "Number series + coding basics", detail: "Read the Series and Coding–Decoding lessons. Do 20 questions with a full written method.", lesson: "reason-series" },
            { id: "d1-7", time: "10:00–10:45 pm", tag: "Revision", title: "Close the day with active recall", detail: "Cover the answers and recall 10 formulas + 15 GA facts aloud. Check off what you completed.", lesson: null }
          ]
        },
        {
          id: "day2",
          label: "Day 2 · Build",
          short: "Day 2",
          title: "Arithmetic marks + diagram reasoning",
          focus: "Profit–loss, interest, blood relations, directions and ranking are repeatable marks.",
          tasks: [
            { id: "d2-1", time: "7:00–7:45 am", tag: "Revision", title: "Recall yesterday's formulas + GA facts", detail: "No notes first. Write 10 formulas and 15 facts from memory, then check.", lesson: null },
            { id: "d2-2", time: "8:00–10:00 am", tag: "Maths", title: "Ratio, average, ages, SI & CI", detail: "Read the Ratio/Average and SI/CI lessons. Do 30 easy questions.", lesson: "maths-ratio-average" },
            { id: "d2-3", time: "10:15 am–12:15 pm", tag: "Reasoning", title: "Blood relations, directions, ranking, operations", detail: "Draw a diagram for every question. Two lessons + 35 questions.", lesson: "reason-blood-direction" },
            { id: "d2-4", time: "1:00–2:30 pm", tag: "Maths", title: "Time & Work + Speed basics", detail: "Read both lessons; learn the LCM/efficiency method and unit conversion. Do 25 questions.", lesson: "maths-time-work" },
            { id: "d2-5", time: "2:45–4:15 pm", tag: "Reasoning", title: "Reasoning sectional: 30 Qs in 25 min", detail: "Use the Practice tab. Review every wrong and every lucky guess. Log the question type.", lesson: null },
            { id: "d2-6", time: "4:30–6:00 pm", tag: "GA", title: "Polity, Geography, Economy + self-test 1–15", detail: "Revise those lessons and answer the first 15 self-test questions from memory.", lesson: "ga-economy" },
            { id: "d2-7", time: "7:00–8:30 pm", tag: "GA", title: "Physics, Chemistry, Biology, Computer", detail: "Read the science and computer lessons. Focus on the one-liners and common traps, not deep theory.", lesson: "ga-physics" },
            { id: "d2-8", time: "8:45–9:45 pm", tag: "Revision", title: "Redo today's wrong Maths/Reasoning", detail: "Only the easy mistakes. If a question still feels hard after 10 minutes, mark it to skip in the exam.", lesson: null }
          ]
        },
        {
          id: "day3",
          label: "Day 3 · Mock #1",
          short: "Day 3",
          title: "Mock #1: find your 45 sure marks",
          focus: "Mixed practice, mensuration formulas, remaining GA and a full 90-minute mock.",
          tasks: [
            { id: "d3-1", time: "7:00–8:00 am", tag: "Revision", title: "Flashcards + formula recall", detail: "Flip through 20 cards. Say the answer before flipping.", lesson: null },
            { id: "d3-2", time: "8:00–9:30 am", tag: "Maths", title: "Mensuration + mixed easy maths", detail: "Read the Mensuration lesson. Memorise 2D/3D formulas and do 25 mixed easy questions.", lesson: "maths-mensuration" },
            { id: "d3-3", time: "9:45–11:15 am", tag: "Reasoning", title: "Syllogism, alphabet counting, word formation", detail: "Read the lesson, then do a mixed Reasoning set. Skip long puzzles.", lesson: "reason-syllogism-alphabet" },
            { id: "d3-4", time: "11:30 am–1:00 pm", tag: "GA", title: "2026 Current Affairs + Static GK", detail: "Read the verified CA and Static GK lessons. Do self-test questions 16–30.", lesson: "ga-current-affairs" },
            { id: "d3-5", time: "2:00–3:30 pm", tag: "Mock", title: "FULL MOCK #1 — 100 Qs, 90 min", detail: "No phone, no notes, no pause. Use the school/hall method: GA → Reasoning → Maths. Attempt only sure questions.", lesson: null },
            { id: "d3-6", time: "3:45–5:15 pm", tag: "Mock", title: "Mock analysis: count the four buckets", detail: "Sure-correct, guessed-correct, wrong, skipped. Review only easy mistakes; write the question type in your error log.", lesson: null },
            { id: "d3-7", time: "5:15–6:30 pm", tag: "GA", title: "Revise Art, History, Polity + CA", detail: "Re-read the highlighted names and the final revision list. Write 20 facts from memory.", lesson: "ga-art-culture" },
            { id: "d3-8", time: "7:00–9:00 pm", tag: "Revision", title: "Repair 2–3 weak-but-easy topics", detail: "Use the lesson for the topic that cost you easy marks in the mock. Then revise the formula sheet.", lesson: null }
          ]
        },
        {
          id: "day4",
          label: "Day 4 · Revision + Mock #2",
          short: "Day 4",
          title: "No new topics — revision + Mock #2",
          focus: "Convert what you know into marks. Protect your sleep and your confidence.",
          tasks: [
            { id: "d4-1", time: "7:00–8:30 am", tag: "GA", title: "Final GA revision + 30-Q self-test", detail: "Read the 30-minute final revision list in the CA lesson. Do the full 30-Q self-test in Practice.", lesson: "ga-current-affairs" },
            { id: "d4-2", time: "8:30–10:30 am", tag: "Mock", title: "FULL MOCK #2 at exam time", detail: "If a full mock is not possible, do a 50-Q mini: 20 GA + 15 Reasoning + 15 Maths. Same rules.", lesson: null },
            { id: "d4-3", time: "10:45 am–12:00 pm", tag: "Mock", title: "Analyse Mock #2", detail: "Update your error log. Decide which question types you will skip tomorrow.", lesson: null },
            { id: "d4-4", time: "1:00–3:00 pm", tag: "Revision", title: "Formula sheet + reasoning cheat sheet", detail: "Use the last page of each lesson ('Key takeaways') and redo yesterday's wrong questions.", lesson: null },
            { id: "d4-5", time: "3:15–5:00 pm", tag: "GA", title: "One-liner sweep", detail: "Read the Key takeaways of all GA lessons: art, history, polity, geography, economy, science, computer, static GK.", lesson: null },
            { id: "d4-6", time: "5:00–6:00 pm", tag: "Revision", title: "Only the cards you missed", detail: "In Cards, choose 'Needs work'. Say every answer aloud.", lesson: null },
            { id: "d4-7", time: "6:00–7:00 pm", tag: "Admin", title: "Pack documents + check centre route", detail: "Admit card, original photo ID, passport photos, transparent pen/water bottle if allowed. Check reporting time and travel.", lesson: null },
            { id: "d4-8", time: "9:30–10:00 pm", tag: "Sleep", title: "Sleep early. No late-night cramming.", detail: "Your brain needs sleep to recall what you studied. Revise nothing after 9:30 pm.", lesson: null }
          ]
        }
      ],
      examDay: {
        title: "Exam-day battle plan — 90 minutes",
        intro: "Order: GA → Reasoning → Maths. GA needs no calculation, and Maths gets your freshest remaining time for direct formula questions.",
        blocks: [
          { window: "0:00–0:22", section: "General Awareness · 40 Qs", plan: "Answer only what you know or can narrow to 2 options. Mark the rest. No question gets more than 35 seconds on the first pass." },
          { window: "0:22–0:52", section: "Reasoning · 30 Qs", plan: "Do one-line reasoning first: series, coding, analogy, blood relation, direction, ranking, operations. Leave seating and long puzzles for the end." },
          { window: "0:52–1:25", section: "Maths · 30 Qs", plan: "Pick direct formula questions: simplification, percentage, P&L, SI/CI, average, basic mensuration. Skip long calculations and multi-step puzzles." },
          { window: "1:25–1:30", section: "Review", plan: "Only change an answer if you find a definite mistake. No blind guesses in the last minute." }
        ],
        targets: [
          { label: "GA", value: "20–28 attempts → aim 14–20 correct" },
          { label: "Reasoning", value: "18–24 attempts → aim 11–15 correct" },
          { label: "Maths", value: "10–16 attempts → aim 7–10 correct" },
          { label: "Total", value: "~48–68 attempts · 70–75% accuracy → roughly 32–42 marks" }
        ],
        rules: [
          "A blind 1-in-4 guess has expected value zero and adds variance. Skip it.",
          "If you can eliminate 2 options, a calculated guess becomes positive — but only then.",
          "Never spend more than 90 seconds on one question. Mark, move, return.",
          "If Reasoning looks easier than Maths on the day, swap those two blocks. Keep GA first.",
          "Qualifying is not selection. Every blind guess moves you away from both.",
          "Breathe. One hard question does not decide the paper. Pause for 5 seconds and move to the next sure mark."
        ],
        documents: [
          "Admit card (printed, clear copy)",
          "Original photo ID (Aadhaar / PAN / Driving Licence, etc. as allowed)",
          "Passport-size photographs (as instructed in the notice)",
          "Transparent water bottle if permitted; follow centre rules",
          "Check reporting time, gate closing time and centre route in advance"
        ]
      }
    },

    full: {
      intro: "For your next NTPC UG attempt. The exact exam month is unknown, so this roadmap is built in flexible phases; stretch or compress them to suit your own start date and the official CEN when it is released. The goal is not 'finish books' — it is score, speed and accuracy on a full-length exam.",
      principles: [
        "One book / one playlist per subject. Revise the same limited material multiple times.",
        "Concepts first, then chapter-wise PYQs, then timed sectionals, then full mocks. Analysis is part of the study, not an optional extra.",
        "Maths every day. Reasoning every day. GA + current affairs every day. Even 30 minutes counts.",
        "Keep an error log: question type, why you missed it, and the correct method in one line.",
        "Revise on a schedule: next day → day 3 → day 7 → day 15 → day 30. If you cannot recall it, it is not learned.",
        "Accuracy before speed. A 25-question accurate attempt beats a 35-question reckless one."
      ],
      phases: [
        {
          id: "f0", when: "7–10 days", name: "Phase 0 · Reset & diagnose",
          goal: "Close the exam chapter, restart your routine, and find your real starting level.",
          focus: [
            "Take 2–3 days of genuine rest before starting — no guilt, no books.",
            "Take one baseline mock or the 30-Q self-test in this app. Record the score honestly.",
            "Set up: one notebook per subject, an error log, a current-affairs notebook, and a fixed study place.",
            "Pick one source per subject from the Library. Delete the rest of the PDF collection from your home screen."
          ],
          milestones: ["Baseline score recorded", "Notebooks and folders set up", "One source per subject chosen"]
        },
        {
          id: "f1", when: "Next 10–12 weeks", name: "Phase 1 · Foundation from zero",
          goal: "Build the basic language of Maths, Reasoning and GA. No timed pressure yet.",
          focus: [
            "Maths: 2 chapters per week (Percentage, P&L, SI/CI, Ratio-Average, Time-Work, Speed, Number System, Mensuration, DI basics) + 30–40 questions per chapter.",
            "Reasoning: 1–2 topics per week (analogy, odd one out, series, coding, blood relations, directions, ranking, operations, syllogism) + 20–30 questions per topic.",
            "GA: 1 static-GK chapter per week; start a daily current-affairs habit of 20–30 minutes from one source.",
            "Every Sunday: a 30–60 minute topic test and a written recall of the week's formulas and facts.",
            "Do not chase hard puzzles or advanced maths yet. Build so the easy 60% becomes automatic."
          ],
          milestones: ["Core Maths arithmetic completed", "Core Reasoning topics completed", "First static-GK pass completed"]
        },
        {
          id: "f2", when: "Next 8 weeks", name: "Phase 2 · Build with PYQs",
          goal: "Convert concepts into exam-style question recognition using previous-year questions.",
          focus: [
            "Finish remaining syllabus chapters: geometry, trigonometry basics, DI, puzzles, non-verbal reasoning, remaining science/geography/economy.",
            "For every chapter, solve previous-year questions (PYQs) topic-wise. Study the solution method even when you get it right by luck.",
            "Start 1 sectional test per subject every week; analyze it the same day.",
            "From mid-May, take 1 full-length mock every week at the same time as the real exam.",
            "Maintain the error log. For every mistake, write the question type and the first step you should have taken."
          ],
          milestones: ["Topic-wise PYQs completed for core chapters", "1 full mock per week started", "Error log has at least 50 analysed entries"]
        },
        {
          id: "f3", when: "Next 8 weeks", name: "Phase 3 · Speed & exam temperament",
          goal: "Increase timed accuracy and learn which questions to skip under pressure.",
          focus: [
            "2 full-length mocks per week (CBT-1 pattern) + 1 sectional for your weakest area.",
            "Spend 2–3 hours analysing each mock: sure-correct, lucky-correct, wrong, skipped, time per section.",
            "Daily 60–90 minutes of current affairs from a monthly capsule; revise the previous month too.",
            "Revise Maths formulas and Reasoning methods from your short notes twice a week.",
            "If the next notification changes the CBT-2 pattern or reinstates a typing test, add a small weekly slot for it now."
          ],
          milestones: ["Last 5 mock scores show stable accuracy", "Average time per section planned", "2 complete CA months revised"]
        },
        {
          id: "f4", when: "Next 8 weeks", name: "Phase 4 · Exam mode",
          goal: "Think only in exam questions. Close weak-but-high-yield gaps.",
          focus: [
            "2–3 full mocks per week; every mock must be followed by a written analysis.",
            "Re-solve your entire error log once every 10 days. Repeat until the mistake disappears.",
            "Revise one GA subject and one Maths/Reasoning cheat sheet every day.",
            "Read current affairs daily; keep a one-page 'last 12 months' fact sheet per topic (awards, sports, defence, schemes, appointments, summits).",
            "Do not start new advanced books. Depth on what is already known is worth more now."
          ],
          milestones: ["Last 10 mocks analysed", "Error log reduced to 20% repeat mistakes", "CA one-pagers ready"]
        },
        {
          id: "f5", when: "Final 4 weeks before exam", name: "Phase 5 · Peak week",
          goal: "Arrive healthy, confident and fast. No new topics.",
          focus: [
            "Full mock every alternate day at the exact exam slot; review only easy mistakes.",
            "Revision cycles: formulas → reasoning methods → GA one-pagers → current affairs → error log.",
            "Sleep and wake at exam-day times. Keep phone away during study blocks.",
            "Pack documents, check the centre route, and plan exam-day order: GA → Reasoning → Maths.",
            "No blind guesses. Only sure answers or 2-option eliminations."
          ],
          milestones: ["Final mocks at exam time completed", "Documents packed", "Sleep schedule shifted to exam time"]
        }
      ],
      weekly: [
        { day: "Mon–Sat", blocks: [
          { time: "7:00–8:00", task: "Current affairs + recall yesterday's formulas/cards" },
          { time: "9:00–11:30", task: "Maths: new concept + 30–40 questions" },
          { time: "12:00–1:00", task: "Reasoning: 1 topic + 20 questions" },
          { time: "2:00–3:00", task: "GA static: 1 chapter + short notes" },
          { time: "3:15–4:15", task: "Flex: weakest subject / PYQ / English reading" },
          { time: "4:30–5:30", task: "Error log + 15 mixed questions" },
          { time: "6:00–7:00", task: "Current affairs + flashcards" },
          { time: "8:00–9:00", task: "Revise today's notes + tomorrow's topic preview" }
        ]},
        { day: "Sunday", blocks: [
          { time: "Morning", task: "Full mock at the real exam time (90 minutes)" },
          { time: "Afternoon", task: "Deep analysis: every wrong + every guessed-correct question" },
          { time: "Evening", task: "Weekly review + 1-hour light revision + rest" }
        ]}
      ],
      minimumDay: [
        "20 min · current affairs (one source) + revise 5 cards",
        "45 min · Maths: 10 mixed questions from old topics, with solutions",
        "30 min · Reasoning: 10 questions from your weakest method",
        "25 min · GA: revise one short note / one-page fact sheet",
        "15 min · write tomorrow's top 3 tasks"
      ],
      minimumNote: "A bad day is not a zero day. This 2-hour 15-minute minimum keeps the chain alive when you are tired, unwell or busy.",
      typingNote: "CEN 07/2026 dispensed with the typing skill test for UG posts. That may change in the next notification. Check the next CEN carefully; if a typing test is reinstated, add 15 minutes of typing practice 4 days a week once you are through CBT-1."
    }
  },

  /* ---------- FULL-PREP SYLLABUS TRACKER ---------- */
  syllabus: [
    { subject: "Maths", items: [
      { id: "sy-m1", name: "Number system, divisibility, LCM/HCF, simplification & BODMAS" },
      { id: "sy-m2", name: "Percentage, percentage change & successive change" },
      { id: "sy-m3", name: "Profit, loss, discount & successive discount" },
      { id: "sy-m4", name: "Simple interest & compound interest" },
      { id: "sy-m5", name: "Ratio, proportion, partnership, average & ages" },
      { id: "sy-m6", name: "Time & work, efficiency, pipes & cisterns" },
      { id: "sy-m7", name: "Speed–time–distance, trains, boats & streams" },
      { id: "sy-m8", name: "Mixture & alligation (full prep)" },
      { id: "sy-m9", name: "Algebra: linear/quadratic equations, identities, surds" },
      { id: "sy-m10", name: "Geometry: lines, angles, triangles, circles, polygons" },
      { id: "sy-m11", name: "Mensuration 2D (triangle, rectangle, circle, etc.)" },
      { id: "sy-m12", name: "Mensuration 3D (cube, cuboid, cylinder, cone, sphere)" },
      { id: "sy-m13", name: "Trigonometry & height–distance basics" },
      { id: "sy-m14", name: "Statistics: mean, median, mode" },
      { id: "sy-m15", name: "Data interpretation: tables, bar, pie, line graphs" },
      { id: "sy-m16", name: "Permutation, combination & probability basics" }
    ]},
    { subject: "Reasoning", items: [
      { id: "sy-r1", name: "Analogy (number, letter, word)" },
      { id: "sy-r2", name: "Odd one out & classification" },
      { id: "sy-r3", name: "Number series & letter/alphanumeric series" },
      { id: "sy-r4", name: "Coding–decoding" },
      { id: "sy-r5", name: "Blood relations" },
      { id: "sy-r6", name: "Direction sense & distance" },
      { id: "sy-r7", name: "Ranking, order & arrangement" },
      { id: "sy-r8", name: "Mathematical operations & symbol substitution" },
      { id: "sy-r9", name: "Syllogism" },
      { id: "sy-r10", name: "Alphabet test, word formation, letter–number–symbol counting" },
      { id: "sy-r11", name: "Seating arrangement & puzzles" },
      { id: "sy-r12", name: "Venn diagrams" },
      { id: "sy-r13", name: "Calendar & clock" },
      { id: "sy-r14", name: "Non-verbal: mirror/water image, paper folding, figures" }
    ]},
    { subject: "General Awareness", items: [
      { id: "sy-g1", name: "Art & culture: classical dances, folk arts, UNESCO, awards" },
      { id: "sy-g2", name: "Ancient & medieval Indian history" },
      { id: "sy-g3", name: "Modern Indian history & freedom struggle" },
      { id: "sy-g4", name: "Indian polity & Constitution" },
      { id: "sy-g5", name: "Indian & world geography" },
      { id: "sy-g6", name: "Indian economy & banking basics" },
      { id: "sy-g7", name: "Physics basics" },
      { id: "sy-g8", name: "Chemistry basics" },
      { id: "sy-g9", name: "Biology basics" },
      { id: "sy-g10", name: "Environment & ecology basics" },
      { id: "sy-g11", name: "Computer & technology basics" },
      { id: "sy-g12", name: "Static GK: national symbols, important days, organisations" },
      { id: "sy-g13", name: "Indian Railways: history, zones, firsts, current" },
      { id: "sy-g14", name: "Awards, sports, books, schemes & appointments" },
      { id: "sy-g15", name: "Current affairs: rolling 12 months + monthly revision" },
      { id: "sy-g16", name: "Science & tech in news (ISRO, DRDO, AI, health)" }
    ]}
  ],

  /* ---------- TOPPER / RESEARCH SYNTHESIS ---------- */
  research: {
    intro: "I checked Reddit threads, public GitHub study projects and coaching exam-pattern pages. Below is what is actually useful, with links, plus what I would copy and what I would ignore.",
    caveat: "Reddit scores and journeys are self-reported and not independently verified. GitHub projects are third-party tools, not official RRB material. Treat the strategies as evidence of what worked for some serious aspirants — not a guarantee.",
    sources: [
      {
        id: "rd-air2", type: "Reddit · aspirant journey", source: "r/SSCCGL", date: "16 Mar 2026", url: "https://www.reddit.com/r/SSCCGL/comments/1rv419l/my_ssc_cgl_journey/",
        title: "The aspirant who cleared RRB NTPC and says mock analysis was the real game-changer",
        takeaway: "Four pillars: concept learning, revision, practice and mock analysis. Most people skip the fourth.",
        points: [
          "Self-reported RRB NTPC result: AIR 2, raw score 106.36, final 108.3 (out of 120).",
          "Started with a mock before feeling ready. It exposed strengths and weaknesses immediately.",
          "Wrote down each Maths mistake's question type and practised similar questions.",
          "Used short handwritten notes for formulas and tricky question types in the final days.",
          "Panicked in the first section of an exam; paused, calmed down, then recovered. Exam temperament is trainable."
        ],
        steal: "After every practice set, write the mistake type — not just the correct answer. Review that list before the next test."
      },
      {
        id: "rd-resources", type: "Reddit · resources", source: "r/ssc", date: "10 Feb 2026", url: "https://www.reddit.com/r/ssc/comments/1r1336i/resources_i_used_to_crack_ssc_cgl_without_buying/",
        title: "No course, limited resources, repeated revision — and a selection",
        takeaway: "Exam prep is question practice + mocks; theory is only to fix weak areas. Revise one source many times, not many sources once.",
        points: [
          "Self-reported: cleared RRB NTPC, AAI ATC and SSC CGL without buying a course.",
          "For General Awareness, used Parmar SSC and a fixed current-affairs source; revised the same CA source multiple times instead of collecting many PDFs.",
          "Maths mostly through mocks; used concept videos only for weak areas. Reasoning mainly mock practice.",
          "Started mocks early; called analysis the place where real improvement happens.",
          "Final advice: don't chase too many teachers."
        ],
        steal: "Choose one source per subject today. Put every other PDF in a folder you will not open until the exam is over."
      },
      {
        id: "rd-ama", type: "Reddit · AMA", source: "r/SSCCGL", date: "19 Dec 2024", url: "https://www.reddit.com/r/SSCCGL/comments/1hhv779/consolidated_answer_from_the_ama/",
        title: "Two selected CGST inspectors: quant is 20% calculation, 30% concepts, 50% practice",
        takeaway: "Concept is king; tricks cannot replace understanding. Solve enough questions to make every type automatic.",
        points: [
          "Practice calculation without a calculator in daily life; apply shortcuts while solving questions, not as a separate subject.",
          "In quant, they estimate 20% calculation, 30% concepts and 50% practice. Concept matters more than collecting tricks.",
          "Their suggestion: solve around 100 questions per chapter while learning it, covering all question types.",
          "Once a good number of chapters are done, shift to mixed sets and mocks — that is what a full paper feels like.",
          "Stay calm in the exam hall; pressure causes silly mistakes even when you know the concept."
        ],
        steal: "For each core chapter, target 100 quality questions (solved + analysed), not 100 random screenshots."
      },
      {
        id: "rd-guidance", type: "Reddit · exam strategy", source: "r/RailwayExams", date: "Mar 2026", url: "https://www.reddit.com/r/RailwayExams/comments/1rstlpy/rrb_ntpc_guidance/",
        title: "The 100-question sweep and the 30-second rule",
        takeaway: "In a mixed paper, scan the whole paper and collect the quickest marks first. Ego is what gets you stuck on a hard Maths question.",
        points: [
          "Do not attempt questions strictly 1 to 100. Scan the paper; pick questions that take 10–15 seconds, mostly direct GA and one-line Reasoning.",
          "If a Maths question is not opening within 30 seconds, skip it on the first pass and return later.",
          "Full mixed mocks train the brain to switch between Maths, Reasoning and GA. Only-sectional tests do not build that skill.",
          "Skip first, score later — the paper rewards marks, not heroics."
        ],
        steal: "Use the 3-pass method in this app: Pass 1 collect sure marks, Pass 2 solve medium questions, Pass 3 review."
      },
      {
        id: "rd-wrong", type: "Reddit · mistake analysis", source: "r/SSCCGL", date: "3 Jun 2026", url: "https://www.reddit.com/r/SSCCGL/comments/1tvq9k3/what_am_i_doing_wrong_ib_acio_ssc_cgl_rrb_ntpc/",
        title: "A near-miss story: clearing prelims but missing the next stage by tiny margins",
        takeaway: "At the cutoff, one extra accurate question matters more than ten rushed attempts. Some comments: stop trying to do all 30; do 25 accurately.",
        points: [
          "Poster cleared RRB NTPC and SSC CGL prelims but missed the next stage. One commenter described missing the RRB NTPC CBT-2 cutoff by 1 mark.",
          "Comment advice: reduce the target to 25 accurate questions instead of chasing all 30.",
          "Consistency and full-paper practice were the repeated suggestions.",
          "A painful result is not a verdict on your ability — it is feedback on method and margins."
        ],
        steal: "Track accuracy and net marks in every mock. A lower attempt count with higher accuracy is a better exam strategy."
      },
      {
        id: "rd-ga", type: "Reddit · GA for NTPC", source: "r/ssc", date: "14 Dec 2025", url: "https://www.reddit.com/r/ssc/comments/1pm5b4s/prepared_ga_for_ssc_chsl_is_it_enough_for_rrb/",
        title: "SSC GA is not enough for NTPC: current affairs carry extra weight",
        takeaway: "Do not rely only on static GK. For NTPC, build a rolling current-affairs habit from one reliable source.",
        points: [
          "An aspirant who scored 20/100 in CHSL GA asked whether it was enough for RRB NTPC UG.",
          "Advice: NTPC has more current-affairs weight; add it to your preparation rather than relying only on SSC-style GS.",
          "Keep one CA source and revise it repeatedly."
        ],
        steal: "Every day, 20–30 minutes of current affairs — one source and one monthly capsule, revised repeatedly."
      },
      {
        id: "web-adda-pattern", type: "Coaching · exam pattern", source: "Adda247", date: "23 Oct 2026", url: "https://www.adda247.com/jobs/rrb-ntpc-exam-pattern/",
        title: "RRB NTPC 2026 exam pattern: CBT-1, CBT-2, qualifying marks",
        takeaway: "CBT-1 has 40 GA + 30 Maths + 30 Reasoning in 90 minutes. CBT-2 (120 Qs, 90 min) has 50 GA + 35 Maths + 35 Reasoning. Both have −1/3 negative marking.",
        points: [
          "CBT-1 is screening in nature: its normalized score is used to shortlist candidates at 15 times the community-wise vacancies for CBT-2 (Para 13.2). A strong CBT-1 gets you to the next stage — that is all.",
          "CBT-2 is the scoring stage: its normalized score decides the 1:1 shortlist for Document Verification and empanelment (Para 13.2.3). The CBT-1 score is not carried into the final merit.",
          "Minimum qualifying: 40% General/EWS, 30% OBC/SC, 25% ST. Qualifying is not the same as the shortlisting cutoff.",
          "For CEN 07/2026 UG, the typing skill test was dispensed with. Re-check the next CEN; rules can change."
        ],
        steal: "Use the official CEN and this pattern when planning. Always verify cycle-specific rules in the notice."
      },
      {
        id: "web-adda-prep", type: "Coaching · roadmap", source: "Adda247", date: "23 Oct 2026", url: "https://www.adda247.com/jobs/rrb-ntpc-exam-preparation/",
        title: "A complete RRB NTPC roadmap: syllabus → PYQs → mocks → revision",
        takeaway: "The predictable loop: learn the concept, solve PYQs, take mocks, analyse mistakes, revise weak areas, repeat. No secret shortcut.",
        points: [
          "Start by understanding the syllabus and exam pattern, then make a realistic study plan.",
          "Use previous-year questions to learn question style and difficulty; practise with a timer.",
          "Take mocks regularly and analyse them; focus more on high-weight and weak-but-fixable areas.",
          "Balance speed with accuracy and keep current affairs running alongside static subjects."
        ],
        steal: "Follow the Full Prep phases in this app — they turn this advice into a weekly routine."
      },
      {
        id: "gh-railprep", type: "GitHub · study planner", source: "jit8899/railprep-ntpc", date: "2026", url: "https://github.com/jit8899/railprep-ntpc",
        title: "RailPrep: 44 chapters, 179 topics, spaced revision and mock tracking",
        takeaway: "Borrow the system, not the Hindi interface: break the syllabus into small topics, track time separately from completion, and schedule revisions.",
        points: [
          "Separates time spent, topics completed and mock scores — because 'studied 8 hours' does not mean 'learned 8 hours'.",
          "Uses spaced revision: next day → 3 days → 7 → 15 → 30 days.",
          "Scores mocks with +1 / −1/3 and tracks accuracy separately from net marks.",
          "Prioritises chapters using previous-year question counts (the project clearly labels its evidence and limits)."
        ],
        steal: "Use this app's Progress, Flashcards and Mock mistakes as your lightweight version of that system."
      },
      {
        id: "gh-prep-hub", type: "GitHub · offline PWA", source: "dev10068/devmahi-prep-hub", date: "2026", url: "https://github.com/dev10068/devmahi-prep-hub",
        title: "Devmahi Prep Hub: offline-first PWA with planner, streak and mock tests",
        takeaway: "A phone-first, no-login, offline study tool keeps friction low. That is the model I used for this app.",
        points: [
          "Runs offline as an installable PWA; no login or ads.",
          "Includes a daily planner, streak, mock tests and practice questions.",
          "Third-party claim: 2,500+ practice questions and 5 years of PYQs. Not independently verified here."
        ],
        steal: "Install this app to your home screen, keep it offline, and use the Today tab every morning before opening any other app."
      },
      {
        id: "gh-resources", type: "GitHub · resource collections", source: "madhurimarawat/Government-Exams-Resources", date: "2026", url: "https://github.com/madhurimarawat/Government-Exams-Resources",
        title: "A huge government-exam resource collection — useful later, dangerous now if you hoard it",
        takeaway: "Resource collections save search time, but collecting files is not studying. Pick one item and finish it.",
        points: [
          "Contains timelines, exam lists, notes and PDFs across many exams.",
          "Large repositories are 100+ MB — use them only when you need a specific book or notes source, never as a substitute for solving questions.",
          "Use it when you need a specific book or notes source."
        ],
        steal: "Pick at most one Maths, one Reasoning and one GA resource from the Library and close the rest."
      },
      {
        id: "gh-pyq", type: "GitHub · PYQ collection", source: "Urten/indian_govt_exam", date: "archived", url: "https://github.com/Urten/indian_govt_exam",
        title: "Previous-year question compilation for government exams",
        takeaway: "PYQs are the closest thing to a syllabus. But a compilation is only useful if you actually solve and analyse questions.",
        points: [
          "Repository compiled previous-year questions from multiple government exams into a spreadsheet.",
          "The repo says it is no longer updated and points to a Google Sheets database.",
          "Treat it as a starting point for PYQ practice; always cross-check answers and current patterns."
        ],
        steal: "For Full Prep, schedule PYQs chapter-wise — not as a one-time PDF download."
      },
      {
        id: "gh-ai-planner", type: "GitHub · planner app", source: "klg-real/RRB-NTPC-PLANNER", date: "2026", url: "https://github.com/klg-real/RRB-NTPC-PLANNER",
        title: "A syllabus tracker + mock analytics + focus timer built for RRB NTPC",
        takeaway: "Two useful ideas: a visible syllabus checklist and a focus timer. The AI mentor is optional; discipline is not.",
        points: [
          "Tracks CBT-1 and CBT-2 syllabus in local storage, logs mock scores, and includes a Pomodoro timer.",
          "Third-party app; features and accuracy are not verified by RRB.",
          "The useful habit is simple: know exactly what is done, what is weak and when you last revised it."
        ],
        steal: "Check off syllabus items in Plan → Full prep, and use a 45/10 focus cycle: 45 minutes study, 10 minutes walk/no phone."
      }
    ],
    synthesis: [
      { title: "Mock analysis > mock count", body: "One test analysed for 2 hours beats three tests taken back-to-back. Write the mistake type and redo similar questions." },
      { title: "Limited resources, repeated", body: "Every serious aspirant says the same thing: fewer books, more revisions. Hoarding PDFs feels productive and produces nothing." },
      { title: "Accuracy before attempts", body: "With −1/3 marking, 25 accurate attempts can beat 35 rushed ones. Blind guessing has zero expected value." },
      { title: "Skip with a system", body: "Use a 30-second rule in Maths and a first-pass scan for the whole paper. Collect sure marks before chasing hard ones." },
      { title: "Current affairs is a daily habit", body: "For NTPC, GA is 40 of 100 questions. 20–30 minutes daily with one source beats a 12-hour panic binge." },
      { title: "Full mixed mocks", body: "Sectional tests build topic skill. Full mocks build the skill of switching subjects, pacing and recovering from a bad question." },
      { title: "Error log", body: "Track question type, reason and the one-line correct method. Re-solve the log every 10 days until repeats disappear." },
      { title: "Exam temperament", body: "Breathe, pause, skip. One hard question early can make you rush the rest; one 5-second pause can save the paper." },
      { title: "Short notes for the final week", body: "Formulas, tricky question types, GA one-pagers and current-affairs facts. The last 7 days are for revision, not new books." },
      { title: "Daily non-negotiable minimum", body: "On bad days, do the 2-hour minimum in Full Prep. Consistency protects the score more than occasional 14-hour days." }
    ]
  },

  /* ---------- RESOURCE LIBRARY ---------- */
  resources: [
    {
      category: "Official & exam pattern",
      items: [
        { title: "RRB NTPC exam pattern (CEN 07/2026) — Adda247", url: "https://www.adda247.com/jobs/rrb-ntpc-exam-pattern/", note: "CBT-1/CBT-2 sections, marks, qualifying %, negative marking, vacancy snapshot. Verify cycle rules in the official CEN." },
        { title: "RRB NTPC preparation roadmap — Adda247", url: "https://www.adda247.com/jobs/rrb-ntpc-exam-preparation/", note: "Subject-wise plan, PYQ and mock advice. Use it for structure, not for buying courses." },
        { title: "RRB NTPC syllabus page — Adda247", url: "https://www.adda247.com/jobs/rrb-ntpc-syllabus/", note: "Detailed topic list. Cross-check against the official CEN PDF." },
        { title: "RRB application portal", url: "https://www.rrbapply.gov.in/", note: "Official application/login portal. For notifications, use the official RRB regional sites too." },
        { title: "Indian Railways official site", url: "https://indianrailways.gov.in/", note: "Official railway information; useful for static railway GK." }
      ]
    },
    {
      category: "Current affairs (one source only)",
      items: [
        { title: "GKToday monthly current-affairs quiz archive", url: "https://www.gktoday.in/current-affairs-monthly-quiz-archive/", note: "One quiz per month; use it for active recall, not for reading every article." },
        { title: "PIB — Press Information Bureau", url: "https://pib.gov.in/", note: "Official government press releases. Search a scheme/award when you need to verify a fact." },
        { title: "Your channel: @arstudy0", url: "https://t.me/arstudy0", note: "Use only the daily 15-minute shift-review check during exam days. Do not scroll old PDFs." }
      ]
    },
    {
      category: "Books (pick one per subject)",
      items: [
        { title: "Lucent's General Knowledge", url: null, note: "One static-GK book for History, Polity, Geography, Economy, Science and misc. Read + make short notes; don't just highlight." },
        { title: "R.S. Aggarwal — Quantitative Aptitude", url: null, note: "For Full Prep: chapter explanations + practice. Solve on paper; don't read solutions like a novel." },
        { title: "R.S. Aggarwal — Verbal & Non-Verbal Reasoning", url: null, note: "For Full Prep: one chapter at a time, then topic-wise PYQs." },
        { title: "Kiran / a PYQ compilation", url: null, note: "One previous-year compilation for RRB NTPC/Group D. Analyse solutions even for lucky correct answers." },
        { title: "NCERT Science & Geography (Class 6–10)", url: "https://ncert.nic.in/textbook.php", note: "Free official PDFs. Use for concepts you missed; not for memorising every line. For NTPC, basic science sits inside GA." }
      ]
    },
    {
      category: "Free video teachers mentioned by aspirants",
      items: [
        { title: "Parmar SSC — GK/GS and current affairs", url: "https://www.youtube.com/results?search_query=Parmar+SSC+GK+GS", note: "Repeatedly mentioned on Reddit for GK/GS. Watch a topic only when you need a concept, not as a daily show." },
        { title: "Maths Mania — concept playlists", url: "https://www.youtube.com/results?search_query=Maths+Mania+RRB+NTPC", note: "Mentioned for no-nonsense Maths concepts and reasoning. Use one playlist; don't switch teachers mid-chapter." },
        { title: "RBE — monthly current affairs", url: "https://www.youtube.com/results?search_query=RBE+monthly+current+affairs", note: "Mentioned for monthly CA PDFs/videos. Pick one monthly capsule and revise it; don't collect every month's PDF." }
      ]
    },
    {
      category: "GitHub projects & tools",
      items: [
        { title: "jit8899/railprep-ntpc", url: "https://github.com/jit8899/railprep-ntpc", note: "Offline bilingual RRB NTPC planner with 44 chapters, 179 topics, spaced revision and mock tracking." },
        { title: "dev10068/devmahi-prep-hub", url: "https://github.com/dev10068/devmahi-prep-hub", note: "Offline PWA with planner, streak and tests. Check the live app from its README." },
        { title: "madhurimarawat/Government-Exams-Resources", url: "https://github.com/madhurimarawat/Government-Exams-Resources", note: "Large government-exam resource collection. For later, not for the 4-day sprint." },
        { title: "klg-real/RRB-NTPC-PLANNER", url: "https://github.com/klg-real/RRB-NTPC-PLANNER", note: "Syllabus tracker, mock analytics and timer ideas." }
      ]
    }
  ],

  /* ---------- SMALL DAILY FACTS ---------- */
  dailyFacts: [
    "No blind guess: a 1-in-4 guess has expected value zero. Eliminate 2 options before guessing.",
    "Sattriya → Assam → Srimanta Sankardeva. Kuchipudi → Andhra Pradesh → Siddhendra Yogi.",
    "Part III of the Constitution covers Fundamental Rights; Part IV covers DPSP; Part IVA covers Fundamental Duties.",
    "Speed conversion: km/h → m/s = multiply by 5/18. 54 km/h = 15 m/s.",
    "Profit% is always calculated on cost price unless the question says otherwise; discount% is always on marked price.",
    "In a row, rank from right = total − rank from left + 1.",
    "Apsara, India's first nuclear research reactor, achieved criticality on 4 August 1956.",
    "MICR reads magnetic ink characters on bank cheques. OMR reads marks on answer sheets.",
    "2026 Nobel Peace Prize: Navi Pillay. 2026 Booker Prize: The End of Everything by M. John Harrison.",
    "72nd National Film Awards: Best Feature Film — Article 370; Dadasaheb Phalke — Anant Nag.",
    "36th NATO summit 2026: Ankara, Turkey. 12th Yoga Day theme: Yoga for Healthy Ageing.",
    "PRAGATI 2026: India-hosted 13-nation army exercise at Umroi, Meghalaya."
  ]
};
