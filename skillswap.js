// ============================================================
// SkillSwap — skillswap.js
// ============================================================

// ===== STORAGE KEYS =====
const KEY_PROFILE = 'skillswap_profile_v1';
const KEY_USERS   = 'skillswap_users_v1';
const KEY_REQS    = 'skillswap_requests_v1';

// ===== STATE =====
let currentFilter = 'all';
let currentReqTab = 'incoming';
let selectedEmoji = '😊';
let selectedLevel = 'Intermediate';
let reportingUserId = null;
let currentDetailUserId = null;

// ===== HELPERS =====
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2); }

function getProfile() {
  try { return JSON.parse(localStorage.getItem(KEY_PROFILE)); } catch { return null; }
}
function saveProfile_data(data) { localStorage.setItem(KEY_PROFILE, JSON.stringify(data)); }
function getUsers() {
  try { return JSON.parse(localStorage.getItem(KEY_USERS)) || []; } catch { return []; }
}
function saveUsers(data) { localStorage.setItem(KEY_USERS, JSON.stringify(data)); }
function getRequests() {
  try { return JSON.parse(localStorage.getItem(KEY_REQS)) || []; } catch { return []; }
}
function saveRequests(data) { localStorage.setItem(KEY_REQS, JSON.stringify(data)); }

function showToast(msg, duration = 3200) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), duration);
}

// ===== CREDITS =====
function getCredits() {
  const p = getProfile();
  return p ? (p.credits ?? 2) : 2;
}
function updateCreditsUI() {
  const c = getCredits();
  document.getElementById('creditCount').textContent = c;
  // render on profile page if open
  renderProfilePage();
}
function adjustCredits(delta, reason) {
  const p = getProfile();
  if (!p) return;
  p.credits = Math.max(0, (p.credits ?? 2) + delta);
  saveProfile_data(p);
  updateCreditsUI();
}

// ===== NAVBAR =====
function setActiveNav(id) {
  ['navFeed','navRequests','navProfile'].forEach(n => {
    document.getElementById(n)?.classList.remove('active');
  });
  document.getElementById(id)?.classList.add('active');
}

// ===== PAGE NAVIGATION =====
function showPage(page) {
  document.getElementById('landingPage').style.display = 'none';
  document.getElementById('feedPage').style.display = 'none';
  document.getElementById('requestsPage').style.display = 'none';
  document.getElementById('profilePage').style.display = 'none';

  if (page === 'feed') {
    document.getElementById('feedPage').style.display = '';
    setActiveNav('navFeed');
    renderFeed();
  } else if (page === 'requests') {
    document.getElementById('requestsPage').style.display = '';
    setActiveNav('navRequests');
    renderRequests();
    document.getElementById('navNotifDot').style.display = 'none';
  } else if (page === 'profile') {
    const p = getProfile();
    if (!p) { openSetupModal(); return; }
    document.getElementById('profilePage').style.display = '';
    setActiveNav('navProfile');
    renderProfilePage();
  }
}

function skipToFeed() {
  showPage('feed');
}

