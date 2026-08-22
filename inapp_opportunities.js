/* ============================================================
   INAPP_OPPORTUNITIES.JS — Opportunity Finder Engine
   GenZ Coded Super App Module
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "genz_opportunities_store_v1";

  // Initial Demo Opportunity Dataset
  const INITIAL_OPPORTUNITIES = [
    {
      id: "opp_1",
      title: "Frontend Developer Intern",
      organization: "ABC Technologies",
      category: "Internships",
      description: "Build high-performance React user interfaces for high-growth tech products. Work with modern UI design systems, TypeScript, and state management.",
      location: "Bengaluru, India",
      workMode: "Remote",
      stipend: "₹15,000/month",
      prize: "",
      deadline: "2026-08-28", // Approaching deadline
      eligibility: "B.Tech / BCA / MCA (2nd to 4th Year)",
      requiredSkills: ["React", "JavaScript", "Git", "HTML/CSS"],
      applyUrl: "https://example.com/apply/frontend-intern",
      verified: true,
      matchScore: 94
    },
    {
      id: "opp_2",
      title: "GenAI & ML Hackathon 2026",
      organization: "Google Cloud & GenZ Coded",
      category: "Hackathons",
      description: "48-hour national AI building sprint. Build real-world applications using Gemini AI APIs, Python, and cloud infrastructure.",
      location: "Online / National",
      workMode: "Remote",
      stipend: "",
      prize: "₹2,50,000 Prize Pool + Swag",
      deadline: "2026-08-30",
      eligibility: "All college students & developers",
      requiredSkills: ["Python", "Machine Learning", "REST API", "Git"],
      applyUrl: "https://example.com/apply/genai-hackathon",
      verified: true,
      matchScore: 91
    },
    {
      id: "opp_3",
      title: "Full-Stack Software Engineering Intern",
      organization: "NexWave Systems",
      category: "Internships",
      description: "Develop scalable Node.js microservices and React dashboards. Great mentorship from ex-FAANG engineers.",
      location: "Gurugram, India",
      workMode: "Hybrid",
      stipend: "₹20,000/month",
      prize: "",
      deadline: "2026-09-05",
      eligibility: "Pre-final & final year engineering students",
      requiredSkills: ["Node.js", "React", "SQL & Databases", "JavaScript"],
      applyUrl: "https://example.com/apply/fullstack-intern",
      verified: true,
      matchScore: 88
    },
    {
      id: "opp_4",
      title: "Women in Tech Excellence Scholarship",
      organization: "Ada Lovelace Foundation",
      category: "Scholarships",
      description: "Financial assistance and 1-on-1 mentorship for female students pursuing computer science and engineering degrees.",
      location: "India Wide",
      workMode: "Remote",
      stipend: "",
      prize: "₹1,00,000 Grant per student",
      deadline: "2026-09-15",
      eligibility: "Female students enrolled in CSE / IT degree",
      requiredSkills: ["Python", "DSA", "Problem Solving"],
      applyUrl: "https://example.com/apply/women-tech-scholarship",
      verified: true,
      matchScore: 85
    },
    {
      id: "opp_5",
      title: "UI/UX Design Challenge 2026",
      organization: "DesignCraft Guild",
      category: "Competitions",
      description: "Redesign a student career web app. Submit Figma wireframes, interactive prototypes, and design system specs.",
      location: "Online",
      workMode: "Remote",
      stipend: "",
      prize: "₹50,000 + Paid Design Internship",
      deadline: "2026-08-27", // Closing very soon
      eligibility: "Open to all student designers",
      requiredSkills: ["Figma", "User Research", "Prototyping", "UI/UX"],
      applyUrl: "https://example.com/apply/uiux-challenge",
      verified: false,
      matchScore: 78
    },
    {
      id: "opp_6",
      title: "AI Research & Open Source Fellowship",
      organization: "OpenAI Scholars India",
      category: "Fellowships",
      description: "6-month immersive research fellowship working on open-weight LLMs, fine-tuning, and alignment evaluation.",
      location: "Hyderabad, India",
      workMode: "On-site",
      stipend: "₹40,000/month + Housing",
      prize: "",
      deadline: "2026-09-20",
      eligibility: "3rd & 4th Year B.Tech / M.Tech",
      requiredSkills: ["Python", "PyTorch", "Machine Learning", "Mathematics"],
      applyUrl: "https://example.com/apply/ai-fellowship",
      verified: true,
      matchScore: 82
    },
    {
      id: "opp_7",
      title: "National Student Code Sprint",
      organization: "CodeChef & TechSummit",
      category: "Competitions",
      description: "Competitive programming arena focusing on Data Structures, Algorithms, and optimization speed.",
      location: "Online",
      workMode: "Remote",
      stipend: "",
      prize: "₹75,000 + Direct Interview Calls",
      deadline: "2026-08-29",
      eligibility: "All undergraduate students",
      requiredSkills: ["C++", "Java", "Python", "DSA"],
      applyUrl: "https://example.com/apply/code-sprint",
      verified: true,
      matchScore: 89
    },
    {
      id: "opp_8",
      title: "Global Student Tech Leadership Summit",
      organization: "IEEE Student Chapter",
      category: "Events",
      description: "Virtual conference featuring keynote talks from global tech CTOs, networking booths, and resume reviews.",
      location: "Virtual Event",
      workMode: "Remote",
      stipend: "",
      prize: "Free Certificate & Networking",
      deadline: "2026-09-10",
      eligibility: "Open to all students",
      requiredSkills: ["Communication", "Career Growth"],
      applyUrl: "https://example.com/apply/tech-summit",
      verified: false,
      matchScore: 75
    }
  ];

  let oppState = {
    opportunities: [],
    savedIds: [],
    applications: [
      { id: "opp_1", status: "Applied", appliedDate: "2026-08-20" },
      { id: "opp_3", status: "Shortlisted", appliedDate: "2026-08-18" }
    ],
    selectedCategory: "All",
    searchQuery: "",
    filters: {
      workMode: "All",
      compensation: "All",
      verifiedOnly: false
    },
    activeDetailOppId: null
  };

  // Load state from localStorage or initialize defaults
  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        oppState.opportunities = parsed.opportunities && parsed.opportunities.length > 0 ? parsed.opportunities : INITIAL_OPPORTUNITIES;
        oppState.savedIds = parsed.savedIds || ["opp_1", "opp_2"];
        oppState.applications = parsed.applications || oppState.applications;
      } else {
        oppState.opportunities = JSON.parse(JSON.stringify(INITIAL_OPPORTUNITIES));
        oppState.savedIds = ["opp_1", "opp_2"];
        saveState();
      }
    } catch (e) {
      console.warn("Failed to load opportunity state, using fallback", e);
      oppState.opportunities = JSON.parse(JSON.stringify(INITIAL_OPPORTUNITIES));
      oppState.savedIds = ["opp_1", "opp_2"];
    }
    // Calculate dynamic match scores based on student profile
    recalculateMatchScores();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        opportunities: oppState.opportunities,
        savedIds: oppState.savedIds,
        applications: oppState.applications
      }));
    } catch (e) {
      console.error("Failed to save opportunity state", e);
    }
  }

  // Calculate Match Score based on student profile (skills, goal)
  function recalculateMatchScores() {
    let studentSkills = ["Python", "JavaScript", "React", "HTML/CSS", "SQL"];
    let studentGoal = "Software Engineer";

    // Try reading readiness store or progress store if available
    try {
      const readinessStore = localStorage.getItem("genz_readiness_store_v1");
      if (readinessStore) {
        const parsed = JSON.parse(readinessStore);
        if (parsed.userSkills) {
          studentSkills = Object.keys(parsed.userSkills);
        }
      }
    } catch (e) {}

    oppState.opportunities.forEach(opp => {
      let matchedCount = 0;
      opp.requiredSkills.forEach(reqSk => {
        if (studentSkills.some(sk => sk.toLowerCase().includes(reqSk.toLowerCase()) || reqSk.toLowerCase().includes(sk.toLowerCase()))) {
          matchedCount++;
        }
      });
      const skillScore = (matchedCount / Math.max(1, opp.requiredSkills.length)) * 60;
      const goalBonus = (opp.title.toLowerCase().includes("software") || opp.title.toLowerCase().includes("frontend") || opp.title.toLowerCase().includes("developer") || opp.title.toLowerCase().includes("ai")) ? 35 : 20;
      opp.matchScore = Math.min(98, Math.max(65, Math.round(skillScore + goalBonus)));
    });
  }

  // Filter opportunities list
  function getFilteredOpportunities() {
    return oppState.opportunities.filter(opp => {
      // Category filter
      if (oppState.selectedCategory !== "All" && opp.category.toLowerCase() !== oppState.selectedCategory.toLowerCase()) {
        return false;
      }
      // Search query
      if (oppState.searchQuery.trim() !== "") {
        const q = oppState.searchQuery.toLowerCase();
        const matchesTitle = opp.title.toLowerCase().includes(q);
        const matchesOrg = opp.organization.toLowerCase().includes(q);
        const matchesSkills = opp.requiredSkills.some(s => s.toLowerCase().includes(q));
        if (!matchesTitle && !matchesOrg && !matchesSkills) return false;
      }
      // Work Mode filter
      if (oppState.filters.workMode !== "All" && opp.workMode !== oppState.filters.workMode) {
        return false;
      }
      // Compensation filter
      if (oppState.filters.compensation === "Paid" && !opp.stipend && !opp.prize) return false;
      if (oppState.filters.compensation === "Unpaid" && (opp.stipend || opp.prize)) return false;

      // Verified filter
      if (oppState.filters.verifiedOnly && !opp.verified) return false;

      return true;
    });
  }

  // Render Opportunities Main Section
  function renderOpportunitiesUI() {
    const listContainer = document.getElementById("oppGridContainer");
    const bestMatchesContainer = document.getElementById("oppBestMatchesGrid");
    const closingSoonContainer = document.getElementById("oppClosingSoonList");
    const savedContainer = document.getElementById("oppSavedList");
    const appTrackerContainer = document.getElementById("oppAppTrackerGrid");
    const emptyState = document.getElementById("oppEmptyState");

    if (!listContainer) return;

    const filtered = getFilteredOpportunities();

    // 1. Render Best Matches (Top 3 highest match scores)
    if (bestMatchesContainer) {
      const topMatches = [...oppState.opportunities].sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
      bestMatchesContainer.innerHTML = topMatches.map(opp => renderOppCardHTML(opp, true)).join('');
    }

    // 2. Render Main Opportunity Cards Grid
    if (filtered.length === 0) {
      listContainer.style.display = "none";
      if (emptyState) emptyState.style.display = "block";
    } else {
      listContainer.style.display = "grid";
      if (emptyState) emptyState.style.display = "none";
      listContainer.innerHTML = filtered.map(opp => renderOppCardHTML(opp, false)).join('');
    }

    // 3. Render Closing Soon Opportunities (Deadline <= 5 days from today)
    if (closingSoonContainer) {
      const today = new Date();
      const closingSoon = oppState.opportunities.filter(opp => {
        const d = new Date(opp.deadline);
        const diffDays = Math.ceil((d - today) / (1000 * 60 * 60 * 24));
        return diffDays >= 0 && diffDays <= 7;
      }).sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

      closingSoonContainer.innerHTML = closingSoon.map(opp => {
        const d = new Date(opp.deadline);
        const diffDays = Math.ceil((d - today) / (1000 * 60 * 60 * 24));
        return `
          <div class="opp-closing-item" onclick="oppOpenDetailModal('${opp.id}')">
            <div class="opp-closing-left">
              <span class="opp-closing-title">${opp.title}</span>
              <span class="opp-closing-org">${opp.organization}</span>
            </div>
            <span class="opp-closing-badge">⏰ ${diffDays === 0 ? 'Closes Today!' : diffDays === 1 ? '1 day left' : diffDays + ' days left'}</span>
          </div>
        `;
      }).join('');
    }

    // 4. Render Saved Opportunities List
    if (savedContainer) {
      const savedOpps = oppState.opportunities.filter(o => oppState.savedIds.includes(o.id));
      const savedCountBadge = document.getElementById("oppSavedCountBadge");
      if (savedCountBadge) savedCountBadge.textContent = savedOpps.length;

      if (savedOpps.length === 0) {
        savedContainer.innerHTML = `<div class="opp-empty-mini">No saved opportunities yet. Click 🔖 Save on any card to bookmark it!</div>`;
      } else {
        savedContainer.innerHTML = savedOpps.map(opp => renderOppCardHTML(opp, false)).join('');
      }
    }

    // 5. Render Application Tracker Stats & List
    if (appTrackerContainer) {
      const savedCount = oppState.savedIds.length;
      const appliedCount = oppState.applications.filter(a => a.status === "Applied").length;
      const shortlistedCount = oppState.applications.filter(a => a.status === "Shortlisted").length;
      const selectedCount = oppState.applications.filter(a => a.status === "Selected").length;

      appTrackerContainer.innerHTML = `
        <div class="opp-app-stat-box"><span class="sv blue">${savedCount}</span><span class="sl">Saved</span></div>
        <div class="opp-app-stat-box"><span class="sv green">${appliedCount}</span><span class="sl">Applied</span></div>
        <div class="opp-app-stat-box"><span class="sv gold">${shortlistedCount}</span><span class="sl">Shortlisted</span></div>
        <div class="opp-app-stat-box"><span class="sv purple">${selectedCount}</span><span class="sl">Selected</span></div>
      `;

      const appListEl = document.getElementById("oppAppTrackerList");
      if (appListEl) {
        if (oppState.applications.length === 0) {
          appListEl.innerHTML = `<div class="opp-empty-mini">You haven't tracked any applications yet.</div>`;
        } else {
          appListEl.innerHTML = oppState.applications.map(app => {
            const opp = oppState.opportunities.find(o => o.id === app.id);
            if (!opp) return '';
            return `
              <div class="opp-app-row">
                <div class="opp-app-info">
                  <span class="opp-app-title">${opp.title}</span>
                  <span class="opp-app-sub">${opp.organization} · Applied ${app.appliedDate || 'recently'}</span>
                </div>
                <select class="opp-app-status-select" onchange="oppUpdateAppStatus('${opp.id}', this.value)">
                  <option value="Saved" ${app.status === 'Saved' ? 'selected' : ''}>Saved</option>
                  <option value="Applied" ${app.status === 'Applied' ? 'selected' : ''}>Applied</option>
                  <option value="Shortlisted" ${app.status === 'Shortlisted' ? 'selected' : ''}>Shortlisted</option>
                  <option value="Selected" ${app.status === 'Selected' ? 'selected' : ''}>Selected 🎉</option>
                  <option value="Rejected" ${app.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
                </select>
              </div>
            `;
          }).join('');
        }
      }
    }
  }

  // HTML Template for Opportunity Card
  function renderOppCardHTML(opp, isFeatured) {
    const isSaved = oppState.savedIds.includes(opp.id);
    const deadlineFormatted = new Date(opp.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

    return `
      <div class="opp-card ${isFeatured ? 'opp-featured-card' : ''}">
        <div class="opp-card-head">
          <div class="opp-badges-row">
            <span class="opp-cat-pill">${opp.category}</span>
            <span class="opp-workmode-pill">${opp.workMode}</span>
            ${opp.verified ? '<span class="opp-verified-pill">✓ Verified</span>' : '<span class="opp-unverified-pill">Unverified</span>'}
          </div>
          <div class="opp-match-pill">
            <span>🎯</span>
            <strong>${opp.matchScore}% Match</strong>
          </div>
        </div>

        <h3 class="opp-card-title">${opp.title}</h3>
        <div class="opp-card-org">${opp.organization}</div>

        <div class="opp-card-meta-row">
          ${opp.stipend ? `<span class="opp-meta-item">💰 ${opp.stipend}</span>` : ''}
          ${opp.prize ? `<span class="opp-meta-item">🏆 ${opp.prize}</span>` : ''}
          <span class="opp-meta-item">📍 ${opp.location}</span>
          <span class="opp-meta-item">📅 Deadline: ${deadlineFormatted}</span>
        </div>

        <div class="opp-card-skills">
          ${opp.requiredSkills.map(sk => `<span class="opp-skill-tag">${sk}</span>`).join('')}
        </div>

        <div class="opp-card-actions">
          <button class="opp-btn-save ${isSaved ? 'active' : ''}" onclick="oppToggleSave('${opp.id}')">
            ${isSaved ? '🔖 Saved' : '🔖 Save'}
          </button>
          <button class="opp-btn-details" onclick="oppOpenDetailModal('${opp.id}')">
            View Details →
          </button>
        </div>
      </div>
    `;
  }

  // Toggle Save Opportunity
  window.oppToggleSave = function (oppId) {
    const idx = oppState.savedIds.indexOf(oppId);
    if (idx > -1) {
      oppState.savedIds.splice(idx, 1);
      if (window.showToast) window.showToast("Removed from Saved Opportunities");
    } else {
      oppState.savedIds.push(oppId);
      if (window.showToast) window.showToast("🔖 Opportunity Saved!");
    }
    saveState();
    renderOpportunitiesUI();
  };

  // Switch Category Tab
  window.oppSwitchCategory = function (catName, btnEl) {
    oppState.selectedCategory = catName;
    document.querySelectorAll(".opp-tab-btn").forEach(b => b.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
    renderOpportunitiesUI();
  };

  // Search Input Handler
  window.oppHandleSearch = function (val) {
    oppState.searchQuery = val;
    renderOpportunitiesUI();
  };

  // Filter Modals
  window.oppOpenFilterModal = function () {
    const modal = document.getElementById("oppFilterModal");
    if (modal) modal.style.display = "flex";
  };

  window.oppCloseFilterModal = function () {
    const modal = document.getElementById("oppFilterModal");
    if (modal) modal.style.display = "none";
  };

  window.oppApplyFiltersFromModal = function () {
    const modeEl = document.getElementById("oppFilterWorkMode");
    const compEl = document.getElementById("oppFilterComp");
    const verEl = document.getElementById("oppFilterVerified");

    if (modeEl) oppState.filters.workMode = modeEl.value;
    if (compEl) oppState.filters.compensation = compEl.value;
    if (verEl) oppState.filters.verifiedOnly = verEl.checked;

    oppCloseFilterModal();
    renderOpportunitiesUI();
  };

  window.oppClearFilters = function () {
    oppState.selectedCategory = "All";
    oppState.searchQuery = "";
    oppState.filters = { workMode: "All", compensation: "All", verifiedOnly: false };

    const searchInput = document.getElementById("oppSearchInput");
    if (searchInput) searchInput.value = "";

    document.querySelectorAll(".opp-tab-btn").forEach((b, i) => {
      b.classList.toggle("active", i === 0);
    });

    renderOpportunitiesUI();
    if (window.showToast) window.showToast("Filters Cleared");
  };

  // Open Detail Modal
  window.oppOpenDetailModal = function (oppId) {
    const opp = oppState.opportunities.find(o => o.id === oppId);
    if (!opp) return;

    oppState.activeDetailOppId = oppId;
    const modal = document.getElementById("oppDetailModal");
    const content = document.getElementById("oppDetailContent");

    if (!modal || !content) return;

    const isSaved = oppState.savedIds.includes(opp.id);

    // Mock student verified skills
    const verifiedSkills = ["React", "JavaScript", "Python"];

    const skillComparisonHTML = opp.requiredSkills.map(sk => {
      const isVerified = verifiedSkills.includes(sk);
      const isGood = sk === "HTML/CSS" || sk === "SQL";
      return `
        <div class="opp-skill-match-row">
          <span class="opp-sm-name">${sk}</span>
          <span class="opp-sm-status ${isVerified ? 'strong' : isGood ? 'good' : 'improve'}">
            ${isVerified ? '✅ Strong' : isGood ? '✅ Good' : '⚠️ Needs Improvement'}
          </span>
          ${!isVerified && !isGood ? `<button class="opp-sm-btn-improve" onclick="oppBridgeToLakshya('${sk}')">Improve Skill →</button>` : ''}
        </div>
      `;
    }).join('');

    content.innerHTML = `
      <div class="opp-modal-header">
        <div class="opp-modal-tags">
          <span class="opp-cat-pill">${opp.category}</span>
          <span class="opp-workmode-pill">${opp.workMode}</span>
          ${opp.verified ? '<span class="opp-verified-pill">✓ Verified</span>' : '<span class="opp-unverified-pill">Unverified</span>'}
        </div>
        <button class="opp-modal-close-btn" onclick="oppCloseDetailModal()">✕</button>
      </div>

      <h2 class="opp-modal-title">${opp.title}</h2>
      <div class="opp-modal-org">${opp.organization}</div>

      <div class="opp-modal-match-box">
        <span>🎯 Match Score: <strong>${opp.matchScore}%</strong></span>
        <p>Matched against your Career Goal (Software Engineer) and verified skills.</p>
      </div>

      <div class="opp-modal-sec">
        <h4>About the Opportunity</h4>
        <p>${opp.description}</p>
      </div>

      <div class="opp-modal-grid-meta">
        <div class="opp-mm-card"><span class="lbl">Stipend / Prize</span><span class="val">${opp.stipend || opp.prize || 'N/A'}</span></div>
        <div class="opp-mm-card"><span class="lbl">Location</span><span class="val">${opp.location}</span></div>
        <div class="opp-mm-card"><span class="lbl">Application Deadline</span><span class="val">${opp.deadline}</span></div>
        <div class="opp-mm-card"><span class="lbl">Eligibility</span><span class="val">${opp.eligibility}</span></div>
      </div>

      <div class="opp-modal-sec">
        <h4>Your Skill Alignment Breakdown</h4>
        <div class="opp-skill-match-list">
          ${skillComparisonHTML}
        </div>
      </div>

      <div class="opp-modal-actions-bar">
        <button class="opp-btn-save ${isSaved ? 'active' : ''}" onclick="oppToggleSave('${opp.id}'); oppOpenDetailModal('${opp.id}');">
          ${isSaved ? '🔖 Saved' : '🔖 Save Opportunity'}
        </button>
        <a href="${opp.applyUrl}" target="_blank" rel="noopener" class="opp-btn-apply" onclick="oppTrackApplication('${opp.id}')">
          🚀 Apply Now
        </a>
        <button class="opp-btn-report" onclick="oppReportModal('${opp.id}')">⚠️ Report</button>
      </div>
    `;

    modal.style.display = "flex";
  };

  window.oppCloseDetailModal = function () {
    const modal = document.getElementById("oppDetailModal");
    if (modal) modal.style.display = "none";
  };

  // Track Application when user clicks Apply Now
  window.oppTrackApplication = function (oppId) {
    const existing = oppState.applications.find(a => a.id === oppId);
    if (!existing) {
      oppState.applications.push({
        id: oppId,
        status: "Applied",
        appliedDate: new Date().toISOString().split("T")[0]
      });
      saveState();
      renderOpportunitiesUI();
      if (window.showToast) window.showToast("Application status set to 'Applied' 🚀");
    }
  };

  // Manual Status Updater for Application Tracker
  window.oppUpdateAppStatus = function (oppId, newStatus) {
    const existing = oppState.applications.find(a => a.id === oppId);
    if (existing) {
      existing.status = newStatus;
    } else {
      oppState.applications.push({ id: oppId, status: newStatus, appliedDate: new Date().toISOString().split("T")[0] });
    }
    saveState();
    renderOpportunitiesUI();
    if (window.showToast) window.showToast(`Status updated to ${newStatus}`);
  };

  // Bridge from Opportunity Finder to Mera Lakshya when skill needs improvement
  window.oppBridgeToLakshya = function (skillName) {
    oppCloseDetailModal();
    if (window.mlOpenForSkill) {
      window.mlOpenForSkill(skillName);
    } else {
      const archSection = document.getElementById("architect");
      if (archSection) archSection.scrollIntoView({ behavior: "smooth" });
      if (window.showToast) window.showToast(`Targeting ${skillName} in Mera Lakshya!`);
    }
  };

  // Report Opportunity Modal
  window.oppReportModal = function (oppId) {
    if (window.showToast) window.showToast("⚠️ Opportunity reported. Our team will verify this listing.");
  };

  // Public API
  window.GenZOpportunities = {
    refresh: function () {
      loadState();
      renderOpportunitiesUI();
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    loadState();
    renderOpportunitiesUI();
  });

})();
