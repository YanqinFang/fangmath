/* =====================================================================
   PROF. FANG MATH — SITE CONTENT
   This is the ONLY file you edit to add lessons, PDFs, videos,
   weekly challenges and flash cards. The page layout is in index.html.

   HOW TO ADD A LESSON
   1. Upload the PDFs into the "files" folder on GitHub.
   2. Find the course and unit below, and add a lesson like this:
        { title:"Adding Fractions", video:"dQw4w9WgXcQ",
          notes:"files/fractions-notes.pdf", worksheet:"files/fractions-ws.pdf", answers:"files/fractions-key.pdf",
          example:{ q:"Find $\\tfrac12 + \\tfrac13$.", steps:["Common denominator 6: $\\tfrac36+\\tfrac26$", "$=\\tfrac56$"] } }
      • video = the YouTube video ID (the part after "v=" in the YouTube link). Leave it out if no video yet.
      • Any of notes / worksheet / answers can be left out.
      • Math goes between $ ... $ (LaTeX). In this file every backslash is typed twice: \\frac, \\times.
      • Optional practice quiz (scores are saved for signed-in students):
          quiz: [ { q:"Find $12 \\times 3$.", answer:"36" },
                  { q:"Which is bigger?", choices:["$\\tfrac12$", "$\\tfrac13$"], answer:0 } ]   // answer = number of the right choice, starting at 0
      • SIMPLER CASE: add  simpler:"Try $3$ people first: ..."  to an example, a quiz question or a challenge.
        Every problem gets a "Try a simpler case" button; if you leave simpler out, students see a general tip instead.
   INTERACTIVE PRACTICE APP: add  app:"practice/algebra2.html?chapter=sys"  to a unit (an "Interactive practice"
      row in that unit) and/or  app:"practice/algebra2.html"  to a course (a big button on the course page).
      Apps in the practice folder open inside the site with Learn / Practice tabs, and scores are saved.
      (A full web address https://... also works, but those scores are not saved.)
   WEEKLY CHALLENGE: add  check:"7"  (the exact final answer) so students can submit and get it marked.
   3. Upload this file (content.js) to GitHub again. Done.
   ===================================================================== */

const SITE = {
  name: "FangMath",
  tagline: "Experience first. Symbols second. Understanding always.",
  email: "fangacademy@fangmath.com",
  youtube: "",            // your YouTube channel link, e.g. "https://www.youtube.com/@ProfFangMath"
  pma: "https://parentsmeetai.org",
  coffee: "",             // your Buy Me a Coffee page, e.g. "https://buymeacoffee.com/yourname" -- leave "" to hide the button
};

/* ---------------- COURSE GROUPS (menu pages) ---------------- */
const GROUPS = {
  "K–8":               { key:"k8",         title:"Age 4 – Grade 8",   intro:"From a 4-year-old's first patterns to Grade 8 — every idea starts with something you can see, touch or draw.",
    /* FREE DOWNLOADS: shown at the top of this page. Add more { title, text, file } items to list more PDFs. */
    downloads: [
      { title:"Grade 3 Math — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the California Common Core standards for Grade 3.",
        file:"materials/grade3/grade3_math_daily_calendar.pdf", cal:"grade3" },
      { title:"Grade 4 Math — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the California Common Core standards for Grade 4.",
        file:"materials/grade4/grade4_math_daily_calendar.pdf", cal:"grade4" },
      { title:"Grade 5 Math — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the California Common Core standards for Grade 5.",
        file:"materials/grade5/grade5_math_daily_calendar.pdf", cal:"grade5" },
      { title:"Grade 6 Math — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the California Common Core standards for Grade 6.",
        file:"materials/grade6/grade6_math_daily_calendar.pdf", cal:"grade6" },
      { title:"Grade 7 Math — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the California Common Core standards for Grade 7.",
        file:"materials/grade7/grade7_math_daily_calendar.pdf", cal:"grade7" },
      { title:"Grade 8 Math — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the California Common Core standards for Grade 8.",
        file:"materials/grade8/grade8_math_daily_calendar.pdf", cal:"grade8" },
    ] },
  "High School":       { key:"highschool", title:"High School",       intro:"From Algebra 1 to AP Calculus — and on to college math.", alias:["algebra"],
    /* FREE DOWNLOADS: shown at the top of this page. Add more { title, text, file } items to list more PDFs. */
    downloads: [
      { title:"Algebra 1 — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the California Common Core standards for Algebra 1.",
        file:"materials/grade9/grade9_algebra1_daily_calendar.pdf", cal:"grade9-algebra1" },
      { title:"Geometry — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the California Common Core standards for Geometry.",
        file:"materials/grade10/grade10_geometry_daily_calendar.pdf", cal:"grade10-geometry" },
      { title:"Algebra 2 — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the California Common Core standards for Algebra 2.",
        file:"materials/grade11/grade11_algebra2_daily_calendar.pdf", cal:"grade11-algebra2" },
      { title:"Precalculus — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the AP Precalculus course framework.",
        file:"materials/precalculus/precalculus_daily_calendar.pdf", cal:"precalculus" },
    ] },
  "Calculus & Beyond": { key:"calculus",   title:"Calculus & Beyond", intro:"AP Calculus AB and BC, then college math: Linear Algebra and Multivariable Calculus.",
    /* FREE DOWNLOADS: shown at the top of this page. Add more { title, text, file } items to list more PDFs. */
    downloads: [
      { title:"AP Calculus AB — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the AP Calculus AB course framework (Units 1–8).",
        file:"materials/calculus/ap_calculus_ab_daily_calendar.pdf", cal:"ap-calc-ab" },
      { title:"AP Calculus BC — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Follows the AP Calculus BC course framework (Units 1–10).",
        file:"materials/calculus/ap_calculus_bc_daily_calendar.pdf", cal:"ap-calc-bc" },
    ] },
  "Competition":       { key:"competition", title:"Competition Math", intro:"A step-by-step pathway from AMC 8 and MATHCOUNTS to AMC 10/12, AIME and Olympiad proofs. (Not affiliated with the MAA or MATHCOUNTS.)", alias:["amc"],
    /* FREE DOWNLOADS: shown at the top of this page. Add more { title, text, file } items to list more PDFs. */
    downloads: [
      { title:"Grade 5 Competition Math — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. The starting point before AMC 8.",
        file:"materials/competition/grade5/grade5_competition_daily_calendar.pdf", cal:"grade5-comp" },
      { title:"Pre-Algebra Competition Math (Grade 6) — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Builds on Grade 5 and leads into AMC 8 & MATHCOUNTS.",
        file:"materials/competition/prealgebra/prealgebra_competition_daily_calendar.pdf", cal:"prealgebra-comp" },
      { title:"Algebra 1 Competition Math (Grade 7) — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Sharpens AMC 8 & MATHCOUNTS skills and previews AMC 10.",
        file:"materials/competition/algebra1/algebra1_competition_daily_calendar.pdf", cal:"algebra1-comp" },
      { title:"Geometry Competition Math (Grade 8) — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Contest geometry for AMC 8 & MATHCOUNTS, preparing for AMC 10.",
        file:"materials/competition/geometry/geometry_competition_daily_calendar.pdf", cal:"geometry-comp" },
      { title:"Algebra 2 Competition Math (Grade 9) — Daily Practice Calendar (2027–28)",
        text:"Free · 34 weeks · Monday–Friday · 10 problems a day. Algebra, trigonometry and counting for AMC 10, with a first look at AMC 12.",
        file:"materials/competition/algebra2/algebra2_competition_daily_calendar.pdf", cal:"algebra2-comp" },
      { title:"Number Theory Competition Math (Grades 6–9) — Daily Practice Calendar (2027–28)",
        text:"Free · 30 weeks · Monday–Friday · one contest problem a day + a weekly quiz. Divisibility to modular arithmetic for AMC 8, MATHCOUNTS & AMC 10, matching the Course Notes chapter by chapter.",
        file:"materials/competition/number-theory/number_theory_daily_calendar.pdf", cal:"number-theory" },
    ] },
};