// ===== SEED DEMO USERS =====
function seedDemoUsers() {
  if (getUsers().length > 0) return;
  const demo = [
    { id: uid(), name: 'Priya Mehta', emoji: '👩‍💻', teaches: 'React.js', learns: 'UI/UX Design', level: 'Expert', bio: '3 years at Swiggy as a frontend dev. Love teaching React hooks, state management, and building real projects.', portfolio: 'https://github.com/priya-dev', availability: 'Weekends 4PM-7PM', available: true, whatsapp: '', credits: 5, verified: true, swapsGiven: 8, swapsTaken: 3 },
    { id: uid(), name: 'Aryan Kapoor', emoji: '🎸', teaches: 'Guitar', learns: 'Python', level: 'Expert', bio: '7+ years experience. Teach Western classical and Bollywood style. Beginners welcome — patience guaranteed!', portfolio: '', availability: 'Evenings Mon-Fri 7PM-9PM', available: true, whatsapp: '', credits: 4, verified: false, swapsGiven: 6, swapsTaken: 2 },
    { id: uid(), name: 'Sneha Tiwari', emoji: '📊', teaches: 'Data Science', learns: 'Spanish', level: 'Intermediate', bio: 'ML Engineer. Teach Python, Pandas, EDA, and basic ML models. Portfolio on Kaggle. Open to 1-on-1 sessions.', portfolio: 'https://kaggle.com/sneha', availability: 'Saturday mornings', available: true, whatsapp: '', credits: 3, verified: true, swapsGiven: 4, swapsTaken: 4 },
    { id: uid(), name: 'Rohan Das', emoji: '📸', teaches: 'Photography', learns: 'Video Editing', level: 'Expert', bio: 'Professional photographer. 5yr experience in portrait, product, and event photography. Adobe Lightroom expert.', portfolio: 'https://behance.net/rohan', availability: 'Weekends', available: false, whatsapp: '', credits: 6, verified: true, swapsGiven: 10, swapsTaken: 4 },
    { id: uid(), name: 'Aisha Khan', emoji: '🎤', teaches: 'Singing', learns: 'Graphic Design', level: 'Expert', bio: 'Vocalist for 10+ years. Hindustani classical + pop. I teach breath control, ragas, and song arrangement.', portfolio: 'https://youtube.com/@aisha', availability: 'Tue & Thu 6PM-8PM', available: true, whatsapp: '', credits: 2, verified: false, swapsGiven: 3, swapsTaken: 3 },
    { id: uid(), name: 'Vikram Singh', emoji: '🏋️', teaches: 'Fitness Training', learns: 'Digital Marketing', level: 'Intermediate', bio: 'Certified personal trainer. Specialize in strength training, weight loss, and home workouts. Online sessions available.', portfolio: '', availability: 'Morning 6AM-8AM daily', available: true, whatsapp: '', credits: 3, verified: false, swapsGiven: 5, swapsTaken: 2 },
    { id: uid(), name: 'Nisha Patel', emoji: '🎨', teaches: 'Graphic Design', learns: 'Python', level: 'Expert', bio: 'Freelance designer at Adobe. Teach Figma, logo design, brand identity, and social media design systems.', portfolio: 'https://behance.net/nisha', availability: 'Flexible — message me!', available: true, whatsapp: '', credits: 7, verified: true, swapsGiven: 12, swapsTaken: 5 },
    { id: uid(), name: 'Dev Sharma', emoji: '🔬', teaches: 'Physics', learns: 'Music Production', level: 'Expert', bio: 'IIT graduate. Teach JEE/NEET physics, problem-solving approach, and concept clarity. 200+ students tutored.', portfolio: 'https://linkedin.com/dev', availability: 'Evenings + Weekends', available: true, whatsapp: '', credits: 4, verified: true, swapsGiven: 7, swapsTaken: 3 },
  ];
  saveUsers(demo);
}

// ===== DOUBLE-MATCH ALGORITHM =====
function isMatch(user, myProfile) {
  if (!myProfile) return false;
  const myTeach = (myProfile.teaches || '').toLowerCase();
  const myLearn = (myProfile.learns || '').toLowerCase();
  const theirTeach = (user.teaches || '').toLowerCase();
  const theirLearn = (user.learns || '').toLowerCase();
  // Perfect match: what I teach = what they want, what they teach = what I want
  return theirLearn.includes(myTeach) && theirTeach.includes(myLearn);
}

function getMatchScore(user, myProfile) {
  if (!myProfile) return 0;
  const myTeach = (myProfile.teaches || '').toLowerCase();
  const myLearn = (myProfile.learns || '').toLowerCase();
  const theirTeach = (user.teaches || '').toLowerCase();
  const theirLearn = (user.learns || '').toLowerCase();
  let score = 0;
  if (theirLearn.includes(myTeach) || myTeach.includes(theirLearn)) score += 2;
  if (theirTeach.includes(myLearn) || myLearn.includes(theirTeach)) score += 2;
  return score;
}

