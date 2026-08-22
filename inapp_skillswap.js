// ============================================================
// inapp_skillswap.js — SkillSwap embedded in GenZ Coded
// ============================================================

const SS_KEY_USERS    = 'genz_ss_users_v1';
const SS_KEY_PROFILE  = 'genz_ss_profile_v1';
const SS_KEY_REQS     = 'genz_ss_reqs_v1';

let ssCurrentFilter   = 'all';
let ssCurrentReqTab   = 'sent';
let ssSelectedEmoji   = '😊';
let ssSelectedLevel   = 'Intermediate';
let ssDetailUserId    = null;

function ssGetUsers()   { try { return JSON.parse(localStorage.getItem(SS_KEY_USERS)) || []; } catch { return []; } }
function ssSaveUsers(d) { localStorage.setItem(SS_KEY_USERS, JSON.stringify(d)); }
function ssGetProfile() { try { return JSON.parse(localStorage.getItem(SS_KEY_PROFILE)); } catch { return null; } }
function ssSaveProfile_data(d) { localStorage.setItem(SS_KEY_PROFILE, JSON.stringify(d)); }
function ssGetReqs()    { try { return JSON.parse(localStorage.getItem(SS_KEY_REQS)) || []; } catch { return []; } }
function ssSaveReqs(d)  { localStorage.setItem(SS_KEY_REQS, JSON.stringify(d)); }
function ssUID()        { return Date.now().toString(36) + Math.random().toString(36).slice(2); }

// ===== SEED DEMO USERS =====
function ssSeed() {
  if (ssGetUsers().length > 0) return;
  const demo = [
    { id: ssUID(), name: 'Priya Mehta',   emoji: '👩‍💻', teaches: 'React.js',         learns: 'UI/UX Design',       level: 'Expert',        bio: '3 years at Swiggy as frontend dev. Teach React hooks & state management.',  portfolio: 'https://github.com/priya-dev', availability: 'Weekends 4PM-7PM', available: true,  whatsapp: '', credits: 5, swapsGiven: 8, swapsTaken: 3 },
    { id: ssUID(), name: 'Aryan Kapoor',  emoji: '🎸', teaches: 'Guitar',           learns: 'Python',             level: 'Expert',        bio: '7+ years exp. Western classical and Bollywood. Beginners welcome!',          portfolio: '',                             availability: 'Evenings 7PM-9PM', available: true,  whatsapp: '', credits: 4, swapsGiven: 6, swapsTaken: 2 },
    { id: ssUID(), name: 'Sneha Tiwari',  emoji: '📊', teaches: 'Data Science',     learns: 'Spanish',            level: 'Intermediate',  bio: 'ML Engineer. Teach Python, Pandas, and basic ML models.',                   portfolio: 'https://kaggle.com/sneha',     availability: 'Saturday mornings',available: true,  whatsapp: '', credits: 3, swapsGiven: 4, swapsTaken: 4 },
    { id: ssUID(), name: 'Rohan Das',     emoji: '📸', teaches: 'Photography',      learns: 'Video Editing',      level: 'Expert',        bio: 'Professional photographer. Portrait, product & event photography.',         portfolio: 'https://behance.net/rohan',    availability: 'Weekends only',    available: false, whatsapp: '', credits: 6, swapsGiven: 10,swapsTaken: 4 },
    { id: ssUID(), name: 'Aisha Khan',    emoji: '🎤', teaches: 'Singing',          learns: 'Graphic Design',     level: 'Expert',        bio: 'Vocalist 10+ years. Teach Hindustani classical + pop. Breath control & raga.', portfolio: '',                           availability: 'Tue & Thu 6PM-8PM', available: true, whatsapp: '', credits: 2, swapsGiven: 3, swapsTaken: 3 },
    { id: ssUID(), name: 'Nisha Patel',   emoji: '🎨', teaches: 'Graphic Design',   learns: 'Python',             level: 'Expert',        bio: 'Freelance designer. Teach Figma, logo design, brand identity.',            portfolio: 'https://behance.net/nisha',    availability: 'Flexible!',        available: true,  whatsapp: '', credits: 7, swapsGiven: 12,swapsTaken: 5 },
    { id: ssUID(), name: 'Dev Sharma',    emoji: '🔬', teaches: 'Physics',          learns: 'Music Production',   level: 'Expert',        bio: 'IIT grad. Teach JEE/NEET physics. 200+ students tutored.',                 portfolio: 'https://linkedin.com/dev',     availability: 'Evenings + Weekends', available: true, whatsapp: '',credits: 4, swapsGiven: 7, swapsTaken: 3 },
    { id: ssUID(), name: 'Vikram Singh',  emoji: '🏋️', teaches: 'Fitness Training', learns: 'Digital Marketing', level: 'Intermediate',  bio: 'Certified personal trainer. Strength, weight loss, home workouts.',         portfolio: '',                             availability: 'Morning 6AM-8AM', available: true,  whatsapp: '', credits: 3, swapsGiven: 5, swapsTaken: 2 },
  ];
  ssSaveUsers(demo);
}

