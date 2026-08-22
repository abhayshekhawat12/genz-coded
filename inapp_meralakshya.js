/* ============================================================
   INAPP_MERALAKSHYA.JS — Personalized Roadmap Engine
   GenZ Coded Super App Module (Mera Lakshya 🎯)
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "genz_meralakshya_store_v1";

  const DEFAULT_LAKSHYA_DATA = {
    hasCreated: true, // Default active setup for seamless experience
    goal: "Software Engineer",
    overallProgressPct: 72,
    currentLevelTitle: "Frontend Intermediate",
    dailyTime: "2 hours",
    targetTimeline: "6 months",
    knownSkills: [
      { name: "HTML / CSS", level: "Advanced", status: "completed" },
      { name: "JavaScript", level: "Intermediate", status: "completed" }
    ],
    currentlyLearning: "React & API Integration",
    missingSkills: ["Git & GitHub", "Node.js & Express", "Data Structures & Algorithms", "System Design"],
    strugglesText: "I understand JS basics but want hands-on React project practice.",
    currentStepIndex: 1,
    phases: [
      {
        num: 1,
        title: "Web Core Fundamentals",
        status: "completed",
        skills: ["HTML5 / CSS3", "JavaScript ES6+"],
        badgeText: "✅ Completed"
      },
      {
        num: 2,
        title: "React & API Integration",
        status: "current",
        skills: ["React Components", "Props & State", "Hooks", "REST APIs"],
        badgeText: "🔵 CURRENT STEP",
        duration: "2 weeks",
        whyNeeded: "You already know JavaScript, so React is your next logical step for your Software Engineer goal.",
        resources: [
          { type: "video", title: "React JS One-Shot Video (Full Course)", desc: "Complete React tutorial by Apna College on One-Shot Junction", url: "#junction", icon: "📺" },
          { type: "docs", title: "Official React Documentation", desc: "Interactive docs with quick examples", url: "https://react.dev", icon: "📖" },
          { type: "practice", title: "React Component Challenges", desc: "10 interactive React UI exercises", url: "#arena", icon: "📝" },
          { type: "project", title: "Build a Student Super-App Component", desc: "Real-world portfolio project", url: "#progress", icon: "💻" }
        ],
        flowState: "Learn" // Learn -> Practice -> Build -> Test -> Complete
      },
      {
        num: 3,
        title: "Version Control (Git & GitHub)",
        status: "upcoming",
        skills: ["Git CLI", "GitHub Repos", "Branching & PRs"],
        badgeText: "⚪ UPCOMING",
        duration: "1 week"
      },
      {
        num: 4,
        title: "Backend REST APIs (Node.js & Express)",
        status: "upcoming",
        skills: ["Node.js Runtime", "Express Server", "MongoDB & SQL"],
        badgeText: "⚪ UPCOMING",
        duration: "3 weeks"
      },
      {
        num: 5,
        title: "Data Structures & Algorithms (DSA)",
        status: "upcoming",
        skills: ["Arrays & Strings", "Linked Lists", "Trees & Graphs", "LeetCode Practice"],
        badgeText: "⚪ UPCOMING",
        duration: "4 weeks"
      },
      {
        num: 6,
        title: "Real-world Portfolio Projects",
        status: "upcoming",
        skills: ["Full Stack App", "Deployment on Vercel", "Clean Code"],
        badgeText: "🏆 PROJECT PHASE",
        duration: "3 weeks"
      },
      {
        num: 7,
        title: "Internship & Job Ready",
        status: "upcoming",
        skills: ["Resume Building", "Mock Interviews", "Opportunity Finder"],
        badgeText: "💼 CAREER READY",
        duration: "1 week"
      }
    ]
  };

  let lakshyaState = null;
  let wizardStep = 1;
  let wizardFormData = {
    goal: "",
    knownSkills: [],
    currentlyLearning: "",
    missingSkills: [],
    struggles: "",
    dailyTime: "1 hour",
    targetTimeline: "6 months"
  };

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        lakshyaState = JSON.parse(saved);
      } else {
        lakshyaState = JSON.parse(JSON.stringify(DEFAULT_LAKSHYA_DATA));
        saveState();
      }
    } catch (e) {
      console.warn("Failed to load Mera Lakshya state, using fallback", e);
      lakshyaState = JSON.parse(JSON.stringify(DEFAULT_LAKSHYA_DATA));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lakshyaState));
    } catch (e) {
      console.error("Failed to save Mera Lakshya state", e);
    }
  }

  // Update entry button inside The Architect header
  function updateEntryButton() {
    const btn = document.getElementById("mlEntryBtn");
    const badge = document.getElementById("mlEntryBadge");
    if (!btn || !lakshyaState) return;

    if (lakshyaState.hasCreated) {
      btn.innerHTML = `
        <span class="ml-entry-icon">🎯</span>
        <span class="ml-entry-text">Mera Lakshya</span>
        <span class="ml-entry-badge green">${lakshyaState.overallProgressPct}%</span>
      `;
      btn.title = `🎯 Mera Lakshya — ${lakshyaState.overallProgressPct}% Complete (Continue Roadmap)`;
    } else {
      btn.innerHTML = `
        <span class="ml-entry-icon">🎯</span>
        <span class="ml-entry-text">Mera Lakshya</span>
        <span class="ml-entry-badge">Create</span>
      `;
      btn.title = "🎯 Mera Lakshya — Create your personalized roadmap";
    }
  }

  // Open Wizard or Roadmap View
  window.mlOpenWizardOrRoadmap = function () {
    if (!lakshyaState) loadState();
    if (lakshyaState.hasCreated) {
      mlOpenRoadmapModal();
    } else {
      mlOpenIntroScreen();
    }
  };

  // Open Intro Screen Modal
  window.mlOpenIntroScreen = function () {
    const modal = document.getElementById("mlWizardModal");
    const content = document.getElementById("mlWizardContent");
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="ml-intro-card">
        <button class="ml-modal-close" onclick="mlCloseWizardModal()">✕</button>
        <div class="ml-intro-icon">🎯</div>
        <h2>Mera Lakshya</h2>
        <div class="ml-intro-sub">"Your journey. Your current level. Your roadmap."</div>
        <p class="ml-intro-desc">
          Tell us what you already know, what you're learning, what you don't know yet and where you want to go.
          We'll create a roadmap made specifically for you.
        </p>
        <button class="ml-btn-primary" onclick="mlStartOnboardingWizard()">Build My Roadmap →</button>
      </div>
    `;
    modal.style.display = "flex";
  };

  // Start 5-Step Onboarding Wizard
  window.mlStartOnboardingWizard = function () {
    wizardStep = 1;
    renderWizardStep();
  };

  function renderWizardStep() {
    const content = document.getElementById("mlWizardContent");
    if (!content) return;

    if (wizardStep === 1) {
      content.innerHTML = `
        <div class="ml-wizard-card">
          <div class="ml-wizard-head">
            <span class="ml-step-badge">STEP 1 OF 5</span>
            <button class="ml-modal-close" onclick="mlCloseWizardModal()">✕</button>
          </div>
          <h3>🎯 What do you want to achieve?</h3>
          <p class="ml-wizard-sub">Select your target career goal or type a custom ambition.</p>
          
          <div class="ml-chip-grid">
            <button class="ml-chip ${wizardFormData.goal === 'Software Engineer' ? 'active' : ''}" onclick="mlSelectGoal('Software Engineer', this)">💻 Software Engineer</button>
            <button class="ml-chip ${wizardFormData.goal === 'Data Scientist' ? 'active' : ''}" onclick="mlSelectGoal('Data Scientist', this)">📊 Data Scientist</button>
            <button class="ml-chip ${wizardFormData.goal === 'UI/UX Designer' ? 'active' : ''}" onclick="mlSelectGoal('UI/UX Designer', this)">🎨 UI/UX Designer</button>
            <button class="ml-chip ${wizardFormData.goal === 'AI/ML Engineer' ? 'active' : ''}" onclick="mlSelectGoal('AI/ML Engineer', this)">🤖 AI/ML Engineer</button>
            <button class="ml-chip ${wizardFormData.goal === 'Government Job' ? 'active' : ''}" onclick="mlSelectGoal('Government Job', this)">🏛️ Government Job</button>
            <button class="ml-chip ${wizardFormData.goal === 'Entrepreneur' ? 'active' : ''}" onclick="mlSelectGoal('Entrepreneur', this)">🚀 Entrepreneur</button>
          </div>

          <div class="ml-form-fg">
            <label>Or Enter Custom Goal</label>
            <input type="text" id="mlCustomGoalInput" class="ml-input" placeholder="e.g. Full-Stack Web Developer..." value="${wizardFormData.goal}" oninput="wizardFormData.goal = this.value;" />
          </div>

          <div class="ml-wizard-footer">
            <div></div>
            <button class="ml-btn-next" onclick="mlNextStep(2)">Next Step →</button>
          </div>
        </div>
      `;
    } else if (wizardStep === 2) {
      const skills = ["HTML", "CSS", "JavaScript", "Python", "Java", "React", "SQL", "DSA", "Git", "Machine Learning"];
      content.innerHTML = `
        <div class="ml-wizard-card">
          <div class="ml-wizard-head">
            <span class="ml-step-badge">STEP 2 OF 5</span>
            <button class="ml-modal-close" onclick="mlCloseWizardModal()">✕</button>
          </div>
          <h3>🧠 What do you already know?</h3>
          <p class="ml-wizard-sub">Select skills you have already studied. We'll skip teaching basics you already master!</p>
          
          <div class="ml-chip-grid">
            ${skills.map(sk => `
              <button class="ml-chip ${wizardFormData.knownSkills.some(s => s.name === sk) ? 'active' : ''}" onclick="mlToggleKnownSkill('${sk}', this)">${sk}</button>
            `).join('')}
          </div>

          <div class="ml-wizard-footer">
            <button class="ml-btn-back" onclick="mlNextStep(1)">← Back</button>
            <button class="ml-btn-next" onclick="mlNextStep(3)">Next Step →</button>
          </div>
        </div>
      `;
    } else if (wizardStep === 3) {
      content.innerHTML = `
        <div class="ml-wizard-card">
          <div class="ml-wizard-head">
            <span class="ml-step-badge">STEP 3 OF 5</span>
            <button class="ml-modal-close" onclick="mlCloseWizardModal()">✕</button>
          </div>
          <h3>📚 What are you currently learning?</h3>
          <p class="ml-wizard-sub">What topics, courses, or projects are you working on right now?</p>
          
          <div class="ml-form-fg">
            <label>Current Learning Activity</label>
            <textarea id="mlCurrentLearningInput" class="ml-textarea" placeholder="e.g. I am currently learning React and building a small portfolio website...">${wizardFormData.currentlyLearning}</textarea>
          </div>

          <div class="ml-wizard-footer">
            <button class="ml-btn-back" onclick="mlNextStep(2)">← Back</button>
            <button class="ml-btn-next" onclick="mlNextStep(4)">Next Step →</button>
          </div>
        </div>
      `;
    } else if (wizardStep === 4) {
      const missingOptions = ["Data Structures & Algorithms (DSA)", "React & Frontend Architecture", "Node.js & Backend APIs", "SQL & Databases", "Git & GitHub", "Machine Learning", "System Design", "Communication & Interview Prep"];
      content.innerHTML = `
        <div class="ml-wizard-card">
          <div class="ml-wizard-head">
            <span class="ml-step-badge">STEP 4 OF 5</span>
            <button class="ml-modal-close" onclick="mlCloseWizardModal()">✕</button>
          </div>
          <h3>❌ What don't you know or struggle with?</h3>
          <p class="ml-wizard-sub">Select skills you feel you need to learn or improve.</p>
          
          <div class="ml-checkbox-list">
            ${missingOptions.map(opt => `
              <label class="ml-checkbox-item">
                <input type="checkbox" ${wizardFormData.missingSkills.includes(opt) ? 'checked' : ''} onchange="mlToggleMissingSkill('${opt}', this.checked)" />
                <span>${opt}</span>
              </label>
            `).join('')}
          </div>

          <div class="ml-form-fg" style="margin-top:14px;">
            <label>Anything specific you're struggling with?</label>
            <input type="text" id="mlStrugglesInput" class="ml-input" placeholder="e.g. I understand JS but struggle to build real projects..." value="${wizardFormData.struggles}" oninput="wizardFormData.struggles = this.value;" />
          </div>

          <div class="ml-wizard-footer">
            <button class="ml-btn-back" onclick="mlNextStep(3)">← Back</button>
            <button class="ml-btn-next" onclick="mlNextStep(5)">Next Step →</button>
          </div>
        </div>
      `;
    } else if (wizardStep === 5) {
      content.innerHTML = `
        <div class="ml-wizard-card">
          <div class="ml-wizard-head">
            <span class="ml-step-badge">STEP 5 OF 5</span>
            <button class="ml-modal-close" onclick="mlCloseWizardModal()">✕</button>
          </div>
          <h3>⏰ Time Commitment & Target Timeline</h3>
          <p class="ml-wizard-sub">How much time can you dedicate daily, and what is your goal target?</p>
          
          <div class="ml-form-fg">
            <label>Daily Time Available</label>
            <select id="mlTimeSelect" class="ml-select" onchange="wizardFormData.dailyTime = this.value;">
              <option value="30 mins" ${wizardFormData.dailyTime === '30 mins' ? 'selected' : ''}>⚡ 30 minutes / day</option>
              <option value="1 hour" ${wizardFormData.dailyTime === '1 hour' ? 'selected' : ''}>🔥 1 hour / day</option>
              <option value="2 hours" ${wizardFormData.dailyTime === '2 hours' ? 'selected' : ''}>🚀 2 hours / day</option>
              <option value="3+ hours" ${wizardFormData.dailyTime === '3+ hours' ? 'selected' : ''}>🌟 3+ hours / day (Intensive)</option>
            </select>
          </div>

          <div class="ml-form-fg">
            <label>Target Timeline</label>
            <select id="mlTimelineSelect" class="ml-select" onchange="wizardFormData.targetTimeline = this.value;">
              <option value="3 months">🗓️ 3 Months (Sprint)</option>
              <option value="6 months" selected>🗓️ 6 Months (Standard)</option>
              <option value="1 year">🗓️ 1 Year (Comprehensive)</option>
            </select>
          </div>

          <div class="ml-wizard-footer">
            <button class="ml-btn-back" onclick="mlNextStep(4)">← Back</button>
            <button class="ml-btn-primary" onclick="mlGeneratePersonalizedRoadmap()">🚀 Generate My Lakshya Roadmap</button>
          </div>
        </div>
      `;
    }
  }

  window.mlSelectGoal = function (goalName, btnEl) {
    wizardFormData.goal = goalName;
    const customInp = document.getElementById("mlCustomGoalInput");
    if (customInp) customInp.value = goalName;
    document.querySelectorAll(".ml-chip").forEach(c => c.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
  };

  window.mlToggleKnownSkill = function (skillName, btnEl) {
    const idx = wizardFormData.knownSkills.findIndex(s => s.name === skillName);
    if (idx > -1) {
      wizardFormData.knownSkills.splice(idx, 1);
      btnEl.classList.remove("active");
    } else {
      wizardFormData.knownSkills.push({ name: skillName, level: "Intermediate", status: "completed" });
      btnEl.classList.add("active");
    }
  };

  window.mlToggleMissingSkill = function (skillName, checked) {
    const idx = wizardFormData.missingSkills.indexOf(skillName);
    if (checked && idx === -1) {
      wizardFormData.missingSkills.push(skillName);
    } else if (!checked && idx > -1) {
      wizardFormData.missingSkills.splice(idx, 1);
    }
  };

  window.mlNextStep = function (stepNum) {
    wizardStep = stepNum;
    renderWizardStep();
  };

  // Generate Personalized Roadmap from Onboarding Input
  window.mlGeneratePersonalizedRoadmap = function () {
    if (!wizardFormData.goal) wizardFormData.goal = "Software Engineer";

    const learningInput = document.getElementById("mlCurrentLearningInput");
    if (learningInput) wizardFormData.currentlyLearning = learningInput.value;

    const strugglesInput = document.getElementById("mlStrugglesInput");
    if (strugglesInput) wizardFormData.struggles = strugglesInput.value;

    lakshyaState.hasCreated = true;
    lakshyaState.goal = wizardFormData.goal;
    lakshyaState.currentlyLearning = wizardFormData.currentlyLearning || "React & API Integration";
    lakshyaState.dailyTime = wizardFormData.dailyTime;
    lakshyaState.targetTimeline = wizardFormData.targetTimeline;

    // Calculate initial progress based on known skills vs total phases
    const totalPhases = lakshyaState.phases.length;
    const completedCount = lakshyaState.knownSkills.length > 0 ? Math.min(2, lakshyaState.knownSkills.length) : 1;
    lakshyaState.overallProgressPct = Math.round((completedCount / totalPhases) * 100);

    saveState();
    updateEntryButton();
    mlCloseWizardModal();
    mlOpenRoadmapModal();

    if (window.showToast) window.showToast("🎯 Mera Lakshya Roadmap Generated!");
  };

  // Open Personalized Roadmap Dashboard Modal
  window.mlOpenRoadmapModal = function () {
    const modal = document.getElementById("mlRoadmapModal");
    const content = document.getElementById("mlRoadmapContent");
    if (!modal || !content || !lakshyaState) return;

    const currentPhase = lakshyaState.phases.find(p => p.status === "current") || lakshyaState.phases[1];

    content.innerHTML = `
      <div class="ml-rm-header-bar">
        <div>
          <span class="ml-rm-tag">🎯 MERA LAKSHYA PERSONALIZED ROADMAP</span>
          <h2>Goal: <span class="gradient-text">${lakshyaState.goal}</span></h2>
          <p>Personalized from your current level (${lakshyaState.currentLevelTitle}) · ${lakshyaState.dailyTime}/day</p>
        </div>
        <div class="ml-rm-head-right">
          <div class="ml-rm-prog-pill">
            <span>Overall Progress</span>
            <strong>${lakshyaState.overallProgressPct}%</strong>
          </div>
          <button class="ml-modal-close" onclick="mlCloseRoadmapModal()">✕</button>
        </div>
      </div>

      <!-- HIGHLIGHTED CURRENT STEP -->
      <div class="ml-current-step-card">
        <div class="ml-cs-tag">🔵 YOUR CURRENT STEP</div>
        <h3>${currentPhase.title}</h3>
        <div class="ml-cs-duration">⏱ Duration: ${currentPhase.duration || '2 weeks'}</div>
        <p class="ml-cs-why"><strong>Why you need it:</strong> "${currentPhase.whyNeeded || 'Logical next step to unlock internship readiness.'}"</p>
        
        <div class="ml-cs-skills-list">
          ${currentPhase.skills ? currentPhase.skills.map(sk => `<span class="ml-cs-skill-badge">⚡ ${sk}</span>`).join('') : ''}
        </div>

        <div class="ml-cs-resources-section">
          <h4>Curated Learning Sources (Matched to your level)</h4>
          <div class="ml-cs-res-grid">
            ${currentPhase.resources ? currentPhase.resources.map(res => `
              <div class="ml-cs-res-card">
                <div class="ml-cs-res-icon">${res.icon}</div>
                <div class="ml-cs-res-info">
                  <div class="ml-cs-res-title">${res.title}</div>
                  <div class="ml-cs-res-desc">${res.desc}</div>
                </div>
                <a href="${res.url}" class="ml-cs-res-btn">View →</a>
              </div>
            `).join('') : ''}
          </div>
        </div>

        <div class="ml-cs-flow-bar">
          <span class="ml-flow-step active">1. Learn 📚</span>
          <span class="ml-flow-arrow">→</span>
          <span class="ml-flow-step">2. Practice 📝</span>
          <span class="ml-flow-arrow">→</span>
          <span class="ml-flow-step">3. Build 💻</span>
          <span class="ml-flow-arrow">→</span>
          <button class="ml-btn-agni-test" onclick="mlTriggerAgniTest('${currentPhase.title}')">🔥 4. Test (Agni Priksha)</button>
        </div>
      </div>

      <!-- ROADMAP PHASES LIST -->
      <div class="ml-phases-list-section">
        <h3>🗺️ Your Step-by-Step Milestones</h3>
        <div class="ml-phases-timeline">
          ${lakshyaState.phases.map(phase => `
            <div class="ml-phase-card ${phase.status}">
              <div class="ml-phase-num">${phase.num}</div>
              <div class="ml-phase-content">
                <div class="ml-phase-head">
                  <span class="ml-phase-title">${phase.title}</span>
                  <span class="ml-phase-badge ${phase.status}">${phase.badgeText}</span>
                </div>
                <div class="ml-phase-skills">
                  ${phase.skills ? phase.skills.map(s => `<span>${s}</span>`).join(' · ') : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    modal.style.display = "flex";
  };

  window.mlCloseWizardModal = function () {
    const modal = document.getElementById("mlWizardModal");
    if (modal) modal.style.display = "none";
  };

  window.mlCloseRoadmapModal = function () {
    const modal = document.getElementById("mlRoadmapModal");
    if (modal) modal.style.display = "none";
  };

  // Trigger Agni Priksha test for Mera Lakshya current step
  window.mlTriggerAgniTest = function (stepTitle) {
    mlCloseRoadmapModal();
    const arena = document.getElementById("arena");
    if (arena) {
      arena.scrollIntoView({ behavior: "smooth" });
      if (window.showToast) window.showToast(`🔥 Launching Agni Priksha Test for ${stepTitle}!`);
    }
  };

  // Focus Mera Lakshya for specific skill from Opportunity Finder bridge
  window.mlOpenForSkill = function (skillName) {
    if (!lakshyaState) loadState();
    mlOpenRoadmapModal();
    if (window.showToast) window.showToast(`🎯 Mera Lakshya focused on skill: ${skillName}`);
  };

  // Public API
  window.GenZMeraLakshya = {
    refresh: function () {
      loadState();
      updateEntryButton();
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    loadState();
    updateEntryButton();
  });

})();