// ===== RENDER FEED =====
function renderFeed() {
  const profile = getProfile();
  const users = getUsers();
  const search = (document.getElementById('feedSearch')?.value || '').toLowerCase();

  let filtered = users.filter(u => {
    if (currentFilter === 'match') return isMatch(u, profile);
    if (currentFilter === 'expert') return u.level === 'Expert';
    if (currentFilter === 'available') return u.available;
    return true;
  });

  if (search) {
    filtered = filtered.filter(u =>
      u.name.toLowerCase().includes(search) ||
      u.teaches.toLowerCase().includes(search) ||
      u.learns.toLowerCase().includes(search)
    );
  }

  // Sort — matches first
  filtered.sort((a, b) => {
    const sa = getMatchScore(a, profile);
    const sb = getMatchScore(b, profile);
    if (sb !== sa) return sb - sa;
    return b.credits - a.credits;
  });

  const grid = document.getElementById('feedGrid');
  const empty = document.getElementById('emptyFeed');

  // Update subtitle
  if (profile) {
    const matchCount = users.filter(u => isMatch(u, profile)).length;
    document.getElementById('feedSubtitle').textContent =
      matchCount > 0
        ? `🔥 ${matchCount} perfect match${matchCount > 1 ? 'es' : ''} found for your profile!`
        : 'Explore all skill swappers near you';
  }

  if (!filtered.length) {
    grid.innerHTML = '';
    empty.style.display = '';
    return;
  }
  empty.style.display = 'none';

  const requests = getRequests();

  grid.innerHTML = filtered.map(user => {
    const match = isMatch(user, profile);
    const levelBadge = { Expert: 'badge-expert', Intermediate: 'badge-intermediate', Novice: 'badge-novice' }[user.level] || '';
    const existingReq = requests.find(r => r.toId === user.id && r.fromId === 'me' && r.status !== 'declined');
    const btnLabel = existingReq
      ? (existingReq.status === 'pending' ? '⏳ Pending' : existingReq.status === 'accepted' ? '✅ Connected' : '🤝 Request Swap')
      : '🤝 Request Swap';
    const btnDisabled = existingReq && ['pending','accepted'].includes(existingReq.status);
    const credits = user.credits ?? 0;

    return `
    <div class="expert-card ${match ? 'match-card' : ''}" onclick="openDetailModal('${user.id}')">
      ${match ? '<div class="match-ribbon">🔥 PERFECT MATCH</div>' : ''}
      <div class="card-head">
        <div class="card-avatar ${user.available ? 'available-avatar' : ''}">${user.emoji}</div>
        <div class="card-name-row">
          <div class="card-name">${user.name}</div>
          <div class="card-badges">
            <span class="badge ${levelBadge}">${user.level === 'Expert' ? '🏆' : user.level === 'Intermediate' ? '⚡' : '🌱'} ${user.level}</span>
            ${user.verified ? '<span class="badge badge-verified">✓ Verified</span>' : ''}
            ${user.available ? '<span class="badge badge-available">🟢 Available</span>' : ''}
          </div>
        </div>
      </div>
      <div class="card-skills">
        <div class="skill-row teaching">
          <span class="skill-tag t">Teaches →</span>
          <span class="skill-name">${user.teaches}</span>
        </div>
        <div class="skill-row learning">
          <span class="skill-tag l">Wants ←</span>
          <span class="skill-name">${user.learns}</span>
        </div>
      </div>
      ${user.availability ? `<div class="card-availability"><span class="avail-dot"></span>${user.availability}</div>` : ''}
      <div class="card-footer" onclick="event.stopPropagation()">
        <button class="btn-swap" ${btnDisabled ? 'disabled' : ''} onclick="sendSwapRequest('${user.id}')">${btnLabel}</button>
        ${user.portfolio ? `<a class="btn-portfolio" href="${user.portfolio}" target="_blank" title="View Portfolio">🔗</a>` : ''}
        <span class="btn-credit">⭐ ${credits}</span>
      </div>
    </div>`;
  }).join('');
}

// ===== FILTER =====
function setFilter(type, btn) {
  currentFilter = type;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderFeed();
}

