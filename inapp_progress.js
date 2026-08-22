/* ============================================================
   INAPP_PROGRESS.JS — Student Career Progress Dashboard Engine
   GenZ Coded Super App Module
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "genz_progress_store_v1";

  // Initial default progress data if none in localStorage
  const DEFAULT_PROGRESS_DATA = {
    user: {
      name: "Abhay Shekhawat",
      username: "@abhay_codes",
      avatarLetter: "A",
      targetCareer: "Software Engineer"
    },
    career: {
      title: "Software Engineer",
      completedStepsCount: 7,
      totalStepsCount: 10,
      currentStepTitle: "Step 8: System Design & Microservices",
      remainingStepsCount: 3,
      steps: [
        { num: 1, title: "Programming Basics & Logic", status: "completed" },
        { num: 2, title: "Object Oriented Programming", status: "completed" },
        { num: 3, title: "Data Structures & Algorithms", status: "completed" },
        { num: 4, title: "HTML5, CSS3 & JavaScript ES6+", status: "completed" },
        { num: 5, title: "React & Frontend Architecture", status: "completed" },
        { num: 6, title: "Node.js & Express REST APIs", status: "completed" },
        { num: 7, title: "Databases (SQL & MongoDB)", status: "completed" },
        { num: 8, title: "System Design & Microservices", status: "current" },
        { num: 9, title: "Cloud Deployment & DevOps Basics", status: "upcoming" },
        { num: 10, title: "Capstone Project & Portfolio", status: "upcoming" }
      ]
    },
    overview: {
      roadmapSteps: { completed: 7, total: 10 },
      learningCompleted: 24,
      learningTarget: 30,
      skillTestAvgPct: 82,
      skillsUnlocked: 5,
      skillsTarget: 6,
      badgesEarned: 4,
      projectsCompleted: 3,
      projectsTarget: 4
    },
    topSkills: [
      { name: "Python", pct: 90, mastery: "Expert", category: "core", icon: "🐍" },
      { name: "JavaScript", pct: 75, mastery: "Advanced", category: "core", icon: "⚡" },
      { name: "React", pct: 65, mastery: "Intermediate", category: "core", icon: "⚛️" },
      { name: "Communication", pct: 60, mastery: "Intermediate", category: "soft", icon: "💬" },
      { name: "SQL & Databases", pct: 80, mastery: "Advanced", category: "core", icon: "🗄️" }
    ],
    recentActivity: [
      { id: 1, type: "video", title: "Completed Python One-Shot Video", time: "2 hours ago", icon: "✅", badgeText: "Learning", color: "#10B981" },
      { id: 2, type: "quiz", title: "Completed Agni Priksha – 85% Score", time: "Yesterday", icon: "🔥", badgeText: "Skill Test", color: "#FF5C5C" },
      { id: 3, type: "badge", title: "Earned Python Developer Badge", time: "3 days ago", icon: "🏆", badgeText: "Achievement", color: "#F59E0B" },
      { id: 4, type: "project", title: "Added 'Super App Dashboard' Project", time: "4 days ago", icon: "💻", badgeText: "Project", color: "#3B82F6" },
      { id: 5, type: "swap", title: "Connected SkillSwap: Python ↔ Figma", time: "5 days ago", icon: "⚡", badgeText: "SkillSwap", color: "#A78BFA" }
    ],
    streak: {
      currentDays: 7,
      bestDays: 14,
      totalHours: 38,
      activeDays: [true, true, true, true, true, true, true], // Mon - Sun
      daysLabels: ["M", "T", "W", "T", "F", "S", "S"]
    },
    nextStepOptions: [
      {
        id: "sys_design",
        title: "Complete your System Design & Microservices Skill Test",
        description: "You are currently at Step 8 of your Software Engineer roadmap. Completing this Agni Priksha test will boost your overall career index by +12%!",
        targetModule: "arena",
        ctaText: "Continue to Agni Priksha →",
        badge: "HIGH PRIORITY 🎯"
      },
      {
        id: "ml_project",
        title: "Build your first Full-Stack Web Project",
        description: "Apply your React and Node.js skills to lock in your 4th completed project badge.",
        targetModule: "architect",
        ctaText: "Continue Roadmap →",
        badge: "RECOMMENDED 💻"
      },
      {
        id: "oneshot_db",
        title: "Watch System Design One-Shot Junction Video",
        description: "Refresh microservices architecture principles before attempting your next skill test.",
        targetModule: "junction",
        ctaText: "Watch One-Shot →",
        badge: "LEARNING 📚"
      }
    ],
    activeNextStepIndex: 0,
    notifications: [
      { id: 1, text: "🔥 Great job! 7-day learning streak maintained.", time: "1h ago", unread: true },
      { id: 2, text: "🎯 New Agni Priksha quiz available: System Design", time: "5h ago", unread: true },
      { id: 3, text: "⚡ SkillSwap match found: Priya wants to learn Python!", time: "1d ago", unread: false }
    ]
  };

  let progressState = null;

  // Load state from localStorage or set defaults
  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        progressState = JSON.parse(saved);
      } else {
        progressState = JSON.parse(JSON.stringify(DEFAULT_PROGRESS_DATA));
        saveState();
      }
    } catch (e) {
      console.warn("Failed to load progress state, fallback to default", e);
      progressState = JSON.parse(JSON.stringify(DEFAULT_PROGRESS_DATA));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressState));
    } catch (e) {
      console.error("Failed to save progress state", e);
    }
  }

  // Calculate Overall Progress % dynamically
  function calculateOverallProgress() {
    const ov = progressState.overview;
    const roadmapPct = Math.round((ov.roadmapSteps.completed / ov.roadmapSteps.total) * 100);
    const learningPct = Math.min(100, Math.round((ov.learningCompleted / ov.learningTarget) * 100));
    const skillTestAvg = ov.skillTestAvgPct;
    const skillsPct = Math.min(100, Math.round((ov.skillsUnlocked / ov.skillsTarget) * 100));
    const projectsPct = Math.min(100, Math.round((ov.projectsCompleted / ov.projectsTarget) * 100));

    // Weighted average: Roadmap (25%), Skill Tests (25%), Learning (20%), Skills (15%), Projects (15%)
    const weighted = (roadmapPct * 0.25) + (skillTestAvg * 0.25) + (learningPct * 0.20) + (skillsPct * 0.15) + (projectsPct * 0.15);
    return Math.round(weighted);
  }

  // Render Dashboard Elements
  function renderDashboard() {
    if (!progressState) return;

    const overallPct = calculateOverallProgress();

    // 1. Overall Progress Card Ring & Stats
    const circleRing = document.getElementById("progCircleRing");
    const circleVal = document.getElementById("progCircleVal");
    const overallTextVal = document.getElementById("progOverallTextVal");
    const overallSubtext = document.getElementById("progOverallSubtext");

    if (circleVal) circleVal.textContent = overallPct + "%";
    if (overallTextVal) overallTextVal.textContent = overallPct + "%";

    if (circleRing) {
      const radius = 48;
      const circumference = 2 * Math.PI * radius;
      const offset = circumference - (overallPct / 100) * circumference;
      circleRing.style.strokeDasharray = `${circumference} ${circumference}`;
      circleRing.style.strokeDashoffset = offset;
    }

    if (overallSubtext) {
      if (overallPct >= 80) {
        overallSubtext.textContent = "🔥 Outstanding! You're in the top 5% of ambitious career builders.";
      } else if (overallPct >= 60) {
        overallSubtext.textContent = "🚀 Great job! You're making steady progress towards career readiness.";
      } else {
        overallSubtext.textContent = "💪 Keep pushing! Complete roadmap steps and tests to level up.";
      }
    }

    // 2. Overview Grid Values
    const ov = progressState.overview;
    const cr = progressState.career;

    const elRoadmapVal = document.getElementById("progValRoadmap");
    const elLearningVal = document.getElementById("progValLearning");
    const elTestsVal = document.getElementById("progValTests");
    const elSkillsVal = document.getElementById("progValSkills");
    const elBadgesVal = document.getElementById("progValBadges");
    const elProjectsVal = document.getElementById("progValProjects");

    if (elRoadmapVal) elRoadmapVal.textContent = `${cr.completedStepsCount}/${cr.totalStepsCount} steps`;
    if (elLearningVal) elLearningVal.textContent = `${ov.learningCompleted} completed`;
    if (elTestsVal) elTestsVal.textContent = `${ov.skillTestAvgPct}% average`;
    if (elSkillsVal) elSkillsVal.textContent = `${ov.skillsUnlocked} unlocked`;
    if (elBadgesVal) elBadgesVal.textContent = `${ov.badgesEarned} earned`;
    if (elProjectsVal) elProjectsVal.textContent = `${ov.projectsCompleted} completed`;

    // Overview Progress Bars
    setProgressBarWidth("progBarRoadmap", (cr.completedStepsCount / cr.totalStepsCount) * 100);
    setProgressBarWidth("progBarLearning", (ov.learningCompleted / ov.learningTarget) * 100);
    setProgressBarWidth("progBarTests", ov.skillTestAvgPct);
    setProgressBarWidth("progBarSkills", (ov.skillsUnlocked / ov.skillsTarget) * 100);
    setProgressBarWidth("progBarBadges", (ov.badgesEarned / 5) * 100);
    setProgressBarWidth("progBarProjects", (ov.projectsCompleted / ov.projectsTarget) * 100);

    // 3. Career Roadmap Card
    const elCareerTitle = document.getElementById("progCareerTitle");
    const elCareerPct = document.getElementById("progCareerPct");
    const elCareerBar = document.getElementById("progCareerBar");
    const elCompletedSteps = document.getElementById("progCompletedSteps");
    const elCurrentStep = document.getElementById("progCurrentStep");
    const elRemainingSteps = document.getElementById("progRemainingSteps");

    const roadmapPct = Math.round((cr.completedStepsCount / cr.totalStepsCount) * 100);

    if (elCareerTitle) elCareerTitle.textContent = `Career: ${cr.title}`;
    if (elCareerPct) elCareerPct.textContent = `${roadmapPct}% Complete`;
    if (elCareerBar) elCareerBar.style.width = `${roadmapPct}%`;
    if (elCompletedSteps) elCompletedSteps.textContent = `${cr.completedStepsCount} Completed`;
    if (elCurrentStep) elCurrentStep.textContent = `Current: ${cr.currentStepTitle}`;
    if (elRemainingSteps) elRemainingSteps.textContent = `${cr.remainingStepsCount} Remaining`;

    // 4. Skills Progress List
    const skillsListEl = document.getElementById("progTopSkillsList");
    if (skillsListEl) {
      skillsListEl.innerHTML = progressState.topSkills.map(sk => `
        <div class="prog-skill-row">
          <div class="prog-skill-info">
            <span class="prog-skill-name">${sk.icon || '⚡'} ${sk.name}</span>
            <span class="prog-skill-badge ${sk.pct >= 80 ? 'green' : sk.pct >= 65 ? 'cyan' : 'yellow'}">${sk.pct}% · ${sk.mastery}</span>
          </div>
          <div class="prog-skill-bar-track">
            <div class="prog-skill-bar-fill" style="width: ${sk.pct}%; background: ${sk.pct >= 80 ? 'linear-gradient(90deg, #10B981, #059669)' : sk.pct >= 65 ? 'linear-gradient(90deg, #00f5ff, #3B82F6)' : 'linear-gradient(90deg, #F59E0B, #D97706)'}"></div>
          </div>
        </div>
      `).join('');
    }

    // 5. Recent Activity List
    const actListEl = document.getElementById("progActivityList");
    if (actListEl) {
      actListEl.innerHTML = progressState.recentActivity.slice(0, 5).map(act => `
        <div class="prog-act-item">
          <div class="prog-act-icon" style="background: ${act.color}18; color: ${act.color}; border: 1px solid ${act.color}35;">${act.icon}</div>
          <div class="prog-act-content">
            <div class="prog-act-title">${act.title}</div>
            <div class="prog-act-time">${act.time}</div>
          </div>
          <span class="prog-act-tag" style="color:${act.color}; background:${act.color}15; border: 1px solid ${act.color}30;">${act.badgeText}</span>
        </div>
      `).join('');
    }

    // 6. Streak Card
    const elStreakVal = document.getElementById("progStreakVal");
    const elStreakDays = document.getElementById("progStreakDaysContainer");
    if (elStreakVal) elStreakVal.textContent = `${progressState.streak.currentDays} Day Streak`;

    if (elStreakDays) {
      const days = progressState.streak.daysLabels;
      const active = progressState.streak.activeDays;
      elStreakDays.innerHTML = days.map((day, idx) => `
        <div class="prog-streak-day ${active[idx] ? 'active' : ''}" title="${active[idx] ? 'Activity completed' : 'No activity'}">
          <span class="day-letter">${day}</span>
          <span class="day-dot">${active[idx] ? '🔥' : '•'}</span>
        </div>
      `).join('');
    }

    // 7. Next Step Card (MOST IMPORTANT)
    const nextStep = progressState.nextStepOptions[progressState.activeNextStepIndex] || progressState.nextStepOptions[0];
    const elNextBadge = document.getElementById("progNextBadge");
    const elNextTitle = document.getElementById("progNextTitle");
    const elNextDesc = document.getElementById("progNextDesc");
    const elNextBtn = document.getElementById("progNextBtn");

    if (elNextBadge) elNextBadge.textContent = nextStep.badge;
    if (elNextTitle) elNextTitle.textContent = nextStep.title;
    if (elNextDesc) elNextDesc.textContent = nextStep.description;
    if (elNextBtn) {
      elNextBtn.textContent = nextStep.ctaText;
      elNextBtn.setAttribute("data-target", nextStep.targetModule);
    }

    // 8. Notifications Count
    const unreadCount = progressState.notifications.filter(n => n.unread).length;
    const notifBadge = document.getElementById("progNotifBadge");
    if (notifBadge) {
      notifBadge.style.display = unreadCount > 0 ? "flex" : "none";
      notifBadge.textContent = unreadCount;
    }
  }

  function setProgressBarWidth(id, pct) {
    const el = document.getElementById(id);
    if (el) el.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  }

  // Smooth scroll to target section
  function scrollToSection(targetId) {
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Flash highlight on section
      section.classList.add("highlight-flash");
      setTimeout(() => section.classList.remove("highlight-flash"), 1500);
    }
  }

  // Next Step Recommendation Cycling (if user wants another suggestion)
  window.progCycleNextStep = function () {
    if (!progressState) return;
    progressState.activeNextStepIndex = (progressState.activeNextStepIndex + 1) % progressState.nextStepOptions.length;
    saveState();
    renderDashboard();
    if (window.showToast) window.showToast("⚡ Next action recommendation updated!");
  };

  // Toggle Notifications Modal / Dropdown
  window.progToggleNotifDropdown = function () {
    const dd = document.getElementById("progNotifDropdown");
    if (!dd) return;
    const isVisible = dd.style.display === "block";
    dd.style.display = isVisible ? "none" : "block";

    if (!isVisible) {
      // Mark as read
      progressState.notifications.forEach(n => n.unread = false);
      saveState();
      const notifBadge = document.getElementById("progNotifBadge");
      if (notifBadge) notifBadge.style.display = "none";
    }
  };

  // Setup Event Listeners
  function setupListeners() {
    // Next Step CTA button
    const nextBtn = document.getElementById("progNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        const target = this.getAttribute("data-target") || "arena";
        scrollToSection(target);
      });
    }

    // View Roadmap Button -> Navigates to #architect
    const viewRoadmapBtn = document.getElementById("progViewRoadmapBtn");
    if (viewRoadmapBtn) {
      viewRoadmapBtn.addEventListener("click", function () {
        scrollToSection("architect");
      });
    }

    // View All Skills Button -> Navigates to #readiness
    const viewSkillsBtn = document.getElementById("progViewSkillsBtn");
    if (viewSkillsBtn) {
      viewSkillsBtn.addEventListener("click", function () {
        scrollToSection("readiness");
      });
    }

    // Close notification dropdown when clicking outside
    document.addEventListener("click", function (e) {
      const dd = document.getElementById("progNotifDropdown");
      const btn = document.getElementById("progNotifBtn");
      if (dd && dd.style.display === "block") {
        if (!dd.contains(e.target) && !btn.contains(e.target)) {
          dd.style.display = "none";
        }
      }
    });
  }

  // Public API for updating progress when other modules complete actions
  window.GenZProgress = {
    addActivity: function (title, type, color, icon, badgeText) {
      if (!progressState) loadState();
      progressState.recentActivity.unshift({
        id: Date.now(),
        type: type || "general",
        title: title,
        time: "Just now",
        icon: icon || "⚡",
        badgeText: badgeText || "Updated",
        color: color || "#3B82F6"
      });
      if (progressState.recentActivity.length > 10) progressState.recentActivity.pop();
      saveState();
      renderDashboard();
    },

    updateQuizScore: function (scorePct) {
      if (!progressState) loadState();
      const currentAvg = progressState.overview.skillTestAvgPct;
      progressState.overview.skillTestAvgPct = Math.round((currentAvg + scorePct) / 2);
      saveState();
      renderDashboard();
    },

    refresh: function () {
      loadState();
      renderDashboard();
    }
  };

  // Initialize module on DOM ready
  document.addEventListener("DOMContentLoaded", function () {
    loadState();
    renderDashboard();
    setupListeners();
  });

})();