/* ---------------- COURSES ---------------- */
const COURSES = [
  /* ---------- EARLY MATH: Age 4, Kindergarten, Grade 1, Grade 2 ----------
     Printable activities go in a unit's  tools: [ { t:"Title", href:"practice/....html", ic:"✏️", tag:"Printable" } ]  */
  {
    id: "age4", group: "K–8", title: "Age 4 (Pre-K)", short: "Age 4", color: "#E8743B",
    blurb: "Counting to 10, shapes, big and small, and first patterns — through play, picture books and drawing.",
    units: [
      { title: "1. Counting to 10", lessons: [], tools: [
        { t: "Counting & numbers 1 to 10 · Age 4 (count and circle, trace, draw, which has more)", href: "practice/numbers.html?level=age4", ic: "🔢", tag: "Printable" } ] },
      { title: "2. Shapes All Around", lessons: [], tools: [
        { t: "Gugu and Kiki's Giant Circle · free coloring pages", href: "circle/", ic: "🖍️", tag: "Printable" } ] },
      { title: "3. Patterns", lessons: [], tools: [
        { t: "Pattern worksheets · Age 4 (circle the next one, then draw it)", href: "practice/patterns.html?age=4", ic: "✏️", tag: "Printable" } ] },
      { title: "4. Big & Small, More & Less", lessons: [], tools: [
        { t: "Counting & numbers 1 to 10 · Age 4 (count and circle, trace, draw, which has more)", href: "practice/numbers.html?level=age4", ic: "🔢", tag: "Printable" } ] },
      { title: "5. Math Picture Books", lessons: [], tools: [
        { t: "Picture books and free pages", href: "books/", ic: "📚", tag: "Books" } ] },
    ],
  },
  {
    id: "kinder", group: "K–8", title: "Kindergarten", short: "K", color: "#E9A912",
    blurb: "Counting to 100, numbers to 20, adding and taking away within 10, shapes, and patterns.",
    units: [
      { title: "1. Counting & Numbers to 20", lessons: [], tools: [
        { t: "Counting & numbers to 20 · Kindergarten (ten-frames, missing numbers, add & take away)", href: "practice/numbers.html?level=k", ic: "🔢", tag: "Printable" } ] },
      { title: "2. Comparing Numbers", lessons: [], tools: [
        { t: "Counting & numbers to 20 · Kindergarten (ten-frames, missing numbers, add & take away)", href: "practice/numbers.html?level=k", ic: "🔢", tag: "Printable" } ] },
      { title: "3. Adding & Taking Away within 10", lessons: [], tools: [
        { t: "Counting & numbers to 20 · Kindergarten (ten-frames, missing numbers, add & take away)", href: "practice/numbers.html?level=k", ic: "🔢", tag: "Printable" } ] },
      { title: "4. Patterns", lessons: [], tools: [
        { t: "Pattern worksheets · Age 5 (ABC, AABB and more)", href: "practice/patterns.html?age=5", ic: "✏️", tag: "Printable" } ] },
      { title: "5. Shapes & Positions", lessons: [], tools: [
        { t: "Gugu and Kiki's Giant Circle · free coloring pages", href: "circle/", ic: "🖍️", tag: "Printable" } ] },
      { title: "6. Measuring & Sorting", lessons: [] },
    ],
  },
  {
    id: "grade1", group: "K–8", title: "Grade 1", short: "1", color: "#4FA35E",
    blurb: "Adding and subtracting within 20, place value to 120, telling time, and patterns where two things change.",
    units: [
      { title: "1. Adding & Subtracting within 20", lessons: [], tools: [
        { t: "Adding & subtracting within 20 · Grade 1 (number line, make 10, tens & ones)", href: "practice/numbers.html?level=g1", ic: "🔢", tag: "Printable" } ] },
      { title: "2. Place Value: Tens & Ones", lessons: [], tools: [
        { t: "Adding & subtracting within 20 · Grade 1 (number line, make 10, tens & ones)", href: "practice/numbers.html?level=g1", ic: "🔢", tag: "Printable" } ] },
      { title: "3. Patterns", lessons: [], tools: [
        { t: "Pattern worksheets · Age 6 (two things change at once)", href: "practice/patterns.html?age=6", ic: "✏️", tag: "Printable" } ] },
      { title: "4. Measuring Length & Telling Time", lessons: [], tools: [
        { t: "Telling time & measuring · Grade 1 (hour and half hour, cubes, halves & fourths)", href: "practice/numbers.html?level=g1m", ic: "🕒", tag: "Printable" } ] },
      { title: "5. Shapes, Halves & Fourths", lessons: [], tools: [
        { t: "Telling time & measuring · Grade 1 (hour and half hour, cubes, halves & fourths)", href: "practice/numbers.html?level=g1m", ic: "🕒", tag: "Printable" },
        { t: "Flat shapes, tally charts, picture graphs · Grade 1", href: "practice/numbers.html?level=g1s", ic: "🔷", tag: "Printable" } ] },
      { title: "6. Data: Sorting & Counting", lessons: [], tools: [
        { t: "Flat shapes, tally charts, picture graphs · Grade 1", href: "practice/numbers.html?level=g1s", ic: "🔷", tag: "Printable" } ] },
    ],
  },
  {
    id: "grade2", group: "K–8", title: "Grade 2", short: "2", color: "#2F7FC1",
    blurb: "Adding and subtracting within 100, place value to 1000, money and time, and pattern rules.",
    units: [
      { title: "1. Adding & Subtracting within 100", lessons: [], tools: [
        { t: "Adding & subtracting within 100, place value to 1000 · Grade 2", href: "practice/numbers.html?level=g2", ic: "🔢", tag: "Printable" } ] },
      { title: "2. Place Value to 1000", lessons: [], tools: [
        { t: "Adding & subtracting within 100, place value to 1000 · Grade 2", href: "practice/numbers.html?level=g2", ic: "🔢", tag: "Printable" } ] },
      { title: "3. Patterns & Rules", lessons: [], tools: [
        { t: "Pattern worksheets · Age 7 (find the rule, fix the mistake, mirror)", href: "practice/patterns.html?age=7", ic: "✏️", tag: "Printable" } ] },
      { title: "4. Money & Time", lessons: [], tools: [
        { t: "Time to 5 minutes, counting money, measuring with a ruler · Grade 2", href: "practice/numbers.html?level=g2m", ic: "🕒", tag: "Printable" } ] },
      { title: "5. Measuring Length", lessons: [], tools: [
        { t: "Time to 5 minutes, counting money, measuring with a ruler · Grade 2", href: "practice/numbers.html?level=g2m", ic: "🕒", tag: "Printable" } ] },
      { title: "6. Shapes, Equal Parts & Data", lessons: [], tools: [
        { t: "Shapes, rows & columns, bar graphs, picture graphs · Grade 2", href: "practice/numbers.html?level=g2s", ic: "📊", tag: "Printable" } ] },
    ],
  },
  {
    id: "grade3", group: "K–8", title: "Grade 3", short: "3", color: "#0F7C7C", cal: "grade3",
    blurb: "Place value, multiplication and division facts, first fractions, area and perimeter.",
    units: [
      { title: "1. Place Value, Addition & Subtraction", cal: { id: "grade3", weeks: [1, 4] }, lessons: [], tools: [
        { t: "Place value, rounding, adding & subtracting within 1000 · Grade 3", href: "practice/numbers.html?level=g3p", ic: "🔢", tag: "Printable" } ] },
      { title: "2. Multiplication & Division Facts", cal: { id: "grade3", weeks: [5, 10] }, lessons: [], tools: [
        { t: "Arrays, multiplication & division facts, fact families, word problems · Grade 3", href: "practice/numbers.html?level=g3x", ic: "✖️", tag: "Printable" } ] },
      { title: "3. Multiplication Strategies & Word Problems", cal: { id: "grade3", weeks: [11, 15] }, lessons: [], tools: [
        { t: "Arrays, multiplication & division facts, fact families, word problems · Grade 3", href: "practice/numbers.html?level=g3x", ic: "✖️", tag: "Printable" } ] },
      { title: "4. Fractions", cal: { id: "grade3", weeks: [16, 20] }, lessons: [], tools: [
        { t: "Naming fractions, fractions on a number line, comparing fractions · Grade 3", href: "practice/numbers.html?level=g3f", ic: "🍕", tag: "Printable" } ] },
      { title: "5. Time, Measurement, Data & Area", cal: { id: "grade3", weeks: [21, 26] }, lessons: [], tools: [
        { t: "Area by counting squares, area of rectangles, perimeter, missing sides · Grade 3", href: "practice/numbers.html?level=g3a", ic: "📐", tag: "Printable" } ] },
      { title: "6. Perimeter, Shapes & Problem Solving", cal: { id: "grade3", weeks: [27, 31] }, lessons: [], tools: [
        { t: "Area by counting squares, area of rectangles, perimeter, missing sides · Grade 3", href: "practice/numbers.html?level=g3a", ic: "📐", tag: "Printable" } ] },
    ],
  },
  {
    id: "grade4", group: "K–8", title: "Grade 4", short: "4", color: "#2E86AB", cal: "grade4",
    blurb: "Multi-digit operations, factors, equivalent fractions, decimals, and angles.",
    units: [
      { title: "1. Place Value & Multi-Digit Addition", cal: { id: "grade4", weeks: [1, 4] }, lessons: [] },
      { title: "2. Multiplication & Division", cal: { id: "grade4", weeks: [5, 10] }, lessons: [
        { title: "Multiplying 3-Digit by 1-Digit & Long Division", grade: "4",
          notes: "files/multiply-divide-notes.pdf", worksheet: "files/multiply-divide-worksheet.pdf", answers: "files/multiply-divide-answer-key.pdf",
          summary: "Four ways to multiply (expanded form, area model, partial products, standard algorithm) and 2-digit ÷ 1-digit long division.",
          example: { q: "Find $347 \\times 6$ with the area model.",
            steps: ["Split $347$ into $300 + 40 + 7$.", "Multiply each part: $300\\times6=1800$, $\\;40\\times6=240$, $\\;7\\times6=42$.", "Add the parts: $1800+240+42=\\mathbf{2082}$."],
            simpler: "Try a 2-digit number first: $47 \\times 6 = 40\\times6 + 7\\times6 = 240 + 42 = 282$. Now add a hundreds box." },
          quiz: [
            { q: "Find $347 \\times 6$.", answer: "2082", simpler: "First find $47 \\times 6 = 282$. Then add $300 \\times 6$." },
            { q: "Find $125 \\times 4$.", answer: "500", simpler: "What is $25 \\times 4$? Now there is an extra $100 \\times 4$." },
            { q: "Find $208 \\times 3$.", answer: "624", simpler: "Split it: $200 \\times 3$ and $8 \\times 3$. The tens box is $0$!" },
            { q: "In the area model for $453 \\times 7$, what is the hundreds box ($400 \\times 7$)?", answer: "2800", simpler: "What is $4 \\times 7$? Then $400$ is $4$ hundreds." },
            { q: "Find $84 \\div 4$.", answer: "21", simpler: "Split $84$ into $80 + 4$. What is $80 \\div 4$? $4 \\div 4$?" },
            { q: "What is $96 \\div 7$?", choices: ["$13$ R $5$", "$13$ R $4$", "$12$ R $12$", "$14$ R $2$"], answer: 0, simpler: "What is $7 \\times 13$? How far is that from $96$? (A remainder must be less than $7$.)" },
          ] },
      ], tools: [
        { t: "Multiplying by 1 digit and 2 digits, long division, word problems · Grade 4", href: "practice/numbers.html?level=g4m", ic: "➗", tag: "Printable" } ] },
      { title: "3. Factors, Patterns & Equivalent Fractions", cal: { id: "grade4", weeks: [11, 15] }, lessons: [], tools: [
        { t: "Factors & multiples, prime or composite, number patterns · Grade 4", href: "practice/numbers.html?level=g4k", ic: "🔍", tag: "Printable" },
        { t: "Equivalent fractions, adding & subtracting fractions, tenths & hundredths · Grade 4", href: "practice/numbers.html?level=g4f", ic: "🍕", tag: "Printable" } ] },
      { title: "4. Fraction Operations & Decimals", cal: { id: "grade4", weeks: [16, 21] }, lessons: [], tools: [
        { t: "Equivalent fractions, adding & subtracting fractions, tenths & hundredths · Grade 4", href: "practice/numbers.html?level=g4f", ic: "🍕", tag: "Printable" } ] },
      { title: "5. Measurement & Data", cal: { id: "grade4", weeks: [22, 25] }, lessons: [], tools: [
        { t: "Converting units, area & perimeter formulas, line plots · Grade 4", href: "practice/numbers.html?level=g4d", ic: "📏", tag: "Printable" } ] },
      { title: "6. Angles, Lines & Shapes", cal: { id: "grade4", weeks: [26, 31] }, lessons: [], tools: [
        { t: "Angle types, reading a protractor, missing angles, lines, symmetry · Grade 4", href: "practice/numbers.html?level=g4a", ic: "📐", tag: "Printable" } ] },
    ],
  },
  {
    id: "grade5", group: "K–8", title: "Grade 5", short: "5", color: "#3D9A50", cal: "grade5",
    blurb: "Decimals, all four fraction operations, volume, and the coordinate plane.",
    units: [
      { title: "1. Place Value & Decimals", cal: { id: "grade5", weeks: [1, 4] }, lessons: [], tools: [
        { t: "Decimal place value, rounding, adding, subtracting, multiplying & dividing decimals · Grade 5", href: "practice/numbers.html?level=g5d", ic: "🔢", tag: "Printable" } ] },
      { title: "2. Multi-Digit & Decimal Operations", cal: { id: "grade5", weeks: [5, 10] }, lessons: [
        { title: "Area of Rectangles: 2-Digit × 2-Digit", grade: "5",
          worksheet: "materials/grade5/unit2/G5_Area_of_Rectangles_Worksheet.pdf", bw: true,
          answers: "materials/grade5/unit2/G5_Area_of_Rectangles_Key.pdf",
          summary: "Find the area of a rectangle: length × width. 50 rectangles with sides from 11 to 19 cm, one page, answer key included. Builds fast, accurate 2-digit by 2-digit multiplication.",
          example: { q: "A rectangle is $14$ cm long and $13$ cm wide. What is its area?",
            steps: ["Area = length $\\times$ width $= 14 \\times 13$.", "Split $13$ into $10 + 3$: $14 \\times 10 = 140$ and $14 \\times 3 = 42$.", "Add: $140 + 42 = 182$. The area is $182$ cm$^2$."],
            simpler: "A $3$ cm by $2$ cm rectangle: count the squares — $6$. That is $3 \\times 2$. Area is always length times width." },
          quiz: [
            { q: "Find the area of a rectangle $12$ cm by $11$ cm (in cm$^2$).", answer: "132", simpler: "$12 \\times 10 + 12 \\times 1$." },
            { q: "Find the area of a rectangle $15$ cm by $14$ cm (in cm$^2$).", answer: "210", simpler: "$15 \\times 10 = 150$, $15 \\times 4 = 60$." },
            { q: "A square has sides of $16$ cm. What is its area?", choices: ["$64$ cm$^2$", "$256$ cm$^2$", "$226$ cm$^2$", "$32$ cm$^2$"], answer: 1, simpler: "A square is a rectangle with equal sides: $16 \\times 16$." },
            { q: "Which is bigger: a $19 \\times 11$ rectangle or a $15 \\times 14$ rectangle?", choices: ["$19 \\times 11$", "$15 \\times 14$", "They are equal"], answer: 1, simpler: "$209$ vs $210$." },
            { q: "A rectangle has area $234$ cm$^2$ and width $13$ cm. How long is it?", answer: "18", simpler: "Which number times $13$ makes $234$? Try $18$." },
            { q: "Find the area of a rectangle $17$ cm by $18$ cm (in cm$^2$).", answer: "306" }
          ] }
      ], tools: [
        { t: "Decimal place value, rounding, adding, subtracting, multiplying & dividing decimals · Grade 5", href: "practice/numbers.html?level=g5d", ic: "🔢", tag: "Printable" } ] },
      { title: "3. Adding & Subtracting Fractions", cal: { id: "grade5", weeks: [11, 15] }, lessons: [], tools: [
        { t: "Adding & subtracting unlike fractions, multiplying fractions, dividing unit fractions · Grade 5", href: "practice/numbers.html?level=g5f", ic: "🍕", tag: "Printable" } ] },
      { title: "4. Multiplying & Dividing Fractions", cal: { id: "grade5", weeks: [16, 20] }, lessons: [], tools: [
        { t: "Adding & subtracting unlike fractions, multiplying fractions, dividing unit fractions · Grade 5", href: "practice/numbers.html?level=g5f", ic: "🍕", tag: "Printable" } ] },
      { title: "5. Measurement, Data & Volume", cal: { id: "grade5", weeks: [21, 26] }, lessons: [], tools: [
        { t: "Volume with cubes and V = l × w × h, two-box solids, converting units · Grade 5", href: "practice/numbers.html?level=g5v", ic: "🧊", tag: "Printable" } ] },
      { title: "6. Expressions, Patterns & Geometry", cal: { id: "grade5", weeks: [27, 31] }, lessons: [
        { title: "Mixed Review: Painted Cubes, Equations, Like Terms, Perimeter & Area", grade: "5",
          worksheet: "materials/grade5/unit6/G5_Mixed_Review_Worksheet.pdf", bw: true,
          answers: "materials/grade5/unit6/G5_Mixed_Review_Key.pdf",
          summary: "50 problems in 5 topics: unpainted cubes inside a painted cube, two-step equations, combining like terms, perimeter and area of squares, rectangles and triangles. Each topic starts with the formula explained in easy words and a worked example. Answer key included.",
          example: { q: "A painted big cube is cut into $64$ equal small cubes. How many small cubes have no paint?",
            steps: ["Find $n$: $64 = 4 \\times 4 \\times 4$, so $n = 4$ cubes on each edge.", "Peel off the painted outside layer: each edge loses $2$ cubes, leaving $4 - 2 = 2$.", "Unpainted cubes $= (n-2)^3 = 2^3 = 8$."],
            simpler: "A $3 \\times 3 \\times 3$ cube: only the one cube in the very center has no paint, and $(3-2)^3 = 1$." },
          quiz: [
            { q: "A painted cube is cut into $125$ small cubes. How many have no paint?", answer: "27", simpler: "$125 = 5^3$, so $(5-2)^3 = 3^3$." },
            { q: "Solve $2x + 5 = 17$. $x = ?$", answer: "6", simpler: "Subtract $5$: $2x = 12$. Then divide by $2$." },
            { q: "Simplify $5x + 2 - 3x + 7$.", choices: ["$2x + 9$", "$8x + 9$", "$2x + 5$", "$11x$"], answer: 0, simpler: "$x$-terms: $5x - 3x$. Numbers: $2 + 7$." },
            { q: "Find the perimeter of a rectangle $12$ cm by $5$ cm (in cm).", answer: "34", simpler: "$2 \\times 12 + 2 \\times 5$." },
            { q: "Find the area of a triangle with base $20$ cm and height $13$ cm (in cm$^2$).", answer: "130", simpler: "Half of $20 \\times 13 = 260$." },
            { q: "A square has sides of $15$ cm. What is its area?", choices: ["$60$ cm$^2$", "$225$ cm$^2$", "$30$ cm$^2$", "$150$ cm$^2$"], answer: 1, simpler: "$15 \\times 15$." }
          ] }
      ], tools: [
        { t: "Coordinate plane, order of operations, writing expressions, two-rule patterns · Grade 5", href: "practice/numbers.html?level=g5g", ic: "📍", tag: "Printable" } ] },
    ],
  },
  {
    id: "grade6", group: "K–8", title: "Grade 6", short: "6", color: "#6A4BD8", cal: "grade6",
    blurb: "Ratios and rates, rational numbers, expressions and equations, area and volume, statistics.",
    units: [
      { title: "1. Number Operations", cal: { id: "grade6", weeks: [1, 4] }, lessons: [], tools: [
        { t: "GCF, LCM, distributive property, dividing fractions, multi-digit & decimal division · Grade 6", href: "practice/numbers.html?level=g6n", ic: "➗", tag: "Printable" } ] },
      { title: "2. Fraction Division, Ratios & Rates", cal: { id: "grade6", weeks: [5, 10] }, lessons: [], tools: [
        { t: "GCF, LCM, distributive property, dividing fractions, multi-digit & decimal division · Grade 6", href: "practice/numbers.html?level=g6n", ic: "➗", tag: "Printable" },
        { t: "Ratios, ratio tables, unit rates, percents · Grade 6", href: "practice/numbers.html?level=g6r", ic: "⚖️", tag: "Printable" } ] },
      { title: "3. Rational Numbers & the Coordinate Plane", cal: { id: "grade6", weeks: [11, 15] }, lessons: [], tools: [
        { t: "Integers, absolute value, four-quadrant coordinate plane · Grade 6", href: "practice/numbers.html?level=g6i", ic: "🧭", tag: "Printable" } ] },
      { title: "4. Expressions, Equations & Inequalities", cal: { id: "grade6", weeks: [16, 21] }, lessons: [], tools: [
        { t: "Evaluating & writing expressions, solving equations, inequalities · Grade 6", href: "practice/numbers.html?level=g6e", ic: "🔤", tag: "Printable" } ] },
      { title: "5. Area, Surface Area & Volume", cal: { id: "grade6", weeks: [22, 26] }, lessons: [], tools: [
        { t: "Area of triangles & quadrilaterals, surface area, volume with fractions · Grade 6", href: "practice/numbers.html?level=g6a", ic: "📐", tag: "Printable" } ] },
      { title: "6. Statistics & Data", cal: { id: "grade6", weeks: [27, 31] }, lessons: [], tools: [
        { t: "Mean, median, mode, range, box plots · Grade 6", href: "practice/numbers.html?level=g6s", ic: "📊", tag: "Printable" } ] },
    ],
  },
  {
    id: "grade7", group: "K–8", title: "Grade 7", short: "7", color: "#B7472A", cal: "grade7",
    blurb: "Rational numbers, proportions and percents, equations and inequalities, geometry, probability.",
    units: [
      { title: "1. Operations with Rational Numbers", cal: { id: "grade7", weeks: [1, 4] }, lessons: [], tools: [
        { t: "Integer operations, operations with negative fractions & decimals · Grade 7", href: "practice/numbers.html?level=g7n", ic: "➖", tag: "Printable" } ] },
      { title: "2. Proportional Relationships & Percents", cal: { id: "grade7", weeks: [5, 10] }, lessons: [
        { title: "Graphing on the Coordinate Plane (Test Review)", grade: "7",
          notes: "materials/grade7/unit2/G7_Coordinate_Plane_Worksheet.pdf",
          worksheet: "materials/grade7/unit2/G7_Coordinate_Plane_Worksheet.pdf", bw: true,
          answers: "materials/grade7/unit2/G7_Coordinate_Plane_Key.pdf",
          summary: "Plot and read points in all four quadrants, reflect over an axis, find distances (add across an axis), perimeter and area of shapes on the grid, and graph proportional relationships (a straight line through the origin, unit rate at (1, k)). 21 practice problems.",
          example: { q: "Find the distance between $(3, 7)$ and $(3, -2)$.",
            steps: ["Same $x$, so the points are on one vertical line.", "They are on opposite sides of the $x$-axis, so add: $7 + 2 = 9$.", "Same answer with absolute value: $|7 - (-2)| = 9$ units."],
            simpler: "From $(-1, 0)$ to $(1, 0)$: count the squares — $2$. And $|-1| + |1| = 2$. Across an axis, you add." },
          quiz: [
            { q: "Which quadrant is $(-4, 3)$ in?", choices: ["I", "II", "III", "IV"], answer: 1, simpler: "Negative $x$, positive $y$: left and up." },
            { q: "Reflect $(5, -2)$ over the $x$-axis.", choices: ["$(5, 2)$", "$(-5, -2)$", "$(-5, 2)$", "$(2, 5)$"], answer: 0, simpler: "Over the $x$-axis, $x$ stays the same." },
            { q: "Find the distance between $(-6, -1)$ and $(-2, -1)$.", answer: "4" },
            { q: "A rectangle has vertices $(-4, 3)$, $(2, 3)$, $(2, -2)$, $(-4, -2)$. Find its area.", answer: "30", simpler: "Length $= 6$, width $= 5$." },
            { q: "Which graph shows a proportional relationship?", choices: ["a straight line through $(0, 0)$", "a straight line through $(0, 5)$", "a curve through $(0, 0)$"], answer: 0 },
            { q: "A proportional graph passes through $(6, 15)$. Find $k$.", answer: "2.5", simpler: "$k = \\dfrac{y}{x}$." }
          ] },
        { title: "Problem Solving with Percent (Grade 7 Enhanced)", grade: "7",
          notes: "materials/grade7/unit2/G7_Percent_Problem_Solving_Worksheet.pdf",
          worksheet: "materials/grade7/unit2/G7_Percent_Problem_Solving_Worksheet.pdf", bw: true,
          answers: "materials/grade7/unit2/G7_Percent_Problem_Solving_Key.pdf",
          summary: "Percent of a number and mixed percent word problems: savings, commission, scale, discounts, tax and tip, royalties, circle graphs, finding what percent, base pay plus commission, area and simple interest. 15 problems (20 answers).",
          example: { q: "A lunch bill is $\\$40$. Tax is $8\\%$ and the tip is $18\\%$, both based on the bill. How much is spent in all?",
            steps: ["Add the percents first: $8\\% + 18\\% = 26\\%$.", "Find $26\\%$ of $40$: $0.26 \\times 40 = 10.40$.", "Add it to the bill: $40 + 10.40 = \\$50.40$."],
            simpler: "$10\\%$ of $40$ is $4$, so $20\\%$ is $8$. A percent of a number is always: change to a decimal, then multiply." },
          quiz: [
            { q: "Find $30\\%$ of $50$.", answer: "15", simpler: "$10\\%$ of $50$ is $5$; three of those." },
            { q: "A $\\$360$ bike is $20\\%$ off. What is the sale price?", choices: ["$\\$72$", "$\\$288$", "$\\$340$", "$\\$432$"], answer: 1, simpler: "$20\\%$ off means you pay $80\\%$: $0.80 \\times 360$." },
            { q: "$9$ of $20$ marbles are blue. What percent are blue? (number only)", answer: "45", simpler: "$\\tfrac{9}{20} = \\tfrac{45}{100}$." },
            { q: "Sam earns $\\$800$ plus $5\\%$ of $\\$9400$ in sales. How much does he earn?", answer: "1270" },
            { q: "Ana read $225$ of $360$ pages. What percent has she NOT read? (nearest whole percent)", choices: ["$38\\%$", "$62\\%$", "$63\\%$", "$37\\%$"], answer: 0, simpler: "Pages left: $360 - 225 = 135$. Then $135 \\div 360$." },
            { q: "$\\$3000$ earns $4\\%$ and $\\$5000$ earns $6\\%$ a year. Total interest in one year?", answer: "420" }
          ] },
        { title: "Unit 2 Test: Percent Applications (Grade 7 Enhanced)", grade: "7",
          notes: "materials/grade7/unit2/G7_Percent_Test.pdf",
          worksheet: "materials/grade7/unit2/G7_Percent_Test.pdf", bw: true,
          answers: "materials/grade7/unit2/G7_Percent_Test_Key.pdf",
          summary: "Chapter test, 100 points, 50 minutes, calculator allowed. Percent of a number, finding the percent and the whole, discount then tax, percent increase, markup, simple interest, commission over a quota, circle graph, percent error, back-to-back discounts, scaling area, and tax plus tip.",
          example: { q: "A $\\$150$ coat is $20\\%$ off, then an extra $10\\%$ off the sale price. Is that the same as $30\\%$ off?",
            steps: ["First discount: $150 \\times 0.80 = 120$.", "Second discount is taken from $120$: $120 \\times 0.90 = 108$.", "$30\\%$ off would be $150 \\times 0.70 = 105$. So no: the real discount is $42 \\div 150 = 28\\%$."],
            simpler: "Start with $\\$100$: $20\\%$ off gives $\\$80$, then $10\\%$ off $\\$80$ gives $\\$72$. That is $28\\%$ off, not $30\\%$." },
          quiz: [
            { q: "Find $35\\%$ of $240$.", answer: "84" },
            { q: "$45$ is $15\\%$ of what number?", answer: "300", simpler: "$45 \\div 0.15$." },
            { q: "A town grew from $2400$ to $2760$ people. What is the percent increase? (number only)", answer: "15", simpler: "Change $\\div$ original: $360 \\div 2400$." },
            { q: "A $\\$64$ game is $25\\%$ off, then $8\\%$ tax is added. Final cost?", choices: ["$\\$48.00$", "$\\$51.84$", "$\\$53.12$", "$\\$69.12$"], answer: 1, simpler: "$64 \\times 0.75 = 48$, then $48 \\times 1.08$." },
            { q: "Simple interest on $\\$1500$ at $3.5\\%$ for $4$ years?", answer: "210", simpler: "$I = Prt$." },
            { q: "Estimated $50$, actual $40$. Percent error? (number only)", answer: "25", simpler: "Divide the difference by the actual amount." },
            { q: "Shrink a photo to $80\\%$, then to $80\\%$ again. The area is about what percent of the original?", choices: ["$64\\%$", "$60\\%$", "$41\\%$", "$80\\%$"], answer: 2, simpler: "Lengths: $0.8 \\times 0.8 = 0.64$. Area: $0.64 \\times 0.64$." },
            { q: "Raj earns $\\$500$ plus $7\\%$ of sales over $\\$5000$. He sold $\\$12{,}000$. Total pay?", answer: "990" }
          ] },
        { title: "Unit 2 Practice: Percent (Grade 7 Enhanced)", grade: "7",
          notes: "materials/grade7/unit2/G7_Percent_Practice_Worksheet.pdf",
          worksheet: "materials/grade7/unit2/G7_Percent_Practice_Worksheet.pdf", bw: true,
          answers: "materials/grade7/unit2/G7_Percent_Practice_Key.pdf",
          summary: "Two practice sets for the percent unit. Practice A: 19 show-your-work problems (percent change, markup, discount, commission, percent of a whole, tax and tip, simple interest for I, r and t, cash plus loan, markup plus tax, ratio). Practice B: 19 multiple-choice problems: choose the expression that answers the question. The key has worked solutions and the common trap for each choice.",
          example: { q: "Ella pays $30\\%$ of a $\\$65{,}000$ car in cash and borrows the rest at $8\\%$ simple interest for $8$ years. How much interest does she pay?",
            steps: ["Amount borrowed: $65000 \\times 0.70 = 45500$.", "$I = Prt = 45500 \\times 0.08 \\times 8$.", "$I = \\$29{,}120$."],
            simpler: "Interest is charged only on the money borrowed, not on the cash part." },
          quiz: [
            { q: "Find the percent of change from $45$ to $72$. (number only)", answer: "60", simpler: "Change $\\div$ original: $27 \\div 45$." },
            { q: "Which expression gives the sale price of a $\\$70$ game that is $18\\%$ off?", choices: ["$70 \\times 0.18$", "$70 \\times 0.82$", "$70 - 18$", "$70 \\times 1.18$"], answer: 1, simpler: "$18\\%$ off means you pay $82\\%$." },
            { q: "Maria earns $\\$400$ plus $5.5\\%$ of $\\$6200$ in sales. How much does she earn?", answer: "741" },
            { q: "$\\$800$ grows to $\\$932$ in $3$ years. What is the simple interest rate? (percent, number only)", answer: "5.5", simpler: "$I = 132$; $r = \\dfrac{132}{800 \\times 3}$." },
            { q: "Which expression gives the total for 5 notebooks at $\\$7.99$, $10\\%$ off, then $8\\%$ tax?", choices: ["$5(7.99)(0.10)(1.08)$", "$5(7.99)(0.90)+0.08$", "$5(7.99)(1.10)(0.92)$", "$5(7.99)(0.90)(1.08)$"], answer: 3 },
            { q: "A class has $12$ girls and $18$ boys. At the same ratio, how many boys are in a school of $900$?", answer: "540", simpler: "Boys are $\\tfrac{18}{30} = \\tfrac{3}{5}$ of the students." }
          ] }
      ], tools: [
        { t: "Proportional tables, solving proportions, tax, discount, tip, percent change, interest · Grade 7", href: "practice/numbers.html?level=g7p", ic: "⚖️", tag: "Printable" } ] },
      { title: "3. Expressions, Equations & Inequalities", cal: { id: "grade7", weeks: [11, 15] }, lessons: [], tools: [
        { t: "Two-step equations, inequalities, equation word problems · Grade 7", href: "practice/numbers.html?level=g7e", ic: "🔤", tag: "Printable" } ] },
      { title: "4. Scale Drawings, Angles & Circles", cal: { id: "grade7", weeks: [16, 21] }, lessons: [
        { title: "First Steps in Trigonometry: Sine, Cosine & Tangent", grade: "7",
          notes: "materials/grade7/unit4/G7_Trig_First_Steps_Worksheet.pdf",
          worksheet: "materials/grade7/unit4/G7_Trig_First_Steps_Worksheet.pdf", bw: true,
          answers: "materials/grade7/unit4/G7_Trig_First_Steps_Key.pdf",
          summary: "Enrichment for scale drawings: name the hypotenuse, opposite and adjacent sides; see why the same angle always gives the same ratio; SOH CAH TOA; find a missing side with a small table. 22 practice problems.",
          example: { q: "A $10$-foot ladder leans on a wall at a $60^\\circ$ angle with the ground. How high does it reach? ($\\sin 60^\\circ \\approx 0.87$)",
            steps: ["The ladder is the hypotenuse. The height is opposite the $60^\\circ$ angle.", "Opposite and hypotenuse: SOH, so use sine: $\\sin 60^\\circ = \\dfrac{h}{10}$.", "$0.87 = \\dfrac{h}{10}$, so $h = 10 \\times 0.87 = 8.7$ feet."],
            simpler: "Look at a $3$-$4$-$5$ triangle and its scale drawing $6$-$8$-$10$: $\\tfrac35 = \\tfrac{6}{10} = 0.6$. Same angle, same ratio." },
          quiz: [
            { q: "Which side of a right triangle is the hypotenuse?", choices: ["the shortest side", "the side across from the right angle", "the side next to the angle you look from", "the bottom side"], answer: 1 },
            { q: "In a $3$-$4$-$5$ right triangle, angle $A$ is across from the side $3$. What is $\\sin A$?", choices: ["$\\tfrac35$", "$\\tfrac45$", "$\\tfrac34$", "$\\tfrac53$"], answer: 0, simpler: "SOH: opposite over hypotenuse." },
            { q: "In the same triangle, what is $\\tan A$? (Give a decimal.)", answer: "0.75", simpler: "TOA: opposite over adjacent, $\\tfrac34$." },
            { q: "You know the hypotenuse and want the adjacent side. Which ratio?", choices: ["sine", "cosine", "tangent"], answer: 1, simpler: "CAH: Cosine = Adjacent over Hypotenuse." },
            { q: "The hypotenuse is $20$ and one angle is $30^\\circ$ ($\\sin 30^\\circ = 0.5$). How long is the side opposite the $30^\\circ$ angle?", answer: "10" },
            { q: "A triangle with sides $6$, $8$, $10$ is a scale drawing of a $3$-$4$-$5$ triangle. Are its angles the same?", choices: ["Yes", "No"], answer: 0, simpler: "Scaling changes lengths, not angles." }
          ] }
      ], tools: [
        { t: "Scale drawings, angle relationships, circumference & area of circles · Grade 7", href: "practice/numbers.html?level=g7g", ic: "⭕", tag: "Printable" } ] },
      { title: "5. Area, Surface Area & Volume", cal: { id: "grade7", weeks: [22, 26] }, lessons: [], tools: [
        { t: "Volume & surface area of prisms, composite area · Grade 7", href: "practice/numbers.html?level=g7v", ic: "📦", tag: "Printable" } ] },
      { title: "6. Probability & Statistics", cal: { id: "grade7", weeks: [27, 31] }, lessons: [], tools: [
        { t: "Probability, compound events, sampling · Grade 7", href: "practice/numbers.html?level=g7s", ic: "🎲", tag: "Printable" } ] },
    ],
  },
  {
    id: "grade8", group: "K–8", title: "Grade 8", short: "8", color: "#C77C02", cal: "grade8",
    blurb: "Exponents, linear equations and slope, functions and systems, transformations, Pythagorean theorem.",
    units: [
      { title: "1. Exponents & Real Numbers", cal: { id: "grade8", weeks: [1, 4] }, lessons: [], tools: [
        { t: "Exponent rules, scientific notation, square & cube roots, rational vs irrational · Grade 8", href: "practice/numbers.html?level=g8x", ic: "🔢", tag: "Printable" } ] },
      { title: "2. Linear Equations & Slope", cal: { id: "grade8", weeks: [5, 10] }, lessons: [], tools: [
        { t: "Multi-step equations, number of solutions, slope, slope-intercept form · Grade 8", href: "practice/numbers.html?level=g8l", ic: "📈", tag: "Printable" } ] },
      { title: "3. Functions & Systems", cal: { id: "grade8", weeks: [11, 15] }, lessons: [], tools: [
        { t: "Functions, linear tables, systems of equations · Grade 8", href: "practice/numbers.html?level=g8f", ic: "📉", tag: "Printable" } ] },
      { title: "4. Transformations, Congruence & Similarity", cal: { id: "grade8", weeks: [16, 21] }, lessons: [], tools: [
        { t: "Transformations on the coordinate plane, similar triangles, parallel lines & angles · Grade 8", href: "practice/numbers.html?level=g8t", ic: "🔄", tag: "Printable" } ] },
      { title: "5. The Pythagorean Theorem & Volume", cal: { id: "grade8", weeks: [22, 26] }, lessons: [], tools: [
        { t: "Pythagorean theorem, distance, volume of cylinders, cones & spheres · Grade 8", href: "practice/numbers.html?level=g8p", ic: "📐", tag: "Printable" } ] },
      { title: "6. Data & Statistics", cal: { id: "grade8", weeks: [27, 31] }, lessons: [], tools: [
        { t: "Scatter plots, lines of fit, two-way tables · Grade 8", href: "practice/numbers.html?level=g8d", ic: "📊", tag: "Printable" } ] },
    ],
  },
  {
    id: "alg1", group: "High School", title: "Algebra 1", short: "Algebra 1", color: "#1F3A68",
    blurb: "12 chapters, from the language of algebra to quadratics. Simple, specific, systematic.",
    app: "practice/algebra1.html",
    units: [
      { title: "1. Foundations of Algebraic Thinking", app: "practice/algebra1.html?chapter=a1", appTopics: 5, lessons: [
        { title: "Notes · Real Numbers, Exponents & Roots", notes: "materials/algebra1/ch01/Alg1_ch01_Real_Numbers_Exponents_Roots.pdf", summary: "Notes, practice and a detailed answer key in one file: exponents and order of operations, square and cube roots, turning repeating decimals into fractions, and classifying real numbers." },
        { title: "Practice · Warm-Up: Adding & Subtracting Mixed Numbers with Negatives", worksheet: "materials/algebra1/ch01/Alg1_ch01_Mixed_Numbers_Negatives_Warmup.pdf", summary: "A warm-up before algebra: add and subtract mixed numbers, including negative ones. Answer key included." },
        { title: "Practice · Real Numbers & Algebraic Expressions", worksheet: "materials/algebra1/ch01/Alg1_ch01_Real_Numbers_Algebraic_Expressions.pdf", summary: "A chapter practice packet in 11 short parts: classify, compare and order real numbers; simplify and estimate square roots; properties of real numbers; write, simplify and evaluate algebraic expressions; word problems." },
        { title: "Practice · Properties of Real Numbers", worksheet: "materials/algebra1/ch01/Alg1_ch01_Properties_Worksheet.pdf", summary: "A quick-reference page of the key properties, then 10 multiple-choice questions (Easy → Hard), 10 fill-in-the-blank questions and word problems, with detailed solutions." }
      ], tools: [
        { t: "Order of operations, properties, simplifying expressions · Algebra 1", href: "practice/numbers.html?level=a1f", ic: "🧮", tag: "Printable" } ] },
      { title: "2. Solving Linear Equations", app: "practice/algebra1.html?chapter=a2", appTopics: 6, lessons: [
        { title: "Equations, Ratio & Similarity — Practice Set",
          notes: "materials/algebra1/ch02/Alg1_Equations_Ratio_Similarity_Worksheet.pdf",
          worksheet: "materials/algebra1/ch02/Alg1_Equations_Ratio_Similarity_Worksheet.pdf",
          answers: "materials/algebra1/ch02/Alg1_Equations_Ratio_Similarity_Key.pdf",
          summary: "Five topics, one page each: solving equations, multi-step equations, literal equations, ratio & proportion, and similar figures. Each page has a worked example, then 3 Easy, 1 Medium and 1 Hard problem. 25 problems with an answer key.",
          example: { q: "Solve $4(x - 2) + 3 = 2x + 9$.",
            steps: ["Distribute: $4x - 8 + 3 = 2x + 9$, so $4x - 5 = 2x + 9$.", "Subtract $2x$ from both sides: $2x - 5 = 9$.", "Add $5$, then divide by $2$: $2x = 14$, so $x = 7$. Check: $4(5) + 3 = 23$ and $2(7) + 9 = 23$."],
            simpler: "Start with $2x + 1 = 9$: subtract $1$, then divide by $2$, so $x = 4$." } },
        { title: "Notes · Solving Equations: From One Step to Fractions", notes: "materials/algebra1/ch02/Alg1_ch02_Equations_with_Fractions.pdf", summary: "A step-by-step handout: warm-up with one-step equations, then two-step equations, equations with one denominator, and the key case with two terms over a denominator. Ends with a mixed challenge and an answer key." },
        { title: "Practice · One-Step & Two-Step Equations", worksheet: "materials/algebra1/ch02/Alg1_ch02_One_Two_Step_Equations.pdf", summary: "Undo each operation to get the variable alone. A key-idea box, worked examples, then practice with an answer key." },
        { title: "Practice · Solving Equations Practice", worksheet: "materials/algebra1/ch02/Alg1_ch02_Solving_Equations_Practice.pdf", summary: "Four parts: one-step, two-step, multi-step equations with fractions and decimals, and word problems. Answer key included." },
        { title: "Practice · Multi-Step Equations: 50 Problems, Easy → Hard", worksheet: "materials/algebra1/ch02/Alg1_ch02_Multi_Step_Equations_50.pdf", summary: "Five levels of 10: two-step equations, variables on both sides, distribute and combine, fractions and decimals, and multi-step with grouping. Answer key included." },
        { title: "Practice · Equations with the Distributive Property & Variables on Both Sides", worksheet: "materials/algebra1/ch02/Alg1_ch02_Distributive_Both_Sides.pdf", answers: "materials/algebra1/ch02/Alg1_ch02_Distributive_Both_Sides_Key.pdf", summary: "A worked example before each type, then practice: distribute first, collect the variable on one side, and check. Separate answer key." },
        { title: "Practice · Literal Equations & Formulas", worksheet: "materials/algebra1/ch02/Alg1_ch02_Literal_Equations.pdf", summary: "Solve formulas for a chosen letter: circumference, area of a rectangle and triangle, perimeter, d = rt, temperature conversion, general literal equations and word problems, with a detailed answer key." },
        { title: "Practice · Literal Equations — Set A", worksheet: "materials/algebra1/ch02/Alg1_ch02_Literal_Equations_Set_A.pdf", answers: "materials/algebra1/ch02/Alg1_ch02_Literal_Equations_Set_A_Key.pdf", summary: "Easy-level set: a worked example before each type, then 30 problems solving for one letter. Separate answer key." },
        { title: "Practice · Literal Equations — Set B", worksheet: "materials/algebra1/ch02/Alg1_ch02_Literal_Equations_Set_B.pdf", answers: "materials/algebra1/ch02/Alg1_ch02_Literal_Equations_Set_B_Key.pdf", summary: "A second set in the same format as Set A for more practice. Separate answer key." },
        { title: "Practice · Proportions with Cross Products & Similar Triangles", worksheet: "materials/algebra1/ch02/Alg1_ch02_Proportions_Similar_Triangles.pdf", answers: "materials/algebra1/ch02/Alg1_ch02_Proportions_Similar_Triangles_Key.pdf", summary: "Two topics, 20 problems. Solve proportions like x/(x−1) = 3/2 by cross multiplying into a linear equation; then find missing sides of similar triangles: separate pairs, a small triangle inside a big one, bowtie shapes and a shadow problem. Formula boxes in easy words, worked examples, separate answer key." },
        { title: "Practice · Scale Factors: Perimeter & Area", worksheet: "materials/algebra1/ch02/Alg1_ch02_Scale_Factors_Perimeter_Area.pdf", answers: "materials/algebra1/ch02/Alg1_ch02_Scale_Factors_Perimeter_Area_Key.pdf", summary: "Pre-image and image, and what the scale factor $k$ does to each measurement: lengths and perimeter are multiplied by $k$, but area is multiplied by $k^2$. Notes with drawn examples — a triangle reduced by $\\tfrac{1}{3}$, then one doubled — and a square picture showing why twice as long is four times the area. Then six problem types, each with a worked example first: finding $k$, missing side lengths, perimeter, area, working backwards from an area ratio, and word problems. 36 problems, separate answer key. Black and white." }
      ], tools: [
        { t: "Multi-step & literal equations, word problems · Algebra 1", href: "practice/numbers.html?level=a1e", ic: "⚖️", tag: "Printable" } ] },
      { title: "3. Linear Inequalities", app: "practice/algebra1.html?chapter=a3", appTopics: 5, lessons: [
        { title: "Notes · Sets, Compound Inequalities & Absolute Value: Three Ways", notes: "materials/algebra1/ch03/Alg1_ch03_Sets_Compound_Inequalities_Absolute_Value.pdf", summary: "Intersection, union and the empty set; “and” compound inequalities two ways (all three parts at once, or split and keep the overlap); “or” inequalities; then absolute value equations and inequalities solved three ways — number line (center and distance), function graph, and algebra (In or Out). Worked examples, 27 practice problems by type, and a full answer key. Black and white." },
        { title: "Notes · Absolute Value Equations: Introduction", notes: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Equations_Intro.pdf", summary: "What absolute value means as distance, two worked examples ($|x| = 5$ and $|x - 3| = 4$), then 20 practice problems with answers." },
        { title: "Notes · Absolute Value Inequalities: the “In or Out” Method", notes: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Inequalities_Notes.pdf", summary: "The big rule: “less than” keeps you inside (and), “greater than” sends you outside (or). Two fully worked examples with number lines." },
        { title: "Practice · Absolute Value Equations — Beginner Practice", worksheet: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Equations_Beginner.pdf", summary: "Study the worked examples first, then practice: isolate the absolute value, split into two equations, check. Answer key included." },
        { title: "Homework · Solving Absolute Value Equations — Guided Steps (20 problems)", worksheet: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Equations_Guided_Homework.pdf", answers: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Equations_Guided_Homework_Key.pdf", bw: true, summary: "Twenty equations in two sets, from $|x| = 7$ to $|2x - 1| = x + 4$. Every problem has fill-in lines for each step: isolate, split, solve, check, answer. Includes no-solution, one-solution (zero) and extraneous-answer cases. Separate filled-in answer key. Black and white." },
        { title: "Practice · Absolute Value Inequalities — Practice", worksheet: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Inequalities_Practice.pdf", summary: "Practice with the “In or Out” method: find the boundaries, test a point, write the compound inequality and graph it. Answer key included." },
        { title: "Practice · Absolute Value Inequalities: Special Cases — Set 1", worksheet: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Special_Cases_Set_1.pdf", answers: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Special_Cases_Set_1_Key.pdf", summary: "One-page set on the special cases: no solution, all real numbers, a single point. Separate answer key." },
        { title: "Practice · Absolute Value Inequalities: Special Cases — Set 2", worksheet: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Special_Cases_Set_2.pdf", answers: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Special_Cases_Set_2_Key.pdf", summary: "A second one-page set of special cases. Separate answer key." },
        { title: "Practice · Absolute Value Equations & Inequalities", worksheet: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Equations_Inequalities.pdf", summary: "Mixed practice on absolute value equations and inequalities, with an answer key." },
        { title: "Notes · Absolute Value: Distance, Equations & Every Special Case", notes: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Distance_and_All_Cases.pdf", worksheet: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Distance_and_All_Cases.pdf", answers: "materials/algebra1/ch03/Alg1_ch03_Absolute_Value_Distance_and_All_Cases_Key.pdf", summary: "Opens with the one inequality rule that has to be solid first — the sign flips when you multiply or divide by a negative — then builds absolute value as distance from zero, with number lines and the piecewise definition. Equations, the “or” family and the “and” family, and a full reference table of all sixteen cases, including the pair students miss most: $|x| < 0$ has no solution, but $|x| \\le 0$ gives $x = 0$. Seven problem types with a worked example before each, 51 problems, separate answer key. Black and white." },
        { title: "Review · Review: Equations, Absolute Value & Inequalities", worksheet: "materials/algebra1/ch03/Alg1_ch03_Equations_AbsValue_Inequalities_Review.pdf", summary: "A 62-problem review of chapters 2–3: one-step and two-step equations, absolute value equations, and inequalities (adding, multiplying, flipping the sign). Answer key included." }
      ], tools: [
        { t: "Inequalities: graphing, compound & absolute value · Algebra 1", href: "practice/numbers.html?level=a1i", ic: "↔️", tag: "Printable" } ] },
      { title: "4. Functions & Function Notation", app: "practice/algebra1.html?chapter=a4", appTopics: 5, lessons: [
        { title: "Notes · What Is a Function? Tables, Points, Graphs & Equations", notes: "materials/algebra1/ch04/Alg1_ch04_What_Is_a_Function_Notes.pdf", summary: "Start from a story: the cost of hamburgers at $\\$5$ each gives the table, the equation $y = 5x$ and a straight-line graph, where 5 is the price, rate, rate of change and slope. Then four ways to tell whether a relation is a function: in a table, in ordered pairs, on a graph with the vertical line test, and from an equation (why $y = |x|$ is a function but $y = \\pm x$ and $y = \\pm\\sqrt{x}$ are not)." },
        { title: "Notes · What Is a Function? — Pocket Notes (1 page)", notes: "materials/algebra1/ch04/Alg1_ch04_What_Is_a_Function_Pocket_Notes.pdf", summary: "The same function notes on one landscape page in three black-and-white columns, made to fold in thirds and carry: the hamburger example $y = 5x$, the four ways to test for a function, and a quick-check box." },
        { title: "Notes · Transformations Warm-Up: Move, Stretch, Reflect", notes: "materials/algebra1/ch04/Alg1_ch04_Transformations_Warmup.pdf", summary: "Start with points on a grid: move a point left, right, up and down, stretch and shrink like a spring, and reflect in a mirror — before any function notation." },
        { title: "Notes · Visualizing Transformations: Motion, Springs & Mirrors", notes: "materials/algebra1/ch04/Alg1_ch04_Visualizing_Transformations.pdf", summary: "Learning goals and vocabulary (translation, reflection, stretch, shrink), then guided practice with the coordinate rules." },
        { title: "Notes · Transformations of Functions — Summary", notes: "materials/algebra1/ch04/Alg1_ch04_Transformations_Summary.pdf", summary: "Horizontal and vertical shifts, stretches and shrinks, and reflections in one place, with the coordinate rules, the key principle and practice problems." },
        { title: "Practice · Function Transformations Practice", worksheet: "materials/algebra1/ch04/Alg1_ch04_Function_Transformations.pdf", summary: "Translations, dilations and reflections of $f(x)$: tables of rules, then practice problems with an answer key." },
        { title: "Practice · Arithmetic Sequences", worksheet: "materials/algebra1/ch04/Alg1_ch04_Arithmetic_Sequences.pdf", summary: "A handout in five topics — common difference, the explicit formula and applications — with 2 easy, 2 medium and 1 hard problem per topic and a detailed answer key." }
      ] },
      { title: "5. Linear Functions & Graphing", app: "practice/algebra1.html?chapter=a5", appTopics: 5, lessons: [
        { title: "Practice · Linear Functions & Graphing", worksheet: "materials/algebra1/ch05/Alg1_ch05_Linear_Functions_Graphing.pdf", answers: "materials/algebra1/ch05/Alg1_ch05_Linear_Functions_Graphing_Key.pdf", summary: "30 problems in six types, each after a worked example: slope from two points and from a graph, intercepts, slope-intercept form $y = mx + b$, graphing a line, and real-life linear functions. Separate answer key with graphs." },
        { title: "Practice · Systems of Equations & Inequalities: Three Methods + Word Problems", worksheet: "materials/algebra1/ch07/Alg1_ch07_Systems_Equations_Inequalities_Practice.pdf", answers: "materials/algebra1/ch07/Alg1_ch07_Systems_Equations_Inequalities_Practice_Key.pdf", summary: "32 problems in seven parts: solve by graphing, substitution and elimination (with no-solution and infinitely-many cases), 8 word problems for systems of equations (tickets, gym plans, mixtures, boat and current, coins, van rental, heads and legs, snack prices), and systems of inequalities: 4 to graph plus 4 real-life problems (bake sale, field trip, garden plan, summer jobs). The answer key has every graph drawn and shaded." }
      ] },
      { title: "6. Writing Linear Equations", app: "practice/algebra1.html?chapter=a6", appTopics: 5, lessons: [
        { title: "Notes · Flash Cards: Slopes of Parallel & Perpendicular Lines", notes: "materials/algebra1/ch06/Alg1_ch06_Parallel_Perpendicular_Flashcards.pdf", summary: "Cut-out flash cards: compare the slopes of two lines, and write the equation of a parallel or perpendicular line through a point." }
      ] },
      { title: "7. Systems of Linear Equations", app: "practice/algebra1.html?chapter=a7", appTopics: 4, lessons: [
        { title: "Practice · Systems of Linear Equations", worksheet: "materials/algebra1/ch07/Alg1_ch07_Systems_of_Equations.pdf", answers: "materials/algebra1/ch07/Alg1_ch07_Systems_of_Equations_Key.pdf", summary: "30 problems in six types, each after a worked example: checking a solution, solving by graphing, substitution, elimination, how many solutions, and word problems. Separate answer key with graphs." }
      ] },
      { title: "8. Exponents & Exponent Rules", app: "practice/algebra1.html?chapter=a8", appTopics: 5, lessons: [
        { title: "Notes · Exponents, Radicals & Exponential Functions", notes: "materials/algebra1/ch08/Alg1_ch08_Exponents_Radicals_Exponential_Functions.pdf", summary: "A textbook-style chapter: the five laws of exponents, radical notation and rational exponents, and the exponential function $y = 2^x$ — domain, range, table, graph and end behavior." },
        { title: "Notes · Rational Exponents: Building Intuition", notes: "materials/algebra1/ch08/Alg1_ch08_Rational_Exponents_Intuition.pdf", summary: "Short pages that build the idea step by step: repeated multiplication, finding the base, radical notation, and why roots undo powers, ending with a fill-in page." },
        { title: "Practice · Exponents, Radicals & Exponential Functions — Practice", worksheet: "materials/algebra1/ch08/Alg1_ch08_Exponents_Radicals_Exponential_Practice.pdf", summary: "The practice worksheet for the chapter notes: exponent laws, radicals and rational exponents, and exponential functions." },
        { title: "Practice · Rational Exponents — Practice", worksheet: "materials/algebra1/ch08/Alg1_ch08_Rational_Exponents_Practice.pdf", summary: "Convert between radicals and rational exponents, simplify, and split improper fraction exponents. Answer key included." },
        { title: "Practice · nth Roots & Rational Exponents — Complete Guide", worksheet: "materials/algebra1/ch08/Alg1_ch08_nth_Roots_Rational_Exponents.pdf", summary: "Where the radical sign comes from (roots undo powers like division undoes multiplication), nth roots, rational exponents, and complete solutions." },
        { title: "Practice · Exponential Functions: Transformations, Growth & Decay", worksheet: "materials/algebra1/ch08/Alg1_ch08_Exponential_Growth_Decay.pdf", summary: "Four sections: transformations of exponential functions, domain and range, growth and decay models, and solving exponential equations. Answer key included." },
        { title: "Practice · Geometric Sequences: Recursive & Explicit Formulas", worksheet: "materials/algebra1/ch08/Alg1_ch08_Geometric_Sequences.pdf", answers: "materials/algebra1/ch08/Alg1_ch08_Geometric_Sequences_Key.pdf", summary: "Multiply by the same number each time: find the common ratio, write recursive and explicit formulas. 40 problems with a worked example before each type. Separate answer key." }
      ] },
      { title: "9. Polynomials: Operations", app: "practice/algebra1.html?chapter=a9", appTopics: 5, lessons: [
        { title: "Practice · Multiplying Polynomials & Special Products", worksheet: "materials/algebra1/ch09/Alg1_ch09_Multiplying_Polynomials.pdf", answers: "materials/algebra1/ch09/Alg1_ch09_Multiplying_Polynomials_Key.pdf", summary: "Multiply binomials and polynomials, then the special products: square of a binomial and sum times difference. A worked example before each type. Separate answer key." }
      ] },
      { title: "10. Factoring Polynomials", app: "practice/algebra1.html?chapter=a10", appTopics: 5, lessons: [
        { title: "Notes · Multiplying & Factoring Quadratics: the Box and X Methods", notes: "materials/algebra1/ch10/Alg1_ch10_Quadratic_Factoring_Unit.pdf", summary: "A complete unit: multiply binomials with a box, factor backward with the box, why guessing is slow, the X method (product and sum), splitting the middle term and grouping — with a worksheet in three levels and a full answer key." },
        { title: "Practice · The Box (Area) Method", worksheet: "materials/algebra1/ch10/Alg1_ch10_Box_Method.pdf", summary: "Class notes with worked examples: multiplying binomials with an area model, then factoring trinomials with the box, with a quick check and a complete answer key." },
        { title: "Practice · Multiplying Binomials & Factoring with the Diamond Method", worksheet: "materials/algebra1/ch10/Alg1_ch10_Multiplying_Binomials_Factoring_Diamond.pdf", bw: true, summary: "Part A: multiply two binomials with FOIL (10 problems, from all-positive signs to $(x+6)(x-6)$, $(x+5)^2$ and $(2x+1)(x+3)$), then spot the pattern: the two numbers multiply to $c$ and add to $b$. Part B: factor 12 easy trinomials $x^2+bx+c$ with the diamond (X) method, with a worked example and sign tips. Detailed answer key with every diamond filled in." },
        { title: "Practice · Factoring Quadratics & the Zero Product Property", worksheet: "materials/algebra1/ch10/Alg1_ch10_Factoring_X_Method_Grouping.pdf", summary: "Warm up with the diamond (X) method, factor trinomials, factor by grouping, and solve with the zero product property. Answer key included." },
        { title: "Practice · Special Factoring: Perfect Squares, Difference of Squares & Grouping", worksheet: "materials/algebra1/ch10/Alg1_ch10_Special_Factoring.pdf", summary: "Summary of the patterns, worked examples, practice problems and a full answer key. About 45–60 minutes." }
      ] },
      { title: "11. Quadratic Functions & Equations", app: "practice/algebra1.html?chapter=a11", appTopics: 5, lessons: [
        { title: "Notes · Quadratic Functions: Three Forms & Transformations", notes: "materials/algebra1/ch11/Alg1_ch11_Quadratic_Functions_Forms.pdf", summary: "Standard, vertex and intercept forms; shifts, stretches and reflections of $x^2$; writing equations from a graph; converting to vertex form; domain, range and zeros. Practice and answer key." },
        { title: "Practice · Graphing Quadratic Functions: Domain & Range", worksheet: "materials/algebra1/ch11/Alg1_ch11_Graphing_Quadratics_Domain_Range.pdf", summary: "Summary and worked examples (graphing $y = ax^2$, shifts, comparing widths, solving by square roots, by graphing and by factoring), then Easy, Medium and Hard practice with a full answer key." },
        { title: "Practice · Completing the Square — Multiple Choice", worksheet: "materials/algebra1/ch11/Alg1_ch11_Completing_the_Square_MC.pdf", summary: "Rewrite quadratics in vertex form and solve by completing the square, in multiple-choice form. Answer key included." },
        { title: "Review · Review: Quadratics, Exponentials & Sequences", worksheet: "materials/algebra1/ch11/Alg1_ch11_Quadratics_Exponentials_Sequences.pdf", summary: "Graphing quadratics in three forms, domain and range of exponential functions, and arithmetic and geometric sequences. Answer key included." }
      ] },
      { title: "12. Radicals, Rational Expressions & Capstone", app: "practice/algebra1.html?chapter=a12", appTopics: 5, lessons: [
        { title: "Practice · Radicals, Pythagorean Theorem & Square Root Functions — 5-Day Set", worksheet: "materials/algebra1/ch12/Alg1_ch12_Radicals_Pythagorean_5_Day.pdf", summary: "Five days, one level each (foundation → challenge): the Pythagorean theorem, its converse, simplifying and solving with radicals, and graphing square root functions." },
        { title: "Practice · Pythagorean Theorem, Radicals & Functions — Mixed Practice", worksheet: "materials/algebra1/ch12/Alg1_ch12_Pythagorean_Radicals_Functions_Mixed.pdf", summary: "The Pythagorean theorem, graphing absolute value functions, evaluating functions and simplifying radicals (with an advanced challenge). Answer key included." }
      ] },
      { title: "13. Course Review", lessons: [
        { title: "Review · Algebra 1 Comprehensive Review", worksheet: "materials/algebra1/ch13/Alg1_ch13_Comprehensive_Review.pdf", summary: "An end-of-course review: solving by factoring, completing the square, graphing quadratics and more. Answer key included." },
        { title: "Review · Algebra & Geometry Practice Packet", worksheet: "materials/algebra1/ch13/Alg1_ch13_Algebra_Geometry_Practice_Packet.pdf", summary: "Easy, Medium and Hard practice on linear equations, quadratics by factoring and by the formula, square-root and cube-root functions, and polygon angles. Answer key included." }
      ] },
      { title: "14. Statistics", lessons: [
        { title: "Notes · Statistics: Center, Spread & Scatter Plots", notes: "materials/algebra1/ch14/Alg1_ch14_Statistics_Notes.pdf", summary: "Mean, median and mode; range, IQR, box plots and standard deviation; choosing measures by shape; scatter plots, correlation, lines of fit and residuals. Five worked examples." },
        { title: "Practice · Statistics Practice: 22 Problems", worksheet: "materials/algebra1/ch14/Alg1_ch14_Statistics_Practice.pdf", summary: "Six parts: center, spread, shape, correlation, lines of fit and residuals, and challenge problems. Answer key on the last page." },
      ] },
      { title: "Checkpoint Tests", lessons: [
        { title: "Test · Checkpoint 1: Units 1–2 (Week 10)", worksheet: "materials/algebra1/checkpoints/Alg1_Checkpoint_1.pdf", summary: "45 minutes: 14 multiple choice + 6 show-your-work problems on equations, inequalities and linear functions. Answer key and scoring guide included." },
        { title: "Test · Checkpoint 2: Units 1–4 (Week 20, Mid-Year)", worksheet: "materials/algebra1/checkpoints/Alg1_Checkpoint_2.pdf", summary: "60 minutes: 16 multiple choice + 8 show-your-work problems, adding systems, exponents and exponential functions. Answer key and scoring guide included." },
        { title: "Test · Final Checkpoint: Whole Course (Week 34)", worksheet: "materials/algebra1/checkpoints/Alg1_Checkpoint_3.pdf", summary: "90 minutes: 20 multiple choice + 10 show-your-work problems covering all six units, from equations to quadratics and statistics. Answer key and scoring guide included." },
      ] },
    ],
  },
  {
    id: "geo", group: "High School", title: "Geometry", short: "Geometry", color: "#2E7D32",
    blurb: "Reasoning and proof, congruence and similarity, right triangles, circles, area and volume.",
    app: "practice/geometry.html",
    units: [
      { title: "1. Foundations of Geometry", app: "practice/geometry.html?chapter=g1", appTopics: 6, lessons: [] },
      { title: "2. Reasoning & Proof", app: "practice/geometry.html?chapter=g2", appTopics: 5, lessons: [] },
      { title: "3. Parallel & Perpendicular Lines", app: "practice/geometry.html?chapter=g3", appTopics: 5, lessons: [] },
      { title: "4. Congruent Triangles", app: "practice/geometry.html?chapter=g4", appTopics: 5, lessons: [
        {
          title: "4.1 Angles of a Triangle",
          notes: "materials/geometry/ch04/Geo_4-1_Angles_of_Triangles_Notes.pdf",
          worksheet: "materials/geometry/ch04/Geo_4-1_Angles_of_Triangles_Practice.pdf",
          answers: "materials/geometry/ch04/Geo_4-1_Angles_of_Triangles_Practice_Key.pdf",
          bw: true,
          summary: "The Triangle Sum Theorem, naming a triangle acute, right, obtuse or equiangular, the Exterior Angle Theorem, and the corollary that the two acute angles of a right triangle are complementary. Fill-in notes with four worked examples and a Your Turn, plus a 10-problem practice sheet in five types — find the third angle, angles written with $x$, exterior angles, right triangles, and find-it-then-name-it — each type opening with a worked example, with a full answer key."
        }
      ] },
      { title: "5. Relationships Within Triangles", app: "practice/geometry.html?chapter=g5", appTopics: 5, lessons: [
        { title: "Perpendicular Bisectors & the Circumcenter", video: "materials/geometry/ch05/Geo_ch05_Circumcenter_Video.mp4", notes: "materials/geometry/ch05/Geo_ch05_Circumcenter_Perpendicular_Bisectors.pdf", worksheet: "materials/geometry/ch05/Geo_ch05_Circumcenter_Practice.pdf", answers: "materials/geometry/ch05/Geo_ch05_Circumcenter_Practice_Key.pdf", bw: true, summary: "Start with the big picture: how two lines can meet (one point, none, or the same line), how three lines can meet (0, 1, 2 or 3 points), what concurrent means, and how to test three lines for concurrency. Then find the circumcenter of a triangle on the coordinate plane: midpoints, perpendicular bisectors (slopes that multiply to $-1$), where two bisectors meet, and a check with the third bisector and $PA = PB = PC$. Finish with a coordinate proof using $A(a,0)$, $B(b,d)$, $C(c,0)$, a general proof for any triangle $A(x_A, y_A)$, $B(x_B, y_B)$, $C(x_C, y_C)$ with a formula for the circumcenter, and three practice problems with answers. Includes a 3-minute video lesson and a 13-problem practice worksheet in three levels (midpoints and bisector equations, finding circumcenters inside, on and outside the triangle, and a right-triangle proof) with a full answer key." }
      ] },
      { title: "6. Polygons & Quadrilaterals", app: "practice/geometry.html?chapter=g6", appTopics: 5, lessons: [] },
      { title: "7. Similarity", app: "practice/geometry.html?chapter=g7", appTopics: 5, lessons: [
        { title: "Practice · Getting Ready for Similarity", worksheet: "materials/geometry/ch07/Geo_ch07_Getting_Ready_for_Similarity.pdf", answers: "materials/geometry/ch07/Geo_ch07_Getting_Ready_for_Similarity_Key.pdf", summary: "Similar rectangles and similar triangles: same shape, different size. Find the scale factor, decide whether two figures are similar, and find a missing side two ways (scale factor or proportion). A worked example before each part. Separate answer key." }
      ] },
      { title: "8. Right Triangles & Trigonometry", app: "practice/geometry.html?chapter=g8", appTopics: 7, lessons: [
        { title: "Practice · Law of Sines & Law of Cosines: Applications", worksheet: "materials/geometry/ch08/Geo_ch08_Law_of_Sines_Cosines_Applications.pdf", bw: true, summary: "A one-page summary (which law to use for AAS, ASA, SSA, SAS and SSS, the ambiguous case, area formulas), five worked examples with diagrams — distance to a ship, a tunnel, a garden, two triangles from SSA, and a ship's course on bearings — a quick check, 13 practice problems in three levels, and a full answer key." }
      ] },
      { title: "9. Transformations", app: "practice/geometry.html?chapter=g9", appTopics: 5, lessons: [] },
      { title: "10. Circles", app: "practice/geometry.html?chapter=g10", appTopics: 6, lessons: [] },
      { title: "11. Area", app: "practice/geometry.html?chapter=g11", appTopics: 5, lessons: [] },
      { title: "12. Surface Area & Volume", app: "practice/geometry.html?chapter=g12", appTopics: 5, lessons: [] },
      { title: "13. Probability", app: "practice/geometry.html?chapter=g13", appTopics: 5, lessons: [] },
    ],
  },
  {
    id: "alg2", group: "High School", title: "Algebra 2", short: "Algebra 2", color: "#B7472A",
    blurb: "Functions, polynomials, logarithms, trigonometry and more — with flash cards for every chapter.",
    app: "practice/algebra2.html",
    units: [
      { title: "1. Expressions, Equations & Inequalities", lessons: [
        { title: "Practice · Equations, Lines & Absolute Value — Practice Sets 1–3", worksheet: "materials/algebra2/ch01/Alg2_ch01_Equations_Lines_AbsValue_Practice_Sets.pdf", summary: "Three test-style practice sets with point values: equations with fractions, finding a missing coordinate from the slope, writing equations of lines (through two points, parallel or perpendicular), absolute value inequalities in interval notation, and graphing a line. Answer key included." }
      ] },
      { title: "2. Functions, Equations & Graphs", app: "practice/algebra2.html?chapter=gr", appTopics: 2, lessons: [
        { title: "2-1 Domain & Range",
          notes: "materials/algebra2/ch02/Alg2_2-1_Domain_Range_Worksheet.pdf",
          worksheet: "materials/algebra2/ch02/Alg2_2-1_Domain_Range_Worksheet.pdf", bw: true,
          answers: "materials/algebra2/ch02/Alg2_2-1_Domain_Range_Key.pdf",
          summary: "Interval notation; domain and range from points, tables and graphs (look at the shadows); from equations (what could go wrong?); real-world limits. 29 practice problems from Easy to Hard.",
          example: { q: "Find the domain and range of $g(x) = \\sqrt{2x - 6} + 1$.",
            steps: ["Domain: what is under the root must be $\\ge 0$: $2x - 6 \\ge 0$, so $x \\ge 3$, i.e. $[3, \\infty)$.", "Range: the root starts at $0$ and grows, so $g$ starts at $0 + 1 = 1$: $[1, \\infty)$.", "Check: $g(3) = 1$ and $g(5) = 3$."],
            simpler: "Try $f(x) = \\sqrt{x}$ first: $f(9) = 3$, $f(0) = 0$, but $f(-4)$ is not real. So $x \\ge 0$, and the outputs are $y \\ge 0$." },
          quiz: [
            { q: "What is the domain of $\\{(-1, 4), (0, 2), (3, 4)\\}$?", choices: ["$\\{-1, 0, 3\\}$", "$\\{2, 4\\}$", "$\\{-1, 0, 2, 3, 4\\}$", "$[-1, 3]$"], answer: 0 },
            { q: "Write $-2 \\le x < 5$ in interval notation.", choices: ["$(-2, 5)$", "$[-2, 5)$", "$[-2, 5]$", "$(-2, 5]$"], answer: 1 },
            { q: "What is the domain of $f(x) = \\dfrac{x + 1}{x - 7}$?", choices: ["all real numbers", "$x \\ne -1$", "$x \\ne 7$", "$x > 7$"], answer: 2, simpler: "Which $x$ makes the denominator $0$?" },
            { q: "What is the domain of $f(x) = \\sqrt{x - 4}$?", choices: ["$(4, \\infty)$", "$[4, \\infty)$", "$[0, \\infty)$", "all real numbers"], answer: 1, simpler: "Is $\\sqrt{0}$ allowed?" },
            { q: "What is the range of $f(x) = (x - 3)^2 + 2$?", choices: ["$[3, \\infty)$", "$[2, \\infty)$", "$(-\\infty, 2]$", "all real numbers"], answer: 1, simpler: "The vertex is $(3, 2)$ and the parabola opens up." },
            { q: "What is the range of $f(x) = \\dfrac{2}{x + 3} - 1$?", choices: ["$y \\ne -3$", "$y \\ne -1$", "$y \\ne 2$", "all real numbers"], answer: 1, simpler: "Look for the horizontal asymptote." }
          ] }
      ] },
      { title: "3. Linear Systems", app: "practice/algebra2.html?chapter=sys", appTopics: 6, lessons: [] },
      { title: "4. Quadratic Functions & Equations", app: "practice/algebra2.html?chapter=qt", appTopics: 16, lessons: [
        { title:"4-1 Quadratic Functions & Transformations",
          notes:"materials/algebra2/ch04/Alg2_4-1_Notes.pdf",
          answers:"materials/algebra2/ch04/Alg2_4-1_Notes_Key.pdf",
          example:{ q:"Describe $f(x)=-2(x-1)^2+5$.",
            steps:["$a=-2$: reflect in the $x$-axis, vertical stretch by 2",
                   "$h=1$: right 1; $k=5$: up 5",
                   "Vertex $(1,5)$, axis $x=1$, maximum value $5$"] },
          quiz:[
            { q:"Vertex of $f(x)=(x-5)^2+2$?", choices:["$(5,2)$","$(-5,2)$","$(2,5)$","$(5,-2)$"], answer:0 },
            { q:"$g(x)=-(x+1)^2-3$ has a ...", choices:["maximum value $-3$","minimum value $-3$","maximum value $3$","minimum value $-1$"], answer:0 },
            { q:"$y=(x+4)^2$ moves the graph of $y=x^2$ ...", choices:["4 units left","4 units right","4 units up","4 units down"], answer:0 },
            { q:"A parabola has vertex $(3,1)$ and passes through $(5,9)$. Find $a$ in $f(x)=a(x-3)^2+1$.", answer:"2" } ] },
      ] },
      { title: "5. Polynomials & Polynomial Functions", app: "practice/algebra2.html?chapter=py", appTopics: 17, lessons: [
        { title: "Practice · Polynomial Key Features: 2 Problems per Skill", worksheet: "materials/algebra2/ch05/Alg2_ch05_Polynomial_Key_Features_Practice.pdf", bw: true, summary: "Two problems for each of 12 skills: relative extrema from a graph, relative vs. absolute extrema, increasing vs. positive, writing a polynomial from its graph, description or table to standard form, graphing from roots, factoring and graphing, sign charts (two levels), sketching from a sign chart, and graphing from roots and a sign chart (two levels). Graphs on grids, a full answer key with sign charts and answer graphs." }
      ] },
      { title: "6. Radical Functions & Rational Exponents", app: "practice/algebra2.html?chapter=rf", appTopics: 7, lessons: [
        { title: "Review · Algebra 2 Mixed Practice", worksheet: "materials/algebra2/ch06/Alg2_ch06_Mixed_Practice.pdf", summary: "Seven topics, each with a short summary and worked examples, then Easy → Hard practice: arithmetic sequences, piecewise functions, systems of equations and inequalities, rational exponents, and rational and radical equations. Full solutions at the end." },
        { title: "6-7 Inverse Relations & Functions",
          notes: "materials/algebra2/ch06/Alg2_6-7_Inverse_Functions_Worksheet.pdf",
          worksheet: "materials/algebra2/ch06/Alg2_6-7_Inverse_Functions_Worksheet.pdf", bw: true,
          answers: "materials/algebra2/ch06/Alg2_6-7_Inverse_Functions_Key.pdf",
          summary: "Find an inverse in four steps, prove it by checking BOTH compositions, see it as a reflection over $y = x$, and get its domain and range by swapping the domain and range of $f$.",
          example: { q: "Find the inverse of $f(x) = \\sqrt{x - 2}$ and give its domain.",
            steps: ["Swap $x$ and $y$: $x = \\sqrt{y - 2}$.", "Square both sides: $x^2 = y - 2$, so $y = x^2 + 2$.", "The range of $f$ is $[0, \\infty)$, so the domain of $f^{-1}$ is $x \\ge 0$: $\\;f^{-1}(x) = x^2 + 2,\\ x \\ge 0$."],
            simpler: "Try $f(x) = x + 3$ first: it is undone by subtracting $3$, so $f^{-1}(x) = x - 3$. Check: $f(4) = 7$ and $f^{-1}(7) = 4$." },
          quiz: [
            { q: "If $f(3) = 7$, what is $f^{-1}(7)$?", answer: "3", simpler: "The inverse sends each output back to its input." },
            { q: "Find $f^{-1}(5)$ for $f(x) = 2x + 3$.", answer: "1", simpler: "Which input makes $2x + 3 = 5$?" },
            { q: "The domain of $f$ is $[2, \\infty)$ and its range is $[0, \\infty)$. What is the domain of $f^{-1}$?", choices: ["$[2, \\infty)$", "$[0, \\infty)$", "all real numbers", "$(-\\infty, 2]$"], answer: 1, simpler: "Domain and range trade places." },
            { q: "The graph of $f^{-1}$ is the graph of $f$ reflected over which line?", choices: ["the $x$-axis", "the $y$-axis", "$y = x$", "$y = -x$"], answer: 2 },
            { q: "$(2, 9)$ is on the graph of $f$. Which point is on the graph of $f^{-1}$?", choices: ["$(9, 2)$", "$(-2, -9)$", "$(2, -9)$", "$\\left(\\tfrac12, \\tfrac19\\right)$"], answer: 0 },
            { q: "Are $f(x) = 2x + 4$ and $g(x) = \\tfrac{x}{2} - 4$ inverses?", choices: ["Yes", "No"], answer: 1, simpler: "Try $x = 0$: $f(0) = 4$. Does $g(4)$ give back $0$?" }
          ] }
      ] },
      { title: "7. Exponential & Logarithmic Functions", app: "practice/algebra2.html?chapter=el", appTopics: 7, lessons: [] },
      { title: "8. Rational Functions", app: "practice/algebra2.html?chapter=rt", appTopics: 7, lessons: [] },
      { title: "9. Sequences & Series", app: "practice/algebra2.html?chapter=ss", appTopics: 7, lessons: [] },
      { title: "10. Quadratic Relations & Conic Sections", app: "practice/algebra2.html?chapter=qr", appTopics: 7, lessons: [
        { title: "10-1 Parabolas: Focus & Directrix",
          notes: "materials/algebra2/ch10/Alg2_10-1_Parabolas_Worksheet.pdf",
          worksheet: "materials/algebra2/ch10/Alg2_10-1_Parabolas_Worksheet.pdf", bw: true,
          answers: "materials/algebra2/ch10/Alg2_10-1_Parabolas_Key.pdf",
          summary: "A medium-level warm-up from earlier Algebra 2 units (distance, completing the square, transformations, solving quadratics, linear–quadratic systems, inverses), then the four directions of a parabola — up, down, right, left — with a worked example and 3 easy, 1 medium and 1 hard problem for each. 28 problems; the key has full solutions.",
          example: { q: "Find the vertex, focus and directrix of $(x - 2)^2 = 8(y + 1)$.",
            steps: ["Vertex $(h, k) = (2, -1)$.", "$4p = 8$, so $p = 2$: $x$ is squared and $p > 0$, so it opens up.", "Focus $(2, -1 + 2) = (2, 1)$; directrix $y = -1 - 2 = -3$."],
            simpler: "Try $x^2 = 4y$ first: $4p = 4$, so $p = 1$. Focus $(0, 1)$, directrix $y = -1$." },
          quiz: [
            { q: "Which way does $y^2 = -12x$ open?", choices: ["left", "right", "up", "down"], answer: 0, simpler: "$y$ is squared, so it opens sideways; the sign of $p$ decides which side." },
            { q: "Focus of $x^2 = 20y$?", choices: ["$(0, 5)$", "$(0, 20)$", "$(5, 0)$", "$(0, -5)$"], answer: 0, simpler: "$4p = 20$." },
            { q: "Directrix of $y^2 = 8x$?", choices: ["$x = -2$", "$x = 2$", "$y = -2$", "$x = -8$"], answer: 0 },
            { q: "Vertex $(0, 0)$ and focus $(0, -3)$. The equation is ...", choices: ["$x^2 = -12y$", "$y^2 = -12x$", "$x^2 = -3y$", "$x^2 = 12y$"], answer: 0 }
          ] }
      ] },
      { title: "11. Probability & Statistics", app: "practice/algebra2.html?chapter=ps", appTopics: 7, lessons: [] },
      { title: "12. Matrices", app: "practice/algebra2.html?chapter=mx", appTopics: 8, lessons: [] },
      { title: "13. Periodic Functions & Trigonometry", app: "practice/algebra2.html?chapter=tr", appTopics: 7, lessons: [] },
      { title: "14. Trigonometric Identities & Equations", app: "practice/algebra2.html?chapter=tr2", appTopics: 7, lessons: [] },
      { title: "Checkpoint Tests", lessons: [
        { title: "Test · Checkpoint 1: Units 1–2 (Week 10)", worksheet: "materials/algebra2/checkpoints/Alg2_Checkpoint_1.pdf", summary: "45 minutes: 14 multiple choice + 6 show-your-work problems on transformations, inverses, complex numbers and polynomials. Answer key and scoring guide included." },
        { title: "Test · Checkpoint 2: Units 1–4 (Week 20, Mid-Year)", worksheet: "materials/algebra2/checkpoints/Alg2_Checkpoint_2.pdf", summary: "60 minutes: 16 multiple choice + 8 show-your-work problems, adding radical and rational functions, exponentials and logarithms. Answer key and scoring guide included." },
        { title: "Test · Final Checkpoint: Whole Course (Week 34)", worksheet: "materials/algebra2/checkpoints/Alg2_Checkpoint_3.pdf", summary: "90 minutes: 20 multiple choice + 10 show-your-work problems covering all six units, through trigonometry, series and statistics. Answer key and scoring guide included." },
      ] },
    ],
  },
  {
    id: "im2", group: "High School", title: "Integrated Math 2", short: "Int. Math 2", color: "#00897B",
    blurb: "The integrated pathway's second year — sequences and models, systems and inequalities, quadratics, proof, similarity, circles and probability.",
    units: [
      { title: "1. Sequences & Linear-Exponential Models", lessons: [] },
      { title: "2. Systems of Equations & Inequalities", lessons: [
        { title: "Practice · Systems of Inequalities, Sequences, Diamonds & Area Models", worksheet: "materials/integratedmath2/ch02/IM2_ch02_Mixed_Inequalities_Sequences.pdf", bw: true, summary: "42 problems in four parts, each after a worked example. Part A: 10 multiple choice on systems of linear inequalities (dashed vs. solid boundaries, which side to shade, testing a point), then two problems that build a system step by step, naming the variables and checking a point in both inequalities. Part B: arithmetic and geometric sequences — 8 multiple choice, a table of recursive and $n$th-term formulas for six sequences, and 10 word problems on seating, salaries, bacteria, bouncing and depreciation. Part C: 3 diamond puzzles, product on top and sum on the bottom, covering all three sign cases. Part D: 3 area models of binomial multiplication, the last with a negative term. Detailed answer key at the end of the same file." }
      ] },
      { title: "3. Quadratic Functions", lessons: [] },
      { title: "4. Factoring & Solving Quadratics", lessons: [] },
      { title: "5. Radicals & Complex Numbers", lessons: [] },
      { title: "6. Congruence & Proof", lessons: [] },
      { title: "7. Similarity & Right Triangle Trigonometry", lessons: [
        { title: "Practice · Radicals, Special Right Triangles & Trigonometry", worksheet: "materials/integratedmath2/ch07/IM2_ch07_Radicals_SpecialTriangles_Trig.pdf", bw: true, summary: "65 problems in six parts, each after a worked example. Part A: 20 radicals — simplifying ($\\sqrt{18}$, $\\sqrt{288}$), rationalizing a denominator ($1/\\sqrt{54}$), and products and quotients. Parts B and C: 10 problems each on the $45^\\circ$-$45^\\circ$-$90^\\circ$ and $30^\\circ$-$60^\\circ$-$90^\\circ$ triangles, worked in both directions so several answers need rationalizing. Part D: 10 trigonometric equations, five on special angles with exact answers and five needing a calculator, with $x$ on the top and on the bottom. Part E: 5 word problems — ladder, angle of elevation, ramp angle by inverse sine, kite, and a square's diagonal. Part F: 10 isosceles triangle areas found with the Pythagorean theorem, the last two giving radical heights. Detailed answer key at the end of the same file." }
      ] },
      { title: "8. Circles", lessons: [] },
      { title: "9. Probability", lessons: [] },
    ],
  },
  {
    id: "em3", group: "High School", title: "Enhanced Math 3", short: "Enh. Math 3", color: "#00796B",
    blurb: "Quadratic, exponential and logarithmic functions, equations, and inverse functions — with printable practice.",
    units: [
      { title: "1. Quadratic, Exponential & Logarithmic Functions; Inverses", app: "practice/precalculus.html?chapter=p2", appTopics: 12, lessons: [
        { title: "Practice · Intercepts, Exponential & Log Graphs, Equations and Inverse Functions", worksheet: "materials/enhancedmath3/EM3_Quadratics_Exp_Log_Inverses_Worksheet.pdf", bw: true, summary: "45 problems: x- and y-intercepts of 10 quadratics; graphing 5 exponential and 5 logarithmic functions with domain, range, asymptote and intercepts; 5 calculator power equations such as $4(x+5)^{2.3}=8$; 5 exponential and 5 logarithmic equations; and 5 restricted functions with their graphs, domains, ranges and inverses. Graphing grids and a full answer key included." }
      ] },
      { title: "2. Exponential Models, Radical Functions, Inverses & Triangle Trigonometry", app: "practice/algebra2.html?chapter=rf", appTopics: 7, lessons: [
        { title: "Practice · Exponential Inequalities & Models, Radical Intersections, Inverses, Law of Sines & Law of Cosines",
          worksheet: "materials/enhancedmath3/EM3_ExpModels_Radicals_Inverses_LawSinesCosines_Worksheet.pdf", bw: true,
          answers: "materials/enhancedmath3/EM3_ExpModels_Radicals_Inverses_LawSinesCosines_Key.pdf",
          summary: "40 problems: 5 exponential inequalities solved from graphs, such as $2^x > x + 1$; 5 exponential models $y = ab^x + c$ with a horizontal asymptote; 5 intersections of radical functions (including no-solution and extraneous cases); 5 inverse functions with restricted domains; 10 Law of Sines and 10 Law of Cosines word problems, each with a diagram. The key has full step-by-step solutions." }
      ] },
      { title: "3. Chapter 3", lessons: [] },
      { title: "4. Chapter 4", lessons: [] },
      { title: "5. Chapter 5", lessons: [] },
      { title: "6. Chapter 6", lessons: [] },
      { title: "7. Chapter 7", lessons: [] },
      { title: "8. Polynomial Functions", app: "practice/precalculus.html?chapter=p1", appTopics: 13, lessons: [
        { title: "Notes \u00b7 Polynomials, Their Graphs, and Logarithms", notes: "materials/enhancedmath3/ch08/EM3_ch08_Polynomials_Logarithms_Notes.pdf", summary: "The general form, degree and leading coefficient; domain and range; end behaviour from the parity of the degree and the sign of $a_n$; $x$-intercepts and what multiplicity does at each one \u2014 crossing, touching, or crossing flat. The Fundamental Theorem of Algebra and its corollaries, including why a cubic always has at least one real root and at most three. One worked example, $p(x)=(x+2)^2(x-1)(x-3)^3$, is carried through the whole first half with a table, a sign chart and a graph. Then inverses of the quadratic and square-root functions, and logarithms: evaluating, the three properties, change of base, and solving logarithmic and exponential equations with extraneous solutions checked." },
        { title: "Practice \u00b7 Polynomials, Graphs & Logarithms \u2014 Set A", worksheet: "materials/enhancedmath3/ch08/EM3_ch08_Polynomials_Logarithms_Practice_A.pdf", answers: "materials/enhancedmath3/ch08/EM3_ch08_Polynomials_Logarithms_Practice_A_Key.pdf", summary: "36 problems in 9 types, a worked example before each: degree and leading coefficient; end behaviour; multiplicity with crossing or touching; full analysis from a factored form; domain, and range where the form makes it readable; the root theorems; inverses; evaluating logarithms; solving logarithmic and exponential equations. One-page answer key." },
        { title: "Practice \u00b7 Polynomials, Graphs & Logarithms \u2014 Set B", worksheet: "materials/enhancedmath3/ch08/EM3_ch08_Polynomials_Logarithms_Practice_B.pdf", answers: "materials/enhancedmath3/ch08/EM3_ch08_Polynomials_Logarithms_Practice_B_Key.pdf", summary: "A second set in the same format, with all new problems. Includes a degree-6 case that cannot exist \u2014 crossing needs odd multiplicity and touching needs even, so the two cannot sum to an even degree \u2014 and an inverse restricted to $x \\le 0$, where the answer is the negative root. One-page answer key." },
      ] },
    ],
  },
  {
    id: "precalc", group: "High School", title: "Precalculus", short: "Precalc", color: "#7B1FA2",
    blurb: "Functions of every kind, trigonometry, polar, vectors and matrices — follows the AP Precalculus units.",
    app: "practice/precalculus.html",
    units: [
      { title: "1. Polynomial & Rational Functions", app: "practice/precalculus.html?chapter=p1", appTopics: 13, lessons: [] },
      { title: "2. Exponential & Logarithmic Functions", app: "practice/precalculus.html?chapter=p2", appTopics: 12, lessons: [] },
      { title: "3. Trigonometric & Polar Functions", app: "practice/precalculus.html?chapter=p3", appTopics: 12, lessons: [] },
      { title: "4. Functions Involving Parameters, Vectors & Matrices", app: "practice/precalculus.html?chapter=p4", appTopics: 10, lessons: [] },
    ],
  },
  {
    id: "apstat", group: "High School", title: "AP Statistics", short: "AP Stats", color: "#00838F",
    blurb: "Describe data, design studies, model chance and draw conclusions — the 9 units of AP Statistics.",
    units: [
      { title: "1. Exploring One-Variable Data", lessons: [] },
      { title: "2. Exploring Two-Variable Data", lessons: [] },
      { title: "3. Collecting Data", lessons: [] },
      { title: "4. Probability, Random Variables & Probability Distributions", lessons: [] },
      { title: "5. Sampling Distributions", lessons: [] },
      { title: "6. Inference for Categorical Data: Proportions", lessons: [] },
      { title: "7. Inference for Quantitative Data: Means", lessons: [] },
      { title: "8. Inference for Categorical Data: Chi-Square", lessons: [] },
      { title: "9. Inference for Quantitative Data: Slopes", lessons: [] },
    ],
  },
  {
    id: "calcab", group: "Calculus & Beyond", title: "AP Calculus AB", short: "Calc AB", color: "#C0392B",
    app: "practice/calculus.html?level=ab",
    blurb: "Limits, derivatives and integrals — the 8 units of AP Calculus AB.",
    units: [
      { title: "1. Limits & Continuity", app: "practice/calculus.html?chapter=c1&level=ab", appTopics: 7, lessons: [] },
      { title: "2. Differentiation: Definition & Fundamental Properties", app: "practice/calculus.html?chapter=c2&level=ab", appTopics: 7, lessons: [] },
      { title: "3. Differentiation: Composite, Implicit & Inverse Functions", app: "practice/calculus.html?chapter=c3&level=ab", appTopics: 6, lessons: [
        { title: "Reference · Derivatives — every rule AB asks for", notes: "materials/calculus/ch03/Calc_ch03_Derivatives_Reference.pdf", bw: true, summary: "One page. Every derivative on the AB exam, with the plain form and the chain-rule form side by side on the same row, so $u = x$ in the third column returns the second. Powers, exponentials and logarithms; all six trigonometric; arcsin, arccos and arctan; the product, quotient and chain rules; the inverse-function rule and implicit differentiation, each worked through once. Every chain-rule $u'$ is marked, because that is the factor students drop. Closes with the five places marks are lost. Hyperbolic functions are left out: AB does not ask for them." },
      ] },
      { title: "4. Contextual Applications of Differentiation", app: "practice/calculus.html?chapter=c4&level=ab", appTopics: 4, lessons: [] },
      { title: "5. Analytical Applications of Differentiation", app: "practice/calculus.html?chapter=c5&level=ab", appTopics: 8, lessons: [
        { title: "Notes · Graphing the Derivative from the Graph of f", notes: "materials/calculus/ch05/Calc_ch05_Graphing_the_Derivative_Notes.pdf", summary: "Start by turning slopes into points, then three questions (which way is f going, how steep, how does it bend), the 4-step routine with a graph-only example, a stacked gallery of f and f′ from constant to sine, concave up and down on the same axes with two cubics, common mistakes, quick checks and a one-page summary card." },
        { title: "Practice · Graphing the Derivative", worksheet: "materials/calculus/ch05/Calc_ch05_Graphing_the_Derivative_Worksheet.pdf", summary: "Eight parts: slopes-to-points warm-up, translation table, sketch f′ for six graphs, matching, cup or cap, work backward from f′ to f, find the mistake, and think-about-it questions. Full answer key with graphs." },
      ] },
      { title: "6. Integration & Accumulation of Change", app: "practice/calculus.html?chapter=c6&level=ab", appTopics: 7, lessons: [] },
      { title: "7. Differential Equations", app: "practice/calculus.html?chapter=c7&level=ab", appTopics: 4, lessons: [] },
      { title: "8. Applications of Integration", app: "practice/calculus.html?chapter=c8&level=ab", appTopics: 5, lessons: [] },
    ],
  },
  {
    id: "calcbc", group: "Calculus & Beyond", title: "AP Calculus BC", short: "Calc BC", color: "#AD1457",
    app: "practice/calculus.html",
    blurb: "Everything in AB, plus parametric, polar and vector functions, and infinite series.",
    units: [
      { title: "1. Limits & Continuity", app: "practice/calculus.html?chapter=c1", appTopics: 7, lessons: [] },
      { title: "2. Differentiation: Definition & Fundamental Properties", app: "practice/calculus.html?chapter=c2", appTopics: 7, lessons: [] },
      { title: "3. Differentiation: Composite, Implicit & Inverse Functions", app: "practice/calculus.html?chapter=c3", appTopics: 6, lessons: [] },
      { title: "4. Contextual Applications of Differentiation", app: "practice/calculus.html?chapter=c4", appTopics: 4, lessons: [] },
      { title: "5. Analytical Applications of Differentiation", app: "practice/calculus.html?chapter=c5", appTopics: 8, lessons: [
        { title: "Notes · Graphing the Derivative from the Graph of f", notes: "materials/calculus/ch05/Calc_ch05_Graphing_the_Derivative_Notes.pdf", summary: "Start by turning slopes into points, then three questions (which way is f going, how steep, how does it bend), the 4-step routine with a graph-only example, a stacked gallery of f and f′ from constant to sine, concave up and down on the same axes with two cubics, common mistakes, quick checks and a one-page summary card." },
        { title: "Practice · Graphing the Derivative", worksheet: "materials/calculus/ch05/Calc_ch05_Graphing_the_Derivative_Worksheet.pdf", summary: "Eight parts: slopes-to-points warm-up, translation table, sketch f′ for six graphs, matching, cup or cap, work backward from f′ to f, find the mistake, and think-about-it questions. Full answer key with graphs." },
      ] },
      { title: "6. Integration & Accumulation of Change", app: "practice/calculus.html?chapter=c6", appTopics: 10, lessons: [
        { title: "Study Guide · Integration: Summary, Example & Practice for Every Type", worksheet: "materials/calculus/bc_ch06/CalcBC_ch06_Integration_Examples_and_Practice.pdf", summary: "37 problem types in 10 sections, each section opening with a summary: antiderivatives; left, right, midpoint and trapezoidal Riemann sums (functions and tables); limits of Riemann sums and integral properties; the Fundamental Theorem of Calculus and accumulation functions from graphs; $u$-substitution; net change and particle motion; integration by parts (including tabular and cyclic); partial fractions and long division; trig integrals and trig substitution; rate in/out, average value and max/min. One worked example and one practice problem per type, with a full answer key." },
        { title: "Worked Solutions · Integration by Parts: ∫x e^(−x) dx and ∫x sec²x dx", worksheet: "materials/calculus/bc_ch06/CalcBC_ch06_Integration_by_Parts_Review_Solutions.pdf", summary: "Two fully worked integration-by-parts problems: choosing $u$ and $dv$ with LIATE, the sign of $\\int e^{-x}dx$, checking by differentiation, the tabular method, the improper integral $\\int_0^\\infty xe^{-x}dx = 1$, and why each wrong multiple-choice answer is wrong." },
        { title: "Handout · Inverse Trigonometric Integrals: the Three Forms", worksheet: "materials/calculus/bc_ch06/CalcBC_ch06_Inverse_Trig_Integrals_Handout.pdf", summary: "The three inverse-trig integral forms read backwards from the derivatives of $\\arcsin$, $\\arctan$ and $\\operatorname{arcsec}$, with a recognition table that tells them apart by the shape of the denominator alone: no radical gives $\\arctan$, a radical with a lone $u$ beside it gives $\\operatorname{arcsec}$, and a radical by itself gives $\\arcsin$. Nine worked examples: the three direct forms, substitution with a coefficient for $\\arcsin$ and $\\arctan$, a polynomial inner function, a non-polynomial one, a shifted square, and an $x$ in the numerator that splits into a logarithm plus an arctangent. Ends with a common-mistake box contrasting $\\int x\\,dx/(x^2+9)$ with $\\int dx/(x^2+9)$." },
        { title: "Practice · Inverse Trigonometric Integrals", worksheet: "materials/calculus/bc_ch06/CalcBC_ch06_Inverse_Trig_Integrals_Practice.pdf", answers: "materials/calculus/bc_ch06/CalcBC_ch06_Inverse_Trig_Integrals_Practice_Key.pdf", summary: "A warm-up that asks only for the form, $a$ and $u$ without integrating, then 17 problems in three levels: six direct forms including irrational $a$; seven substitutions (coefficients inside the square, $x^2$, $e^x$, $\\sin x$, $\\sqrt{x}$ and a shifted square); and four mixed problems where the numerator decides whether the answer is an arctangent or a logarithm. Each level names the worked examples that model it. Separate answer key showing the substitution for every problem." }
      ] },
      { title: "7. Differential Equations", app: "practice/calculus.html?chapter=c7", appTopics: 6, lessons: [] },
      { title: "8. Applications of Integration", app: "practice/calculus.html?chapter=c8", appTopics: 6, lessons: [] },
      { title: "9. Parametric Equations, Polar Coordinates & Vector-Valued Functions", app: "practice/calculus.html?chapter=c9", appTopics: 4, lessons: [] },
      { title: "10. Infinite Sequences & Series", app: "practice/calculus.html?chapter=c10", appTopics: 6, lessons: [] },
    ],
  },
  {
    id: "linalg", group: "Calculus & Beyond", title: "Linear Algebra", short: "Linear Algebra", color: "#00695C",
    blurb: "Vectors, matrices and linear transformations — the language of data science and engineering.",
    units: [
      { title: "1. Systems of Linear Equations & Row Reduction", lessons: [] },
      { title: "2. Vectors & Matrix Equations", lessons: [] },
      { title: "3. Matrix Algebra & Inverses", lessons: [] },
      { title: "4. Determinants", lessons: [] },
      { title: "5. Vector Spaces & Subspaces", lessons: [] },
      { title: "6. Basis, Dimension & Rank", lessons: [] },
      { title: "7. Linear Transformations", lessons: [] },
      { title: "8. Eigenvalues & Eigenvectors", lessons: [] },
      { title: "9. Orthogonality & Least Squares", lessons: [] },
    ],
  },
  {
    id: "multivar", group: "Calculus & Beyond", title: "Multivariable Calculus", short: "Multivariable", color: "#4527A0",
    app: "practice/multivariable.html",
    blurb: "Calculus in three dimensions: partial derivatives, multiple integrals and vector calculus.",
    units: [
      { title: "1. Vectors & the Geometry of Space", app: "practice/multivariable.html?chapter=m1", appTopics: 7, lessons: [] },
      { title: "2. Vector-Valued Functions & Motion", app: "practice/multivariable.html?chapter=m2", appTopics: 5, lessons: [] },
      { title: "3. Partial Derivatives", app: "practice/multivariable.html?chapter=m3", appTopics: 8, lessons: [] },
      { title: "4. Gradients, Directional Derivatives & Optimization", app: "practice/multivariable.html?chapter=m4", appTopics: 6, lessons: [] },
      { title: "5. Double & Triple Integrals", app: "practice/multivariable.html?chapter=m5", appTopics: 6, lessons: [] },
      { title: "6. Polar, Cylindrical & Spherical Coordinates", app: "practice/multivariable.html?chapter=m6", appTopics: 5, lessons: [] },
      { title: "7. Vector Fields & Line Integrals", app: "practice/multivariable.html?chapter=m7", appTopics: 6, lessons: [] },
      { title: "8. Green's Theorem", app: "practice/multivariable.html?chapter=m8", appTopics: 4, lessons: [] },
      { title: "9. Surface Integrals, Stokes' & Divergence Theorems", app: "practice/multivariable.html?chapter=m9", appTopics: 6, lessons: [] },
    ],
  },
  /* ---------------- COMPETITION PATHWAY ---------------- */
  {
    id: "amc8", group: "Competition", title: "AMC 8 & MATHCOUNTS", short: "AMC 8", color: "#D35400",
    blurb: "Middle-school contest math: clever counting, number sense and geometry — speed through understanding.",
    units: [
      { title: "1. Number Sense & Mental Math Tricks", lessons: [] },
      { title: "2. Ratios, Rates & Percents", lessons: [
        { title: "Practice · Ratios at Competition Level", worksheet: "materials/amc8/ch02/AMC8_ch02_Ratios_Competition_Practice.pdf", bw: true, summary: "15 problems for grades 5–6 in five types, each opening with a worked example, built on the bar-model idea that one part is one unit. Totals and differences; linking two ratios through a shared term; ratios that change, where the trick is spotting the quantity that stays the same (including an age problem, where the difference is preserved but the ratio is not); rates, speed and work, including two taps filling a tank and a runner lapping another on a circular track; and ratios in geometry, where lengths scale by $k$ but areas by $k^2$. Detailed answer key at the end of the same file." },
        { title: "Practice · Ratio Word Problems", worksheet: "materials/amc8/ch02/AMC8_ch02_Ratio_Word_Problems.pdf", bw: true, summary: "20 word problems at MATHCOUNTS and AMC 8 level, in four types of five, each opening with a worked example and marked with a star where harder. A ratio with one known amount (beads, a video game, an orchestra, a recipe, a map scale); sums, differences and shares, including a board and a rope cut in a given ratio; two ratios joined by a shared quantity, where the bridge is sometimes a subgroup such as the adults at a concert or the vehicles that are not motorcycles; and ratios that change, where the work is finding the quantity that stays the same. Detailed answer key at the end of the same file." }
      ] },
      { title: "3. Primes, Divisibility & Remainders", lessons: [] },
      { title: "4. Counting & Casework", lessons: [
        { title: "Handshakes & Choosing Pairs", grade: "6–8",
          summary: "When everyone meets everyone once, count each person's handshakes, then divide out the double counting: $\\tfrac{n(n-1)}{2}$.",
          example: { q: "At a party, $8$ people each shake hands with everyone else exactly once. How many handshakes are there?",
            steps: ["Each person shakes $7$ hands: $8 \\times 7 = 56$.", "But every handshake was counted twice — once for each person in it.", "$56 \\div 2 = \\mathbf{28}$ handshakes."],
            simpler: "Try $3$ people first: A–B, A–C, B–C is $3$ handshakes. Then $4$ people gives $6$. Can you see $\\tfrac{n(n-1)}{2}$?" },
          quiz: [
            { q: "How many handshakes happen among $10$ people?", answer: "45", simpler: "With $4$ people: $\\tfrac{4 \\times 3}{2} = 6$. Now do the same with $10$." },
            { q: "A league of $6$ teams plays every other team twice. How many games are played?", answer: "30", simpler: "With $3$ teams playing once there are $3$ games. Playing twice doubles it: $6$." },
            { q: "How many diagonals does a hexagon have?", choices: ["$6$", "$9$", "$12$", "$15$"], answer: 1, simpler: "A square: $4$ corners make $\\tfrac{4\\times3}{2} = 6$ segments. Take away the $4$ sides — $2$ diagonals." },
            { q: "How many ways can you choose $2$ helpers from $12$ students?", answer: "66", simpler: "From $4$ students (A, B, C, D) there are $6$ pairs: AB, AC, AD, BC, BD, CD." },
            { q: "A round-robin tournament had $21$ games. How many players were there?", answer: "7", simpler: "Make a table of $\\tfrac{n(n-1)}{2}$: $n = 4 \\to 6$, $\;n = 5 \\to 10$, $\;n = 6 \\to 15$ … keep going." },
          ] },
      ] },
      { title: "5. Probability", lessons: [] },
      { title: "6. Angles, Area & the Pythagorean Theorem", lessons: [] },
      { title: "7. Patterns & Sequences", lessons: [] },
      { title: "8. Logic & Word Problems", lessons: [] },
      { title: "9. Mock Contests", lessons: [] },
    ],
  },
  {
    id: "amc10", group: "Competition", title: "AMC 10", short: "AMC 10", color: "#1565C0",
    blurb: "Algebra 1 & Geometry taken to contest depth: Vieta, modular arithmetic, complementary counting, power of a point.",
    units: [
      { title: "1. Equations, Systems & Word Problems", lessons: [] },
      { title: "2. Quadratics & Vieta's Formulas", lessons: [] },
      { title: "3. Modular Arithmetic & Divisors", lessons: [] },
      { title: "4. Permutations, Combinations & Complementary Counting", lessons: [] },
      { title: "5. Probability & Expected Value", lessons: [] },
      { title: "6. Triangles & Similarity", lessons: [] },
      { title: "7. Circles & Power of a Point", lessons: [] },
      { title: "8. Coordinate Geometry", lessons: [] },
      { title: "9. Sequences & Series", lessons: [] },
      { title: "10. Mock Contests", lessons: [] },
    ],
  },
  {
    id: "amc12", group: "Competition", title: "AMC 12", short: "AMC 12", color: "#283593",
    blurb: "Everything in AMC 10, plus logs, trigonometry, complex numbers and polynomials at contest speed.",
    units: [
      { title: "1. Functions & Polynomials", lessons: [] },
      { title: "2. Exponents & Logarithms", lessons: [] },
      { title: "3. Trigonometry", lessons: [] },
      { title: "4. Complex Numbers", lessons: [] },
      { title: "5. Advanced Counting & Probability", lessons: [] },
      { title: "6. Number Theory", lessons: [] },
      { title: "7. 3D & Analytic Geometry", lessons: [] },
      { title: "8. Sequences & Recursion", lessons: [] },
      { title: "9. Inequalities", lessons: [] },
      { title: "10. Mock Contests", lessons: [] },
    ],
  },
  {
    id: "aime", group: "Competition", title: "AIME", short: "AIME", color: "#6D4C41",
    blurb: "15 problems, 3 hours, integer answers 000–999. Deeper techniques and long, careful solutions.",
    units: [
      { title: "1. Algebraic Manipulation & Inequalities", lessons: [] },
      { title: "2. Polynomials & Roots of Unity", lessons: [] },
      { title: "3. Number Theory: CRT, Orders & Digits", lessons: [] },
      { title: "4. Combinatorics: Bijections, Recursion & PIE", lessons: [] },
      { title: "5. Probability & States", lessons: [] },
      { title: "6. Geometry: Trig, Coordinates & Complex Numbers", lessons: [] },
      { title: "7. Sequences & Functional Equations", lessons: [] },
      { title: "8. Full-Length AIME Practice", lessons: [] },
    ],
  },
  {
    id: "number-theory", group: "Competition", title: "Number Theory (Competition)", short: "Number Theory", color: "#0F7C7C",
    blurb: "Divisibility, primes, divisors, GCD & LCM, modular arithmetic, CRT, bases and Diophantine equations, taught at AMC 8 / AMC 10 / MATHCOUNTS level. Grades 6–9.",
    extras: [
      { href:"practice/number-theory.html", ic:"🧭", t:"Course Guide", d:"Course map, how the 5 units connect, and the 30-session schedule." },
      { href:"practice/number-theory/Number_Theory_Notes.pdf", ic:"📘", t:"Course Notes (PDF, 24 pages)", d:"15 chapters: key ideas, theorems, worked examples and a contest tip for each." },
      { href:"practice/number-theory/Number_Theory_Practice.pdf", ic:"🎯", t:"Practice Problems (PDF, 22 pages)", d:"104 problems in 15 sets, with ★ challenge problems and a full answer key." },
    ],
    units: [
      { title: "1. Foundations: Divisibility, Primes & Factorization", lessons: [], cal: { id:"number-theory", weeks:[1, 6], tag:"1 a day" } },
      { title: "2. Divisors, GCD & LCM, Factorials", lessons: [], cal: { id:"number-theory", weeks:[7, 12], tag:"1 a day" } },
      { title: "3. Modular Arithmetic, Inverses, Powers & CRT", lessons: [], cal: { id:"number-theory", weeks:[13, 20], tag:"1 a day" } },
      { title: "4. Bases, Digits, Decimals & Diophantine Equations", lessons: [], cal: { id:"number-theory", weeks:[21, 26], tag:"1 a day" } },
      { title: "5. Proof & Contest Problem Solving", lessons: [], cal: { id:"number-theory", weeks:[27, 30], tag:"1 a day" } },
      { title: "6. Patterns, Triples & a Famous Failure", lessons: [], cal: { id:"number-theory-hs", weeks:[1, 4], tag:"1 a day" } },
      { title: "7. Divisibility & the Greatest Common Divisor", lessons: [], cal: { id:"number-theory-hs", weeks:[5, 8], tag:"1 a day" } },
      { title: "8. Congruences", lessons: [], cal: { id:"number-theory-hs", weeks:[9, 13], tag:"1 a day" } },
      { title: "9. Primes", lessons: [], cal: { id:"number-theory-hs", weeks:[14, 17], tag:"1 a day" } },
      { title: "10. Powers, Roots & Secret Codes", lessons: [], cal: { id:"number-theory-hs", weeks:[18, 22], tag:"1 a day" } },
      { title: "11. Divisors & Primitive Roots", lessons: [], cal: { id:"number-theory-hs", weeks:[23, 26], tag:"1 a day" } },
      { title: "12. Squares Modulo p", lessons: [], cal: { id:"number-theory-hs", weeks:[27, 29], tag:"1 a day" } },
      { title: "13. Capstone", lessons: [], cal: { id:"number-theory-hs", weeks:[30, 30], tag:"1 a day" } },
    ],
  },
  {
    id: "olympiad", group: "Competition", title: "Olympiad (USAJMO / USAMO)", short: "Olympiad", color: "#37474F",
    blurb: "From answers to proofs: induction, inequalities, invariants, olympiad geometry and writing a complete solution.",
    units: [
      { title: "1. Proof Writing & Induction", lessons: [] },
      { title: "2. Inequalities: AM-GM & Cauchy-Schwarz", lessons: [] },
      { title: "3. Olympiad Number Theory", lessons: [] },
      { title: "4. Combinatorics: Invariants & Extremal Principle", lessons: [] },
      { title: "5. Olympiad Geometry", lessons: [] },
      { title: "6. Functional Equations", lessons: [] },
      { title: "7. Polynomials", lessons: [] },
      { title: "8. Writing Full Solutions", lessons: [] },
    ],
  },
];

/* ---------------- LEARN & PRACTICE AT YOUR LEVEL ----------------
   One entry per course: each unit links to its chapter(s) on the course's
   levels page (lesson + 5-level practice).  levels: [page, [[chapter, title, extra?], ...] per unit] */
(function(){
  const P = "practice/";
  const same = n => Array.from({ length:n }, (_, i) => [[i + 1]]);
  const MAP = {
    alg1:   [P + "algebra1-levels.html", same(12)],
    geo:    [P + "geometry-levels.html", same(13)],
    alg2:   [P + "algebra2-levels.html", same(14)],
    calcab: [P + "calculus-ab-levels.html", same(8)],
    apstat: [P + "statistics-levels.html", same(9)],
    grade3: [P + "grade3-levels.html", [[[1, "Place Value, Addition & Subtraction"]], [[2, "Multiplication & Division Facts"]], [[3, "Multiplication Strategies & Word Problems"]], [[4, "Fractions"]], [[5, "Time, Measurement, Data & Area"]], [[6, "Perimeter, Shapes & Problem Solving"]]]],
    grade4: [P + "grade4-levels.html", [[[1, "Place Value & Multi-Digit Addition"]], [[2, "Multiplication & Division"]], [[3, "Factors, Patterns & Equivalent Fractions"]], [[4, "Fraction Operations & Decimals"]], [[5, "Measurement & Data"]], [[6, "Angles, Lines & Shapes"]]]],
    grade6: [P + "grade6-levels.html", [[[1, "Number Operations"]], [[2, "Fraction Division, Ratios & Rates"]], [[3, "Rational Numbers & the Coordinate Plane"]], [[4, "Expressions, Equations & Inequalities"]], [[5, "Area, Surface Area & Volume"]], [[6, "Statistics & Data"]]]],
    precalc:[P + "precalculus-levels.html", [
      [[1, "Functions and Their Graphs"], [2, "Polynomial and Rational Functions"]],
      [[3, "Exponential and Logarithmic Functions"], [11, "Sequences, Series & Binomial Theorem"]],
      [[4, "Trigonometric Functions"], [5, "Inverse Trig, Equations & Applications"], [6, "Trigonometric Identities"], [9, "Polar, Complex & Parametric"], [7, "Laws of Sines and Cosines", "Beyond AP"]],
      [[8, "Vectors"], [9, "Polar, Complex & Parametric (parametric part)"], [10, "Conic Sections"], [12, "Limits & Intro to Calculus", "Beyond AP"]]]],
  };
  const AB = P + "calculus-ab-levels.html", BC = P + "calculus-bc-levels.html";
  const BCU = { 5:[[1, "Integration Techniques", "BC"]], 6:[[2, "Euler's Method & Logistic Models", "BC"]],
                8:[[3, "Arc Length, Parametric & Vector Functions", "BC"], [4, "Polar Calculus", "BC"]],
                9:[[5, "Infinite Series: Convergence Tests", "BC"], [6, "Taylor & Power Series", "BC"]] };
  COURSES.forEach(c => {
    if (c.id === "calcbc") {
      c.levels = BC;
      c.units.forEach((u, i) => { u.learn = (i < 8 ? [{ href:AB, ch:i + 1, t:"Core lesson + practice (same as AB)" }] : [])
        .concat((BCU[i] || []).map(([ch, t, x]) => ({ href:BC, ch, t, extra:x }))); });
      return;
    }
    const m = MAP[c.id]; if (!m) return;
    c.levels = m[0];
    c.units.forEach((u, i) => { u.learn = (m[1][i] || []).map(([ch, t, x]) => ({ href:m[0], ch, t, extra:x })); });
  });
  const pre = COURSES.find(c => c.id === "precalc");
  if (pre) pre.units[2].tools = [{ href:P + "trig-graph.html", ic:"📈", t:"Trig Graph Discovery · read a sine or cosine graph, write its equation (4 levels)" }];
  if (pre) pre.extras = [{ href:P + "trig-graph.html", ic:"📈", t:"Trig Graph Discovery", d:"Read a sine or cosine graph and write its equation. Your graph appears on top of the target as you type." }];
  const alg2 = COURSES.find(c => c.id === "alg2");
  if (alg2) alg2.extras = [{ href:P + "algebra2-guide.html", ic:"🧭", t:"Course Guide", d:"Course map, the 34-week class schedule, grading and the three checkpoint tests." },
    { href:P + "alg2-graph.html", ic:"📈", t:"Graph Discovery", d:"Read a graph and write its equation: absolute value, square root, polynomial, rational, exponential and log. Your graph appears on top of the target as you type." },
    { href:P + "trig-graph.html", ic:"〰️", t:"Trig Graph Discovery", d:"Sine and cosine graphs: amplitude, period, midline and phase shift." }];
  const alg1 = COURSES.find(c => c.id === "alg1");
  if (alg1) alg1.extras = [{ href:P + "algebra1-guide.html", ic:"🧭", t:"Course Guide", d:"Course map, the 34-week class schedule, grading, statistics notes and the three checkpoint tests." },
    { href:P + "tutor.html", ic:"🪜", t:"Step-by-Step Tutor", d:"20 equations broken into small guided steps, with hints and choices." },
    { href:P + "alg1-graph.html", ic:"📈", t:"Graph Discovery", d:"Read a graph and write its equation: lines, parabolas and exponentials. Your graph appears on top of the target as you type." }];
})();

/* ---------------- WEEKLY CHALLENGE (newest first) ----------------
   Each challenge walks through the Five Moves: Observe → Simplify → Explore → Generalize → Master. */
const CHALLENGES = [
  { date: "2026-09-28", level: "Grades 5–8", title: "Whole-Number Rectangles",
    q: "A rectangle has whole-number side lengths and a perimeter of $30$. How many different rectangles are possible? (A $3\\times 12$ and a $12\\times 3$ rectangle count as the same.)",
    moves: {
      Observe: "Perimeter $= 2(\\ell + w) = 30$, so $\\ell + w = 15$.",
      Simplify: "Only count pairs with $w \\le \\ell$, so each rectangle is counted once.",
      Explore: "$w = 1, 2, 3, \\dots$ gives $1\\times14,\\ 2\\times13,\\ \\dots$ — stop when $w$ passes $\\ell$.",
      Generalize: "For $\\ell + w = n$ with $n$ odd, there are $\\tfrac{n-1}{2}$ rectangles.",
      Master: "Try perimeter $40$. (Careful: now a square is possible!)",
    },
    simpler: "Try perimeter $10$ first: $\\ell + w = 5$ gives $1\\times4$ and $2\\times3$ — that's $2$ rectangles. Now perimeter $12$, $14$…",
    check: "7", answer: "$7$ rectangles: $1\\times14,\\ 2\\times13,\\ 3\\times12,\\ 4\\times11,\\ 5\\times10,\\ 6\\times9,\\ 7\\times8$." },
  { date: "2026-09-21", level: "Grades 5–8", title: "Adding the Odd Numbers",
    q: "What is $1 + 3 + 5 + 7 + \\cdots + 99$?",
    moves: {
      Observe: "These are the odd numbers from $1$ to $99$. How many are there?",
      Simplify: "Try short versions: $1$, $\\;1+3$, $\\;1+3+5$, $\\;1+3+5+7$.",
      Explore: "The totals are $1, 4, 9, 16$ — perfect squares!",
      Generalize: "The sum of the first $n$ odd numbers is $n^2$. From $1$ to $99$ there are $50$ odd numbers.",
      Master: "Draw it: each odd number adds an L-shaped layer to a square of dots.",
    },
    simpler: "Find $1+3+5+7+9$ first. How many odd numbers is that, and what is the total?",
    check: "2500", answer: "$50^2 = 2500$." },
  { date: "2026-09-14", level: "Competition", title: "Zeros at the End of 25!",
    q: "$25! = 25 \\times 24 \\times 23 \\times \\cdots \\times 2 \\times 1$. How many zeros are at the end of this number?",
    moves: {
      Observe: "Each zero at the end comes from a factor of $10 = 2 \\times 5$.",
      Simplify: "There are plenty of 2s, so just count the 5s.",
      Explore: "Multiples of $5$: $5, 10, 15, 20, 25$ — that's $5$ numbers, but $25 = 5\\times5$ has two 5s.",
      Generalize: "Zeros in $n!$ $= \\lfloor n/5 \\rfloor + \\lfloor n/25 \\rfloor + \\lfloor n/125 \\rfloor + \\cdots$",
      Master: "How many zeros are at the end of $100!$?",
    },
    simpler: "How many zeros are at the end of $10! = 3{,}628{,}800$? Count the 5s in $1,2,\\dots,10$.",
    check: "6", answer: "$5 + 1 = 6$ zeros." },
];

/* ---------------- FLASH CARDS ----------------
   Each deck: a list of [front, back]. Math allowed with $ ... $. */
const DECKS = [
  { id: "alg1-ch1", course: "Algebra 1", title: "Ch. 1 — The Language of Algebra", cards: [
    ["Variable", "A letter that stands for a number that can change or is unknown. Example: $x$ in $x + 5$."],
    ["Expression", "Numbers, variables and operations with no equals sign. Example: $3x + 2$."],
    ["Equation", "A statement that two expressions are equal. Example: $3x + 2 = 11$."],
    ["Term", "A number, a variable, or their product, separated by $+$ or $-$. $3x + 2$ has two terms."],
    ["Coefficient", "The number multiplied by a variable. In $7y$, the coefficient is $7$."],
    ["Constant", "A term with no variable. In $4x - 9$, the constant is $-9$."],
    ["Like terms", "Terms with the same variable part. $5x$ and $-2x$ are like terms; $5x$ and $5x^2$ are not."],
    ["Distributive Property", "$a(b + c) = ab + ac$. Example: $3(x + 4) = 3x + 12$."],
    ["Order of operations", "Parentheses → Exponents → Multiply/Divide (left to right) → Add/Subtract (left to right)."],
    ["Evaluate", "Replace each variable with its value and simplify. $2x + 1$ at $x = 4$ is $9$."],
  ] },
  { id: "alg2-exp-log", course: "Algebra 2", title: "Exponent & Logarithm Rules", cards: [
    ["Product rule (exponents)", "$a^m \\cdot a^n = a^{m+n}$"],
    ["Quotient rule (exponents)", "$\\dfrac{a^m}{a^n} = a^{m-n}$"],
    ["Power rule (exponents)", "$(a^m)^n = a^{mn}$"],
    ["Zero & negative exponents", "$a^0 = 1,\\quad a^{-n} = \\dfrac{1}{a^n}\\quad (a \\ne 0)$"],
    ["Definition of logarithm", "$\\log_b x = y \\iff b^y = x$"],
    ["Product rule (logs)", "$\\log_b(MN) = \\log_b M + \\log_b N$"],
    ["Quotient rule (logs)", "$\\log_b\\!\\left(\\dfrac{M}{N}\\right) = \\log_b M - \\log_b N$"],
    ["Power rule (logs)", "$\\log_b(M^k) = k\\,\\log_b M$"],
    ["Change of base", "$\\log_b x = \\dfrac{\\ln x}{\\ln b}$"],
    ["Natural log", "$\\ln x = \\log_e x$, where $e \\approx 2.718$"],
  ] },
  { id: "g35-mult", course: "Grade 3", title: "Multiplication Words", cards: [
    ["Factor", "A number being multiplied. In $6 \\times 7 = 42$, $6$ and $7$ are factors."],
    ["Product", "The answer to a multiplication. In $6 \\times 7 = 42$, the product is $42$."],
    ["Partial products", "Split one factor by place value, multiply each part, then add: $23\\times4 = 80 + 12 = 92$."],
    ["Area model", "A rectangle split into parts; each box shows one partial product."],
    ["Dividend", "The number being divided. In $84 \\div 4 = 21$, the dividend is $84$."],
    ["Divisor", "The number you divide by. In $84 \\div 4 = 21$, the divisor is $4$."],
    ["Quotient", "The answer to a division. In $84 \\div 4 = 21$, the quotient is $21$."],
    ["Remainder", "What is left over. $96 \\div 7 = 13$ R $5$."],
  ] },
];
