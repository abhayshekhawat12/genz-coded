/* ============================================================
   AGNI PRIKSHA – Quiz Engine
   ============================================================ */
(function () {
  "use strict";

  /* ── QUESTION BANK ── */
  const BANK = {
    "Coding": {
      icon: "💻", color: "#FF6B35",
      questions: [
        { q: "What does CSS stand for?", opts: ["Cascading Style Sheets", "Creative Style System", "Computer Style Syntax", "Cascaded Sheet System"], ans: 0 },
        { q: "Which keyword declares a constant in JavaScript?", opts: ["var", "let", "const", "def"], ans: 2 },
        { q: "What is the time complexity of binary search?", opts: ["O(n)", "O(n²)", "O(log n)", "O(1)"], ans: 2 },
        { q: "Which data structure uses LIFO?", opts: ["Queue", "Stack", "Array", "Linked List"], ans: 1 },
        { q: "What does HTML `<a>` tag create?", opts: ["An image", "A hyperlink", "A bold text", "A list"], ans: 1 },
        { q: "What is 'null' in JavaScript?", opts: ["An error", "Undefined variable", "Intentional absence of value", "An empty string"], ans: 2 },
        { q: "Which language runs natively in the browser?", opts: ["Python", "Ruby", "Java", "JavaScript"], ans: 3 },
        { q: "What does `git pull` do?", opts: ["Uploads local changes", "Fetches and merges remote changes", "Clones a repo", "Deletes a branch"], ans: 1 },
        { q: "What is a 'closure' in JavaScript?", opts: ["A syntax error", "A loop construct", "A function with access to its outer scope", "A CSS property"], ans: 2 },
        { q: "Which sorting algorithm has best average-case O(n log n)?", opts: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"], ans: 2 },
      ],
    },
    "Design": {
      icon: "🎨", color: "#F59E0B",
      questions: [
        { q: "What does UX stand for?", opts: ["User Xperience", "User Experience", "Unique Experience", "Universal Exchange"], ans: 1 },
        { q: "Which color model is used for screens?", opts: ["CMYK", "RYB", "RGB", "HSL only"], ans: 2 },
        { q: "What is a 'wireframe'?", opts: ["A 3D model", "A low-fidelity layout blueprint", "A color palette", "A font pairing"], ans: 1 },
        { q: "What is the 'Golden Ratio'?", opts: ["1.414", "3.14159", "1.618", "2.718"], ans: 2 },
        { q: "Which principle says 'less is more'?", opts: ["Gestalt", "Minimalism", "Symmetry", "Contrast"], ans: 1 },
        { q: "What tool is industry-standard for UI design?", opts: ["MS Paint", "Figma", "Notepad", "Excel"], ans: 1 },
        { q: "What does 'kerning' refer to?", opts: ["Paragraph spacing", "Letter spacing between specific pairs", "Font weight", "Line height"], ans: 1 },
        { q: "Which format supports transparency?", opts: ["JPEG", "BMP", "PNG", "GIF only"], ans: 2 },
        { q: "What is a 'mood board'?", opts: ["A bug tracker", "A visual collage for creative direction", "A sitemap", "A database schema"], ans: 1 },
        { q: "What is 'F-pattern' in UX?", opts: ["A grid layout", "A natural reading eye-movement pattern on screens", "A typography rule", "A color theory"], ans: 1 },
      ],
    },
    "Management": {
      icon: "📊", color: "#10B981",
      questions: [
        { q: "What does KPI stand for?", opts: ["Key Performance Indicator", "Knowledge Process Index", "Key Project Initiative", "Key Priority Item"], ans: 0 },
        { q: "What is the Agile methodology?", opts: ["Waterfall development", "Iterative incremental approach", "A single deployment model", "A testing framework"], ans: 1 },
        { q: "What does SWOT stand for?", opts: ["Strength, Weakness, Opportunity, Threat", "Speed, Weight, Output, Time", "Sales, Work, Operations, Target", "None of these"], ans: 0 },
        { q: "What is a 'stakeholder'?", opts: ["A shareholder only", "Any party affected by a project", "A project manager", "A vendor"], ans: 1 },
        { q: "What does 'scrum' refer to?", opts: ["A sports term only", "An Agile framework for iterative development", "A project management software", "A financial model"], ans: 1 },
        { q: "What is a Gantt chart?", opts: ["A pie chart for budgets", "A bar chart for project schedules", "A scatter plot for risk", "A flowchart"], ans: 1 },
        { q: "What is 'delegation' in management?", opts: ["Assigning tasks while retaining responsibility", "Firing employees", "Micromanaging work", "Setting salaries"], ans: 0 },
        { q: "What is ROI?", opts: ["Return on Investment", "Rate of Inflation", "Revenue Over Input", "Range of Interest"], ans: 0 },
        { q: "Which leadership style gives team full autonomy?", opts: ["Autocratic", "Transactional", "Laissez-faire", "Transformational"], ans: 2 },
        { q: "What is 'MVP' in product management?", opts: ["Most Valuable Player", "Minimum Viable Product", "Maximum Value Potential", "Managed Value Pipeline"], ans: 1 },
      ],
    },
    "Science": {
      icon: "⚗️", color: "#8B5CF6",
      questions: [
        { q: "What is Newton's 2nd Law?", opts: ["F = mv", "F = ma", "E = mc²", "P = mv"], ans: 1 },
        { q: "What is the chemical formula of water?", opts: ["H₂O₂", "HO", "H₂O", "H₃O"], ans: 2 },
        { q: "What planet is closest to the Sun?", opts: ["Venus", "Earth", "Mars", "Mercury"], ans: 3 },
        { q: "What is photosynthesis?", opts: ["Cellular respiration", "Food digestion in animals", "Plants converting sunlight to food", "DNA replication"], ans: 2 },
        { q: "Speed of light (approx) in vacuum?", opts: ["3×10⁶ m/s", "3×10⁸ m/s", "3×10¹⁰ m/s", "3×10⁴ m/s"], ans: 1 },
        { q: "What does DNA stand for?", opts: ["Deoxyribonucleic Acid", "Deoxyribose Nucleotide Array", "Dynamic Nucleic Arrangement", "Dual Nucleic Acid"], ans: 0 },
        { q: "Atomic number of Carbon?", opts: ["6", "12", "8", "14"], ans: 0 },
        { q: "What is osmosis?", opts: ["Movement of solute through membrane", "Water movement from low to high concentration solute", "Evaporation of water", "Cell division"], ans: 1 },
        { q: "Which gas do plants absorb during photosynthesis?", opts: ["O₂", "N₂", "CO₂", "H₂"], ans: 2 },
        { q: "What is the unit of electric current?", opts: ["Volt", "Watt", "Ohm", "Ampere"], ans: 3 },
      ],
    },
    "Finance": {
      icon: "💰", color: "#F43F5E",
      questions: [
        { q: "What does EMI stand for?", opts: ["Equated Monthly Income", "Equated Monthly Installment", "Equal Monthly Interest", "Effective Monthly Index"], ans: 1 },
        { q: "What is a mutual fund?", opts: ["A government savings scheme", "Pooled investment managed by professionals", "A type of insurance", "A fixed deposit variant"], ans: 1 },
        { q: "What is inflation?", opts: ["Decrease in price levels", "Increase in price levels over time", "Government spending increase", "Stock market growth"], ans: 1 },
        { q: "What does SIP stand for?", opts: ["Systematic Investment Plan", "Savings Interest Policy", "Standard Index Plan", "Structured Income Pool"], ans: 0 },
        { q: "What is a balance sheet?", opts: ["P&L statement", "Snapshot of assets, liabilities, equity", "Monthly cash flow report", "Audit report"], ans: 1 },
        { q: "What does FD stand for?", opts: ["Financial Dividend", "Fixed Deposit", "Floating Debt", "Fund Declaration"], ans: 1 },
        { q: "What is compound interest?", opts: ["Interest on principal only", "Interest on principal + accumulated interest", "Flat interest rate", "Government subsidy interest"], ans: 1 },
        { q: "What is SEBI?", opts: ["Securities and Exchange Board of India", "State Economic Bureau of India", "Stock Exchange Bureau Index", "None"], ans: 0 },
        { q: "What is a 'bull market'?", opts: ["Falling stock prices", "Rising stock prices trend", "Stable market", "Bear market"], ans: 1 },
        { q: "What is GDP?", opts: ["Gross Domestic Product", "General Debt Parameter", "Government Development Plan", "Gross Debt Position"], ans: 0 },
      ],
    },
    "Reasoning": {
      icon: "🧠", color: "#06B6D4",
      questions: [
        { q: "If A > B and B > C, then?", opts: ["A < C", "A > C", "A = C", "Cannot determine"], ans: 1 },
        { q: "Complete the series: 2, 6, 12, 20, ___", opts: ["28", "30", "32", "36"], ans: 1 },
        { q: "Odd one out: Apple, Mango, Carrot, Banana", opts: ["Apple", "Mango", "Carrot", "Banana"], ans: 2 },
        { q: "If BOOK = 43, then PEN = ?", opts: ["35", "33", "37", "31"], ans: 1 },
        { q: "A is B's sister. B is C's brother. C is D's father. D is A's ___?", opts: ["Cousin", "Niece", "Sister", "None"], ans: 1 },
        { q: "Analogy: Doctor : Hospital :: Teacher : ?", opts: ["Book", "Student", "School", "Pen"], ans: 2 },
        { q: "Find next: 1, 1, 2, 3, 5, 8, ___", opts: ["11", "12", "13", "14"], ans: 2 },
        { q: "If South-East becomes East, North becomes?", opts: ["North-East", "East", "South", "North-West"], ans: 0 },
        { q: "Which is largest? 2/3, 3/4, 4/5, 5/6", opts: ["2/3", "3/4", "4/5", "5/6"], ans: 3 },
        { q: "Mirror Image: 'AGNI' appears as?", opts: ["INГА", "INGA", "ANGI", "NIGA"], ans: 1 },
      ],
    },
  };

  /* ── STATE ── */
  let state = {
    skill: null,
    questions: [],
    current: 0,
    score: 0,
    fuseTimer: null,
    timeLeft: 15,
    answered: false,
    wrongAnswers: [],
  };

  /* ── MENTOR DATABASE PER SKILL ── */
  const MENTOR = {
    "Coding": {
      gaps: {
        "CSS": { topic:"CSS Fundamentals", video:"Search 'CSS Full Course for Beginners – Traversy Media' on YouTube.", note:"Write CSS property categories: Box Model, Flexbox, Grid, Typography – with one example each.", tip:"🧠 CSS Specificity mnemonic: I-C-E (Inline > Class > Element)." },
        "binary search": { topic:"Algorithm Complexity", video:"Search 'Big O Notation explained visually – CS Dojo' on YouTube.", note:"Make a table: Algorithm → Best / Avg / Worst case time complexity.", tip:"🧠 Binary Search: 'Cut the list in HALF each time' = log₂(n) steps." },
        "LIFO": { topic:"Data Structures – Stack & Queue", video:"Search 'Stack and Queue Data Structure animated – mycodeschool' on YouTube.", note:"Sketch Stack vs Queue with real analogies: Stack = plate pile, Queue = movie ticket line.", tip:"🧠 Stack = LIFO (Last In, First Out). Queue = FIFO (First In, First Out)." },
        "closure": { topic:"JavaScript Closures", video:"Search 'JavaScript Closures explained simply – Fireship' on YouTube.", note:"Write closure definition + a 5-line code example showing how scope is retained.", tip:"🧠 Closure = a function that 'remembers' its outer scope even after the outer function is done!" },
        "git": { topic:"Git Version Control", video:"Search 'Git and GitHub for Beginners – freeCodeCamp' on YouTube.", note:"Cheat sheet: git add → git commit → git push → git pull with a one-line explanation for each.", tip:"🧠 git pull = git fetch + git merge. Two steps in one magic command!" },
        "default": { topic:"Core Programming Concepts", video:"Search the exact topic + 'explained for beginners' on YouTube.", note:"For each missed concept: write the definition, draw a diagram, write a 5-line code example.", tip:"🧠 Break complex problems into small functions – each function should do ONE job only." }
      },
      challenge: "Write a JS function that takes an array of numbers and returns only the even ones using `.filter()`. Then state its time complexity.",
      motivation: "💻 Even senior devs Google 'how to center a div'. Every error you fix is a line of wisdom being compiled into your brain! 🔥"
    },
    "Design": {
      gaps: {
        "UX": { topic:"UX Design Foundations", video:"Search 'UX Design basics for beginners – Google UX Design' on YouTube.", note:"Write the 5 UX laws: Fitts's, Hick's, Miller's, Jakob's, Aesthetic-Usability Effect.", tip:"🧠 Remember: UX = How it WORKS. UI = How it LOOKS. UX always comes first!" },
        "wireframe": { topic:"Wireframing & Prototyping", video:"Search 'How to wireframe a website – AJ&Smart' on YouTube.", note:"Label 3 fidelity levels: Lo-Fi → Mid-Fi → Hi-Fi. Write when to use each in the design process.", tip:"🧠 NEVER open Figma before sketching on paper. Ideas first, pixels second!" },
        "color": { topic:"Color Theory", video:"Search 'Color Theory for designers – The Futur' on YouTube.", note:"Draw the color wheel with Primary, Secondary, Complementary, Analogous groups labeled.", tip:"🧠 60-30-10 Rule: 60% dominant + 30% secondary + 10% accent color. Works every time!" },
        "kerning": { topic:"Typography Fundamentals", video:"Search 'Typography rules every designer must know' on YouTube.", note:"Glossary: Kerning (specific pairs), Tracking (all letters), Leading (line-height), Baseline.", tip:"🧠 Max 2-3 fonts per design. Pair a Serif with a Sans-Serif for a professional, elegant look!" },
        "default": { topic:"Core Design Principles", video:"Search 'UI/UX Design principles crash course' on YouTube.", note:"Create a CARP checklist: Contrast, Alignment, Repetition, Proximity. Apply to every design you make.", tip:"🧠 CARP: The 4 principles that fix 90% of bad layout problems!" }
      },
      challenge: "Open Figma (free tier) and redesign a simple login screen using the 60-30-10 color rule and exactly 2 fonts. Screenshot and review it!",
      motivation: "🎨 Every great designer was once a blank canvas. You're adding color with every mistake you fix – keep iterating! 🚀"
    },
    "Management": {
      gaps: {
        "KPI": { topic:"Business Metrics & KPIs", video:"Search 'KPIs explained for beginners – HarvardX' on YouTube.", note:"KPI Template: Goal → Metric → Target Value → How to Measure. Fill one real example.", tip:"🧠 Every KPI must be SMART: Specific, Measurable, Achievable, Relevant, Time-bound!" },
        "Agile": { topic:"Agile & Scrum Framework", video:"Search 'Agile vs Waterfall explained – Atlassian' on YouTube.", note:"Draw the Agile cycle: Plan → Design → Develop → Test → Deploy → Review (then repeat!).", tip:"🧠 Scrum = Agile + Sprints + Daily Standups. A Sprint = a focused 2-week work burst!" },
        "SWOT": { topic:"Strategic Business Analysis", video:"Search 'SWOT analysis tutorial with real example' on YouTube.", note:"Draw a 2×2 SWOT grid. Practice by doing a SWOT analysis of your own studying habits!", tip:"🧠 Internal = S+W (what YOU control). External = O+T (what the MARKET controls)." },
        "ROI": { topic:"Financial Management Basics", video:"Search 'ROI and financial ratios explained simply' on YouTube.", note:"Formula card: ROI = (Net Profit ÷ Cost of Investment) × 100. Write 3 example calculations.", tip:"🧠 ROI > 0% = Good. ROI > 20% = Great. ROI > 100% = You are a legend!" },
        "default": { topic:"Management Fundamentals", video:"Search 'Management principles for beginners' on YouTube.", note:"Mind-map the 4 management functions: Plan → Organize → Lead → Control (POLC Framework).", tip:"🧠 Great managers delegate TASKS but never delegate RESPONSIBILITY!" }
      },
      challenge: "Pick any company you admire. Do a 4-point SWOT analysis in 10 minutes. This is exactly what MBAs practice daily!",
      motivation: "📊 Every CEO started by learning the basics you just practiced. You're building your leadership brain, one concept at a time! 🏆"
    },
    "Science": {
      gaps: {
        "Newton": { topic:"Newton's Laws of Motion", video:"Search 'Newton's Laws of Motion Animated – TED-Ed' on YouTube.", note:"Write all 3 laws in plain English + formula. F=ma is the most important equation in classical physics!", tip:"🧠 F=ma: More mass needs MORE force to accelerate at the same rate. A truck vs a tennis ball!" },
        "photosynthesis": { topic:"Photosynthesis & Calvin Cycle", video:"Search 'The Calvin Cycle Animation – Amoeba Sisters' on YouTube.", note:"Draw the cycle in 3 colors: Carbon Fixation (red) → Reduction (blue) → Regeneration (green).", tip:"🧠 CO₂ 'enters' the party, but G3P is the 'gift' the plant actually keeps!" },
        "DNA": { topic:"Genetics & Molecular Biology", video:"Search 'DNA structure and replication animated – Khan Academy' on YouTube.", note:"Draw DNA double helix and label: Nucleotide, Base Pair (A-T, G-C), Sugar-Phosphate backbone.", tip:"🧠 Base pair rule: A-T (2 bonds), G-C (3 bonds). 'AT a G-C Concert' – say it aloud!" },
        "osmosis": { topic:"Cell Transport Mechanisms", video:"Search 'Osmosis and diffusion explained – Bozeman Science' on YouTube.", note:"Compare: Osmosis (water only, semi-permeable) vs Diffusion (any molecule, any membrane). Draw both!", tip:"🧠 Osmosis = water moves toward MORE solute. Water is 'thirsty' for the concentrated side!" },
        "default": { topic:"Core Science Concepts", video:"Search the specific topic + 'animation explained' on YouTube. Visual learning is 10x faster for science!", note:"Draw diagrams for every concept. Science understanding lives in visuals, not in re-reading text.", tip:"🧠 Feynman Technique: Explain the concept to an imaginary 10-year-old. If you can't, you don't know it yet!" }
      },
      challenge: "If a 5kg object accelerates at 3 m/s², what is the force applied? Show the formula, the calculation, and the unit in your answer.",
      motivation: "⚗️ Einstein failed exams too. Science is just organized curiosity — and you clearly have plenty of it! Keep experimenting! ✨"
    },
    "Finance": {
      gaps: {
        "EMI": { topic:"Loan & EMI Calculations", video:"Search 'How EMI is calculated explained simply' on YouTube.", note:"Write the EMI formula: P×r×(1+r)ⁿ / ((1+r)ⁿ-1). Then verify using an online EMI calculator!", tip:"🧠 Longer loan tenure = smaller monthly EMI but MORE total interest paid. Always a trade-off!" },
        "mutual fund": { topic:"Investment Instruments Comparison", video:"Search 'Mutual Funds for beginners India – Pranjal Kamra' on YouTube.", note:"Draw a comparison table: FD vs Mutual Fund vs Stocks → Risk / Return / Liquidity / Tax.", tip:"🧠 Equity MF = higher risk, higher return. Debt MF = lower risk, stable return. Match your goal!" },
        "compound": { topic:"Time Value of Money", video:"Search 'Compound interest explained visually – Khan Academy' on YouTube.", note:"Formula: A = P(1 + r/n)^(nt). Write a worked example with real numbers. Compound always beats simple!", tip:"🧠 Rule of 72: Divide 72 by your interest rate = number of years to double your money!" },
        "SEBI": { topic:"Indian Financial Regulators", video:"Search 'SEBI RBI IRDA PFRDA explained for beginners' on YouTube.", note:"Regulator table: SEBI (markets), RBI (banks/currency), IRDA (insurance), PFRDA (pension).", tip:"🧠 SEBI = Stock market's police officer. It protects investors from fraud and insider trading!" },
        "default": { topic:"Financial Literacy Basics", video:"Search 'Personal finance for students India – Ankur Warikoo or CA Rachana Phadke' on YouTube.", note:"Start a simple Income–Expense tracker in a notebook or Google Sheets. Real finance starts with YOUR money!", tip:"🧠 50-30-20 Rule: 50% Needs, 30% Wants, 20% Savings or Investments. Start NOW, even with ₹100!" }
      },
      challenge: "If you invest ₹5,000/month in a SIP at 12% annual return for 10 years, estimate the final amount. Use the Rule of 72 to explain when your money doubles!",
      motivation: "💰 Rich people don't work FOR money — they make money work FOR them. You just took your first real step toward financial freedom! 📈"
    },
    "Reasoning": {
      gaps: {
        "series": { topic:"Number Series & Patterns", video:"Search 'Number series tricks for competitive exams – Unacademy' on YouTube.", note:"List common series types: Arithmetic, Geometric, Fibonacci, Prime, Square/Cube. One example each!", tip:"🧠 Always check first differences, then second differences. The pattern always appears!" },
        "Analogy": { topic:"Verbal Analogies", video:"Search 'Analogy questions tricks and shortcuts' on YouTube.", note:"Template: 'A relates to B in the same way C relates to D.' Always state the relationship in words first!", tip:"🧠 Say it aloud: 'Doctor WORKS IN Hospital – so Teacher WORKS IN School.' Speak it, don't just stare!" },
        "Mirror": { topic:"Spatial Reasoning – Mirror Images", video:"Search 'Mirror image reasoning tricks' on YouTube.", note:"Rule: Mirror only flips LEFT-RIGHT, never up-down. Practice daily with alphabets and letter reversals!", tip:"🧠 Mirror image: just mentally flip text horizontally. ABCD mirror = DCBA. That's it!" },
        "South": { topic:"Direction Sense Problems", video:"Search 'Direction sense reasoning shortcuts' on YouTube.", note:"ALWAYS draw compass: N/S/E/W + diagonals. Never solve direction questions mentally – always sketch!", tip:"🧠 Drawing a rough diagram solves 80% of direction questions without any tricks needed!" },
        "default": { topic:"Logical Reasoning Foundations", video:"Search 'Logical Reasoning for beginners – competitive exams' on YouTube.", note:"Daily habit: Solve 5 reasoning questions every morning before touching your phone or social media!", tip:"🧠 Reasoning is a SKILL not a TALENT. 15 minutes daily beats 3 hours once a week – every time!" }
      },
      challenge: "Complete this series: 3, 6, 11, 18, 27, ___ . Write out the full pattern explanation, not just the answer!",
      motivation: "🧠 Your brain just did a workout harder than a gym session. Every wrong answer is a neuron being rewired correctly. Keep solving! 💪"
    }
  };

  /* ── HELPERS ── */
  const $ = (id) => document.getElementById(id);
  const PASS_THRESHOLD = 0.6; // 60%

  function shuffleArray(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  /* ── VIEW SWITCHER ── */
  function showView(id) {
    ["ap-battle-grid", "ap-quiz-view", "ap-result-view"].forEach((v) => {
      const el = $(v);
      if (el) el.style.display = v === id ? (v === "ap-battle-grid" ? "grid" : "block") : "none";
    });
  }

  /* ── BUILD BATTLEFIELD GRID ── */
  function buildBattlefield() {
    const container = $("ap-battle-grid");
    if (!container) return;
    container.innerHTML = Object.entries(BANK)
      .map(
        ([skill, data]) => `
      <div class="ap-skill-card" data-skill="${skill}" style="--ap-color:${data.color}" onclick="apStartQuiz('${skill}')">
        <div class="ap-card-fire"></div>
        <div class="ap-card-icon">${data.icon}</div>
        <div class="ap-card-name">${skill}</div>
        <div class="ap-card-label">10 Questions · 15s each</div>
        <div class="ap-card-arrow">⚡ Enter</div>
      </div>`
      )
      .join("");
    showView("ap-battle-grid");
  }

  /* ── START QUIZ ── */
  window.apStartQuiz = function (skill) {
    state.skill = skill;
    state.questions = shuffleArray(BANK[skill].questions);
    state.current = 0;
    state.score = 0;
    state.answered = false;
    state.wrongAnswers = [];
    renderQuestion();
    showView("ap-quiz-view");
  };

  /* ── RENDER QUESTION ── */
  function renderQuestion() {
    const q = state.questions[state.current];
    const total = state.questions.length;
    const data = BANK[state.skill];

    // Header
    $("ap-quiz-skill").textContent = `${data.icon} ${state.skill}`;
    $("ap-quiz-counter").textContent = `${state.current + 1} / ${total}`;

    // Burning Fuse bar restart
    clearInterval(state.fuseTimer);
    state.timeLeft = 15;
    state.answered = false;
    updateFuse();
    $("ap-fuse-time").textContent = state.timeLeft;

    state.fuseTimer = setInterval(() => {
      state.timeLeft--;
      $("ap-fuse-time").textContent = state.timeLeft;
      updateFuse();
      if (state.timeLeft <= 0) {
        clearInterval(state.fuseTimer);
        autoFail();
      }
    }, 1000);

    // Question text
    $("ap-question-text").textContent = q.q;

    // Options
    const optWrap = $("ap-options-wrap");
    optWrap.innerHTML = q.opts
      .map(
        (opt, i) =>
          `<button class="ap-opt-btn" data-idx="${i}" onclick="apAnswer(${i})">${String.fromCharCode(65 + i)}. ${opt}</button>`
      )
      .join("");
  }

  function updateFuse() {
    const pct = (state.timeLeft / 15) * 100;
    const bar = $("ap-fuse-bar");
    if (bar) {
      bar.style.width = pct + "%";
      // Color transitions from amber → red as time runs out
      const r = Math.round(255);
      const g = Math.round((pct / 100) * 160);
      bar.style.background = `linear-gradient(90deg, #FF6B35, rgb(${r},${g},0))`;
      bar.style.boxShadow = `0 0 ${10 + (1 - pct / 100) * 14}px rgba(255,107,53,.7)`;
    }
  }

  function autoFail() {
    if (state.answered) return;
    state.answered = true;
    state.wrongAnswers.push(state.questions[state.current]);
    const btns = document.querySelectorAll(".ap-opt-btn");
    btns.forEach((b) => {
      b.disabled = true;
      if (parseInt(b.dataset.idx) === state.questions[state.current].ans) {
        b.classList.add("ap-opt-correct");
      }
    });
    setTimeout(nextOrResult, 900);
  }

  /* ── ANSWER ── */
  window.apAnswer = function (idx) {
    if (state.answered) return;
    state.answered = true;
    clearInterval(state.fuseTimer);

    const correct = state.questions[state.current].ans;
    const btns = document.querySelectorAll(".ap-opt-btn");

    btns.forEach((b) => {
      b.disabled = true;
      const bi = parseInt(b.dataset.idx);
      if (bi === correct) b.classList.add("ap-opt-correct");
      else if (bi === idx) b.classList.add("ap-opt-wrong");
    });

    if (idx === correct) {
      state.score++;
    } else {
      state.wrongAnswers.push(state.questions[state.current]);
    }
    setTimeout(nextOrResult, 900);
  };

  function nextOrResult() {
    state.current++;
    if (state.current < state.questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }

  /* ── RESULT ── */
  function showResult() {
    clearInterval(state.fuseTimer);
    const total = state.questions.length;
    const pct = state.score / total;
    const passed = pct >= PASS_THRESHOLD;
    const data = BANK[state.skill];

    // Notify Skill Gap Engine of completed quiz score
    try {
      document.dispatchEvent(new CustomEvent('genz:quiz-completed', { detail: { skill: state.skill, scorePct: Math.round(pct * 100) } }));
    } catch (e) {
      console.warn('[SkillGap Event Dispatch]', e);
    }

    const rv = $("ap-result-view");
    rv.innerHTML = `
      <div class="ap-result-card ${passed ? "ap-pass" : "ap-fail"}">
        <div class="ap-result-flames">${passed ? "🔥🏆🔥" : "🔥💀🔥"}</div>
        <div class="ap-result-verdict">${
          passed
            ? "Priksha Cleared"
            : "The Fire Was Too Hot"
        }</div>
        <div class="ap-result-tagline">${
          passed
            ? "You have emerged from the flames."
            : "Regroup and Rise Again."
        }</div>
        <div class="ap-result-score-wrap">
          <svg class="ap-score-ring" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="10"/>
            <circle cx="60" cy="60" r="50" fill="none"
              stroke="${passed ? "#10B981" : "#FF6B35"}"
              stroke-width="10"
              stroke-linecap="round"
              stroke-dasharray="${2 * Math.PI * 50}"
              stroke-dashoffset="${2 * Math.PI * 50 * (1 - pct)}"
              transform="rotate(-90 60 60)"
              style="transition: stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1);"
            />
            <text x="60" y="68" text-anchor="middle" font-size="24" font-weight="800"
              fill="${passed ? "#10B981" : "#FF6B35"}" font-family="Outfit,sans-serif">
              ${state.score}/${total}
            </text>
          </svg>
          <div class="ap-result-skill-badge" style="background:${data.color}22;border-color:${data.color}44;color:${data.color}">
            ${data.icon} ${state.skill}
          </div>
        </div>
        <div class="ap-result-meta">
          <div class="ap-rm-item"><span>Score</span><strong>${state.score} / ${total}</strong></div>
          <div class="ap-rm-item"><span>Accuracy</span><strong>${Math.round(pct * 100)}%</strong></div>
          <div class="ap-rm-item"><span>Status</span><strong style="color:${passed ? "#10B981" : "#FF6B35"}">${passed ? "CLEARED ✅" : "FAILED 🔥"}</strong></div>
        </div>
        <div class="ap-result-actions">
           <button class="ap-btn-retry" onclick="apStartQuiz('${state.skill}')">🔁 Retry Battle</button>
          <button class="ap-btn-home" onclick="apGoHome()">⚔️ Change Battlefield</button>
        </div>
      </div>
      ${buildMentorHTML()}
      `;

    showView("ap-result-view");

    // Animate score ring after paint
    requestAnimationFrame(() => {
      const ring = rv.querySelector("circle:last-of-type");
      if (ring) {
        ring.style.strokeDashoffset = 2 * Math.PI * 50 * (1 - pct);
      }
    });
  }

  /* ── BUILD MENTOR ANALYSIS HTML ── */
  function buildMentorHTML() {
    const mentor = MENTOR[state.skill];
    if (!mentor) return "";
    const gaps = mentor.gaps;
    const wrong = state.wrongAnswers;

    if (wrong.length === 0) {
      return `
        <div class="ap-mentor-wrap">
          <div class="ap-mentor-header">🏆 Mentor's Verdict</div>
          <div class="ap-mentor-perfect">
            <div style="font-size:2.5rem;margin-bottom:10px;">🎯</div>
            <div style="font-size:1.05rem;font-weight:800;color:#10B981;margin-bottom:8px;">PERFECT SCORE! Absolute Fire! 🔥</div>
            <div style="font-size:13px;color:rgba(255,255,255,0.5);line-height:1.65;">You got every single question right. You've mastered this topic. Raise the bar — try a harder subject or challenge a friend to beat your score!</div>
          </div>
          <div class="ap-mentor-challenge">
            <div class="ap-mc-label">⚡ Pro-Level Challenge (For Toppers Only)</div>
            <div class="ap-mc-text">${mentor.challenge}</div>
          </div>
          <div class="ap-mentor-footer">${mentor.motivation}</div>
        </div>`;
    }

    // Match wrong questions to knowledge gap data
    const matchedGaps = [];
    const usedTopics = new Set();
    wrong.forEach(q => {
      let matched = false;
      for (const [keyword, gapData] of Object.entries(gaps)) {
        if (keyword !== "default" && q.q.toLowerCase().includes(keyword.toLowerCase())) {
          if (!usedTopics.has(gapData.topic)) {
            matchedGaps.push(gapData);
            usedTopics.add(gapData.topic);
          }
          matched = true;
          break;
        }
      }
      if (!matched && !usedTopics.has("default")) {
        matchedGaps.push(gaps["default"]);
        usedTopics.add("default");
      }
    });

    const shownGaps = matchedGaps.slice(0, 3);

    const wrongListHTML = wrong.map(q =>
      `<div class="ap-wrong-item">❌ <span>${q.q}</span></div>`
    ).join("");

    const planHTML = shownGaps.map(g => `
      <div class="ap-plan-card">
        <div class="ap-plan-topic">📌 ${g.topic}</div>
        <div class="ap-plan-row">🎬 <span>${g.video}</span></div>
        <div class="ap-plan-row">📝 <span>${g.note}</span></div>
        <div class="ap-plan-tip">${g.tip}</div>
      </div>`
    ).join("");

    return `
      <div class="ap-mentor-wrap">
        <div class="ap-mentor-header">🎓 Senior Mentor's Analysis</div>

        <div class="ap-mentor-section">
          <div class="ap-ms-title">📊 1. Performance Breakdown</div>
          <div class="ap-ms-why">You missed <strong>${wrong.length}</strong> question${wrong.length > 1 ? "s" : ""}. Here are the exact gaps we need to fix:</div>
          <div class="ap-wrong-list">${wrongListHTML}</div>
        </div>

        <div class="ap-mentor-section">
          <div class="ap-ms-title">🛠️ 2. Strategic Improvement Plan</div>
          ${planHTML}
        </div>

        <div class="ap-mentor-challenge">
          <div class="ap-mc-label">⚡ 3. Next Level Challenge — Solve This Now!</div>
          <div class="ap-mc-text">${mentor.challenge}</div>
        </div>

        <div class="ap-mentor-footer">${mentor.motivation}</div>
      </div>`;
  }

  /* ── GO HOME ── */
  window.apGoHome = function () {
    clearInterval(state.fuseTimer);
    buildBattlefield();
  };

  /* ── INIT ── */
  document.addEventListener("DOMContentLoaded", buildBattlefield);
})();