// ===== SEND SWAP REQUEST =====
function sendSwapRequest(userId) {
  const profile = getProfile();
  if (!profile) {
    showToast('⚠️ Please setup your profile first!');
    openSetupModal();
    return;
  }
  if (getCredits() <= 0) {
    showToast('❌ No credits! Teach someone first to earn credits. 🎓', 4000);
    return;
  }
  const requests = getRequests();
  // Check already exists
  if (requests.find(r => r.toId === userId && r.fromId === 'me' && r.status !== 'declined')) {
    showToast('⚠️ Request already sent!');
    return;
  }
  const user = getUsers().find(u => u.id === userId);
  if (!user) return;

  const req = {
    id: uid(), fromId: 'me', toId: userId,
    fromName: profile.name, fromEmoji: profile.emoji,
    fromTeaches: profile.teaches, fromLearns: profile.learns,
    toName: user.name, toEmoji: user.emoji,
    toTeaches: user.teaches, toLearns: user.learns,
    toWhatsapp: user.whatsapp,
    status: 'pending', timestamp: Date.now()
  };
  requests.push(req);
  saveRequests(requests);

  showToast(`🤝 Swap request sent to ${user.name}! Waiting for acceptance...`, 3500);
  renderFeed();

  // Simulate auto-accept for demo after delay
  setTimeout(() => {
    const reqs = getRequests();
    const r = reqs.find(r => r.id === req.id);
    if (r && r.status === 'pending') {
      // 70% chance of auto-accept in demo
      if (Math.random() > 0.3) {
        r.status = 'accepted';
        saveRequests(reqs);
        document.getElementById('navNotifDot').style.display = '';
        showToast(`🎉 ${user.name} accepted your swap request! Go connect! 🚀`, 4000);
        renderFeed();
        // Auto-update connected count
        setTimeout(() => { if (document.getElementById('requestsPage').style.display !== 'none') renderRequests(); }, 500);
      }
    }
  }, 3000 + Math.random() * 4000);
}

// ===== RENDER REQUESTS =====
function renderRequests() {
  const requests = getRequests();
  const content = document.getElementById('requestsContent');

  const incoming = requests.filter(r => r.toId === 'me'); // simulated
  const sent = requests.filter(r => r.fromId === 'me' && r.status === 'pending');
  const connected = requests.filter(r => r.fromId === 'me' && r.status === 'accepted');

  document.getElementById('incomingCount').textContent = incoming.length;
  document.getElementById('sentCount').textContent = sent.length;
  document.getElementById('connectedCount').textContent = connected.length;

  if (currentReqTab === 'incoming') {
    if (!incoming.length) {
      content.innerHTML = '<div class="empty-requests">📭<p>No incoming requests yet.<br/>Share your profile to get discovered!</p></div>';
      return;
    }
    content.innerHTML = incoming.map(r => `
      <div class="request-card" id="req-${r.id}">
        <div class="req-avatar">${r.fromEmoji}</div>
        <div class="req-info">
          <div class="req-name">${r.fromName}</div>
          <div class="req-sub">Wants to swap skills with you</div>
          <div class="req-skills">
            <span class="req-skill-badge teach">Teaches: ${r.fromTeaches}</span>
            <span class="req-skill-badge learn">Wants: ${r.fromLearns}</span>
          </div>
        </div>
        <div class="req-actions">
          <button class="btn-accept" onclick="acceptRequest('${r.id}')">✅ Accept</button>
          <button class="btn-decline" onclick="declineRequest('${r.id}')">✕</button>
        </div>
      </div>`).join('');
  } else if (currentReqTab === 'sent') {
    if (!sent.length) {
      content.innerHTML = '<div class="empty-requests">📤<p>No pending requests.<br/>Go discover and send your first swap request!</p></div>';
      return;
    }
    content.innerHTML = sent.map(r => `
      <div class="request-card">
        <div class="req-avatar">${r.toEmoji}</div>
        <div class="req-info">
          <div class="req-name">${r.toName}</div>
          <div class="req-sub">⏳ Waiting for acceptance...</div>
          <div class="req-skills">
            <span class="req-skill-badge teach">They teach: ${r.toTeaches}</span>
            <span class="req-skill-badge learn">They want: ${r.toLearns}</span>
          </div>
        </div>
        <div class="req-actions">
          <button class="btn-decline" onclick="cancelRequest('${r.id}')">Cancel</button>
        </div>
      </div>`).join('');
  } else {
    if (!connected.length) {
      content.innerHTML = '<div class="empty-requests">🤝<p>No connections yet.<br/>Send swap requests to start connecting!</p></div>';
      return;
    }
    content.innerHTML = connected.map(r => {
      const waMsg = encodeURIComponent(`Hey ${r.toName}! Our skills match on SkillSwap 🔥 Ready to exchange? I teach ${r.fromTeaches} and want to learn ${r.toTeaches}!`);
      const waLink = `https://wa.me/91${r.toWhatsapp || ''}?text=${waMsg}`;
      return `
      <div class="request-card" style="border-color:rgba(16,185,129,0.3)">
        <div class="req-avatar">${r.toEmoji}</div>
        <div class="req-info">
          <div class="req-name">${r.toName} <span style="color:var(--green-light);font-size:12px">✓ Connected</span></div>
          <div class="req-sub">🛡️ Safety Tip: First session in a public place or video call</div>
          <div class="req-skills">
            <span class="req-skill-badge teach">Teaches: ${r.toTeaches}</span>
            <span class="req-skill-badge learn">Wants: ${r.toLearns}</span>
          </div>
        </div>
        <div class="req-actions">
          <a class="btn-wa-connect" href="${waLink}" target="_blank" rel="noopener">💬 WhatsApp</a>
          <button class="btn-decline" onclick="markTaught('${r.id}')">✅ Session Done</button>
        </div>
      </div>`;
    }).join('');
  }
}

