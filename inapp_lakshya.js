/* ============================================================
   INAPP_LAKSHYA.JS — Lakshya: Real Personalized Career Roadmap Engine
   GenZ Coded Super App Module
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "genz_lakshya_store_v1";

  /* ── DEFAULT STATE (EMPTY FOR PRODUCTION UNTIL USER FILLS FORM) ── */
  function getDefaultStore() {
    return {
      formData: null, // { name, edu, branch, skills: [], interests: [], targetRole, targetCompany, timePerDay, deadline }
      generatedRoadmap: null,
      completedTaskIds: [],
      createdAt: null,
      lastUpdated: null
    };
  }

  function getStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultStore();
      return { ...getDefaultStore(), ...JSON.parse(raw) };
    } catch {
      return getDefaultStore();
    }
  }

  function saveStore(data) {
    data.lastUpdated = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  /* ── DYNAMIC AI / INTELLIGENT ROADMAP GENERATOR ── */
  async function generateRoadmapFromProfile(profile) {
    const key = localStorage.getItem("genz_gemini_key");

    if (key) {
      try {
        const aiResult = await fetchAIRoadmap(profile, key);
        if (aiResult) return aiResult;
      } catch (err) {
        console.warn("[Lakshya AI Fallback]", err);
      }
    }

    // Fallback rule-based personalized generator tailored to user's exact inputs
    return buildPersonalizedFallbackRoadmap(profile);
  }

  async function fetchAIRoadmap(profile, key) {
    const prompt = `You are a top career guidance counsellor in India. Generate a REAL, deeply personalized career roadmap for a student with this EXACT profile:
- Name: ${profile.name}
- Current Education/Year: ${profile.edu}
- Branch/Stream: ${profile.branch}
- Current Skills: ${profile.skills.join(", ") || "Beginner"}
- Interests: ${profile.interests.join(", ") || "Tech"}
- Target Career/Role: ${profile.targetRole}
- Target Company/Field: ${profile.targetCompany || "Top Tech Companies / Industry Standard"}
- Available Time: ${profile.timePerDay} hours/day
- Target Deadline: ${profile.deadline || "Flexible (6-12 months)"}

Return ONLY valid JSON (no markdown wrapping, no extra text):
{
  "targetRole": "${profile.targetRole}",
  "summary": "<1-2 sentence summary customized for ${profile.name}>",
  "skillGap": {
    "strong": ["<skill1>", "<skill2>"],
    "improve": ["<skill1>", "<skill2>"],
    "mustLearn": ["<skill1>", "<skill2>", "<skill3>"],
    "optional": ["<skill1>"]
  },
  "stages": [
    {
      "id": "stage_1",
      "title": "<Stage 1 Title>",
      "duration": "<e.g. Weeks 1-4>",
      "prerequisites": "<Prereqs>",
      "focus": "<Main Tech/Tools>",
      "tasks": [
        {"id": "t1_1", "title": "<Task Title>", "desc": "<Detailed task description>", "duration": "<Days/Hours>"},
        {"id": "t1_2", "title": "<Task Title>", "desc": "<Detailed task description>", "duration": "<Days/Hours>"},
        {"id": "t1_3", "title": "<Task Title>", "desc": "<Detailed task description>", "duration": "<Days/Hours>"}
      ],
      "project": {
        "title": "<Project Title>",
        "level": "Beginner",
        "tech": "<Tech Stack>",
        "features": "<Key Features>",
        "learning": "<What student learns>",
        "portfolioValue": "<GitHub/Resume value>"
      },
      "resources": [
        {"name": "<Resource Name>", "type": "Documentation|YouTube|Course", "url": "#"}
      ]
    },
    {
      "id": "stage_2",
      "title": "<Stage 2 Title>",
      "duration": "<e.g. Month 2>",
      "prerequisites": "<Prereqs>",
      "focus": "<Main Tech/Tools>",
      "tasks": [
        {"id": "t2_1", "title": "<Task Title>", "desc": "<Detailed task description>", "duration": "<Days/Hours>"},
        {"id": "t2_2", "title": "<Task Title>", "desc": "<Detailed task description>", "duration": "<Days/Hours>"}
      ],
      "project": {
        "title": "<Project Title>",
        "level": "Intermediate",
        "tech": "<Tech Stack>",
        "features": "<Key Features>",
        "learning": "<What student learns>",
        "portfolioValue": "<GitHub/Resume value>"
      },
      "resources": [
        {"name": "<Resource Name>", "type": "Documentation|YouTube|Course", "url": "#"}
      ]
    },
    {
      "id": "stage_3",
      "title": "<Stage 3 Title>",
      "duration": "<e.g. Months 3-4>",
      "prerequisites": "<Prereqs>",
      "focus": "<Main Tech/Tools>",
      "tasks": [
        {"id": "t3_1", "title": "<Task Title>", "desc": "<Detailed task description>", "duration": "<Days/Hours>"},
        {"id": "t3_2", "title": "<Task Title>", "desc": "<Detailed task description>", "duration": "<Days/Hours>"}
      ],
      "project": {
        "title": "<Capstone Project Title>",
        "level": "Advanced",
        "tech": "<Tech Stack>",
        "features": "<Key Features>",
        "learning": "<What student learns>",
        "portfolioValue": "<GitHub/Resume value>"
      },
      "resources": [
        {"name": "<Resource Name>", "type": "Documentation|YouTube|Course", "url": "#"}
      ]
    }
  ],
  "practiceDSA": [
    {"topic": "<Topic Name>", "desc": "<Why it matters & level>"}
  ],
  "milestones": [
    "Learn Core Fundamentals",
    "Build 2 Portfolio Projects",
    "Optimize GitHub & Resume",
    "Apply for Internships",
    "Crack Technical Interviews"
  ]
}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 3500 }
        })
      }
    );

    const json = await res.json();
    const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return null;

    const cleanMatch = rawText.match(/\{[\s\S]*\}/);
    if (cleanMatch) {
      return JSON.parse(cleanMatch[0]);
    }
    return null;
  }

  function buildPersonalizedFallbackRoadmap(profile) {
    const role = profile.targetRole || "Software Engineer";
    const hours = parseInt(profile.timePerDay) || 2;
    const isFastTrack = hours >= 4;
    const timeMult = isFastTrack ? "1-2 Weeks" : "3-4 Weeks";

    const userSkills = profile.skills.map(s => s.trim());
    const hasPython = userSkills.some(s => /python/i.test(s));
    const hasWeb = userSkills.some(s => /html|css|javascript|react/i.test(s));
    const hasDSA = userSkills.some(s => /dsa|algo|data structure/i.test(s));

    const strongSkills = userSkills.length > 0 ? userSkills : ["General Aptitude"];
    const mustLearn = [];
    
    if (/data scientist|ai|ml/i.test(role)) {
      mustLearn.push("Python Data Science Stack (NumPy, Pandas)", "Statistics & Probability", "Scikit-Learn ML Models", "Deep Learning Fundamentals");
    } else if (/ui\/ux|design/i.test(role)) {
      mustLearn.push("Figma Wireframing & Prototyping", "Design Systems & Typography", "User Research Methods", "Portfolio Case Studies");
    } else if (/cybersecurity|sec/i.test(role)) {
      mustLearn.push("Networking Protocols (TCP/IP)", "Linux Administration", "Ethical Hacking & Penetration Testing", "Security Operations");
    } else {
      mustLearn.push("Data Structures & Algorithms", "Full Stack Development (Node/React)", "SQL Databases & API Design", "System Architecture");
    }

    return {
      targetRole: role,
      summary: `Tailored roadmap for ${profile.name} (${profile.edu}, ${profile.branch}). Adjusted for ${profile.timePerDay} hours/day learning pace.`,
      skillGap: {
        strong: strongSkills,
        improve: ["Real-world System Execution", "Advanced Problem Solving"],
        mustLearn: mustLearn,
        optional: ["Cloud Deployment (AWS/GCP)", "Docker & CI/CD"]
      },
      stages: [
        {
          id: "stage_1",
          title: "Phase 1: Core Fundamentals & Tooling",
          duration: isFastTrack ? "Weeks 1–2" : "Weeks 1–4",
          prerequisites: "Basic Computer Science Knowledge",
          focus: hasPython ? "Advanced Programming & Logic" : "Language Fundamentals & Git",
          tasks: [
            { id: "t1_1", title: "Master Core Programming Concepts", desc: `Practice variables, control loops, and data structures tailored to ${role}.`, duration: "5 Days" },
            { id: "t1_2", title: "Version Control & GitHub Setup", desc: "Learn Git flow, commit habits, repository management, and Markdown documentation.", duration: "3 Days" },
            { id: "t1_3", title: "Setup Local Dev Environment", desc: "Install industry standard IDEs, extensions, linters, and package managers.", duration: "2 Days" }
          ],
          project: {
            title: `${role} Starter Utility App`,
            level: "Beginner",
            tech: hasPython ? "Python & CLI Tools" : "HTML/CSS & JavaScript",
            features: "Clean user input handling, file processing, and structured modular code.",
            learning: "Solidifies core control flows, module separation, and GitHub repo creation.",
            portfolioValue: "High (Demonstrates clean coding conventions early)"
          },
          resources: [
            { name: "Official Language Documentation", type: "Documentation", url: "#" },
            { name: "FreeCodeCamp / W3Schools Interactive Tutorials", type: "YouTube", url: "#" }
          ]
        },
        {
          id: "stage_2",
          title: "Phase 2: Domain Deep-Dive & Intermediate Concepts",
          duration: isFastTrack ? "Weeks 3–4" : "Month 2",
          prerequisites: "Phase 1 Execution & GitHub Repository",
          focus: mustLearn[0] || "Core Technical Stack",
          tasks: [
            { id: "t2_1", title: `Implement ${mustLearn[0] || 'Core Stack'} Techniques`, desc: `Build functional scripts and components using ${mustLearn[0] || 'primary tools'}.`, duration: "7 Days" },
            { id: "t2_2", title: "Database & Data Modeling Basics", desc: "Master SQL queries, schema design, indexes, and CRUD operations.", duration: "6 Days" },
            { id: "t2_3", title: "API Integration & Async Operations", desc: "Learn REST API consumption, JSON parsing, error handling, and state management.", duration: "5 Days" }
          ],
          project: {
            title: `Interactive ${role} Dashboard`,
            level: "Intermediate",
            tech: "JavaScript / Python, SQL, REST APIs",
            features: "Live data fetching, dynamic table filters, state persistence, and responsive UI.",
            learning: "Demonstrates practical data integration, API handling, and UI responsiveness.",
            portfolioValue: "Very High (Essential portfolio piece for internship screening)"
          },
          resources: [
            { name: "MDN Web Docs / Official API References", type: "Documentation", url: "#" },
            { name: "YouTube Deep-Dive Crash Courses", type: "YouTube", url: "#" }
          ]
        },
        {
          id: "stage_3",
          title: "Phase 3: Real-World Capstone & Career Launch",
          duration: isFastTrack ? "Month 2" : "Months 3–4",
          prerequisites: "Phase 2 Intermediate Dashboard Project",
          focus: "Production Deployment, Portfolio & Interview Preparation",
          tasks: [
            { id: "t3_1", title: "Build Full-Stack Capstone Project", desc: "Implement full end-to-end functionality, security checks, and database persistence.", duration: "10 Days" },
            { id: "t3_2", title: "Cloud Deployment & Live Hosting", desc: "Deploy application live on Vercel/Netlify/Render with custom domain & SSL.", duration: "3 Days" },
            { id: "t3_3", title: "Resume & Portfolio Optimization", desc: "Craft ATS-optimized resume, add live demo links, and start applying for roles.", duration: "4 Days" }
          ],
          project: {
            title: `Production-Ready ${role} Capstone System`,
            level: "Advanced",
            tech: "Full Stack Framework, Cloud DB, Auth, Vercel",
            features: "User authentication, database persistence, analytical charts, and mobile support.",
            learning: "Complete end-to-end deployment lifecycle, security best practices, and architecture.",
            portfolioValue: "Maximum (Directly gets you shortlisted by recruiters)"
          },
          resources: [
            { name: "Vercel / Netlify Deployment Guides", type: "Documentation", url: "#" },
            { name: "LeetCode / HackerRank Practice Arena", type: "Course", url: "#" }
          ]
        }
      ],
      practiceDSA: [
        { topic: "Arrays & Strings", desc: "Two pointers, sliding window, prefix sums." },
        { topic: "Hash Maps & Sets", desc: "Frequency counting, lookup optimizations." },
        { topic: "Recursion & Trees", desc: "Binary tree traversals, DFS & BFS logic." },
        { topic: "System Architecture & APIs", desc: "RESTful principles, authentication flows, caching." }
      ],
      milestones: [
        "1. Complete Fundamentals & Git Workflow",
        "2. Build & Deploy Starter Project",
        "3. Master Intermediate Domain Tools & SQL",
        "4. Launch Capstone Project on Vercel",
        "5. Optimize ATS Resume & Start Applying"
      ]
    };
  }

  /* ── RENDER FUNCTIONS ── */
  function renderLakshyaSection() {
    const store = getStore();
    const container = document.getElementById("lakshyaModuleContainer");
    if (!container) return;

    if (!store.generatedRoadmap) {
      renderFormView(container, store.formData);
    } else {
      renderRoadmapView(container, store);
    }
  }

  function renderFormView(container, savedData) {
    const d = savedData || {};
    container.innerHTML = `
      <div class="lak-form-card">
        <div class="lak-form-header">
          <h3>🎯 Design Your Real Personalized Roadmap</h3>
          <p>Fill your current details below. Our AI engine will analyze your background, daily time, and goals to build a realistic step-by-step career path.</p>
        </div>

        <form id="lakshyaForm" onsubmit="lakSubmitForm(event)">
          <div class="lak-form-grid">
            
            <div class="lak-form-group">
              <label>Full Name <span class="req">*</span></label>
              <input type="text" id="lakName" class="lak-inp" placeholder="e.g. Abhay Shekhawat" value="${d.name || ''}" required />
            </div>

            <div class="lak-form-group">
              <label>Current Education / Year <span class="req">*</span></label>
              <select id="lakEdu" class="lak-inp" required>
                <option value="">Select Education Level...</option>
                <option value="1st Year B.Tech / BE" ${d.edu === '1st Year B.Tech / BE' ? 'selected' : ''}>1st Year B.Tech / BE</option>
                <option value="2nd Year B.Tech / BE" ${d.edu === '2nd Year B.Tech / BE' ? 'selected' : ''}>2nd Year B.Tech / BE</option>
                <option value="3rd Year B.Tech / BE" ${d.edu === '3rd Year B.Tech / BE' ? 'selected' : ''}>3rd Year B.Tech / BE</option>
                <option value="4th Year / Final Year" ${d.edu === '4th Year / Final Year' ? 'selected' : ''}>4th Year / Final Year</option>
                <option value="BCA / MCA Student" ${d.edu === 'BCA / MCA Student' ? 'selected' : ''}>BCA / MCA Student</option>
                <option value="B.Sc / M.Sc Student" ${d.edu === 'B.Sc / M.Sc Student' ? 'selected' : ''}>B.Sc / M.Sc Student</option>
                <option value="Class 11 - 12 Student" ${d.edu === 'Class 11 - 12 Student' ? 'selected' : ''}>Class 11 - 12 Student</option>
                <option value="Recent Graduate / Job Seeker" ${d.edu === 'Recent Graduate / Job Seeker' ? 'selected' : ''}>Recent Graduate / Job Seeker</option>
              </select>
            </div>

            <div class="lak-form-group">
              <label>Branch / Stream <span class="req">*</span></label>
              <input type="text" id="lakBranch" class="lak-inp" placeholder="e.g. CSE, IT, ECE, Commerce, Science" value="${d.branch || ''}" required />
            </div>

            <div class="lak-form-group">
              <label>Target Career / Job Role <span class="req">*</span></label>
              <select id="lakTargetRole" class="lak-inp" required>
                <option value="">Select Target Role...</option>
                <option value="Software Engineer" ${d.targetRole === 'Software Engineer' ? 'selected' : ''}>💻 Software Engineer (Full Stack / Backend)</option>
                <option value="Data Scientist" ${d.targetRole === 'Data Scientist' ? 'selected' : ''}>📊 Data Scientist</option>
                <option value="AI / ML Engineer" ${d.targetRole === 'AI / ML Engineer' ? 'selected' : ''}>🤖 AI / ML Engineer</option>
                <option value="Data Analyst" ${d.targetRole === 'Data Analyst' ? 'selected' : ''}>📈 Data Analyst</option>
                <option value="UI / UX Designer" ${d.targetRole === 'UI / UX Designer' ? 'selected' : ''}>🎨 UI / UX Designer</option>
                <option value="Cybersecurity Analyst" ${d.targetRole === 'Cybersecurity Analyst' ? 'selected' : ''}>🛡️ Cybersecurity Analyst</option>
                <option value="Product Manager" ${d.targetRole === 'Product Manager' ? 'selected' : ''}>🎯 Product Manager</option>
                <option value="Doctor (MBBS)" ${d.targetRole === 'Doctor (MBBS)' ? 'selected' : ''}>🩺 Doctor (MBBS)</option>
                <option value="Chartered Accountant (CA)" ${d.targetRole === 'Chartered Accountant (CA)' ? 'selected' : ''}>📊 Chartered Accountant (CA)</option>
                <option value="Game Developer" ${d.targetRole === 'Game Developer' ? 'selected' : ''}>🎮 Game Developer</option>
              </select>
            </div>

            <div class="lak-form-group full">
              <label>Current Skills You Already Know (Comma separated)</label>
              <input type="text" id="lakSkills" class="lak-inp" placeholder="e.g. Python, HTML, C Programming, Basic Math, SQL" value="${(d.skills || []).join(', ')}" />
            </div>

            <div class="lak-form-group full">
              <label>Interests &amp; Specializations (Comma separated)</label>
              <input type="text" id="lakInterests" class="lak-inp" placeholder="e.g. Web Apps, Machine Learning, Cloud, Mobile Apps" value="${(d.interests || []).join(', ')}" />
            </div>

            <div class="lak-form-group">
              <label>Target Companies / Industry (Optional)</label>
              <input type="text" id="lakCompany" class="lak-inp" placeholder="e.g. Top Product Startups, MAANG, MNCs" value="${d.targetCompany || ''}" />
            </div>

            <div class="lak-form-group">
              <label>Available Study Time Per Day <span class="req">*</span></label>
              <select id="lakTimePerDay" class="lak-inp" required>
                <option value="1-2" ${d.timePerDay === '1-2' ? 'selected' : ''}>1 – 2 Hours / Day (Steady Pace)</option>
                <option value="3-4" ${d.timePerDay === '3-4' ? 'selected' : ''}>3 – 4 Hours / Day (Standard Pace)</option>
                <option value="5+" ${d.timePerDay === '5+' ? 'selected' : ''}>5+ Hours / Day (Accelerated Fast-Track)</option>
              </select>
            </div>

            <div class="lak-form-group full">
              <label>Target Deadline / Goals (Optional)</label>
              <input type="text" id="lakDeadline" class="lak-inp" placeholder="e.g. Crack 6-Month Internship, Get Job by Dec 2026" value="${d.deadline || ''}" />
            </div>

          </div>

          <div class="lak-form-actions">
            <button type="submit" class="lak-btn-submit" id="lakSubmitBtn">
              <span>Generate My Personalized Roadmap 🚀</span>
            </button>
          </div>
        </form>
      </div>`;
  }

  function renderRoadmapView(container, store) {
    const r = store.generatedRoadmap;
    const f = store.formData || {};
    const completedSet = new Set(store.completedTaskIds || []);

    // Calculate total tasks and completed tasks count
    let totalTasks = 0;
    let completedCount = 0;

    r.stages.forEach(stage => {
      stage.tasks.forEach(task => {
        totalTasks++;
        if (completedSet.has(task.id)) completedCount++;
      });
    });

    const progressPct = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

    container.innerHTML = `
      <!-- TOP HERO DASHBOARD -->
      <div class="lak-rm-hero">
        <div class="lak-rm-top">
          <div>
            <span class="lak-rm-badge">🎯 Lakshya Personalized Roadmap</span>
            <h2 class="lak-rm-title">${r.targetRole} Path for ${f.name || 'Student'}</h2>
            <p class="lak-rm-sub">${r.summary || ''}</p>
          </div>
          <button class="lak-btn-reset" onclick="lakResetRoadmap()">🔄 Edit Input &amp; Re-Generate</button>
        </div>

        <div class="lak-rm-meta-bar">
          <div class="lak-mb-item"><span>🎓 Background:</span> <strong>${f.edu || 'Student'} (${f.branch || 'General'})</strong></div>
          <div class="lak-mb-item"><span>⏱️ Daily Pace:</span> <strong>${f.timePerDay || '2'} Hours / Day</strong></div>
          <div class="lak-mb-item"><span>🎯 Goal:</span> <strong>${f.targetCompany || 'Top Tech Roles'}</strong></div>
        </div>

        <!-- PROGRESS BAR -->
        <div class="lak-progress-card">
          <div class="lak-pc-header">
            <span>Overall Roadmap Completion</span>
            <strong id="lakProgCount">${completedCount} / ${totalTasks} tasks completed (${progressPct}%)</strong>
          </div>
          <div class="lak-pc-bar-bg">
            <div class="lak-pc-bar-fill" id="lakProgFill" style="width: ${progressPct}%"></div>
          </div>
        </div>
      </div>

      <!-- SKILL GAP ANALYSIS GRID -->
      <div class="lak-gap-card">
        <h4 class="lak-gap-title">📊 Skill Gap Analysis</h4>
        <div class="lak-gap-grid">
          <div class="lak-gg-col green">
            <div class="lak-gg-h">✅ Already Strong</div>
            <div class="lak-gg-pills">
              ${(r.skillGap.strong || []).map(s => `<span class="lak-pill green">${s}</span>`).join('') || '<span class="lak-none">None listed</span>'}
            </div>
          </div>
          <div class="lak-gg-col yellow">
            <div class="lak-gg-h">⚡ Needs Improvement</div>
            <div class="lak-gg-pills">
              ${(r.skillGap.improve || []).map(s => `<span class="lak-pill yellow">${s}</span>`).join('') || '<span class="lak-none">None listed</span>'}
            </div>
          </div>
          <div class="lak-gg-col red">
            <div class="lak-gg-h">🔥 Must Learn</div>
            <div class="lak-gg-pills">
              ${(r.skillGap.mustLearn || []).map(s => `<span class="lak-pill red">${s}</span>`).join('') || '<span class="lak-none">None listed</span>'}
            </div>
          </div>
        </div>
      </div>

      <!-- SEQUENCED STAGES TIMELINE -->
      <div class="lak-stages-list">
        <h3 class="lak-stages-h3">📍 Step-by-Step Learning Timeline</h3>

        ${r.stages.map((stage, idx) => `
          <div class="lak-stage-card">
            <div class="lak-st-header">
              <div class="lak-st-num">Phase 0${idx + 1}</div>
              <div class="lak-st-info">
                <h4>${stage.title}</h4>
                <div class="lak-st-sub">
                  <span>⏱️ Duration: <strong>${stage.duration}</strong></span>
                  <span>🛠️ Focus: <strong>${stage.focus}</strong></span>
                  ${stage.prerequisites ? `<span>📌 Prerequisites: <strong>${stage.prerequisites}</strong></span>` : ''}
                </div>
              </div>
            </div>

            <!-- TASKS LIST WITH CHECKBOXES -->
            <div class="lak-tasks-wrap">
              <div class="lak-tw-h">📋 Stage Action Items &amp; Tasks:</div>
              <div class="lak-tasks-grid">
                ${stage.tasks.map(task => {
                  const isChecked = completedSet.has(task.id);
                  return `
                    <label class="lak-task-item ${isChecked ? 'completed' : ''}" id="task_box_${task.id}">
                      <input type="checkbox" onchange="lakToggleTask('${task.id}')" ${isChecked ? 'checked' : ''} />
                      <div class="lak-ti-content">
                        <div class="lak-ti-title">${task.title} <span class="lak-ti-dur">${task.duration}</span></div>
                        <div class="lak-ti-desc">${task.desc}</div>
                      </div>
                    </label>`;
                }).join('')}
              </div>
            </div>

            <!-- PROJECT BLUEPRINT -->
            ${stage.project ? `
              <div class="lak-project-box">
                <div class="lak-pb-header">
                  <span class="lak-pb-tag">${stage.project.level || 'Practical'} Project Blueprint</span>
                  <h5 class="lak-pb-title">🚀 ${stage.project.title}</h5>
                </div>
                <div class="lak-pb-body">
                  <div class="lak-pb-row"><span>Technologies:</span> <strong>${stage.project.tech}</strong></div>
                  <div class="lak-pb-row"><span>Features to Build:</span> ${stage.project.features}</div>
                  <div class="lak-pb-row"><span>What You Will Learn:</span> ${stage.project.learning}</div>
                  <div class="lak-pb-row highlight"><span>GitHub / Resume Value:</span> ${stage.project.portfolioValue}</div>
                </div>
              </div>` : ''}

            <!-- STAGE RESOURCES -->
            ${stage.resources && stage.resources.length ? `
              <div class="lak-res-box">
                <span class="lak-rb-label">📚 Stage Learning Resources:</span>
                <div class="lak-rb-links">
                  ${stage.resources.map(res => `
                    <a href="${res.url || '#'}" target="_blank" class="lak-res-link">
                      📌 ${res.name} <small>(${res.type})</small>
                    </a>`).join('')}
                </div>
              </div>` : ''}

          </div>
        `).join('')}

      </div>

      <!-- PRACTICE & DSA SECTION (IF TECH ROLE) -->
      ${r.practiceDSA && r.practiceDSA.length ? `
        <div class="lak-gap-card" style="margin-top:30px;">
          <h4 class="lak-gap-title">💻 Recommended Practice &amp; Topic Drill</h4>
          <div class="lak-dsa-grid">
            ${r.practiceDSA.map(item => `
              <div class="lak-dsa-item">
                <div class="lak-dsa-t">⚡ ${item.topic}</div>
                <div class="lak-dsa-d">${item.desc}</div>
              </div>`).join('')}
          </div>
        </div>` : ''}

      <!-- CAREER MILESTONES -->
      ${r.milestones && r.milestones.length ? `
        <div class="lak-gap-card" style="margin-top:30px;">
          <h4 class="lak-gap-title">🏆 Career Launch Milestones</h4>
          <div class="lak-milestones-row">
            ${r.milestones.map((m, i) => `
              <div class="lak-ms-node">
                <div class="lak-ms-circle">${i + 1}</div>
                <div class="lak-ms-txt">${m}</div>
              </div>`).join('')}
          </div>
        </div>` : ''}
      `;
  }

  /* ── GLOBAL EVENT HANDLERS ── */
  window.lakSubmitForm = async function (e) {
    e.preventDefault();

    const name = document.getElementById("lakName").value.trim();
    const edu = document.getElementById("lakEdu").value;
    const branch = document.getElementById("lakBranch").value.trim();
    const targetRole = document.getElementById("lakTargetRole").value;
    const skillsRaw = document.getElementById("lakSkills").value;
    const interestsRaw = document.getElementById("lakInterests").value;
    const company = document.getElementById("lakCompany").value.trim();
    const timePerDay = document.getElementById("lakTimePerDay").value;
    const deadline = document.getElementById("lakDeadline").value.trim();

    if (!name || !edu || !branch || !targetRole || !timePerDay) {
      alert("Please fill all required fields marked with *");
      return;
    }

    const profile = {
      name,
      edu,
      branch,
      targetRole,
      skills: skillsRaw ? skillsRaw.split(",").map(s => s.trim()).filter(Boolean) : [],
      interests: interestsRaw ? interestsRaw.split(",").map(s => s.trim()).filter(Boolean) : [],
      targetCompany: company,
      timePerDay,
      deadline
    };

    const container = document.getElementById("lakshyaModuleContainer");
    if (container) {
      container.innerHTML = `
        <div class="lak-loading-card">
          <div class="lak-loader-spinner"></div>
          <h3>Generating Personalized Career Roadmap for ${name}...</h3>
          <p>Analyzing your background (${edu}, ${branch}), skills, and ${timePerDay} hours/day study pace...</p>
        </div>`;
    }

    const generated = await generateRoadmapFromProfile(profile);

    const store = getStore();
    store.formData = profile;
    store.generatedRoadmap = generated;
    store.completedTaskIds = [];
    saveStore(store);

    renderLakshyaSection();
  };

  window.lakToggleTask = function (taskId) {
    const store = getStore();
    const set = new Set(store.completedTaskIds || []);

    if (set.has(taskId)) {
      set.delete(taskId);
    } else {
      set.add(taskId);
    }

    store.completedTaskIds = Array.from(set);
    saveStore(store);

    // Update UI check state & progress bar smoothly without full re-render
    const label = document.getElementById(`task_box_${taskId}`);
    if (label) {
      if (set.has(taskId)) label.classList.add("completed");
      else label.classList.remove("completed");
    }

    // Re-calculate totals
    let total = 0;
    let done = 0;
    store.generatedRoadmap.stages.forEach(stage => {
      stage.tasks.forEach(task => {
        total++;
        if (set.has(task.id)) done++;
      });
    });

    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const countEl = document.getElementById("lakProgCount");
    const fillEl = document.getElementById("lakProgFill");

    if (countEl) countEl.textContent = `${done} / ${total} tasks completed (${pct}%)`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  };

  window.lakResetRoadmap = function () {
    if (confirm("Are you sure you want to edit your profile and regenerate your roadmap?")) {
      const store = getStore();
      store.generatedRoadmap = null;
      saveStore(store);
      renderLakshyaSection();
    }
  };

  /* ── EXPORTS & INIT ── */
  window.LakshyaEngine = {
    getStore,
    saveStore,
    renderLakshyaSection
  };

  document.addEventListener("DOMContentLoaded", renderLakshyaSection);
})();