// ===== DOUBLE-MATCH ALGORITHM =====
function ssIsMatch(user, profile) {
  if (!profile) return false;
  const mt = (profile.teaches || '').toLowerCase();
  const ml = (profile.learns || '').toLowerCase();
  const ut = (user.teaches || '').toLowerCase();
  const ul = (user.learns || '').toLowerCase();
  return (ul.includes(mt) || mt.includes(ul)) && (ut.includes(ml) || ml.includes(ut));
}

// ===== TAB SWITCH =====
function ssSwitchTab(tab) {
  ['ssDiscoverPanel','ssSwapPanel','ssMePanel'].forEach(id => { const el = document.getElementById(id); if(el) el.style.display = 'none'; });
  ['ssDiscoverTab','ssSwapTab','ssMeTab'].forEach(id => document.getElementById(id)?.classList.remove('active'));
  if (tab === 'discover') {
    document.getElementById('ssDiscoverPanel').style.display = '';
    document.getElementById('ssDiscoverTab')?.classList.add('active');
    ssRenderFeed();
  } else if (tab === 'swap') {
    document.getElementById('ssSwapPanel').style.display = '';
    document.getElementById('ssSwapTab')?.classList.add('active');
    document.getElementById('ssNotifDot').style.display = 'none';
    ssRenderReqs();
  } else {
    document.getElementById('ssMePanel').style.display = '';
    document.getElementById('ssMeTab')?.classList.add('active');
    ssRenderMeCard();
  }
}

// ===== RENDER FEED =====
function ssRenderFeed() {
  const grid = document.getElementById('ssFeedGrid');
  const empty = document.getElementById('ssEmpty');
  const creditEl = document.getElementById('ssCreditNum');
  if (!grid) return;
  const profile = ssGetProfile();
  if (creditEl && profile) creditEl.textContent = profile.credits ?? 2;

  let users = ssGetUsers();
  const q = (document.getElementById('ssSearch')?.value || '').toLowerCase();
  if (q) users = users.filter(u => u.name.toLowerCase().includes(q) || u.teaches.toLowerCase().includes(q) || u.learns.toLowerCase().includes(q));
  if (ssCurrentFilter === 'match') users = users.filter(u => ssIsMatch(u, profile));
  if (ssCurrentFilter === 'expert') users = users.filter(u => u.level === 'Expert');

  users.sort((a, b) => {
    const sa = ssIsMatch(a, profile) ? 2 : 0;
    const sb = ssIsMatch(b, profile) ? 2 : 0;
    return (sb - sa) || (b.credits - a.credits);
  });

  if (!users.length) { grid.innerHTML = ''; empty.style.display = ''; return; }
  empty.style.display = 'none';
  const reqs = ssGetReqs();
  const lbMap = { Expert: 'ss-b-expert', Intermediate: 'ss-b-inter', Novice: 'ss-b-novice' };

  grid.innerHTML = users.map(u => {
    const match = ssIsMatch(u, profile);
    const lb = lbMap[u.level] || '';
    const existing = reqs.find(r => r.toId === u.id && r.fromId === 'me' && r.status !== 'declined');
    const btnLabel = existing ? (existing.status === 'pending' ? '⏳ Pending' : existing.status === 'accepted' ? '✅ Connected' : '🤝 Request Swap') : '🤝 Request Swap';
    const disabled = existing && ['pending','accepted'].includes(existing.status);
    return `
    <div class="ss-expert-card ${match ? 'ss-match-card' : ''}" onclick="ssOpenDetail('${u.id}')">
      ${match ? '<div class="ss-match-badge">🔥 PERFECT MATCH</div>' : ''}
      <div class="ss-card-head">
        <div class="ss-avatar">${u.emoji}</div>
        <div>
          <div class="ss-cl-name">${u.name}</div>
          <div class="ss-badges">
            <span class="ss-badge ${lb}">${u.level === 'Expert' ? '🏆' : u.level === 'Intermediate' ? '⚡' : '🌱'} ${u.level}</span>
            ${u.available ? '<span class="ss-badge ss-b-avail">🟢 Available</span>' : ''}
          </div>
        </div>
      </div>
      <div class="ss-skill-row teaching"><span class="ss-skill-tag t">Teaches →</span><span class="ss-skill-name">${u.teaches}</span></div>
      <div class="ss-skill-row learning" style="margin-bottom:12px"><span class="ss-skill-tag l">Wants ←</span><span class="ss-skill-name">${u.learns}</span></div>
      ${u.availability ? `<div class="ss-avail-text">⏰ ${u.availability}</div>` : ''}
      <div class="ss-card-footer" onclick="event.stopPropagation()">
        <button class="ss-swap-btn" ${disabled ? 'disabled' : ''} onclick="ssSendRequest('${u.id}')">${btnLabel}</button>
        ${u.portfolio ? `<a class="ss-credit-badge" href="${u.portfolio}" target="_blank" rel="noopener" title="Portfolio">🔗</a>` : ''}
        <span class="ss-credit-badge">⭐${u.credits}</span>
      </div>
    </div>`;
  }).join('');
}

