/* ============================================================
   INAPP_SKILLGAP.JS — AI Skill Gap & Career Readiness Engine
   GenZ Coded Super App Module
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "genz_readiness_store_v1";

  /* ── CAREER BENCHMARK DATABASE ── */
  const CAREER_BENCHMARKS = {
    "Data Scientist": {
      emoji: "📊",
      description: "Extract actionable insights from complex datasets using ML & statistics.",
      requiredSkills: [
        { name: "Python", level: 80, priority: "HIGH", cat: "core" },
        { name: "Statistics & Math", level: 80, priority: "HIGH", cat: "core" },
        { name: "SQL & Databases", level: 80, priority: "HIGH", cat: "core" },
        { name: "Machine Learning", level: 85, priority: "HIGH", cat: "core" },
        { name: "Data Visualization", level: 75, priority: "MED", cat: "tool" },
        { name: "Deep Learning", level: 65, priority: "MED", cat: "advanced" },
        { name: "Real-world Projects", level: 80, priority: "HIGH", cat: "practical" },
        { name: "Communication", level: 70, priority: "LOW", cat: "soft" }
      ]
    },
    "AI/ML Engineer": {
      emoji: "🤖",
      description: "Build, deploy, and scale intelligent AI models and neural networks.",
      requiredSkills: [
        { name: "Python", level: 90, priority: "HIGH", cat: "core" },
        { name: "Machine Learning", level: 90, priority: "HIGH", cat: "core" },
        { name: "Deep Learning & PyTorch", level: 85, priority: "HIGH", cat: "core" },
        { name: "Data Structures & Algo", level: 80, priority: "HIGH", cat: "core" },
        { name: "MLOps & Deployment", level: 75, priority: "HIGH", cat: "advanced" },
        { name: "Math & Linear Algebra", level: 80, priority: "MED", cat: "core" },
        { name: "Real-world Projects", level: 85, priority: "HIGH", cat: "practical" },
        { name: "Git & System Design", level: 70, priority: "MED", cat: "tool" }
      ]
    },
    "Software Engineer": {
      emoji: "💻",
      description: "Design, develop, test, and maintain robust software applications.",
      requiredSkills: [
        { name: "Data Structures & Algo", level: 85, priority: "HIGH", cat: "core" },
        { name: "JavaScript / TypeScript", level: 80, priority: "HIGH", cat: "core" },
        { name: "System Design", level: 75, priority: "HIGH", cat: "advanced" },
        { name: "SQL & NoSQL Databases", level: 75, priority: "HIGH", cat: "core" },
        { name: "HTML / CSS", level: 85, priority: "MED", cat: "core" },
        { name: "Git & Version Control", level: 80, priority: "MED", cat: "tool" },
        { name: "Real-world Projects", level: 80, priority: "HIGH", cat: "practical" },
        { name: "Testing & Clean Code", level: 70, priority: "MED", cat: "practical" }
      ]
    },
    "Data Analyst": {
      emoji: "📈",
      description: "Transform raw data into business intelligence dashboards and reports.",
      requiredSkills: [
        { name: "SQL & Querying", level: 85, priority: "HIGH", cat: "core" },
        { name: "Excel & Spreadsheets", level: 85, priority: "HIGH", cat: "tool" },
        { name: "PowerBI / Tableau", level: 80, priority: "HIGH", cat: "tool" },
        { name: "Python for Data Analysis", level: 70, priority: "MED", cat: "core" },
        { name: "Statistics", level: 70, priority: "MED", cat: "core" },
        { name: "Data Storytelling", level: 80, priority: "HIGH", cat: "soft" },
        { name: "Real-world Projects", level: 75, priority: "HIGH", cat: "practical" }
      ]
    },
    "UI/UX Designer": {
      emoji: "🎨",
      description: "Craft intuitive, beautiful, and human-centered digital experiences.",
      requiredSkills: [
        { name: "Figma & Wireframing", level: 90, priority: "HIGH", cat: "tool" },
        { name: "User Research & Testing", level: 80, priority: "HIGH", cat: "core" },
        { name: "Design Systems & UI", level: 85, priority: "HIGH", cat: "core" },
        { name: "Prototyping", level: 80, priority: "HIGH", cat: "core" },
        { name: "HTML / CSS Basics", level: 60, priority: "MED", cat: "tool" },
        { name: "Design Portfolio", level: 90, priority: "HIGH", cat: "practical" },
        { name: "Communication", level: 80, priority: "MED", cat: "soft" }
      ]
    },
    "Cybersecurity Analyst": {
      emoji: "🛡️",
      description: "Protect systems, networks, and data from cyber threats and breaches.",
      requiredSkills: [
        { name: "Networking Fundamentals", level: 85, priority: "HIGH", cat: "core" },
        { name: "Linux & Bash", level: 80, priority: "HIGH", cat: "core" },
        { name: "Ethical Hacking & Sec", level: 80, priority: "HIGH", cat: "core" },
        { name: "Python / Scripting", level: 75, priority: "MED", cat: "core" },
        { name: "SIEM & Threat Analysis", level: 75, priority: "HIGH", cat: "advanced" },
        { name: "Cryptography", level: 70, priority: "MED", cat: "core" },
        { name: "CTF & Hands-on Labs", level: 80, priority: "HIGH", cat: "practical" }
      ]
    },
    "Product Manager": {
      emoji: "🎯",
      description: "Lead product strategy, roadmap, design decisions, and execution.",
      requiredSkills: [
        { name: "Product Strategy & Vision", level: 85, priority: "HIGH", cat: "core" },
        { name: "User Analytics & Metrics", level: 80, priority: "HIGH", cat: "core" },
        { name: "Wireframing & UX", level: 70, priority: "MED", cat: "tool" },
        { name: "Agile & Scrum", level: 80, priority: "HIGH", cat: "process" },
        { name: "Tech Understanding", level: 70, priority: "MED", cat: "core" },
        { name: "Stakeholder Management", level: 85, priority: "HIGH", cat: "soft" },
        { name: "Product Case Studies", level: 80, priority: "HIGH", cat: "practical" }
      ]
    },
    "Doctor (MBBS)": {
      emoji: "🩺",
      description: "Diagnose, treat, and care for human health and clinical medical sciences.",
      requiredSkills: [
        { name: "Human Anatomy & Physio", level: 90, priority: "HIGH", cat: "core" },
        { name: "Biology & Biochemistry", level: 85, priority: "HIGH", cat: "core" },
        { name: "NEET Prep & Medical MCQ", level: 90, priority: "HIGH", cat: "exam" },
        { name: "Clinical Rotation Skills", level: 80, priority: "HIGH", cat: "practical" },
        { name: "Pharmacology", level: 80, priority: "MED", cat: "core" },
        { name: "Patient Care & Diagnostics", level: 85, priority: "HIGH", cat: "soft" }
      ]
    },
    "Chartered Accountant": {
      emoji: "📊",
      description: "Manage auditing, financial accounting, taxation, and corporate governance.",
      requiredSkills: [
        { name: "Financial Accounting", level: 90, priority: "HIGH", cat: "core" },
        { name: "Direct & Indirect Tax", level: 85, priority: "HIGH", cat: "core" },
        { name: "Auditing & Assurance", level: 85, priority: "HIGH", cat: "core" },
        { name: "Costing & FM", level: 80, priority: "MED", cat: "core" },
        { name: "CA Foundation / Inter", level: 90, priority: "HIGH", cat: "exam" },
        { name: "Articleship Training", level: 85, priority: "HIGH", cat: "practical" }
      ]
    },
    "Game Developer": {
      emoji: "🎮",
      description: "Create interactive 2D/3D games, game logic, shaders, and physics engines.",
      requiredSkills: [
        { name: "C# / C++", level: 85, priority: "HIGH", cat: "core" },
        { name: "Unity / Unreal Engine", level: 85, priority: "HIGH", cat: "tool" },
        { name: "Data Structures & Math", level: 80, priority: "HIGH", cat: "core" },
        { name: "3D Graphics & Physics", level: 75, priority: "MED", cat: "advanced" },
        { name: "Game Design & Mechanics", level: 80, priority: "MED", cat: "core" },
        { name: "Playable Game Demos", level: 85, priority: "HIGH", cat: "practical" }
      ]
    }
  };

  /* ── DEFAULT STUDENT SKILL PROFILE (STORED IN LOCALSTORAGE) ── */
  function getDefaultState() {
    return {
      targetCareer: "Software Engineer",
      customCareerName: "",
      userSkills: {
        "Python": 75,
        "HTML / CSS": 90,
        "JavaScript": 70,
        "Data Structures & Algo": 65,
        "C Programming": 80,
        "Networking Fundamentals": 60,
        "SQL & Databases": 55,
        "Machine Learning": 40,
        "Real-world Projects": 30,
        "Statistics & Math": 50,
        "Figma & Wireframing": 45,
        "System Design": 25,
        "Git & Version Control": 70
      },
      verifiedSkills: ["Python", "HTML / CSS", "C Programming"],
      completedQuizzes: [
        { name: "Python Test 1", score: 72, skill: "Python", date: "2026-08-20" },
        { name: "DSA Mock", score: 85, skill: "Data Structures & Algo", date: "2026-08-21" },
        { name: "HTML/CSS Quiz", score: 91, skill: "HTML / CSS", date: "2026-08-21" },
        { name: "Agni Priksha - C", score: 88, skill: "C Programming", date: "2026-08-22" }
      ],
      projects: [
        { title: "GenZ Coded Web App", tech: "HTML/CSS/JS", status: "Completed" },
        { title: "Student Marketplace Notes", tech: "JavaScript", status: "Completed" },
        { title: "Python Data Scraper", tech: "Python", status: "In Progress" }
      ],
      certificates: [
        { title: "Python Programming", org: "Google · Coursera", date: "2026-01-15" },
        { title: "Web Development", org: "freeCodeCamp", date: "2026-03-10" }
      ],
      badges: ["Fire Starter", "Python Rookie", "Speed Coder", "Top 10%"],
      lastUpdated: new Date().toISOString()
    };
  }

  function getStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      return { ...getDefaultState(), ...JSON.parse(raw) };
    } catch {
      return getDefaultState();
    }
  }

  function saveStore(data) {
    data.lastUpdated = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    // Dispatch update event for reactivity
    document.dispatchEvent(new CustomEvent("genz:skill-updated", { detail: data }));
  }

  /* ── SKILL GAP CALCULATION ALGORITHM ── */
  function calculateReadiness(careerName, store) {
    const benchmark = CAREER_BENCHMARKS[careerName] || generateFallbackBenchmark(careerName);
    const required = benchmark.requiredSkills;

    let totalWeight = 0;
    let earnedWeight = 0;
    const skillAnalysis = [];
    const strongSkills = [];
    const improveSkills = [];
    const criticalGaps = [];

    required.forEach((req) => {
      // Weight multiplier based on priority
      const weight = req.priority === "HIGH" ? 3 : req.priority === "MED" ? 2 : 1;
      totalWeight += req.level * weight;

      // Determine current user skill level
      let currentVal = store.userSkills[req.name];

      // If user hasn't explicitly set it, try fuzzy matching or default to 0
      if (currentVal === undefined) {
        currentVal = findFuzzySkillLevel(req.name, store.userSkills);
      }

      // Cap at 100
      currentVal = Math.min(100, Math.max(0, currentVal));

      const gap = Math.max(0, req.level - currentVal);
      const isStrong = currentVal >= req.level;
      const isCritical = req.priority === "HIGH" && currentVal < req.level * 0.5;

      earnedWeight += Math.min(currentVal, req.level) * weight;

      const item = {
        name: req.name,
        current: currentVal,
        required: req.level,
        gap: gap,
        priority: req.priority,
        category: req.cat,
        status: isStrong ? "strong" : isCritical ? "critical" : "improve",
        isVerified: store.verifiedSkills.includes(req.name) || currentVal >= 75
      };

      skillAnalysis.push(item);

      if (isStrong) {
        strongSkills.push(item);
      } else if (isCritical) {
        criticalGaps.push(item);
      } else {
        improveSkills.push(item);
      }
    });

    const scorePct = Math.round((earnedWeight / (totalWeight || 1)) * 100);

    let tier = "Beginner";
    let tierBadgeClass = "rg-tier-beginner";
    let tierDesc = "Starting your journey. Focus on core foundational skills.";

    if (scorePct >= 80) {
      tier = "Career Ready";
      tierBadgeClass = "rg-tier-ready";
      tierDesc = "High proficiency across key benchmarks! Ready for internships & high-tier roles.";
    } else if (scorePct >= 60) {
      tier = "Nearly Ready";
      tierBadgeClass = "rg-tier-nearly";
      tierDesc = "Solid foundation built! Closing 1-2 critical gaps will unlock top opportunities.";
    } else if (scorePct >= 40) {
      tier = "Developing";
      tierBadgeClass = "rg-tier-developing";
      tierDesc = "Making steady progress. Double down on high-priority missing skills & projects.";
    }

    return {
      careerName: careerName,
      emoji: benchmark.emoji || "🎯",
      description: benchmark.description || "Custom career path analysis.",
      score: scorePct,
      tier: tier,
      tierBadgeClass: tierBadgeClass,
      tierDesc: tierDesc,
      skills: skillAnalysis,
      strongSkills: strongSkills,
      improveSkills: improveSkills,
      criticalGaps: criticalGaps
    };
  }

  function findFuzzySkillLevel(reqName, userSkills) {
    const reqLower = reqName.toLowerCase();
    for (const [sName, sVal] of Object.entries(userSkills)) {
      if (reqLower.includes(sName.toLowerCase()) || sName.toLowerCase().includes(reqLower)) {
        return sVal;
      }
    }
    // Match common aliases
    if (reqLower.includes("dsa") || reqLower.includes("algo")) return userSkills["Data Structures & Algo"] || 0;
    if (reqLower.includes("python")) return userSkills["Python"] || 0;
    if (reqLower.includes("project")) return userSkills["Real-world Projects"] || 0;
    if (reqLower.includes("sql") || reqLower.includes("database")) return userSkills["SQL & Databases"] || 0;
    if (reqLower.includes("math") || reqLower.includes("stat")) return userSkills["Statistics & Math"] || 0;
    return 0;
  }

  function generateFallbackBenchmark(careerName) {
    return {
      emoji: "💼",
      description: `Target career plan for ${careerName}.`,
      requiredSkills: [
        { name: `${careerName} Core Fundamentals`, level: 85, priority: "HIGH", cat: "core" },
        { name: "Problem Solving & Logic", level: 80, priority: "HIGH", cat: "core" },
        { name: "Tools & Software", level: 75, priority: "MED", cat: "tool" },
        { name: "Real-world Projects", level: 80, priority: "HIGH", cat: "practical" },
        { name: "Domain Knowledge", level: 75, priority: "MED", cat: "core" },
        { name: "Communication & Leadership", level: 70, priority: "LOW", cat: "soft" }
      ]
    };
  }

  /* ── AI ADVISOR ENGINE ── */
  async function generateAIAdvice(analysis, store) {
    const key = localStorage.getItem("genz_gemini_key");

    if (!key) {
      return buildRuleBasedAIAdvice(analysis, store);
    }

    const prompt = `You are GenZ Coded's senior AI Career & Skill Advisor.
Student Profile:
- Target Career: "${analysis.careerName}"
- Readiness Score: ${analysis.score}% (${analysis.tier})
- Strong Skills: ${analysis.strongSkills.map(s => s.name).join(", ") || "None yet"}
- Critical Gaps: ${analysis.criticalGaps.map(s => `${s.name} (Current: ${s.current}%, Req: ${s.required}%)`).join(", ") || "None"}
- Needs Improvement: ${analysis.improveSkills.map(s => `${s.name} (Current: ${s.current}%)`).join(", ") || "None"}

Provide high-impact, friendly, non-generic career advice in Hinglish tone for the student.
Format in 3 short paragraphs with emojis:
1. 🎯 Score & Gap Analysis (Explain WHY they have this readiness score).
2. 🚀 Exact Next Steps (Which 2 specific topics or skills to learn right now).
3. ⚡ Immediate Challenge & Assessment (Tell them when to retake Agni Priksha or build a project). Keep it under 180 words.`;

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        }
      );
      const data = await res.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
    } catch (err) {
      console.warn("[SkillGap AI Fallback]", err);
    }

    return buildRuleBasedAIAdvice(analysis, store);
  }

  function buildRuleBasedAIAdvice(analysis, store) {
    const topGap = analysis.criticalGaps[0] || analysis.improveSkills[0];
    const topStrong = analysis.strongSkills[0];

    let advice = `🎯 <strong>Readiness Analysis (${analysis.score}% — ${analysis.tier})</strong>:<br/>`;
    if (topStrong) {
      advice += `Your <strong>${topStrong.name}</strong> score is solid (${topStrong.current}%), so you can skip beginner content there! `;
    }

    if (topGap) {
      advice += `However, your largest gap is in <strong>${topGap.name}</strong> (Current: ${topGap.current}%, Required: ${topGap.required}%). This is key for ${analysis.careerName} hiring standards.<br/><br/>`;
      advice += `🚀 <strong>Recommended Focus Next</strong>:<br/>`;
      advice += `1. Work on core ${topGap.name} concepts and practice hands-on exercises.<br/>`;
      advice += `2. Build 1 real-world project incorporating ${topGap.name} to demonstrate practical proof.<br/><br/>`;
      advice += `⚡ <strong>Immediate Action</strong>:<br/>`;
      advice += `Take the <strong>Agni Priksha</strong> assessment for ${topGap.name} to boost your verified skill score and unlock Gig Hub recommendations!`;
    } else {
      advice += `You have mastered all core benchmarks for ${analysis.careerName}! Focus on building 2 high-level portfolio projects and applying for gigs on Gig Hub.`;
    }

    return advice;
  }

  /* ── RENDER ENGINE UI ── */
  function renderReadinessEngine() {
    const store = getStore();
    const currentCareer = store.customCareerName || store.targetCareer || "Software Engineer";
    const analysis = calculateReadiness(currentCareer, store);

    // Update Career Selector dropdown & input
    const selectEl = document.getElementById("sgCareerSelect");
    const customInp = document.getElementById("sgCustomCareerInput");

    if (selectEl) {
      if (CAREER_BENCHMARKS[currentCareer]) {
        selectEl.value = currentCareer;
        if (customInp) customInp.style.display = "none";
      } else {
        selectEl.value = "Custom";
        if (customInp) {
          customInp.style.display = "inline-block";
          customInp.value = currentCareer;
        }
      }
    }

    // Render Circular Score Gauge
    renderCircularGauge(analysis.score, analysis.tier, analysis.tierBadgeClass, analysis.tierDesc);

    // Render Skill Breakdown Cards
    renderSkillBreakdown(analysis);

    // Render Architect Roadmap Sync
    renderArchitectAlignment(analysis, currentCareer);

    // Render Dynamic Connected CTAs
    renderConnectedCTAs(analysis);

    // Render AI Advice Box
    renderAIAdviceBox(analysis, store);
  }

  function renderCircularGauge(score, tier, tierClass, tierDesc) {
    const meterVal = document.getElementById("sgGaugeScore");
    const meterRing = document.getElementById("sgGaugeRing");
    const meterTier = document.getElementById("sgGaugeTier");
    const meterDesc = document.getElementById("sgGaugeDesc");

    if (meterVal) meterVal.textContent = `${score}%`;

    if (meterRing) {
      const radius = 54;
      const circumference = 2 * Math.PI * radius;
      const offset = circumference - (circumference * score) / 100;
      meterRing.style.strokeDasharray = `${circumference}`;
      setTimeout(() => {
        meterRing.style.strokeDashoffset = `${offset}`;
      }, 100);

      // Stroke color based on score
      if (score >= 80) meterRing.style.stroke = "#10B981";
      else if (score >= 60) meterRing.style.stroke = "#3B82F6";
      else if (score >= 40) meterRing.style.stroke = "#F59E0B";
      else meterRing.style.stroke = "#EC4899";
    }

    if (meterTier) {
      meterTier.textContent = tier;
      meterTier.className = `sg-tier-badge ${tierClass}`;
    }

    if (meterDesc) meterDesc.textContent = tierDesc;
  }

  function renderSkillBreakdown(analysis) {
    const strongWrap = document.getElementById("sgStrongSkills");
    const improveWrap = document.getElementById("sgImproveSkills");
    const gapsWrap = document.getElementById("sgCriticalGaps");
    const listWrap = document.getElementById("sgAllSkillsList");

    if (strongWrap) {
      strongWrap.innerHTML = analysis.strongSkills.length
        ? analysis.strongSkills.map(s => renderSkillChip(s, "strong")).join("")
        : `<div class="sg-empty-state">No skills above required benchmark yet.</div>`;
    }

    if (improveWrap) {
      improveWrap.innerHTML = analysis.improveSkills.length
        ? analysis.improveSkills.map(s => renderSkillChip(s, "improve")).join("")
        : `<div class="sg-empty-state">No developing skills. Great job!</div>`;
    }

    if (gapsWrap) {
      gapsWrap.innerHTML = analysis.criticalGaps.length
        ? analysis.criticalGaps.map(s => renderSkillChip(s, "critical")).join("")
        : `<div class="sg-empty-state">🎉 Zero critical gaps detected!</div>`;
    }

    if (listWrap) {
      listWrap.innerHTML = analysis.skills.map(s => renderDetailedSkillRow(s)).join("");
    }
  }

  function renderSkillChip(s, type) {
    const icon = type === "strong" ? "✅" : type === "critical" ? "🚨" : "⚡";
    const bgClass = type === "strong" ? "sg-chip-strong" : type === "critical" ? "sg-chip-critical" : "sg-chip-improve";
    return `
      <div class="sg-skill-chip ${bgClass}">
        <span class="sg-sc-icon">${icon}</span>
        <div class="sg-sc-info">
          <div class="sg-sc-name">${s.name} ${s.isVerified ? '<span title="Verified Skill">✓</span>' : ''}</div>
          <div class="sg-sc-sub">Current: <strong>${s.current}%</strong> | Req: <strong>${s.required}%</strong></div>
        </div>
      </div>`;
  }

  function renderDetailedSkillRow(s) {
    const prioColor = s.priority === "HIGH" ? "#FF5C5C" : s.priority === "MED" ? "#F5C842" : "#20C9A6";
    const statusTag = s.status === "strong" ? `<span class="sg-tag green">STRONG</span>` : s.status === "critical" ? `<span class="sg-tag red">CRITICAL GAP</span>` : `<span class="sg-tag yellow">IMPROVE</span>`;

    return `
      <div class="sg-skill-row">
        <div class="sg-sr-left">
          <div class="sg-sr-name">
            ${s.name}
            ${statusTag}
            <span class="sg-prio-badge" style="color:${prioColor};border-color:${prioColor}44;background:${prioColor}15">${s.priority} PRIORITY</span>
          </div>
          <div class="sg-sr-bars">
            <div class="sg-bar-line">
              <span class="sg-bl-label">Current</span>
              <div class="sg-bar-bg"><div class="sg-bar-fill current" style="width:${s.current}%"></div></div>
              <span class="sg-bl-val">${s.current}%</span>
            </div>
            <div class="sg-bar-line">
              <span class="sg-bl-label">Required</span>
              <div class="sg-bar-bg"><div class="sg-bar-fill target" style="width:${s.required}%"></div></div>
              <span class="sg-bl-val">${s.required}%</span>
            </div>
          </div>
        </div>
        <div class="sg-sr-right">
          <div class="sg-gap-num">${s.gap > 0 ? `-${s.gap}%` : 'MATCHED'}</div>
          <button class="sg-btn-edit-skill" onclick="sgOpenEditSkillModal('${s.name}', ${s.current})">✏️ Edit</button>
        </div>
      </div>`;
  }

  function renderArchitectAlignment(analysis, careerName) {
    const alignWrap = document.getElementById("sgArchitectAlignment");
    const nextStepsWrap = document.getElementById("sgNextStepsList");
    if (!alignWrap) return;

    // Check if user has generated roadmap step info or fallback to standard steps
    const samplePhases = [
      { name: "Basics & Fundamentals", requiredSkill: analysis.skills[0]?.name || "Core Basics" },
      { name: "Advanced Domain Concepts", requiredSkill: analysis.skills[1]?.name || "Domain Logic" },
      { name: "Practical Tools & Frameworks", requiredSkill: analysis.skills[2]?.name || "Tools" },
      { name: "Portfolio & Real-World Gigs", requiredSkill: "Real-world Projects" }
    ];

    alignWrap.innerHTML = samplePhases.map((phase) => {
      const matchingSkill = analysis.skills.find(s => s.name.toLowerCase().includes(phase.requiredSkill.toLowerCase())) || { current: 30, required: 80, status: "improve" };
      let badgeHtml = `<span class="sg-step-tag yellow">⚡ REVISE</span>`;
      let descText = `Focus needed on ${phase.requiredSkill}. Current: ${matchingSkill.current}%.`;

      if (matchingSkill.status === "strong") {
        badgeHtml = `<span class="sg-step-tag green">✓ STRONG (SKIP/FAST-TRACK)</span>`;
        descText = `You already meet the requirement (${matchingSkill.current}% vs ${matchingSkill.required}%). Move faster here!`;
      } else if (matchingSkill.status === "critical") {
        badgeHtml = `<span class="sg-step-tag red">🔥 CRITICAL GAP</span>`;
        descText = `High priority gap! You need to boost ${phase.requiredSkill} before applying for roles.`;
      }

      return `
        <div class="sg-align-card">
          <div class="sg-ac-header">
            <span class="sg-ac-title">🗺️ ${phase.name}</span>
            ${badgeHtml}
          </div>
          <p class="sg-ac-desc">${descText}</p>
        </div>`;
    }).join("");

    if (nextStepsWrap) {
      const topGap = analysis.criticalGaps[0] || analysis.improveSkills[0] || { name: "Advanced Projects" };
      const secondGap = analysis.criticalGaps[1] || analysis.improveSkills[1] || { name: "System Design" };

      nextStepsWrap.innerHTML = `
        <li class="sg-ns-item">1. Master foundational topics in <strong>${topGap.name}</strong> (Target: ${topGap.required}%).</li>
        <li class="sg-ns-item">2. Practice MCQ & Fire Battles in <strong>Agni Priksha</strong> for ${topGap.name}.</li>
        <li class="sg-ns-item">3. Bridge <strong>${secondGap.name}</strong> knowledge using One-Shot video cheatsheets.</li>
        <li class="sg-ns-item">4. Build 1 portfolio project demonstrating real-world execution.</li>
        <li class="sg-ns-item">5. Retake Agni Priksha assessment to update readiness to <strong>80%+</strong>.</li>`;
    }
  }

  function renderConnectedCTAs(analysis) {
    const ctaGrid = document.getElementById("sgConnectedCTAs");
    if (!ctaGrid) return;

    const topGap = analysis.criticalGaps[0] || analysis.improveSkills[0] || { name: "Coding" };
    const strongSkill = analysis.strongSkills[0] || { name: "Python" };

    ctaGrid.innerHTML = `
      <a href="#arena" class="sg-cta-card orange" onclick="apStartQuiz('${topGap.name.includes("Python") ? "Coding" : topGap.name.includes("Design") ? "Design" : "Coding"}')">
        <div class="sg-cta-icon">🔥</div>
        <div class="sg-cta-title">Agni Priksha</div>
        <p class="sg-cta-desc">Test ${topGap.name} under pressure & verify your score.</p>
        <span class="sg-cta-link">Take Quiz ⚡</span>
      </a>

      <a href="#junction" class="sg-cta-card purple">
        <div class="sg-cta-icon">📹</div>
        <div class="sg-cta-title">One-Shot Junction</div>
        <p class="sg-cta-desc">Watch curated 1-shot crash courses for ${topGap.name}.</p>
        <span class="sg-cta-link">Watch Lessons 🎬</span>
      </a>

      <a href="#skillswap" class="sg-cta-card cyan">
        <div class="sg-cta-icon">⚡</div>
        <div class="sg-cta-title">SkillSwap Mentors</div>
        <p class="sg-cta-desc">Connect with peer mentors who can teach ${topGap.name}.</p>
        <span class="sg-cta-link">Find Peer 🤝</span>
      </a>

      <a href="#gighub" class="sg-cta-card green">
        <div class="sg-cta-icon">🌟</div>
        <div class="sg-cta-title">Gig Hub Matching</div>
        <p class="sg-cta-desc">Apply for student gigs matching your ${strongSkill.name} proficiency.</p>
        <span class="sg-cta-link">Explore Gigs 💰</span>
      </a>`;
  }

  async function renderAIAdviceBox(analysis, store) {
    const box = document.getElementById("sgAIAdviceContent");
    if (!box) return;

    box.innerHTML = `<div class="sg-ai-loading">⚡ Generating personalized career AI analysis...</div>`;
    const text = await generateAIAdvice(analysis, store);
    box.innerHTML = `<div class="sg-ai-text">${text}</div>`;
  }

  /* ── EVENT HANDLERS & MODAL ── */
  function bindEvents() {
    const selectEl = document.getElementById("sgCareerSelect");
    const customInp = document.getElementById("sgCustomCareerInput");

    if (selectEl) {
      selectEl.addEventListener("change", (e) => {
        const val = e.target.value;
        const store = getStore();
        if (val === "Custom") {
          if (customInp) customInp.style.display = "inline-block";
        } else {
          if (customInp) customInp.style.display = "none";
          store.targetCareer = val;
          store.customCareerName = "";
          saveStore(store);
          renderReadinessEngine();
        }
      });
    }

    if (customInp) {
      customInp.addEventListener("blur", () => {
        const val = customInp.value.trim();
        if (val) {
          const store = getStore();
          store.targetCareer = "Custom";
          store.customCareerName = val;
          saveStore(store);
          renderReadinessEngine();
        }
      });
      customInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") customInp.blur();
      });
    }

    // Modal Add/Edit Skill
    const addBtn = document.getElementById("sgBtnAddSkill");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        sgOpenEditSkillModal("", 50);
      });
    }

    // Listen to Agni Pariksha quiz completions
    document.addEventListener("genz:quiz-completed", (e) => {
      const { skill, scorePct } = e.detail || {};
      if (skill) {
        const store = getStore();
        const existing = store.userSkills[skill] || 50;
        // Boost proficiency based on quiz score
        store.userSkills[skill] = Math.max(existing, Math.round(scorePct));
        if (scorePct >= 70 && !store.verifiedSkills.includes(skill)) {
          store.verifiedSkills.push(skill);
        }
        store.completedQuizzes.push({ name: `${skill} Quiz`, score: scorePct, skill, date: new Date().toISOString() });
        saveStore(store);
        renderReadinessEngine();
      }
    });

    // Listen to Architect roadmap generation
    document.addEventListener("genz:roadmap-generated", (e) => {
      const { career } = e.detail || {};
      if (career) {
        const store = getStore();
        if (CAREER_BENCHMARKS[career]) {
          store.targetCareer = career;
          store.customCareerName = "";
        } else {
          store.targetCareer = "Custom";
          store.customCareerName = career;
        }
        saveStore(store);
        renderReadinessEngine();
      }
    });

    // Re-render when skill store is updated anywhere
    document.addEventListener("genz:skill-updated", () => {
      renderReadinessEngine();
    });
  }

  /* ── GLOBAL MODAL CONTROLS ── */
  window.sgOpenEditSkillModal = function (skillName, currentVal) {
    let modal = document.getElementById("sgEditModal");
    if (!modal) return;
    document.getElementById("sgModalSkillName").value = skillName;
    document.getElementById("sgModalSkillRange").value = currentVal || 50;
    document.getElementById("sgModalRangeVal").textContent = `${currentVal || 50}%`;
    modal.style.display = "flex";
  };

  window.sgCloseModal = function () {
    const modal = document.getElementById("sgEditModal");
    if (modal) modal.style.display = "none";
  };

  window.sgSaveSkillFromModal = function () {
    const name = (document.getElementById("sgModalSkillName").value || "").trim();
    const level = parseInt(document.getElementById("sgModalSkillRange").value) || 50;
    if (!name) {
      alert("Please enter a skill name");
      return;
    }

    const store = getStore();
    store.userSkills[name] = level;
    saveStore(store);
    sgCloseModal();
    renderReadinessEngine();
  };

  /* ── PUBLIC EXPORTS & INIT ── */
  window.SkillGapEngine = {
    getStore,
    saveStore,
    calculateReadiness,
    renderReadinessEngine,
    CAREER_BENCHMARKS
  };

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderReadinessEngine();
  });
})();