function switchReqTab(tab) {
  currentReqTab = tab;
  ['tabIncoming','tabSent','tabConnected'].forEach(t => document.getElementById(t)?.classList.remove('active'));
  document.getElementById('tab' + tab.charAt(0).toUpperCase() + tab.slice(1))?.classList.add('active');
  renderRequests();
}

function acceptRequest(reqId) {
  const reqs = getRequests();
  const r = reqs.find(r => r.id === reqId);
  if (!r) return;
  r.status = 'accepted';
  // Reverse — now it's a sent one from user
  r.fromId = 'me'; r.toId = 'them';
  saveRequests(reqs);
  // Gain credit for accepting to teach
  adjustCredits(1, 'Accepted a teaching swap');
  showToast(`✅ Connected with ${r.fromName}! You earned +1 Credit for agreeing to teach! 🌟`, 4000);
  renderRequests();
}

function declineRequest(reqId) {
  const reqs = getRequests();
  const idx = reqs.findIndex(r => r.id === reqId);
  if (idx > -1) { reqs[idx].status = 'declined'; saveRequests(reqs); }
  showToast('Request declined.');
  renderRequests();
}

function cancelRequest(reqId) {
  const reqs = getRequests();
  const idx = reqs.findIndex(r => r.id === reqId);
  if (idx > -1) reqs.splice(idx, 1);
  saveRequests(reqs);
  showToast('Request cancelled.');
  renderFeed();
  renderRequests();
}

function markTaught(reqId) {
  adjustCredits(1, 'Completed a teaching session');
  showToast('🎉 Session marked done! +1 Credit earned for teaching! 🌟', 4000);
  const reqs = getRequests();
  const r = reqs.find(r => r.id === reqId);
  if (r) { r.status = 'completed'; saveRequests(reqs); }
  renderRequests();
}