function ssSetFilter(type, btn) {
  ssCurrentFilter = type;
  document.querySelectorAll('.ss-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  ssRenderFeed();
}

// ===== SEND SWAP REQUEST =====
function ssSendRequest(userId) {
  const profile = ssGetProfile();
  if (!profile) { ssOpenSetup(); return; }
  const credits = profile.credits ?? 2;
  if (credits <= 0) { if (typeof showToast === 'function') showToast('❌ No credits! Teach first to earn. 🎓'); return; }
  const reqs = ssGetReqs();
  if (reqs.find(r => r.toId === userId && r.fromId === 'me' && r.status !== 'declined')) { if (typeof showToast === 'function') showToast('⚠️ Request already sent!'); return; }
  const user = ssGetUsers().find(u => u.id === userId);
  if (!user) return;
  const req = { id: ssUID(), fromId: 'me', toId: userId, fromName: profile.name, fromEmoji: profile.emoji, fromTeaches: profile.teaches, fromLearns: profile.learns, toName: user.name, toEmoji: user.emoji, toTeaches: user.teaches, toLearns: user.learns, toWhatsapp: user.whatsapp, status: 'pending', timestamp: Date.now() };
  reqs.push(req);
  ssSaveReqs(reqs);
  if (typeof showToast === 'function') showToast(`🤝 Swap request sent to ${user.name}!`);
  ssRenderFeed();
  // Auto-accept simulation
  setTimeout(() => {
    const r2 = ssGetReqs();
    const r = r2.find(x => x.id === req.id);
    if (r && r.status === 'pending' && Math.random() > 0.3) {
      r.status = 'accepted';
      ssSaveReqs(r2);
      const notif = document.getElementById('ssNotifDot');
      if (notif) notif.style.display = '';
      if (typeof showToast === 'function') showToast(`🎉 ${user.name} accepted your SkillSwap! Go connect! 🚀`);
      ssRenderFeed();
      const ssN = document.getElementById('ssConnCount');
      if (ssN) ssN.textContent = r2.filter(x => x.fromId === 'me' && x.status === 'accepted').length;
    }
  }, 3000 + Math.random() * 4000);
}

// ===== RENDER REQUESTS =====
function ssRenderReqs() {
  const content = document.getElementById('ssReqContent');
  if (!content) return;
  const reqs = ssGetReqs();
  const sent = reqs.filter(r => r.fromId === 'me' && r.status === 'pending');
  const connected = reqs.filter(r => r.fromId === 'me' && r.status === 'accepted');
  const sentCount = document.getElementById('ssSentCount');
  const connCount = document.getElementById('ssConnCount');
  if (sentCount) sentCount.textContent = sent.length;
  if (connCount) connCount.textContent = connected.length;

  if (ssCurrentReqTab === 'sent') {
    if (!sent.length) { content.innerHTML = '<div class="ss-empty-req">📤<p>No pending requests yet. Go discover and send your first swap request!</p></div>'; return; }
    content.innerHTML = sent.map(r => `
      <div class="ss-req-card">
        <div class="ss-req-emj">${r.toEmoji}</div>
        <div class="ss-req-info">
          <div class="ss-req-name">${r.toName}</div>
          <div class="ss-req-sub">⏳ Waiting for acceptance...</div>
          <div class="ss-req-skills"><span class="ss-req-skill teach">Teaches: ${r.toTeaches}</span><span class="ss-req-skill learn">Wants: ${r.toLearns}</span></div>
        </div>
        <div class="ss-req-actions"><button class="ss-btn-decline" onclick="ssCancelReq('${r.id}')">Cancel</button></div>
      </div>`).join('');
  } else {
    if (!connected.length) { content.innerHTML = '<div class="ss-empty-req">✅<p>No connections yet. Send swap requests to start connecting!</p></div>'; return; }
    content.innerHTML = connected.map(r => {
      const waMsg = encodeURIComponent(`Hey ${r.toName}! Our skills match on SkillSwap 🔥 Ready to exchange? I teach ${r.fromTeaches} and want to learn ${r.toTeaches}! (via GenZ Coded)`);
      return `
      <div class="ss-req-card" style="border-color:rgba(16,185,129,0.3)">
        <div class="ss-req-emj">${r.toEmoji}</div>
        <div class="ss-req-info">
          <div class="ss-req-name">${r.toName} <span style="color:#34D399;font-size:11px">✓ Connected</span></div>
          <div class="ss-req-sub">🛡️ First session: public place or video call</div>
          <div class="ss-req-skills"><span class="ss-req-skill teach">Teaches: ${r.toTeaches}</span><span class="ss-req-skill learn">Wants: ${r.toLearns}</span></div>
        </div>
        <div class="ss-req-actions">
          <a class="ss-btn-wa" href="https://wa.me/91${r.toWhatsapp||''}?text=${waMsg}" target="_blank" rel="noopener">💬 WhatsApp</a>
          <button class="ss-btn-done" onclick="ssMarkDone('${r.id}')">✅ Done</button>
        </div>
      </div>`;
    }).join('');
  }
}

function ssReqTab(tab) {
  ssCurrentReqTab = tab;
  document.querySelectorAll('.ss-req-tab').forEach(b => b.classList.remove('active'));
  document.getElementById('ssReq' + tab.charAt(0).toUpperCase() + tab.slice(1))?.classList.add('active');
  ssRenderReqs();
}

function ssCancelReq(id) {
  const reqs = ssGetReqs().filter(r => r.id !== id);
  ssSaveReqs(reqs);
  ssRenderFeed(); ssRenderReqs();
  if (typeof showToast === 'function') showToast('Request cancelled.');
}

function ssMarkDone(id) {
  const profile = ssGetProfile();
  if (profile) { profile.credits = (profile.credits ?? 2) + 1; ssSaveProfile_data(profile); const el = document.getElementById('ssCreditNum'); if(el) el.textContent = profile.credits; }
  const reqs = ssGetReqs();
  const r = reqs.find(x => x.id === id);
  if (r) { r.status = 'completed'; ssSaveReqs(reqs); }
  if (typeof showToast === 'function') showToast('🎉 Session done! +1 Credit earned for teaching! ⭐');
  ssRenderReqs();
}

// ===== ME CARD =====
function ssRenderMeCard() {
  const card = document.getElementById('ssMeCard');
  if (!card) return;
  const p = ssGetProfile();
  if (!p) {
    card.innerHTML = `<div style="text-align:center;padding:32px"><div style="font-size:40px;margin-bottom:12px">👤</div><p style="color:rgba(255,255,255,0.4);margin-bottom:16px">No profile yet</p><button class="module-cta-btn" onclick="ssOpenSetup()">⚡ Create Profile</button></div>`;
    return;
  }
  const lbMap = { Expert: 'ss-b-expert', Intermediate: 'ss-b-inter', Novice: 'ss-b-novice' };
  card.innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px;flex-wrap:wrap">
      <div class="ss-avatar" style="width:56px;height:56px;font-size:26px">${p.emoji}</div>
      <div>
        <div style="font-size:18px;font-weight:800;margin-bottom:6px">${p.name}</div>
        <div class="ss-badges"><span class="ss-badge ${lbMap[p.level]||''}">${p.level}</span> ${p.available ? '<span class="ss-badge ss-b-avail">🟢 Available</span>' : ''}</div>
      </div>
      <div style="margin-left:auto;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.25);padding:8px 16px;border-radius:50px;font-size:16px;font-weight:800;color:#FBBF24">⭐ ${p.credits ?? 2}</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">
      <div class="ss-skill-row teaching" style="margin:0"><span class="ss-skill-tag t">Teaches →</span><span class="ss-skill-name">${p.teaches}</span></div>
      <div class="ss-skill-row learning" style="margin:0"><span class="ss-skill-tag l">Wants ←</span><span class="ss-skill-name">${p.learns}</span></div>
    </div>
    ${p.bio ? `<p style="font-size:13px;color:rgba(255,255,255,0.4);line-height:1.6;margin-bottom:8px">${p.bio}</p>` : ''}
    ${p.availability ? `<p style="font-size:12px;color:rgba(255,255,255,0.35)">⏰ ${p.availability}</p>` : ''}`;
}

// ===== DETAIL MODAL =====
function ssOpenDetail(userId) {
  const user = ssGetUsers().find(u => u.id === userId);
  if (!user) return;
  ssDetailUserId = userId;
  const reqs = ssGetReqs();
  const existing = reqs.find(r => r.toId === userId && r.fromId === 'me' && r.status !== 'declined');
  const connected = existing?.status === 'accepted';
  const pending = existing?.status === 'pending';
  const waMsg = encodeURIComponent(`Hey ${user.name}! Our skills match on GenZ Coded SkillSwap 🔥 Ready to exchange?`);
  const lbMap = { Expert: 'ss-b-expert', Intermediate: 'ss-b-inter', Novice: 'ss-b-novice' };
  document.getElementById('ssDetailContent').innerHTML = `
    <div class="ss-d-head">
      <div class="ss-d-av-row">
        <div class="ss-d-avatar">${user.emoji}</div>
        <div>
          <div class="ss-d-name">${user.name}</div>
          <div class="ss-d-badges">
            <span class="ss-badge ${lbMap[user.level]||''}">${user.level}</span>
            ${user.available ? '<span class="ss-badge ss-b-avail">🟢 Available</span>' : '<span class="ss-badge" style="background:rgba(239,68,68,0.1);color:#F87171;border:1px solid rgba(239,68,68,0.2)">🔴 Busy</span>'}
          </div>
        </div>
      </div>
    </div>
    <div class="ss-d-section">
      <div class="ss-d-label">Skills</div>
      <div class="ss-d-skills-row"><span class="ss-d-skill teach">Teaches: ${user.teaches}</span><span class="ss-d-skill learn">Wants: ${user.learns}</span></div>
    </div>
    ${user.bio ? `<div class="ss-d-section"><div class="ss-d-label">About</div><div class="ss-d-bio">${user.bio}</div></div>` : ''}
    ${user.availability ? `<div class="ss-d-section"><div class="ss-d-label">Availability</div><div class="ss-d-bio">⏰ ${user.availability}</div></div>` : ''}
    <div class="ss-d-section">
      <div class="ss-d-label">Stats</div>
      <div class="ss-d-price-row"><span>Credits: <strong style="color:#FBBF24">${user.credits}</strong></span><span>Taught: <strong style="color:#34D399">${user.swapsGiven}</strong></span><span>Learned: <strong style="color:#A78BFA">${user.swapsTaken}</strong></span></div>
    </div>
    <div class="ss-d-actions">
    ${connected
      ? `<a class="ss-btn-wa" style="width:100%;justify-content:center;padding:14px;font-size:15px" href="https://wa.me/91${user.whatsapp||''}?text=${waMsg}" target="_blank" rel="noopener">💬 Chat on WhatsApp</a>
         <p class="ss-d-safety">🛡️ First session: public place or recorded video call. Never share financial details.</p>`
      : `<button class="ss-swap-btn" style="width:100%;padding:14px;font-size:15px" onclick="ssSendRequest('${user.id}');ssCloseDetail()" ${pending ? 'disabled' : ''}>${pending ? '⏳ Request Sent...' : '🤝 Request Skill Swap'}</button>`}
    ${user.portfolio ? `<a style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px;padding:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;color:rgba(255,255,255,0.6);text-decoration:none;font-size:13px;font-weight:600" href="${user.portfolio}" target="_blank">🔗 View Portfolio / GitHub</a>` : ''}
    <button class="ss-d-report-btn" onclick="ssCloseDetail()">🚨 Report this user</button>
    </div>`;
  document.getElementById('ssDetailModal').classList.add('open');
}
function ssCloseDetail() { document.getElementById('ssDetailModal')?.classList.remove('open'); }

// ===== SETUP MODAL =====
function ssOpenSetup() {
  const p = ssGetProfile();
  if (p) {
    const nameEl = document.getElementById('ssName');
    if (nameEl) nameEl.value = p.name || '';
    const teachEl = document.getElementById('ssTeach');
    if (teachEl) teachEl.value = p.teaches || '';
    const learnEl = document.getElementById('ssLearn');
    if (learnEl) learnEl.value = p.learns || '';
    const bioEl = document.getElementById('ssBio');
    if (bioEl) bioEl.value = p.bio || '';
    const portEl = document.getElementById('ssPortfolio');
    if (portEl) portEl.value = p.portfolio || '';
    const availEl = document.getElementById('ssAvail');
    if (availEl) availEl.value = p.availability || '';
    const toggleEl = document.getElementById('ssAvailToggle');
    if (toggleEl) toggleEl.checked = p.available !== false;
    ssSelectedEmoji = p.emoji || '😊';
    ssSelectedLevel = p.level || 'Intermediate';
    document.querySelectorAll('.ss-ep').forEach(el => el.classList.toggle('selected', el.textContent === ssSelectedEmoji));
    document.querySelectorAll('.ss-level-btn').forEach(btn => btn.classList.toggle('active', btn.textContent.includes(ssSelectedLevel)));
  }
  document.getElementById('ssSetupModal')?.classList.add('open');
}
function ssCloseSetup() { document.getElementById('ssSetupModal')?.classList.remove('open'); }

function ssPickEmoji(el) {
  document.querySelectorAll('.ss-ep').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  ssSelectedEmoji = el.textContent;
}
function ssPickLevel(level, btn) {
  ssSelectedLevel = level;
  document.querySelectorAll('.ss-level-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

const ssToggle = document.getElementById('ssAvailToggle');
const ssToggleText = document.getElementById('ssAvailText');
if (ssToggle && ssToggleText) {
  ssToggle.addEventListener('change', () => {
    ssToggleText.textContent = ssToggle.checked ? 'Available for Swaps' : 'Currently Unavailable';
  });
}

function ssSaveProfile(e) {
  e.preventDefault();
  const existing = ssGetProfile();
  const profile = {
    id: 'me',
    name: document.getElementById('ssName').value.trim(),
    emoji: ssSelectedEmoji,
    teaches: document.getElementById('ssTeach').value.trim(),
    learns: document.getElementById('ssLearn').value.trim(),
    level: ssSelectedLevel,
    bio: document.getElementById('ssBio').value.trim(),
    portfolio: document.getElementById('ssPortfolio').value.trim(),
    availability: document.getElementById('ssAvail').value.trim(),
    available: document.getElementById('ssAvailToggle').checked,
    credits: existing?.credits ?? 2,
    swapsGiven: existing?.swapsGiven ?? 0,
    swapsTaken: existing?.swapsTaken ?? 0,
  };
  ssSaveProfile_data(profile);
  const creditEl = document.getElementById('ssCreditNum');
  if (creditEl) creditEl.textContent = profile.credits;
  ssCloseSetup();
  if (typeof showToast === 'function') showToast(`🎉 Profile saved, ${profile.name}! Start discovering swaps! ⚡`);
  ssSwitchTab('discover');
}

// ===== CLOSE MODALS ON ESC =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { ssCloseSetup(); ssCloseDetail(); bzrCloseModal(); }
});

// ===== INIT =====
ssSeed();
ssRenderFeed();