// ===== OPEN DETAIL MODAL =====
function openDetailModal(userId) {
  const user = getUsers().find(u => u.id === userId);
  if (!user) return;
  currentDetailUserId = userId;

  const levelBadge = { Expert: 'badge-expert', Intermediate: 'badge-intermediate', Novice: 'badge-novice' }[user.level] || '';
  const requests = getRequests();
  const existingReq = requests.find(r => r.toId === userId && r.fromId === 'me' && r.status !== 'declined');
  const connected = existingReq?.status === 'accepted';
  const pending = existingReq?.status === 'pending';

  const waMsg = encodeURIComponent(`Hey ${user.name}! Our skills match on SkillSwap 🔥 Ready to exchange?`);
  const waLink = `https://wa.me/91${user.whatsapp || ''}?text=${waMsg}`;

  document.getElementById('detailContent').innerHTML = `
    <div class="dm-head">
      <div class="dm-avatar-row">
        <div class="dm-avatar">${user.emoji}</div>
        <div>
          <div class="dm-name">${user.name}</div>
          <div class="dm-badges">
            <span class="badge ${levelBadge}">${user.level}</span>
            ${user.verified ? '<span class="badge badge-verified">✓ Verified</span>' : ''}
            ${user.available ? '<span class="badge badge-available">🟢 Available</span>' : '<span class="badge" style="background:rgba(239,68,68,0.1);color:#F87171;border:1px solid rgba(239,68,68,0.2)">🔴 Busy</span>'}
          </div>
        </div>
      </div>
    </div>
    <div class="dm-section">
      <div class="dm-section-title">🎓 Skills</div>
      <div class="dm-skills-row">
        <span class="dm-skill teach">Teaches: ${user.teaches}</span>
        <span class="dm-skill learn">Wants: ${user.learns}</span>
      </div>
    </div>
    ${user.bio ? `<div class="dm-section"><div class="dm-section-title">📝 About</div><div class="dm-bio">${user.bio}</div></div>` : ''}
    ${user.availability ? `<div class="dm-section"><div class="dm-section-title">🕐 Availability</div><div class="dm-bio">⏰ ${user.availability}</div></div>` : ''}
    <div class="dm-section">
      <div class="dm-section-title">⭐ Skill Credits & Swaps</div>
      <div class="dm-bio" style="display:flex;gap:20px">
        <span>Credits: <strong style="color:var(--orange)">${user.credits}</strong></span>
        <span>Taught: <strong style="color:var(--green-light)">${user.swapsGiven}</strong></span>
        <span>Learned: <strong style="color:var(--violet-light)">${user.swapsTaken}</strong></span>
      </div>
    </div>
    <div class="dm-actions">
      ${connected
        ? `<a class="btn-wa-connect" style="width:100%;justify-content:center;padding:14px" href="${waLink}" target="_blank" rel="noopener">💬 Chat on WhatsApp</a>
           <p class="dm-safety">🛡️ Always conduct your first session in a public place or via a recorded video call. Never share financial details.</p>`
        : `<button class="btn-swap" style="width:100%;padding:14px;font-size:15px" onclick="sendSwapRequest('${user.id}');closeDetailModal()" ${pending ? 'disabled' : ''}>${pending ? '⏳ Request Sent — Waiting...' : '🤝 Request Skill Swap'}</button>`}
      ${user.portfolio ? `<a class="btn-portfolio" href="${user.portfolio}" target="_blank" style="width:100%;justify-content:center;margin-top:10px;padding:12px">🔗 View Portfolio / GitHub</a>` : ''}
      <button class="btn-report-link" onclick="closeDetailModal();openReportModal('${user.id}')">🚨 Report this user</button>
    </div>`;

  document.getElementById('detailModal').classList.add('open');
}

function closeDetailModal() { document.getElementById('detailModal').classList.remove('open'); }

// ===== REPORT MODAL =====
function openReportModal(userId) {
  reportingUserId = userId;
  document.getElementById('reportModal').classList.add('open');
}
function closeReportModal() {
  reportingUserId = null;
  document.getElementById('reportModal').classList.remove('open');
}
function submitReport(reason) {
  closeReportModal();
  showToast(`🚨 Report submitted: "${reason}". We'll review within 24 hours. Thank you! 🛡️`, 4000);
}

// ===== SETUP MODAL =====
function openSetupModal() {
  const p = getProfile();
  if (p) {
    document.getElementById('setupName').value = p.name || '';
    selectedEmoji = p.emoji || '😊';
    document.querySelectorAll('.ep-option').forEach(el => {
      el.classList.toggle('selected', el.textContent === selectedEmoji);
    });
    document.getElementById('setupTeach').value = p.teaches || '';
    document.getElementById('setupLearn').value = p.learns || '';
    document.getElementById('setupBio').value = p.bio || '';
    document.getElementById('setupPortfolio').value = p.portfolio || '';
    document.getElementById('setupWhatsapp').value = p.whatsapp || '';
    document.getElementById('setupAvailability').value = p.availability || '';
    document.getElementById('setupAvailable').checked = p.available !== false;
    selectedLevel = p.level || 'Intermediate';
    document.querySelectorAll('.level-btn').forEach(btn => {
      btn.classList.toggle('active', btn.textContent.includes(selectedLevel));
    });
  }
  document.getElementById('setupModal').classList.add('open');
}
function closeSetupModal() { document.getElementById('setupModal').classList.remove('open'); }

function selectEmoji(el) {
  document.querySelectorAll('.ep-option').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  selectedEmoji = el.textContent;
}
function selectLevel(level, btn) {
  selectedLevel = level;
  document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// Toggle label update
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('setupAvailable');
  const label = document.getElementById('toggleLabel');
  if (toggle && label) {
    toggle.addEventListener('change', () => {
      label.textContent = toggle.checked ? 'Available for Swaps' : 'Unavailable';
    });
  }
});

function saveProfile(e) {
  e.preventDefault();
  const existing = getProfile();
  const profile = {
    id: 'me',
    name: document.getElementById('setupName').value.trim(),
    emoji: selectedEmoji,
    teaches: document.getElementById('setupTeach').value.trim(),
    learns: document.getElementById('setupLearn').value.trim(),
    level: selectedLevel,
    bio: document.getElementById('setupBio').value.trim(),
    portfolio: document.getElementById('setupPortfolio').value.trim(),
    whatsapp: document.getElementById('setupWhatsapp').value.trim(),
    availability: document.getElementById('setupAvailability').value.trim(),
    available: document.getElementById('setupAvailable').checked,
    credits: existing?.credits ?? 2,
    verified: existing?.verified ?? false,
    swapsGiven: existing?.swapsGiven ?? 0,
    swapsTaken: existing?.swapsTaken ?? 0,
  };
  saveProfile_data(profile);
  document.getElementById('navAvatarEmoji').textContent = profile.emoji;
  updateCreditsUI();
  closeSetupModal();
  showToast(`🎉 Profile saved! Welcome to SkillSwap, ${profile.name}! ⚡`, 3500);
  showPage('feed');
}

// ===== PROFILE PAGE =====
function renderProfilePage() {
  const p = getProfile();
  const bigCard = document.getElementById('profileCardBig');
  const creditDisp = document.getElementById('creditDisplay');
  const stats = document.getElementById('profileStats');
  if (!bigCard) return;

  if (!p) {
    bigCard.innerHTML = `<div style="text-align:center;padding:40px">
      <div style="font-size:48px;margin-bottom:16px">👤</div>
      <h3 style="margin-bottom:12px">No Profile Yet</h3>
      <button class="btn-swap" onclick="openSetupModal()">⚡ Create Profile</button>
    </div>`;
    return;
  }

  const levelBadge = { Expert: 'badge-expert', Intermediate: 'badge-intermediate', Novice: 'badge-novice' }[p.level] || '';
  bigCard.innerHTML = `
    <div style="display:flex;align-items:center;gap:20px;margin-bottom:20px;flex-wrap:wrap">
      <div class="dm-avatar" style="width:72px;height:72px;font-size:36px">${p.emoji}</div>
      <div>
        <div style="font-size:22px;font-weight:800;margin-bottom:6px">${p.name}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <span class="badge ${levelBadge}">${p.level}</span>
          ${p.available ? '<span class="badge badge-available">🟢 Available</span>' : '<span class="badge" style="background:rgba(239,68,68,0.1);color:#F87171;border:1px solid rgba(239,68,68,0.2)">🔴 Unavailable</span>'}
        </div>
      </div>
      <button class="btn-setup-mini" style="margin-left:auto" onclick="openSetupModal()">✏️ Edit Profile</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
      <div class="skill-row teaching" style="margin:0"><span class="skill-tag t">Teaches →</span><span class="skill-name">${p.teaches}</span></div>
      <div class="skill-row learning" style="margin:0"><span class="skill-tag l">Wants ←</span><span class="skill-name">${p.learns}</span></div>
    </div>
    ${p.bio ? `<p style="font-size:14px;color:var(--text-muted);margin-bottom:12px;line-height:1.6">${p.bio}</p>` : ''}
    ${p.availability ? `<p style="font-size:13px;color:var(--text-muted)">🕐 ${p.availability}</p>` : ''}
    ${p.portfolio ? `<a href="${p.portfolio}" target="_blank" style="display:inline-flex;align-items:center;gap:8px;color:var(--violet-light);font-size:13px;margin-top:10px;text-decoration:none">🔗 View My Portfolio</a>` : ''}`;

  const credits = p.credits ?? 2;
  const maxVisible = Math.max(credits, 6);
  if (creditDisp) creditDisp.innerHTML = `
    <div class="credit-big">${credits}</div>
    <div class="credit-bar-wrap">
      <div class="credit-bar-label">Credit Balance</div>
      <div class="credit-bar"><div class="credit-bar-fill" style="width:${Math.min(100, (credits/maxVisible)*100)}%"></div></div>
    </div>`;

  if (stats) stats.innerHTML = `
    <div class="stat-row"><span>Sessions Taught</span><span class="stat-val">${p.swapsGiven}</span></div>
    <div class="stat-row"><span>Sessions Learned</span><span class="stat-val">${p.swapsTaken}</span></div>
    <div class="stat-row"><span>Current Credits</span><span class="stat-val" style="color:var(--orange)">⭐ ${credits}</span></div>
    <div class="stat-row"><span>Profile Status</span><span class="stat-val">${p.available ? '🟢 Active' : '🔴 Away'}</span></div>`;
}

function resetProfile() {
  if (!confirm('Reset your profile? This cannot be undone.')) return;
  localStorage.removeItem(KEY_PROFILE);
  localStorage.removeItem(KEY_REQS);
  document.getElementById('navAvatarEmoji').textContent = '😊';
  document.getElementById('creditCount').textContent = '2';
  showToast('Profile reset. Starting fresh!');
  showPage('feed');
  document.getElementById('landingPage').style.display = '';
  document.getElementById('feedPage').style.display = 'none';
}

// ===== KEYBOARD =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeSetupModal(); closeDetailModal(); closeReportModal(); }
});

// ===== PARTICLES =====
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function spawnParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? '124,58,237' : '16,185,129'
    };
  }

  for (let i = 0; i < 80; i++) particles.push(spawnParticle());

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
        const np = spawnParticle();
        p.x = np.x; p.y = np.y;
      }
    });
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
})();

// ===== ANIMATE LANDING STATS =====
function animateLandingStat() {
  const el = document.getElementById('statUsers');
  if (!el) return;
  let n = 0; const target = getUsers().length + 120;
  const step = () => {
    n = Math.min(n + Math.ceil((target - n) / 12), target);
    el.textContent = n + '+';
    if (n < target) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ===== INIT =====
seedDemoUsers();
animateLandingStat();
const profile = getProfile();
if (profile) {
  document.getElementById('navAvatarEmoji').textContent = profile.emoji;
  document.getElementById('creditCount').textContent = profile.credits ?? 2;
  // Show feed directly if profile exists
  document.getElementById('landingPage').style.display = 'none';
  showPage('feed');
} else {
  document.getElementById('landingPage').style.display = '';
}

console.log('%c⚡ SkillSwap', 'color:#A78BFA;font-size:22px;font-weight:900;font-family:monospace');
console.log('%cTrade Skills. Not Money. 🌟', 'color:#34D399;font-size:13px;font-family:monospace');
