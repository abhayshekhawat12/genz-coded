// ============================================================
// GenZ Coded — app.js  (Complete Version)
// ============================================================

// =================== GEMINI API KEY (Auto-Init) ===================
// Pre-load saved key from localStorage
let GEMINI_API_KEY = localStorage.getItem('genz_gemini_key') || 'AIzaSyDQOfkNgZ8wBOwT1KpP8L6sL-_GaFq3oRc';
const _apiInput = document.getElementById('apiKeyInput');
if (_apiInput && GEMINI_API_KEY) _apiInput.value = GEMINI_API_KEY;

// =================== MATRIX RAIN ===================
(function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let cols, drops;
  const chars = 'アカサタナハマヤラワBCDEF0123456789{}[]<>/\\|घखगचज';

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    cols = Math.floor(canvas.width / 20);
    drops = Array(cols).fill(1);
  }

  function draw() {
    ctx.fillStyle = 'rgba(3,7,18,0.055)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drops.forEach((y, i) => {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const brightness = Math.random() > 0.95;
      ctx.fillStyle = brightness ? '#ffffff' : '#00f5ff';
      ctx.font = `${brightness ? 'bold ' : ''}13px JetBrains Mono, monospace`;
      ctx.fillText(char, i * 20, y * 20);
      if (y * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }

  resize();
  window.addEventListener('resize', resize);
  setInterval(draw, 45);
})();

// =================== NAVBAR ===================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

if (navToggle) navToggle.addEventListener('click', () => navLinksEl.classList.toggle('open'));
if (navLinksEl) navLinksEl.querySelectorAll('a').forEach(l => l.addEventListener('click', () => navLinksEl.classList.remove('open')));

// =================== ANIMATED COUNTERS ===================
let countersRun = false;
function animateCounters() {
  if (countersRun) return;
  countersRun = true;
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = +el.dataset.target;
    const dur = 2000;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.floor(e * target).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  new IntersectionObserver(([e]) => { if (e.isIntersecting) animateCounters(); }, { threshold: 0.4 }).observe(heroStats);
}

// =================== SCROLL ANIMATIONS ===================
new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 }).observe(document.body);

document.querySelectorAll('.fade-in').forEach(el => {
  new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add('visible'); }, { threshold: 0.1 }).observe(el);
});

// Pillar cards stagger
const pillarCards = document.querySelectorAll('.pillar-card');
pillarCards.forEach((c, i) => {
  c.style.opacity = '0';
  c.style.transform = 'translateY(24px)';
  c.style.transition = `opacity 0.55s ease ${i * 90}ms, transform 0.55s ease ${i * 90}ms, border-color 0.3s, box-shadow 0.3s`;
});
const pillarsEl = document.querySelector('.pillars-section');
if (pillarsEl) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) pillarCards.forEach(c => { c.style.opacity = '1'; c.style.transform = 'none'; });
  }, { threshold: 0.1 }).observe(pillarsEl);
}

// =================== TOAST ===================
function showToast(msg, type = 'info', duration = 3200) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.style.borderColor = type === 'success' ? 'rgba(34,197,94,0.4)' :
                             type === 'error'   ? 'rgba(239,68,68,0.4)' :
                                                  'rgba(0,245,255,0.3)';
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), duration);
}

// =================== NOTIFY ===================
function handleNotify(inputId) {
  const el = document.getElementById(inputId);
  if (!el) return;
  const email = el.value.trim();
  if (!email || !email.includes('@')) { showToast('⚠️ Valid email daal bhai!', 'error'); return; }
  el.value = '';
  showToast('🔔 Done! Launch hote hi tujhe pehla invite milega! 🚀', 'success');
}

// =================== API KEY UI ===================
const apiToggle = document.getElementById('apiToggle');
const apiKeyPanel = document.getElementById('apiKeyPanel');
const saveKeyBtn = document.getElementById('saveKeyBtn');
const apiKeyInput = document.getElementById('apiKeyInput');

function updateApiToggleLabel() {
  if (!apiToggle) return;
  apiToggle.innerHTML = GEMINI_API_KEY
    ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> AI Connected ✅ — Change Key`
    : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M4.93 4.93a10 10 0 0 0 0 14.14"/></svg> ⚙️ Connect Gemini AI (Free)`;
  apiToggle.style.color = GEMINI_API_KEY ? 'var(--green)' : 'var(--text-muted)';
}
updateApiToggleLabel();

if (apiToggle) {
  apiToggle.addEventListener('click', () => {
    const hidden = apiKeyPanel.style.display === 'none';
    apiKeyPanel.style.display = hidden ? 'block' : 'none';
  });
}

if (saveKeyBtn) {
  saveKeyBtn.addEventListener('click', () => {
    const key = (apiKeyInput.value || '').trim();
    if (!key.startsWith('AIza')) { showToast('⚠️ Key "AIza..." se start honi chahiye!', 'error'); return; }
    GEMINI_API_KEY = key;
    localStorage.setItem('genz_gemini_key', key);
    updateApiToggleLabel();
    showToast('🔑 AI Connected! Ab koi bhi career roadmap generate kar! 🔥', 'success');
    apiKeyPanel.style.display = 'none';
  });
}

// =================== QUICK CAREER CHIPS ===================
document.querySelectorAll('.quick-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const careerInput = document.getElementById('careerInput');
    if (careerInput) { careerInput.value = chip.dataset.career; generateRoadmap(); }
  });
});

// =================== GENERATE ROADMAP ===================
const generateBtn = document.getElementById('generateBtn');
const careerInputEl = document.getElementById('careerInput');
if (generateBtn) generateBtn.addEventListener('click', generateRoadmap);
if (careerInputEl) careerInputEl.addEventListener('keydown', e => { if (e.key === 'Enter') generateRoadmap(); });

async function generateRoadmap() {
  const career = (careerInputEl?.value || '').trim();
  if (!career) { showToast('⚠️ Pehle career type kar!', 'error'); return; }

  setLoading(true);

  if (!GEMINI_API_KEY) {
    await new Promise(r => setTimeout(r, 900));
    renderRoadmap(getDemoData(career), career);
    setLoading(false);
    showToast('⚡ Demo Mode — Real AI ke liye API key add karo!');
    return;
  }

  try {
    const raw = await callGemini(buildPrompt(career));
    const data = parseGeminiResponse(raw, career);
    renderRoadmap(data, career);
    showToast(`🔥 AI Roadmap Ready! "${data.career || career}" ka blueprint taiyaar hai!`, 'success');
  } catch (err) {
    console.error('[Gemini Error]', err);
    showToast('❌ AI timeout — Premium Demo data load kar raha hun!', 'error');
    renderRoadmap(getDemoData(career), career);
  }
  setLoading(false);
}

function setLoading(on) {
  const btn = document.getElementById('generateBtn');
  const txt = document.getElementById('btnText');
  const ldr = document.getElementById('btnLoader');
  if (btn) btn.disabled = on;
  if (txt) txt.style.display = on ? 'none' : 'inline';
  if (ldr) ldr.style.display = on ? 'flex' : 'none';
}

// =================== GEMINI API CALL ===================
function buildPrompt(career) {
  return `You are a top Indian career counselor. Generate a realistic, India-specific roadmap for: "${career}"

Return ONLY valid JSON (no markdown, no extra text):
{
  "emoji": "<one emoji>",
  "career": "<exact career name>",
  "tagline": "<short inspiring tagline>",
  "duration": "<e.g. 5-6 Years after 12th>",
  "salary": "<e.g. ₹6L - ₹30L+>",
  "demand": "<Very High|High|Moderate|Growing>",
  "lateCheck": [
    {"status": "perfect", "title": "Class 9-10", "desc": "<specific advice>"},
    {"status": "good", "title": "Class 11-12", "desc": "<specific advice>"},
    {"status": "possible", "title": "College/Graduate", "desc": "<specific advice>"}
  ],
  "timeline": [
    {"phase": "<label>", "color": "cyan|purple|yellow|green|pink", "title": "<title with emoji>", "desc": "<2-3 sentences, India-specific>", "badges": ["<tag1>","<tag2>","<tag3>"]}
  ],
  "resources": [
    {"type": "Exam|Platform|Book|Skill|Course", "name": "<name>", "desc": "<what it's for>"}
  ]
}
Include exactly 5-6 timeline phases (Class 9-10 → First Job). Include 6-8 resources. Be specific with exam names, platforms, degrees. Tone: friendly, Hinglish ok.`;
}

async function callGemini(prompt) {
  const MODELS = ['gemini-2.0-flash', 'gemini-1.5-flash'];
  let lastErr;
  for (const model of MODELS) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 3000 }
        })
      });
      if (!res.ok) { lastErr = new Error(`HTTP ${res.status}`); continue; }
      const j = await res.json();
      const txt = j.candidates?.[0]?.content?.parts?.[0]?.text || '';
      if (!txt) { lastErr = new Error('Empty response'); continue; }
      return txt;
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('All models failed');
}

function parseGeminiResponse(text, career) {
  try {
    // Strip markdown code fences if present (```json ... ``` or ``` ... ```)
    let clean = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/i, '').trim();
    // Try direct parse first
    try { return JSON.parse(clean); } catch (_) {}
    // Fallback: extract first JSON object block
    const m = clean.match(/\{[\s\S]*\}/);
    if (m) return JSON.parse(m[0]);
  } catch (e) { console.warn('[Gemini] JSON parse failed:', e.message); }
  return getDemoData(career);
}

// =================== RENDER ROADMAP ===================
function renderRoadmap(data, career) {
  document.getElementById('roadmapPlaceholder').style.display = 'none';
  const out = document.getElementById('roadmapOutput');
  out.style.display = 'block';

  // Notify Skill Gap Engine
  try {
    document.dispatchEvent(new CustomEvent('genz:roadmap-generated', { detail: { career: data.career || career, data } }));
  } catch (e) {
    console.warn('[SkillGap Event Dispatch]', e);
  }

  document.getElementById('careerEmoji').textContent = data.emoji || '🎯';
  document.getElementById('careerTitle').textContent = data.career || career;
  document.getElementById('careerTagline').textContent = data.tagline || 'Your journey starts here!';
  document.getElementById('metaDuration').textContent = data.duration || '4-6 Years';
  document.getElementById('metaSalary').textContent = data.salary || '₹5L - ₹25L+';
  document.getElementById('metaDemand').textContent = data.demand || 'High';

  // Late check
  document.getElementById('lateGrid').innerHTML = (data.lateCheck || []).map(item => `
    <div class="late-item">
      <div class="late-item-status ${item.status || 'good'}">${statusLabel(item.status)}</div>
      <div class="late-item-title">${item.title}</div>
      <div class="late-item-desc">${item.desc}</div>
    </div>`).join('');

  // Timeline
  document.getElementById('timelineContainer').innerHTML = (data.timeline || []).map((item, i, arr) => `
    <div class="timeline-item">
      <div class="timeline-left">
        <div class="timeline-dot ${item.color || 'cyan'}"></div>
        ${i < arr.length - 1 ? '<div class="timeline-line"></div>' : ''}
      </div>
      <div class="timeline-right">
        <div class="timeline-phase-tag tag-${item.color || 'cyan'}">${item.phase}</div>
        <div class="timeline-title">${item.title}</div>
        <div class="timeline-desc">${item.desc}</div>
        <div class="timeline-badges">${(item.badges || []).map(b => `<span class="timeline-badge">${b}</span>`).join('')}</div>
      </div>
    </div>`).join('');

  // Resources
  document.getElementById('resourcesGrid').innerHTML = (data.resources || []).map(r => `
    <div class="resource-card">
      <div class="rc-type">${r.type}</div>
      <div class="rc-name">${r.name}</div>
      <div class="rc-desc">${r.desc}</div>
    </div>`).join('');

  // Action bar
  renderActionBar(data.career || career);

  // 🛣️ Visual Winding Road
  renderVisualRoadmap(data);

  setTimeout(() => out.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
}

// =================== VISUAL WINDING ROAD ROADMAP ===================
function renderVisualRoadmap(data) {
  const wrap = document.getElementById('archVisualRoadWrap');
  const svgCont = document.getElementById('archRoadSvgContainer');
  const cardsCont = document.getElementById('archStepCardsGrid');
  const tooltip = document.getElementById('archRoadTooltip');
  const ttTitle = document.getElementById('archTtTitle');
  const ttBody  = document.getElementById('archTtBody');
  if (!wrap || !svgCont || !cardsCont) return;

  const steps = data.timeline || [];
  if (!steps.length) { wrap.style.display = 'none'; return; }
  wrap.style.display = 'block';

  // Colors for up to 6 pins
  const PIN_COLORS  = ['#20C9A6','#F5C842','#FF5C5C','#A78BFA','#3B82F6','#FF9F43'];
  const PIN_EMOJIS  = ['🌱','📚','🎓','⚡','💼','🏆'];

  // Pin positions along the S-curve road (pre-computed for up to 6 steps)
  const PIN_POSITIONS = [
    {x:80, y:540},
    {x:230,y:420},
    {x:350,y:260},
    {x:510,y:180},
    {x:660,y:100},
    {x:780,y:48},
  ];

  const count = Math.min(steps.length, 6);

  // ── Build SVG ──
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox','0 0 860 600');
  svg.setAttribute('fill','none');
  svg.setAttribute('role','img');
  svg.setAttribute('aria-label','Career roadmap visual');

  // Gradient + Filter defs
  svg.innerHTML = `
    <defs>
      <linearGradient id="archRGrad" x1="80" y1="540" x2="780" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%"   stop-color="#20C9A6"/>
        <stop offset="50%"  stop-color="#A78BFA"/>
        <stop offset="100%" stop-color="#3B82F6"/>
      </linearGradient>
      <filter id="archPinShadow" x="-60%" y="-60%" width="220%" height="220%">
        <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="rgba(0,0,0,.5)"/>
      </filter>
    </defs>
    <!-- Road shadow -->
    <ellipse cx="430" cy="578" rx="300" ry="14" fill="rgba(0,0,0,.4)"/>
    <!-- Road layers -->
    <path d="M80,540 C120,480 190,460 250,410 C330,350 275,265 355,210 C425,160 540,195 600,135 C660,80 720,55 780,48"
          stroke="#2A2D3A" stroke-width="82" stroke-linecap="round" fill="none"/>
    <path d="M80,540 C120,480 190,460 250,410 C330,350 275,265 355,210 C425,160 540,195 600,135 C660,80 720,55 780,48"
          stroke="#1E2130" stroke-width="72" stroke-linecap="round" fill="none"/>
    <!-- Gradient overlay (shows progress as career loads) -->
    <path d="M80,540 C120,480 190,460 250,410 C330,350 275,265 355,210 C425,160 540,195 600,135 C660,80 720,55 780,48"
          stroke="url(#archRGrad)" stroke-width="72" stroke-linecap="round" fill="none" opacity="0.22"/>
    <!-- Dashed center -->
    <path d="M80,540 C120,480 190,460 250,410 C330,350 275,265 355,210 C425,160 540,195 600,135 C660,80 720,55 780,48"
          stroke="rgba(255,255,255,.28)" stroke-width="3" fill="none" stroke-dasharray="20 16" stroke-linecap="round"/>`;

  // ── Add Pins ──
  for (let i = 0; i < count; i++) {
    const step = steps[i];
    const pos  = PIN_POSITIONS[i];
    const col  = PIN_COLORS[i] || '#ffffff';
    const emoji = step.emoji || PIN_EMOJIS[i] || '📍';

    const g = document.createElementNS(ns, 'g');
    g.classList.add('arch-pin');
    g.setAttribute('data-idx', i);
    g.setAttribute('transform', `translate(${pos.x},${pos.y})`);

    g.innerHTML = `
      <g class="arch-pin-body">
        <ellipse cx="0" cy="14" rx="12" ry="5" fill="rgba(0,0,0,.3)"/>
        <path d="M0,-50 C-15,-50 -26,-38 -26,-23 C-26,0 0,18 0,18 C0,18 26,0 26,-23 C26,-38 15,-50 0,-50Z"
              fill="${col}" filter="url(#archPinShadow)"/>
        <circle cx="0" cy="-27" r="13" fill="white" fill-opacity=".92"/>
        <text x="0" y="-22" text-anchor="middle" font-size="14">${emoji}</text>
      </g>`;

    // Tooltip events
    g.addEventListener('mouseenter', () => {
      ttTitle.textContent = `Step ${i+1}: ${step.title.replace(/^[^\s]+\s/,'')}`;
      ttTitle.style.color = col;
      ttBody.textContent  = step.desc.substring(0, 120) + (step.desc.length > 120 ? '…' : '');
      tooltip.classList.add('arch-tt-show');
    });
    g.addEventListener('mousemove', (e) => {
      tooltip.style.left = (e.clientX + 18) + 'px';
      tooltip.style.top  = (e.clientY - 16) + 'px';
    });
    g.addEventListener('mouseleave', () => tooltip.classList.remove('arch-tt-show'));
    g.addEventListener('click', () => {
      // highlight the matching card
      const cards = cardsCont.querySelectorAll('.arch-step-card');
      cards.forEach((c,ci) => c.classList.toggle('arch-sc-active', ci === i));
      cards[i]?.scrollIntoView({ behavior:'smooth', block:'center' });
    });

    svg.appendChild(g);
  }

  svgCont.innerHTML = '';
  svgCont.appendChild(svg);

  // ── Build Step Cards ──
  cardsCont.innerHTML = steps.slice(0, count).map((step, i) => {
    const col   = PIN_COLORS[i]  || '#ffffff';
    const badges = (step.badges || []).slice(0,4).map(b => `<span class="arch-sc-badge">${b}</span>`).join('');
    return `
      <div class="arch-step-card" style="--asc-accent:${col}; transition-delay:${i*0.1}s;">
        <div class="arch-sc-num">Step ${String(i+1).padStart(2,'0')} · ${step.phase || 'Phase'}</div>
        <span class="arch-sc-icon">${step.emoji || PIN_EMOJIS[i]}</span>
        <h3 class="arch-sc-title">${step.title}</h3>
        <p class="arch-sc-desc">${step.desc}</p>
        ${badges}
      </div>`;
  }).join('');

  // ── Animate cards in ──
  const cards = cardsCont.querySelectorAll('.arch-step-card');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('arch-sc-visible'); obs.unobserve(e.target); }
    });
  }, { threshold:0.08 });
  cards.forEach(c => obs.observe(c));
  // Fallback
  setTimeout(() => cards.forEach(c => c.classList.add('arch-sc-visible')), 900);
}

function statusLabel(s) {
  return { perfect: '✅ PERFECT TIME', good: '👍 GREAT TIME', possible: '⚡ STILL POSSIBLE' }[s] || '✅ ON TRACK';
}

// =================== ACTION BAR (Share / Copy / Print) ===================
function renderActionBar(careerName) {
  let bar = document.getElementById('roadmapActionBar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'roadmapActionBar';
    bar.className = 'roadmap-action-bar';
    document.getElementById('roadmapOutput').prepend(bar);
  }
  bar.innerHTML = `
    <span class="action-label">🗺️ ${careerName} Roadmap</span>
    <div class="action-btns">
      <button class="action-btn" id="btnCopyRoadmap" title="Copy roadmap text">📋 Copy</button>
      <button class="action-btn" id="btnShareRoadmap" title="Share this page">🔗 Share</button>
      <button class="action-btn" id="btnPrintRoadmap" title="Print / Save PDF">🖨️ Save PDF</button>
      <button class="action-btn btn-regen" id="btnRegenerate" title="Regenerate with AI">🔄 Regenerate</button>
    </div>`;

  document.getElementById('btnCopyRoadmap').onclick = () => {
    const txt = document.getElementById('timelineContainer').innerText;
    navigator.clipboard.writeText(txt).then(() => showToast('📋 Roadmap copied to clipboard!', 'success'));
  };
  document.getElementById('btnShareRoadmap').onclick = () => {
    const url = window.location.href + '#architect';
    if (navigator.share) {
      navigator.share({ title: `${careerName} Roadmap — GenZ Coded`, text: `Check out my ${careerName} roadmap!`, url });
    } else {
      navigator.clipboard.writeText(url).then(() => showToast('🔗 Link copied! Share karo!', 'success'));
    }
  };
  document.getElementById('btnPrintRoadmap').onclick = () => window.print();
  document.getElementById('btnRegenerate').onclick = generateRoadmap;
}

// =================== PIVOT BUTTON ===================
const pivotBtn = document.getElementById('pivotBtn');
if (pivotBtn) {
  pivotBtn.addEventListener('click', async () => {
    const currentCareer = (careerInputEl?.value || '').trim();
    const newCareer = (document.getElementById('pivotInput')?.value || '').trim();
    const pivotResult = document.getElementById('pivotResult');
    if (!newCareer) { showToast('⚠️ Naya career enter kar pivot ke liye!', 'error'); return; }

    pivotResult.style.display = 'block';
    pivotResult.innerHTML = '<span style="color:var(--purple)">🔄 Analysing transferable skills...</span>';

    let result = '';
    if (GEMINI_API_KEY) {
      try {
        result = await callGemini(`A student pursuing "${currentCareer || 'current path'}" wants to pivot to "${newCareer}".
In 5 bullet points (use • symbol), tell them in a friendly Hinglish tone:
1. ✅ Which skills directly transfer (be specific)
2. 📚 What NEW skills to learn (name them)
3. ⏱️ Realistic time needed
4. 💪 Difficulty: Easy/Medium/Hard + why
5. 🔥 One powerful motivational line in Hinglish

Keep each point 1-2 sentences. Be honest, specific, and encouraging.`);
      } catch {
        result = getPivotDemo(currentCareer || 'your current path', newCareer);
      }
    } else {
      await new Promise(r => setTimeout(r, 700));
      result = getPivotDemo(currentCareer || 'your current path', newCareer);
    }
    pivotResult.textContent = result;
    showToast('🔄 Pivot analysis ready!', 'success');
  });
}

function getPivotDemo(from, to) {
  return `🔄 PIVOT ANALYSIS: ${from} → ${to}

• ✅ Transferable Skills: Problem-solving mindset, logical thinking, aur research skills dono fields mein kaam aate hain. ${from} ka analytical framework ${to} mein bhi directly applicable hai.

• 📚 New Skills Needed: ${to} ke domain-specific tools seekhne padenge — 2-3 focused online courses ya bootcamp se start karo. YouTube + Udemy/Coursera best hai.

• ⏱️ Time to Pivot: 6-18 months of focused effort. Apni current skills ko parallel rakhte hue transition karo — rush mat karo.

• 💪 Difficulty: Medium — challenging hai, par thousands of people successfully kar chuke hain. Consistency > Talent.

• 🔥 "Raasta badalna kamzori nahi, samajhdaari hai. ${to} mein bhi tu macha dega — bas shuru toh kar!" 🚀`;
}

// =================== COMPLETE DEMO DATA — Smart Keyword Matcher ===================
// Alias map: keyword → CAREER_DB key
const CAREER_ALIASES = {
  // SSC / Excise / Customs
  'excise': 'SSC Officer', 'customs': 'SSC Officer', 'ssc': 'SSC Officer',
  'excise inspector': 'SSC Officer', 'preventive officer': 'SSC Officer',
  'central excise': 'SSC Officer', 'chsl': 'SSC Officer', 'mts': 'SSC Officer',
  'cgl': 'SSC Officer', 'auditor': 'SSC Officer', 'examiner': 'SSC Officer',
  // Banking
  'banker': 'Bank PO', 'bank po': 'Bank PO', 'ibps': 'Bank PO', 'sbi po': 'Bank PO',
  'bank clerk': 'Bank PO', 'rbi': 'Bank PO', 'nabard': 'Bank PO',
  'banking': 'Bank PO', 'sbi': 'Bank PO', 'pnb': 'Bank PO', 'canara bank': 'Bank PO',
  // Railways
  'railway': 'Railway Officer', 'rrb': 'Railway Officer', 'loco pilot': 'Railway Officer',
  'station master': 'Railway Officer', 'goods guard': 'Railway Officer',
  'rrb ntpc': 'Railway Officer', 'group d': 'Railway Officer', 'alp': 'Railway Officer',
  'railways': 'Railway Officer', 'rail': 'Railway Officer',
  // State PCS / RAS
  'ras': 'RAS Officer', 'sdm': 'RAS Officer', 'tehsildar': 'RAS Officer',
  'state pcs': 'RAS Officer', 'pcs': 'RAS Officer', 'rpsc': 'RAS Officer',
  'bdo': 'RAS Officer', 'sub divisional': 'RAS Officer', 'uppsc': 'RAS Officer',
  'mppsc': 'RAS Officer', 'mpsc': 'RAS Officer', 'naib tehsildar': 'RAS Officer',
  // Police / IPS
  'ips': 'Police Officer', 'police': 'Police Officer', 'sub inspector': 'Police Officer',
  'si police': 'Police Officer', 'constable': 'Police Officer', 'dsp': 'Police Officer',
  'cisf': 'Police Officer', 'crpf': 'Police Officer', 'bsf': 'Police Officer',
  'itbp': 'Police Officer', 'cbi': 'Police Officer', 'sho': 'Police Officer',
  // Defence
  'army': 'Defence Officer', 'navy': 'Defence Officer', 'air force': 'Defence Officer',
  'nda': 'Defence Officer', 'cds': 'Defence Officer', 'afcat': 'Defence Officer',
  'soldier': 'Defence Officer', 'lieutenant': 'Defence Officer', 'captain': 'Defence Officer',
  'major': 'Defence Officer', 'defense': 'Defence Officer', 'sainik': 'Defence Officer',
  'military': 'Defence Officer', 'fauji': 'Defence Officer',
  // Forest Officer
  'forest': 'Forest Officer', 'ifs': 'Forest Officer', 'dfo': 'Forest Officer',
  'wildlife officer': 'Forest Officer', 'range officer': 'Forest Officer',
  'vanapal': 'Forest Officer', 'vanrakshak': 'Forest Officer',
  // Income Tax
  'income tax': 'Income Tax Officer', 'irs': 'Income Tax Officer',
  'tax officer': 'Income Tax Officer', 'it inspector': 'Income Tax Officer',
  'revenue officer': 'Income Tax Officer', 'cbdt': 'Income Tax Officer',
  'tds officer': 'Income Tax Officer', 'gst officer': 'Income Tax Officer',
  // Waterworks / Municipal
  'waterworks': 'Municipal Engineer', 'phed': 'Municipal Engineer',
  'municipal engineer': 'Municipal Engineer', 'jal jeevan': 'Municipal Engineer',
  'water supply': 'Municipal Engineer', 'jal nigam': 'Municipal Engineer',
  'aen': 'Municipal Engineer', 'aee': 'Municipal Engineer',
  'municipal': 'Municipal Engineer', 'nagar palika': 'Municipal Engineer',
  // Government Teacher
  'kvs': 'Government Teacher', 'nvs': 'Government Teacher',
  'ctet': 'Government Teacher', 'reet': 'Government Teacher',
  'govt teacher': 'Government Teacher', 'sarkari teacher': 'Government Teacher',
  'uptet': 'Government Teacher', 'mptet': 'Government Teacher',
  'government teacher': 'Government Teacher', 'school teacher': 'Government Teacher',
  'primary teacher': 'Government Teacher', 'tgt': 'Government Teacher', 'pgt': 'Government Teacher',
  // Other careers — extra aliases
  'coder': 'Software Engineer', 'programmer': 'Software Engineer', 'developer': 'Software Engineer',
  'web developer': 'Software Engineer', 'full stack': 'Software Engineer',
  'mbbs': 'Doctor', 'md doctor': 'Doctor', 'physician': 'Doctor',
  'ca': 'Chartered Accountant', 'icai': 'Chartered Accountant', 'accountant': 'Chartered Accountant',
  'game design': 'Game Developer', 'game dev': 'Game Developer', 'unity developer': 'Game Developer',
  'ux': 'UI/UX Designer', 'ui designer': 'UI/UX Designer', 'product designer': 'UI/UX Designer',
  'ias': 'IAS Officer', 'upsc': 'IAS Officer', 'collector': 'IAS Officer', 'dm': 'IAS Officer',
  'commercial pilot': 'Pilot', 'flying': 'Pilot', 'aviation': 'Pilot',
  'advocate': 'Lawyer', 'legal': 'Lawyer', 'clat': 'Lawyer', 'bar': 'Lawyer',
  'ml engineer': 'Data Scientist', 'ai engineer': 'Data Scientist', 'machine learning': 'Data Scientist',
  'construction': 'Civil Engineer', 'structural': 'Civil Engineer', 'infrastructure': 'Civil Engineer',
  'startup founder': 'Entrepreneur', 'startup': 'Entrepreneur', 'founder': 'Entrepreneur',
  'b arch': 'Architect', 'architecture': 'Architect', 'building design': 'Architect',
  'nursing': 'Nurse', 'gnm': 'Nurse', 'bsc nursing': 'Nurse',
  'edtech': 'Teacher', 'tutor': 'Teacher', 'educator': 'Teacher',
  'seo': 'Digital Marketer', 'performance marketing': 'Digital Marketer', 'social media': 'Digital Marketer',
  'ethical hacker': 'Cybersecurity Expert', 'pentester': 'Cybersecurity Expert', 'infosec': 'Cybersecurity Expert',
  'automobile': 'Mechanical Engineer', 'manufacturing': 'Mechanical Engineer', 'robotics': 'Mechanical Engineer',
  'fashion': 'Fashion Designer', 'clothing': 'Fashion Designer', 'nift': 'Fashion Designer',
  'drug inspector': 'Pharmacist', 'pharma': 'Pharmacist', 'medical rep': 'Pharmacist',
  'therapist': 'Psychologist', 'counselor': 'Psychologist', 'mental health': 'Psychologist',
  'interior': 'Interior Designer', 'decor': 'Interior Designer', 'space design': 'Interior Designer',
  'culinary': 'Chef', 'cook': 'Chef', 'head chef': 'Chef', 'restaurant': 'Chef',
  'investment banking': 'Financial Analyst', 'cfa': 'Financial Analyst', 'equity research': 'Financial Analyst',
  'vfx': 'Animator', 'visual effects': 'Animator', 'animation': 'Animator', '3d artist': 'Animator',
  'vet': 'Veterinarian', 'animal doctor': 'Veterinarian', 'bvsc': 'Veterinarian',
  'hotel': 'Hotel Management', 'hospitality': 'Hotel Management', 'ihm': 'Hotel Management',
};

function getDemoData(career) {
  const c = career.toLowerCase().trim();

  // 1. Direct alias lookup first (most reliable)
  if (CAREER_ALIASES[c]) return CAREER_DB[CAREER_ALIASES[c]];

  // 2. Partial alias match — check if any alias keyword is contained in the query
  for (const [alias, dbKey] of Object.entries(CAREER_ALIASES)) {
    if (c.includes(alias) || alias.includes(c)) return CAREER_DB[dbKey];
  }

  // 3. Fallback: DB key contains query OR query contains DB key
  const key = Object.keys(CAREER_DB).find(k =>
    c.includes(k.toLowerCase()) || k.toLowerCase().includes(c)
  ) || null;

  return key ? CAREER_DB[key] : buildGenericData(career);
}

const CAREER_DB = {

  'Software Engineer': {
    emoji: '💻', career: 'Software Engineer',
    tagline: 'Building the digital world, one commit at a time. 🚀',
    duration: '3-5 Years after 12th', salary: '₹5L - ₹50L+', demand: 'Very High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Goldmine time hai! Python ya Scratch se coding shuru karo, math strong karo. Competitive coding clubs join karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'Science stream lo, JEE/BITSAT prep karo. CS50 Harvard ka free course karo. Projects github pe daalo.' },
      { status: 'possible', title: 'College/Graduate', desc: 'Bootcamp, MOOC, ya self-study se bil karo. Portfolio + LeetCode = job mil jayegi. Bahut possible hai!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🏗️ Build Your Base (Class 9-10)', desc: 'Mathematics aur logical reasoning strong karo. Python ya Scratch se coding start karo. GitHub account banao aur first 2-3 mini projects daalo. CS50 Harvard free course karo.', badges: ['Python Basics', 'HTML & CSS', 'Math & Logic', 'GitHub Account'] },
      { phase: 'Stream', color: 'purple', title: '📚 Science Stream (Class 11-12)', desc: 'PCM lo. JEE Main + Advanced ya BITSAT ki prepare karo. C++/Python DSA shuru karo. Web development side se seekho. 1-2 college level projects banao.', badges: ['JEE Main', 'DSA Basics', 'C++/Python', 'Web Projects'] },
      { phase: 'College', color: 'yellow', title: '🎓 B.Tech / BCA / BSc CS (3-4 Years)', desc: 'NIT, BITS, ya acche private college mein admission lo. Core: OS, DBMS, Networks, Algorithms. 2nd year se internships shuru karo. Open source contribute karo.', badges: ['B.Tech CSE', 'DBMS & OS', 'Competitive Coding', '2+ Internships'] },
      { phase: 'Specialize', color: 'green', title: '⚡ Pick Your Domain (Year 3)', desc: 'Web Dev, App Dev, AI/ML, DevOps, Cybersecurity — ek focus area chuno. Portfolio: 3-5 strong projects. LeetCode daily 1-2 problems. System design basics seekho.', badges: ['React/Node.js', 'LeetCode 300+', 'Portfolio 5 Projects', 'System Design'] },
      { phase: 'Placement', color: 'pink', title: '💼 Campus/Off-campus Placement', desc: 'FAANG ya top startups target karo. Resume, LinkedIn, referrals sabka use karo. Mock interviews practice karo. Negotiations mein confident raho — tu deserve karta hai!', badges: ['FAANG Interview', '₹12L+ Package', 'LinkedIn Active', '🎉 First Job!'] },
    ],
    resources: [
      { type: 'Platform', name: 'LeetCode', desc: 'DSA practice ke liye #1 platform globally' },
      { type: 'Course', name: 'CS50 Harvard (Free)', desc: 'World-class CS fundamentals, absolutely free' },
      { type: 'Exam', name: 'JEE Main / BITSAT', desc: 'NIT/IIT/BITS mein admission ke liye' },
      { type: 'Platform', name: 'GitHub', desc: 'Portfolio showcase aur open source collaboration' },
      { type: 'Platform', name: 'Codeforces / CodeChef', desc: 'Competitive programming ke liye best' },
      { type: 'Skill', name: 'System Design (Grokking)', desc: 'Senior roles aur FAANG interviews ke liye must' },
      { type: 'Book', name: 'CLRS Algorithms', desc: 'Algorithm aur DS ki ultimate bible' },
      { type: 'Platform', name: 'Internshala', desc: 'India mein internships dhundne ke liye best' },
    ]
  },

  'Doctor': {
    emoji: '🩺', career: 'Doctor (MBBS)',
    tagline: 'Healing lives, one patient at a time. The noblest profession. 💙',
    duration: '5.5 Years MBBS + 1 yr internship', salary: '₹6L - ₹40L+', demand: 'Always High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Perfect time! Biology, Chemistry focus karo. Olympiads try karo. NEET pattern samajhna shuru karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'Science (PCB) lo. NEET coaching join karo. NCERT Bible hai — ek-ek line padho. Mock tests weekly dene shuru karo.' },
      { status: 'possible', title: 'College/Graduate', desc: 'NEET multiple attempts allowed hai. Dropper year productive banao — ek attempt mein crack kiya toh bhi possible, ek baar miss hua toh bhi. Himmat rakhna!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🔬 Build Science Foundation (Class 9-10)', desc: 'Biology aur Chemistry mein extra focus karo — ye NEET ke core hai. Science Olympiad try karo. NCERT Class 9-10 biology deeply padho. Doctor ke ek din ki shadowing experience lo.', badges: ['NCERT Biology', 'Science Olympiad', 'Chemistry Basics', 'Medical Curiosity'] },
      { phase: 'NEET Prep', color: 'purple', title: '📚 Science PCB + Intense NEET Prep (Class 11-12)', desc: 'Physics, Chemistry, Biology — NEET ki trifecta. Reputed coaching (Allen/Aakash/Unacademy) ya self-study. NCERT line-by-line padho. 6-8 hours daily padhai non-negotiable.', badges: ['PCB Stream', 'NEET Coaching', 'NCERT Mastery', 'Mock Tests Weekly'] },
      { phase: 'NEET Crack', color: 'yellow', title: '🎯 NEET-UG Examination', desc: 'NEET qualify karo 600+ score se top government medical college ke liye. AIIMS/JIPMER ka option bhi consider karo. AIQ vs State quota samjho. Dropper allowed.', badges: ['NEET 600+ Score', 'AIIMS/Top Govt College', 'State Quota', 'MCC Counseling'] },
      { phase: 'MBBS', color: 'green', title: '🎓 MBBS (5.5 Years)', desc: '4.5 years theoretical + clinical training, 1 year compulsory rotating internship. Hospital rotations, dissection labs, clinical postings. Build patient communication skills.', badges: ['Clinical Rotations', 'Hospital Internship', 'Patient Care', 'Medical License'] },
      { phase: 'PG / Practice', color: 'pink', title: '💊 NEET-PG / General Practice', desc: 'NEET-PG crack karo specialization ke liye (MD/MS). Ya phir general practice shuru karo ya hospital join karo. Specialization = much higher earnings.', badges: ['NEET-PG', 'MD/MS Specialty', 'MCI Registration', '🎉 Dr. Prefix!'] },
    ],
    resources: [
      { type: 'Exam', name: 'NEET-UG', desc: 'MBBS admission ke liye single national entrance' },
      { type: 'Book', name: 'NCERT Biology (11 & 12)', desc: 'NEET ki Bible — ek-ek line matter karti hai' },
      { type: 'Platform', name: 'Marrow / PrepLadder', desc: 'Medical students ke liye top-rated Indian platforms' },
      { type: 'Coaching', name: 'Allen / Aakash / Unacademy', desc: 'India ki top NEET coaching institutes' },
      { type: 'Exam', name: 'NEET-PG', desc: 'MD/MS specialization ke liye post-graduation exam' },
      { type: 'Platform', name: 'NeetPrep YouTube', desc: 'Free NEET lectures — lakhs ne isse crack kiya' },
      { type: 'Book', name: 'Harrison\'s Internal Medicine', desc: 'MBBS ke liye reference textbook' },
    ]
  },

  'Chartered Accountant': {
    emoji: '📊', career: 'Chartered Accountant (CA)',
    tagline: 'Master of numbers, guardian of finance. CA = India\'s most respected. 💼',
    duration: '4-5 Years after 12th (CA Foundation route)', salary: '₹7L - ₹60L+', demand: 'Very High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Best time! Math aur Accountancy love karo. Commerce basics samjho. CA Ke bare mein research shuru karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'Commerce stream lo. CA Foundation form 10th ke baad bhar sakte ho. Accountancy, Economics, Business Studies seriously lo.' },
      { status: 'possible', title: 'Any Graduate', desc: 'Direct Entry route hai graduates ke liye! IPCC directly attempt allowed. Total time thoda aur lagta hai. Possible hai!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📚 Commerce Stream + CA Foundation Prep', desc: 'Class 11-12 mein Commerce lo — Accountancy aur Math strong karo. 10th pass hote hi CA Foundation form bharo. ICAI study material + coaching join karo.', badges: ['Commerce Stream', 'CA Foundation Form', 'Accountancy', 'Business Studies'] },
      { phase: 'CA Foundation', color: 'purple', title: '📝 CA Foundation Exam (4 Subjects)', desc: 'Principles of Accounting, Business Laws, Mathematics, Business Economics — 4 papers. 4 months preparation. Pass marks: 40% per paper, 50% aggregate. ICAI mock tests practice karo.', badges: ['4 Papers', 'ICAI Mock Tests', 'Accounting Principles', 'Nov/May Attempt'] },
      { phase: 'CA Intermediate', color: 'yellow', title: '🔢 CA Intermediate (8 Subjects / 2 Groups)', desc: 'Advanced Accounting, Taxation, Auditing, Company Law, Cost Accounting, etc. 8 subjects in 2 groups. Articleship registration ke liye both groups clear karo. Toughest stage.', badges: ['Group 1 & 2', 'Taxation', 'Auditing', 'Articleship Start'] },
      { phase: 'Articleship', color: 'green', title: '🏢 3-Year Articleship (Hands-on Training)', desc: 'CA firm mein 3 years ki practical training. Audit, Taxation, Finance projects. Real-world experience. CA Final parallel prepare karo. Network banao CA community mein.', badges: ['Big 4 / CA Firm', 'ITR Filing', 'GST Compliance', 'Audit Experience'] },
      { phase: 'CA Final', color: 'pink', title: '🏆 CA Final = Chartered Accountant!', desc: 'Last 2 groups: Financial Reporting, SFM, Audit, Taxation, Law. Pass karo aur ICAI member bano. Average attempts: 2-3. Big 4 (Deloitte/PwC/EY/KPMG) pakad lo!', badges: ['ICAI Membership', 'Big 4 Offer', '₹15L+ CTC', '🎉 CA Certified!'] },
    ],
    resources: [
      { type: 'Exam', name: 'CA Foundation/Inter/Final', desc: 'ICAI ka 3-level certification program' },
      { type: 'Platform', name: 'ICAI (icai.org)', desc: 'Official study material, mock tests, registration' },
      { type: 'Course', name: 'ICAI Study Material', desc: 'Best resource — self study ke liye enough' },
      { type: 'Platform', name: 'CA Wizard / ICAI Portal', desc: 'CA students ke liye top online platforms' },
      { type: 'Skill', name: 'GST & Income Tax', desc: 'Practical skill jo job mein immediately use hoti hai' },
      { type: 'Platform', name: 'Articleship at Big 4', desc: 'Deloitte/PwC/EY/KPMG — career-defining experience' },
      { type: 'Book', name: 'ICAI Module Books', desc: 'Subject-wise ICAI official modules' },
    ]
  },

  'Game Developer': {
    emoji: '🎮', career: 'Game Developer',
    tagline: 'You don\'t play games. You CREATE them. That\'s the real power. 🕹️',
    duration: '3-5 Years (Degree + Portfolio)', salary: '₹4L - ₹35L+', demand: 'Growing Fast',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Best time! Scratch/GDevelop se simple games banao. Math aur Physics strong karo — game dev mein bahut kaam aata hai.' },
      { status: 'good', title: 'Class 11-12', desc: 'Unity ya Godot start karo. Science ya Computer Science stream lo. Jam competitions mein participate karo.' },
      { status: 'possible', title: 'Any Background', desc: 'Portfolio > Degree in game dev. Strong portfolio ke saath kisi bhi background se enter kar sakte ho. Online courses aur project building se ho jayega.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🎲 Play, Then Create (Class 9-10)', desc: 'Scratch ya GDevelop se 2D games banana shuru karo. Math (vectors, physics, trigonometry) seriously lo — game dev ka backbone hai. YouTube pe Brackeys dekho — India ka purana gold standard.', badges: ['Scratch Games', 'Math & Physics', 'Brackeys YouTube', 'Game Jams Entry'] },
      { phase: 'Engine Mastery', color: 'purple', title: '🕹️ Unity / Unreal / Godot Master (Class 11-12)', desc: 'Unity (C#) ya Godot (GDScript/Python-like) pick karo. Ek complete 2D game finish karo — platformer, puzzle, ya top-down shooter. Itch.io pe publish karo.', badges: ['Unity / Godot', 'C# Basics', 'First Game Published', 'Itch.io Profile'] },
      { phase: 'Degree', color: 'yellow', title: '🎓 B.Sc Game Design / B.Tech CS (Optional but Helpful)', desc: 'Arena Multimedia, MAAC, Symbiosis, FLAME ya CS degree lo. Degree optional hai — portfolio matters more. Parallel game jams participate karo (Ludum Dare, Global Game Jam).', badges: ['Game Design Degree', 'Ludum Dare', 'Open Source Contributions', '3D Art Basics'] },
      { phase: 'Portfolio', color: 'green', title: '🏆 Build a Killer Portfolio (2-3 Games)', desc: '3 polished, unique games banana mandatory hai. Different genres try karo. Android ya Web pe publish karo — players chahiye. Game design document (GDD) likhna seekho.', badges: ['3 Complete Games', 'Android Published', 'Game Design Doc', '5-Star Reviews'] },
      { phase: 'Launch', color: 'pink', title: '💼 Game Studio / Indie Dev / Job', desc: 'India mein Ubisoft, Nazara, Nykaa Games, 99Games, SuperGaming mein apply karo. Ya indie game banao aur Steam pe launch karo. Remote jobs bhi plenty available hain.', badges: ['Studio Job ₹6L+', 'Steam Game', 'Indie Revenue', '🎉 Pro Game Dev!'] },
    ],
    resources: [
      { type: 'Engine', name: 'Unity (unity.com)', desc: 'Most popular game engine globally — free tier available' },
      { type: 'Engine', name: 'Godot (Open Source)', desc: 'Free, lightweight, excellent for 2D games' },
      { type: 'Platform', name: 'Itch.io', desc: 'Indie game publishing aur community platform' },
      { type: 'YouTube', name: 'Brackeys (YouTube)', desc: 'Best Unity tutorials — clear aur practical' },
      { type: 'Event', name: 'Ludum Dare / Global Game Jam', desc: 'Portfolio building ke liye best game jam events' },
      { type: 'Platform', name: 'GameDev.net', desc: 'Game dev community forums aur resources' },
      { type: 'Skill', name: 'C# Programming', desc: 'Unity ke liye primary language' },
      { type: 'Company', name: 'Nazara / SuperGaming / Ubisoft India', desc: 'Top game companies hiring in India' },
    ]
  },

  'UI/UX Designer': {
    emoji: '🎨', career: 'UI/UX Designer',
    tagline: 'Where creativity meets logic. You design how the world experiences tech! ✨',
    duration: '2-4 Years (Bootcamp + Portfolio)', salary: '₹4L - ₹30L+', demand: 'Very High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Great time! Design sense develop karo. Dribbble/Behance browse karo daily. Free Figma community files explore karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'Figma seekhna shuru karo — free hai. Daily UI challenge karo. Color theory, typography basics seekho.' },
      { status: 'possible', title: 'Any Background', desc: 'UI/UX mein background matter nahi — portfolio matters! Arts, Science, Commerce — koi bhi entry kar sakta hai. 6-12 months mein job-ready ho sakte ho.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🖌️ Design Eye Development (Class 9-12)', desc: 'Dribbble, Behance, Awwwards daily dekho. Color theory, typography, visual hierarchy seekho. Canva se shuru karo, phir Figma ki taraf jao. Great apps ka teardown karo.', badges: ['Dribbble / Behance', 'Color Theory', 'Figma Account', 'Daily UI Challenge'] },
      { phase: 'Core Tools', color: 'purple', title: '🛠️ Figma Mastery + Design Systems', desc: 'Figma professionally seekho — components, auto-layout, prototyping, variants. Google Material Design ya Apple HIG study karo. Real apps ko recreate karo Figma mein.', badges: ['Figma Pro', 'Auto-Layout', 'Design Systems', 'Prototyping'] },
      { phase: 'UX Methods', color: 'yellow', title: '🧠 User Research + UX Process', desc: 'UX bhi equally important hai — User research, personas, journey maps, wireframing, usability testing seekho. Google UX Design Certificate (Coursera) recommended. Interaction design fundamentals.', badges: ['User Research', 'Wireframing', 'Usability Testing', 'Google UX Cert'] },
      { phase: 'Portfolio', color: 'green', title: '💼 Build 3-5 Case Study Portfolio', desc: 'Real ya self-initiated 3-5 projects ka detailed case study banao — problem, research, solution, result. Portfolio website banao Framer ya Wix pe. Internship karo startup mein.', badges: ['3 Case Studies', 'Portfolio Website', 'Internship', 'Real App Redesign'] },
      { phase: 'Job / Freelance', color: 'pink', title: '🚀 Designer at Tech Company / Freelance', desc: 'Swiggy, Zomato, Razorpay, Meesho, Flipkart — sabko designers chahiye. Upwork/Toptal se global freelancing. Senior designer banne ke liye user research skills must.', badges: ['Tech Company ₹8L+', 'Freelance Projects', 'Design Lead Track', '🎉 Pro UX Designer!'] },
    ],
    resources: [
      { type: 'Tool', name: 'Figma (figma.com)', desc: 'Industry-standard design tool — free tier available' },
      { type: 'Course', name: 'Google UX Design (Coursera)', desc: 'Paid but financial aid milti hai — globally recognized' },
      { type: 'Platform', name: 'Dribbble / Behance', desc: 'Design inspiration aur portfolio showcase' },
      { type: 'Resource', name: 'Daily UI Challenge', desc: '100-day challenge — portfolio building best method' },
      { type: 'Book', name: 'Don\'t Make Me Think (Steve Krug)', desc: 'UX design ki most readable book' },
      { type: 'Platform', name: 'Laws of UX (lawsofux.com)', desc: 'UX principles jo sabko pata hone chahiye' },
      { type: 'Community', name: 'Figma Community', desc: 'Free templates aur design systems for practice' },
    ]
  },

  'IAS Officer': {
    emoji: '🏛️', career: 'IAS Officer (Civil Services)',
    tagline: 'The steel frame of India. Ek IAS = lakhs ki zindagi badalni ki power. 🇮🇳',
    duration: '2-7 Years of UPSC Prep after Grad', salary: '₹56K/month (7th Pay) + Perks', demand: 'Most Competitive',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Bilkul sahi time! Newspaper padhna start karo (The Hindu/Indian Express). NCERT books baar baar padho. Essay writing aur current affairs habit banao.' },
      { status: 'good', title: 'Class 11-12', desc: 'Koi bhi stream lo — Humanities preferred but not mandatory. NCERT 6th-12th complete karo. Polity, History interest develop karo. Laxmikant ki Polity pehle se padho.' },
      { status: 'possible', title: 'Any Graduate', desc: 'Most UPSC toppers start after graduation hi karte hain! Focused 2-3 year prep se IAS crack hua hai. Age limit 32 (General). Abhi bhi bilkul possible hai!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📰 Build Civil Services Mindset (Class 9-10)', desc: 'Daily newspaper padhna start karo — The Hindu ya Indian Express. Desh-duniya ke bare mein curious raho. NCERT History, Geography, Polity deeply padho. Current affairs notebook maintain karo.', badges: ['Daily Newspaper', 'NCERT 6-10', 'Current Affairs', 'Essay Habit'] },
      { phase: 'Stream & Graduation', color: 'purple', title: '🎓 Any Graduation Degree + NCERT Base', desc: 'Koi bhi subject mein graduation karo — Humanities preferred. NCERT 6th-12th sabhi subjects complete karo (37 books). Parallel UPSC syllabus download karo aur analysis karo.', badges: ['Any Graduation', 'NCERT Complete', 'UPSC Syllabus', 'Optional Subject Pick'] },
      { phase: 'UPSC Prep', color: 'yellow', title: '📚 Intensive UPSC Preparation (1-3 Years)', desc: 'Prelims + Mains + Interview — trifecta. Standard books: Laxmikant (Polity), Bipin Chandra (Modern History), Ramesh Singh (Economy). Test series join karo. Coaching optional.', badges: ['Laxmikant Polity', 'Vision IAS Notes', 'CSAT Prelims', 'Mains Test Series'] },
      { phase: 'Prelims', color: 'green', title: '✅ UPSC CSE Prelims (2 Papers)', desc: 'GS Paper 1 + CSAT Paper 2. Min 33% in CSAT, GS Paper 1 mein cutoff clear karo. 1 lakh+ attempt karte hain, sirf ~12,000 Mains ke liye qualify karte hain. Daily MCQ practice karo.', badges: ['GS Paper 1', 'CSAT Qualify', 'Current Affairs', 'Answer Writing'] },
      { phase: 'Interview', color: 'pink', title: '🏆 UPSC Mains + Personality Test → IAS!', desc: '9 papers Mains mein. Phir Personality Test (Interview) panel ke saamne. Final merit list — AIR 1-180 ke beech IAS. Posting milti hai. Training LBSNAA Mussoorie mein. Zindagi badal jaati hai!', badges: ['LBSNAA Training', 'IAS Posting', 'District Collector', '🇮🇳 IAS Officer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'UPSC CSE (Civil Services)', desc: 'India ka toughest exam — Prelims + Mains + Interview' },
      { type: 'Book', name: 'Laxmikant — Indian Polity', desc: 'UPSC Polity ka Bible — must read' },
      { type: 'Platform', name: 'Vision IAS / ForumIAS', desc: 'India ke top UPSC preparation platforms' },
      { type: 'Book', name: 'NCERT 6th-12th (All Subjects)', desc: '37 books, 3 baar padho — foundation of preparation' },
      { type: 'News', name: 'The Hindu / Indian Express', desc: 'Daily newspaper — non-negotiable for current affairs' },
      { type: 'Platform', name: 'Insights IAS / IASPARLIAMENT', desc: 'Answer writing practice aur study material' },
      { type: 'YouTube', name: 'StudyIQ / Unacademy UPSC', desc: 'Free high-quality lectures by toppers' },
      { type: 'Book', name: 'Biplap Bipin Chandra — Modern India', desc: 'History ke liye standard reference' },
    ]
  },

  // =================== PILOT ===================
  'Pilot': {
    emoji: '✈️', career: 'Commercial Pilot',
    tagline: 'Duniya tumhare pairon tale hogi — literally! Clouds ko cheer ke jaana hai? 🌤️',
    duration: '3-5 Years after 12th', salary: '₹15L - ₹1Cr+ (Senior Captain)', demand: 'Very High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Ekdum best time! Math aur Physics strong karo — pilot banne ke liye absolutely essential hai. Medical fitness abhi se maintain karo aur aviation documentaries dekho.' },
      { status: 'good', title: 'Class 11-12', desc: 'Science (PCM) lo — mandatory hai. NDA ya DGCA CPL ke liye eligibility yahi se aati hai. English fluency aur communication skills develop karo.' },
      { status: 'possible', title: 'College/Graduate', desc: 'CPL ke liye maximum age 60 hai. 12th PCM + English ke baad direct flying school mein join kar sakte ho. Late nahi hai!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📐 Math & Physics Master (Class 9-10)', desc: 'Pilot banne ke liye Math aur Physics non-negotiable hain. Trigonometry, mechanics, aur fluid dynamics concepts strong karo. Aviation ke baare mein YouTube pe documentaries dekho. Medical fitness maintain karo — eyes especially.', badges: ['PCM Strong', 'Medical Fitness', 'Aviation Awareness', 'English Speaking'] },
      { phase: 'Stream', color: 'purple', title: '🔬 Science PCM (Class 11-12)', desc: 'Physics, Chemistry, Maths — mandatory stream. English proficiency bhi must hai (ICAO Level 4+). NDA attempt kar sakte ho (Air Force route) ya directly CPL route plan karo. 12th mein 50%+ marks chahiye.', badges: ['PCM Stream', 'NDA Option', '50%+ Marks', 'English Fluency'] },
      { phase: 'Medical', color: 'yellow', title: '🏥 DGCA Medical Class 1 Clearance', desc: 'Flying school join karne se pehle DGCA Class 1 Medical Certificate lena mandatory hai. Vision, hearing, heart — sab test hote hain. AFCME Delhi ya authorized centers pe karo. Yahi sabse pehla gate hai.', badges: ['DGCA Class 1 Medical', 'Vision 6/6', 'AFCME Delhi', 'Fitness Certificate'] },
      { phase: 'CPL Training', color: 'green', title: '✈️ Flying School — PPL → CPL (200+ Hours)', desc: 'DGCA-approved flying schools: IGRUA, CAE Oxford, Bombay Flying Club. PPL se shuru, phir CPL. 200+ hours flying mandatory. Cost: ₹35-70 Lakhs. Aerodynamics, navigation, meteorology exams bhi dene hote hain.', badges: ['PPL First', 'CPL 200hrs', 'IGRUA / CAE', 'DGCA Written Exams'] },
      { phase: 'First Job', color: 'pink', title: '🛫 First Officer at IndiGo / Air India / Akasa!', desc: 'CPL + Type Rating (Boeing 737 / Airbus A320) ke baad airline apply karo. IndiGo, Air India, Akasa Air hire karte hain. First Officer se Senior Captain: 8-15 saal. ₹1Cr+ salary possible hai Captain level pe!', badges: ['Type Rating A320', 'First Officer', 'IndiGo / Air India', '🎉 Commercial Pilot!'] },
    ],
    resources: [
      { type: 'Exam', name: 'DGCA CPL Written Exams', desc: 'Air Navigation, Meteorology, Air Regulations, Technical — 4 papers' },
      { type: 'Platform', name: 'IGRUA (igrua.gov.in)', desc: "India ki top government flying academy — Rae Bareli UP" },
      { type: 'Exam', name: 'NDA Exam (Air Force Route)', desc: 'Sarkari pilot route — UPSC NDA crack karo Air Force ke liye' },
      { type: 'Medical', name: 'DGCA Class 1 Medical', desc: 'Mandatory fitness certificate — AFCME Delhi ya authorized centers' },
      { type: 'Platform', name: 'CAE Oxford Aviation India', desc: 'Premium flying school — internationally recognized training' },
      { type: 'Skill', name: 'English ICAO Level 4+', desc: 'International aviation language — Level 4-6 mandatory for CPL' },
      { type: 'Platform', name: 'VATSIM / PilotEdge Simulator', desc: 'Flight simulator + ATC practice platform for students' },
      { type: 'Book', name: 'Oxford ATPL Manuals', desc: 'Industry-standard theory books for CPL/ATPL preparation' },
    ]
  },

  // =================== LAWYER ===================
  'Lawyer': {
    emoji: '⚖️', career: 'Lawyer / Advocate',
    tagline: 'Nyay ki awaaz bano. Ek accha lawyer society ka pillar hota hai. 🏛️',
    duration: '5 Years BA LLB after 12th', salary: '₹4L - ₹1Cr+ (Senior Advocate)', demand: 'Always High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Debate, essay writing, reading habits develop karo. Current affairs aur Indian Constitution ke baare mein curiosity badhaao. Moot court kya hota hai jaano.' },
      { status: 'good', title: 'Class 11-12', desc: 'Koi bhi stream allowed hai — Humanities preferred. CLAT preparation shuru karo. Legal news follow karna start karo.' },
      { status: 'possible', title: 'Any Graduate', desc: '3-year LLB graduate ke baad kar sakte ho. CLAT PG ya direct college admission milti hai. Late nahi hua bilkul!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📖 Build Legal Thinking (Class 9-10)', desc: 'Reading habit develop karo — English comprehension must hai. Debates aur elocution competitions join karo. News mein court cases follow karo. Basic Indian Constitution padhna shuru karo.', badges: ['Reading Habit', 'Debate Skills', 'Constitution Basics', 'Current Affairs'] },
      { phase: 'CLAT Prep', color: 'purple', title: '📝 Class 11-12 + CLAT Preparation', desc: 'Humanities preferred but any stream allowed. CLAT ki taiyaari karo — English, Current Affairs, Legal Reasoning, Logical Reasoning, Quantitative Techniques. 5 sections mein strong hona zaroori hai.', badges: ['CLAT Coaching', 'Legal Reasoning', 'GK & Current Affairs', 'Mock Tests Daily'] },
      { phase: 'LLB Degree', color: 'yellow', title: '🎓 BA LLB / BBA LLB (5 Years)', desc: 'NLUs (NLSIU Bangalore, NALSAR Hyderabad) ya top private colleges. Constitutional Law, Contract, Tort, Criminal Law, IPR seekhoge. Moot courts, internships, law review articles participate karo.', badges: ['NLU / Top Law College', 'Moot Court', 'Internship HC/SC', 'Law Review'] },
      { phase: 'Internship', color: 'green', title: '⚖️ Court Internships + Specialization', desc: 'High Court ya Supreme Court chambers mein internship mandatory hai. Senior advocate ke under junior bano. Specialization chuno: Corporate, Criminal, Constitutional, IPR, Family Law. AIBE exam clear karo enrollment ke liye.', badges: ['AIBE Exam', 'SC/HC Internship', 'Specialization', 'Bar Council Enroll'] },
      { phase: 'Practice', color: 'pink', title: '🏆 Independent Practice / Law Firm / Judiciary', desc: 'Bar Council of India mein enroll karo. Top law firms (AZB, Trilegal, Cyril Amarchand), corporate legal, ya courts mein practice. Judicial Services UPSC route bhi hai. Senior Advocate designation = pinnacle!', badges: ['Bar Enrolled', 'Law Firm ₹10L+', 'Judicial Services', '🎉 Advocate!'] },
    ],
    resources: [
      { type: 'Exam', name: 'CLAT (clat.ac.in)', desc: 'NLUs mein admission ke liye national entrance test' },
      { type: 'Exam', name: 'AILET', desc: 'NLU Delhi ke liye separate entrance exam' },
      { type: 'Platform', name: 'LegalEdge / CL Educate', desc: "India's top CLAT coaching platforms" },
      { type: 'Book', name: 'Constitution of India (Bare Act)', desc: 'Har law student ki starting point — must read' },
      { type: 'Platform', name: 'SCC Online / Manupatra', desc: 'Legal research databases used by professionals' },
      { type: 'Exam', name: 'AIBE (All India Bar Exam)', desc: 'Practice ke liye Bar Council enrollment exam' },
      { type: 'Skill', name: 'Legal Drafting & Research', desc: 'Most critical skill — petitions, contracts, briefs likhna' },
    ]
  },

  // =================== DATA SCIENTIST ===================
  'Data Scientist': {
    emoji: '📊', career: 'Data Scientist / AI Engineer',
    tagline: 'Data is the new oil — aur tum ho refinery! 🛢️🤖',
    duration: '3-5 Years after 12th', salary: '₹8L - ₹60L+', demand: 'Extremely High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Perfect time! Statistics aur Math se pyaar karo. Scratch ya Python basics start karo. Kaggle kya hai jaano.' },
      { status: 'good', title: 'Class 11-12', desc: 'PCM ya PCB koi bhi chalo. Python aur basic statistics abhi se seekho. Khan Academy statistics free mein padho.' },
      { status: 'possible', title: 'Any Graduate', desc: 'Data Science mein background matter nahi! Bootcamp + projects + internship = job. 6-12 months mein switch possible hai.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🔢 Math + Python Basics (Class 9-10)', desc: 'Statistics, Probability, Linear Algebra — Data Science ka backbone. Python ya R mein coding basics seekho. Kaggle pe free datasets explore karo. Google ke free ML crash course shuru karo.', badges: ['Python Basics', 'Statistics', 'Kaggle Account', 'Excel Mastery'] },
      { phase: 'Stream', color: 'purple', title: '📐 PCM / CS Stream (Class 11-12)', desc: 'PCM strongly recommended. CS subject lo agar available ho. Advanced Python, pandas, NumPy basics shuru karo. Andrew Ng ka ML course Coursera pe — free audit available hai.', badges: ['PCM / CS', 'Python Libraries', 'Andrew Ng ML', 'Basic Projects'] },
      { phase: 'Degree', color: 'yellow', title: '🎓 B.Tech CS / B.Sc Statistics / Data Science', desc: 'IITs, NITs, IIITs ya acche private colleges. Relevant courses: Machine Learning, Deep Learning, Big Data, SQL, Cloud. Kaggle competitions mein participate karo aur rank laao.', badges: ['B.Tech CS / Stats', 'SQL Mastery', 'ML Algorithms', 'Kaggle Competitions'] },
      { phase: 'Specialize', color: 'green', title: '🤖 AI/ML Specialization + Real Projects', desc: 'TensorFlow / PyTorch seekho. 3-5 end-to-end projects banao aur GitHub pe daalo. Domain choose karo: NLP, Computer Vision, Time Series. Internship at tech company ya startup.', badges: ['TensorFlow/PyTorch', '5 GitHub Projects', 'NLP / CV Domain', 'Cloud (AWS/GCP)'] },
      { phase: 'Job', color: 'pink', title: '💼 Data Scientist at Top Tech / Startup', desc: 'LinkedIn, Naukri, AngelList se apply karo. Walmart Labs, Google, Amazon, Flipkart, Razorpay — sabko Data Scientists chahiye. Portfolio + Kaggle rank = best resume.', badges: ['₹12L+ Package', 'FAANG / Unicorn', 'Research Papers', '🎉 Data Scientist!'] },
    ],
    resources: [
      { type: 'Course', name: 'Andrew Ng ML (Coursera)', desc: 'World-class ML foundation — free audit available' },
      { type: 'Platform', name: 'Kaggle (kaggle.com)', desc: 'Competitions, datasets, notebooks — Data Science ka hub' },
      { type: 'Book', name: 'Hands-On ML with Scikit-Learn (Aurélien Géron)', desc: 'Industry standard practical ML book' },
      { type: 'Skill', name: 'Python (pandas, NumPy, sklearn)', desc: 'Data Science ki primary language aur libraries' },
      { type: 'Platform', name: 'fast.ai', desc: 'Free practical deep learning course — highly recommended' },
      { type: 'Skill', name: 'SQL + Cloud (AWS/GCP)', desc: 'Data wrangling + deployment skills — must have' },
      { type: 'Platform', name: 'GitHub Portfolio', desc: 'Projects showcase karo — recruiter ka pehla stop' },
    ]
  },

  // =================== CIVIL ENGINEER ===================
  'Civil Engineer': {
    emoji: '🏗️', career: 'Civil Engineer',
    tagline: 'Bridges, highways, skyscrapers — tum banate ho India ka future! 🌆',
    duration: '4 Years B.Tech after 12th', salary: '₹4L - ₹30L+ (Govt + Private)', demand: 'Very High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Best time! Math aur Physics strong karo. Drawing/sketching skill develop karo. Local buildings aur bridges observe karo — curiosity badhaao.' },
      { status: 'good', title: 'Class 11-12', desc: 'PCM mandatory hai. JEE Main ya state CET ki preparation karo. AutoCAD aur basic design tools explore karo.' },
      { status: 'possible', title: 'College/Graduate', desc: 'Lateral entry diploma holders ke liye available hai. GATE crack karo for M.Tech + PSU jobs. Bilkul possible!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📐 Math & Physics Strong (Class 9-10)', desc: 'Trigonometry, geometry, physics — Civil Engineering ka DNA hai. Drawing aur sketching skill develop karo. Infrastructure projects ke baare mein YouTube pe dekho. Survey, design interest develop karo.', badges: ['Math Geometry', 'Physics Basics', 'Drawing Skills', 'Infrastructure Curiosity'] },
      { phase: 'JEE Prep', color: 'purple', title: '🔬 PCM + JEE/CET Preparation (Class 11-12)', desc: 'Physics, Chemistry, Maths mandatory. JEE Main ya state-level engineering entrance exam ki preparation karo. Drawing aur CAD basics explore karo. Class 12 topper bano — NITs + state colleges ke liye.', badges: ['PCM Stream', 'JEE Main', 'State CET', 'CAD Basics'] },
      { phase: 'B.Tech', color: 'yellow', title: '🎓 B.Tech Civil Engineering (4 Years)', desc: 'NIT, BITS, IIT ya top state college. Structural Engineering, Geotechnical, Transportation, Environmental Engineering. AutoCAD, STAAD Pro, ETABS seekhna mandatory. Site visits aur internships karo construction companies mein.', badges: ['B.Tech Civil', 'AutoCAD / STAAD', 'Site Internship', 'Design Projects'] },
      { phase: 'Specialize', color: 'green', title: '⚡ GATE + Specialization / PSU Jobs', desc: 'GATE crack karo — IES, PSU (NHAI, RRTS, CPWD, NTPC) ya M.Tech. Private sector: L&T, Tata Projects, DLF, Shapoorji Pallonji. Project Management Professional (PMP) certification add karo.', badges: ['GATE Exam', 'PSU / IES', 'PMP Certification', 'L&T / Tata Projects'] },
      { phase: 'Career', color: 'pink', title: '🏛️ Site Engineer → Project Manager → Director', desc: 'Junior Engineer se shuru, 5-7 saal mein Project Manager bano. Govt jobs mein stability + perks. Private mein fast growth. Real estate boom mein huge demand hai. Abroad options bhi growing hain.', badges: ['Site Engineer', 'Project Manager', '₹12L+ Senior', '🎉 Civil Engineer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'JEE Main (jeemain.nta.nic.in)', desc: 'NIT/IIIT/GFTIs mein admission ke liye' },
      { type: 'Exam', name: 'GATE Civil Engineering', desc: 'PSU jobs + M.Tech IITs ke liye most important' },
      { type: 'Skill', name: 'AutoCAD + STAAD Pro + ETABS', desc: 'Industry-standard Civil Engineering software tools' },
      { type: 'Platform', name: 'NPTEL Civil Engineering', desc: 'IIT professors ki free lectures — world-class content' },
      { type: 'Exam', name: 'IES (Engineering Services)', desc: 'UPSC se Group A officer bano — prestigious govt role' },
      { type: 'Book', name: 'R.K. Bansal — Fluid Mechanics', desc: 'Civil Engineering ka classic textbook' },
      { type: 'Company', name: 'L&T / Tata Projects / NHAI', desc: "India's top civil engineering employers" },
    ]
  },

  // =================== ENTREPRENEUR ===================
  'Entrepreneur': {
    emoji: '🚀', career: 'Entrepreneur / Startup Founder',
    tagline: 'Job dhundna band karo — khud jobs create karo! 💥',
    duration: '2-5 Years to first revenue (non-linear!)', salary: '₹0 to ₹∞ (Your cap = Sky!)', demand: 'Self-Created',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Entrepreneurship ki koi age nahi! Ideas observe karo — kya problems around you hain? School mein small ventures try karo. Reading habit: biographies of Dhirubhai Ambani, Elon Musk.' },
      { status: 'good', title: 'Class 11-12', desc: 'Business competitions join karo. Koi bhi stream lo — entrepreneur ke liye stream nahi, mindset matters. Side hustle shuru karo — tutoring, design, reselling.' },
      { status: 'possible', title: 'Any Age / Background', desc: 'Entrepreneurship ki koi deadline nahi! Duniya ke best founders ne late start kiya. Idea + execution + resilience = success.' },
    ],
    timeline: [
      { phase: 'Mindset', color: 'cyan', title: '💡 Problem Solver Mindset (Start NOW)', desc: 'Entrepreneur banane ke liye degree nahi — mindset chahiye. Daily 1 problem identify karo apne surroundings mein. Inspiring founders ki biographies padho. School/College entrepreneurship cells join karo.', badges: ['Problem-First Thinking', 'Reading Biographies', 'E-Cell Join', 'Observe Market'] },
      { phase: 'Skill Build', color: 'purple', title: '🛠️ Build Core Skills (Sales, Tech, Marketing)', desc: 'Sales, digital marketing, basic tech, financial literacy — entrepreneur ke core skills. Udemy ya YouTube se seekho. Internship at a startup karo — insider knowledge milti hai. Side hustle shuru karo aaj hi.', badges: ['Sales Skills', 'Digital Marketing', 'Basic Finance', 'Startup Internship'] },
      { phase: 'Validate', color: 'yellow', title: '🔍 Validate Your Idea (Before Quitting Job!)', desc: 'Pehle idea validate karo — 10 potential customers se baat karo. MVP (Minimum Viable Product) banao minimum cost mein. Revenue earn karo side mein pehle. Quit karo sirf jab traction aaye.', badges: ['Customer Interviews', 'MVP Build', 'First ₹1 Revenue', 'Iterate Fast'] },
      { phase: 'Launch', color: 'green', title: '🚀 Launch + Funding + Team Build', desc: 'Y Combinator, Shark Tank India, DPIIT Startup India registration karo. Angel investors, VC funds, or bootstrapping decide karo. Co-founder dhundo jo complements kare teri skills. IIT/IIM incubators access karo.', badges: ['Startup India Reg', 'Angel/VC Funding', 'Co-founder', 'Incubator/Accelerator'] },
      { phase: 'Scale', color: 'pink', title: '📈 Scale → Profit → Exit / IPO!', desc: 'Product-market fit ke baad aggressively scale karo. Hire great people — culture banao. Metrics: Revenue, Retention, CAC, LTV track karo. Dream big — Zepto, Razorpay, Meesho sab yahan se start hue the!', badges: ['₹ Crore Revenue', 'Team 10+', 'Series A/B', '🎉 Successful Founder!'] },
    ],
    resources: [
      { type: 'Platform', name: 'Startup India (startupindia.gov.in)', desc: 'DPIIT recognition, tax benefits, funding links' },
      { type: 'Program', name: 'Y Combinator Startup School', desc: 'Free world-class startup education — highly recommended' },
      { type: 'Book', name: 'Zero to One (Peter Thiel)', desc: 'Must-read for every founder — contrarian startup thinking' },
      { type: 'Platform', name: 'AngelList India', desc: 'Connect with Indian angel investors and find co-founders' },
      { type: 'Book', name: 'The Lean Startup (Eric Ries)', desc: 'MVP aur validated learning ki Bible' },
      { type: 'Platform', name: 'Shark Tank India', desc: 'Pitch investors + massive brand visibility' },
      { type: 'Community', name: 'iSPIRT / NASSCOM / TiE', desc: 'India ke top startup ecosystems aur networking hubs' },
    ]
  },

  // =================== ARCHITECT ===================
  'Architect': {
    emoji: '🏛️', career: 'Architect',
    tagline: 'Tum sirf buildings nahi banate — tum future cities design karte ho! 🌆',
    duration: '5 Years B.Arch after 12th', salary: '₹4L - ₹40L+ (Own Studio = Unlimited)', demand: 'Growing Fast',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Best time — sketching, drawing, art develop karo. Math aur Physics interest banao. Famous buildings explore karo online.' },
      { status: 'good', title: 'Class 11-12', desc: 'Science ya Commerce lo (PCM recommended). NATA preparation shuru karo. Drawing practice daily karo.' },
      { status: 'possible', title: 'After 12th', desc: 'NATA + JEE Paper 2 pass karo. Age limit nahi. Passion + drawing skills = best qualification.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '✏️ Art + Math Building Blocks', desc: 'Sketching, freehand drawing daily practice karo — architect ki primary language hai. Math geometry strong karo. Famous buildings aur architects study karo: Zaha Hadid, Charles Correa. Lego builds bhi help karta hai!', badges: ['Freehand Drawing', 'Math Geometry', 'Great Buildings Study', 'Scale Models'] },
      { phase: 'NATA Prep', color: 'purple', title: '🎨 NATA + JEE Paper 2 Preparation', desc: 'NATA (National Aptitude Test for Architecture) main entrance hai. Drawing ability, aesthetic sensitivity, 3D visualization test hota hai. Math + drawing combination. SPA Delhi, CEPT Ahmedabad, NITs ke liye JEE Paper 2 bhi.', badges: ['NATA Coaching', 'Drawing Practice', 'JEE Paper 2', '3D Visualization'] },
      { phase: 'B.Arch', color: 'yellow', title: '🎓 B.Arch (5 Years Full Immersion)', desc: 'SPA Delhi, CEPT Ahmedabad, NIT Trichy, Chandigarh College of Architecture best colleges hain. Design studios, structural engineering, history of architecture, sustainability. Thesis project = major portfolio piece.', badges: ['SPA / CEPT / NIT', 'Design Studios', 'CAD + Revit', 'Thesis Project'] },
      { phase: 'Intern + License', color: 'green', title: '🏗️ COA Registration + Practical Training', desc: 'Council of Architecture (COA) mein register karo. 2 year practical training at architecture firm mandatory. AutoCAD, Revit, SketchUp, Rhino seekhna must hai. International firms: Gensler, HOK, Foster + Partners.', badges: ['COA Registration', '2yr Practical Training', 'Revit / Rhino', 'Firm Internship'] },
      { phase: 'Career', color: 'pink', title: '🌟 Junior Architect → Senior → Own Studio!', desc: 'Government PWD/CPWD roles, private firms, real estate companies — options bahut hain. 5-8 saal experience ke baad apna studio kholo. Sustainable architecture, interior design, urban planning mein specialize karo.', badges: ['CPWD / Private Firm', 'Own Studio', 'Sustainable Design', '🎉 Licensed Architect!'] },
    ],
    resources: [
      { type: 'Exam', name: 'NATA (nata.in)', desc: 'Architecture colleges mein admission ke liye national test' },
      { type: 'Exam', name: 'JEE Paper 2 (B.Arch)', desc: 'NITs + top govt colleges ke liye JEE Paper 2' },
      { type: 'Skill', name: 'AutoCAD + Revit + SketchUp', desc: 'Architecture software — industry standard tools' },
      { type: 'College', name: 'SPA Delhi / CEPT Ahmedabad', desc: "India's top architecture schools" },
      { type: 'Platform', name: 'Archinect / ArchDaily', desc: 'Architecture inspiration, news aur global projects' },
      { type: 'Book', name: 'Sketching for Architecture + Design', desc: 'Drawing skills ke liye must-have reference book' },
      { type: 'Skill', name: '3D Rendering (Lumion/Enscape)', desc: 'Client presentations ke liye photorealistic renders' },
    ]
  },

  // =================== NURSE ===================
  'Nurse': {
    emoji: '💊', career: 'Nurse / Nursing Professional',
    tagline: 'Doctors fix the problem. Nurses fix the patient. Tum healing ka asli chehra ho! 💙',
    duration: '4 Years B.Sc Nursing after 12th', salary: '₹3L - ₹25L+ (Abroad ₹60L+)', demand: 'Extremely High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Best time! Biology aur Chemistry mein strong base banao. Healthcare mein interest hai toh hospital volunteer karo. Empathy develop karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'PCB stream mandatory. NEET ya state nursing entrance ki preparation karo. NCERT Biology deeply padho.' },
      { status: 'possible', title: 'After 12th PCB', desc: 'B.Sc Nursing, GNM, Post Basic BSc — options available hain. International nursing demand se abroad bhi possible!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🔬 Biology + Empathy Foundation (Class 9-10)', desc: 'Biology aur Chemistry strong karo — inka base bahut important hai. Hospital ya clinic pe shadow experience lo. First aid basics seekho. Nursing profession ke baare mein YouTube pe explore karo.', badges: ['NCERT Biology', 'First Aid', 'Hospital Volunteer', 'Chemistry Basics'] },
      { phase: 'PCB + Entrance', color: 'purple', title: '🧬 Science PCB + Nursing Entrance (Class 11-12)', desc: 'Physics, Chemistry, Biology mandatory. B.Sc Nursing ke liye NEET qualify karna kuch colleges mein mandatory hai. State nursing entrance exams bhi hote hain. NCERT Biology line-by-line padho.', badges: ['PCB Stream', 'NEET Attempt', 'State Nursing CET', 'NCERT Mastery'] },
      { phase: 'B.Sc Nursing', color: 'yellow', title: '🎓 B.Sc Nursing (4 Years)', desc: 'AIIMS, JIPMER, top government medical colleges. Anatomy, Physiology, Pharmacology, Clinical Practice. 2nd year se hospital clinical postings shuru. Patient care, medication management, emergency response seekhoge.', badges: ['AIIMS / JIPMER', 'Clinical Postings', 'Medical-Surgical', 'Pediatric Nursing'] },
      { phase: 'Registration', color: 'green', title: '🏥 INC Registration + Specialization', desc: 'Indian Nursing Council (INC) registration mandatory. M.Sc Nursing mein specialization karo: ICU, OT, Oncology, Pediatrics, Midwifery. USMLE/NCLEX pathway se USA/Canada/UK/Australia mein scope bahut zyada hai.', badges: ['INC Registration', 'M.Sc Nursing', 'ICU Specialization', 'NCLEX for Abroad'] },
      { phase: 'Career', color: 'pink', title: '💉 Hospital Nurse → Abroad → Nurse Manager!', desc: 'India mein AIIMS, Apollo, Fortis, Max. Abroad: USA, UK, Canada, Australia mein massive demand. Starting salary abroad ₹40-80L. Nurse Manager, Nurse Practitioner track pe fast growth. Noble aur highly demanded profession!', badges: ['Apollo / AIIMS', 'USA NCLEX ₹60L+', 'Nurse Manager', '🎉 Registered Nurse!'] },
    ],
    resources: [
      { type: 'Exam', name: 'NEET-UG (for B.Sc Nursing)', desc: 'Govt nursing colleges ke liye NEET score needed' },
      { type: 'Exam', name: 'NCLEX-RN / CGFNS', desc: 'USA/Canada nursing license ke liye international exams' },
      { type: 'Platform', name: 'Marrow / NursingBird', desc: 'Indian nursing students ke liye best study platforms' },
      { type: 'College', name: 'AIIMS / JIPMER Nursing', desc: "India's premier nursing programs" },
      { type: 'Skill', name: 'ICU / Critical Care Training', desc: 'Highest demand specialization — premium salary' },
      { type: 'Platform', name: 'INC (indiannursingcouncil.org)', desc: 'Official registration body for Indian nurses' },
      { type: 'Pathway', name: 'NCLEX for USA/UK/Canada', desc: 'International nursing exam — gateway to ₹60L+ salary abroad' },
    ]
  },

  // =================== TEACHER ===================
  'Teacher': {
    emoji: '📚', career: 'Teacher / Educator',
    tagline: 'Ek teacher ek zindagi nahi — hazaron zindagiyan badalta hai! 🌟',
    duration: '4-6 Years after 12th', salary: '₹3L - ₹20L+ (Private Coaching = Unlimited)', demand: 'Always High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Best time! Subjects mein strong foundation banao. Teaching aur communication skills develop karo. Junior students ko tutor karna start karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'Relevant stream lo. B.Ed ya education programs aur CTET ke baare mein research shuru karo.' },
      { status: 'possible', title: 'Any Graduate', desc: 'Graduation ke baad B.Ed karo. CTET / State TET clear karo. Online teaching mein toh koi barrier hi nahi!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '✨ Subject Mastery + Communication (Class 9-10)', desc: 'Jo subject pasand ho usme deep interest develop karo — teacher banna ho toh subject ka expert hona zaroori hai. Communication skills aur public speaking develop karo. Junior students ko voluntarily padhao.', badges: ['Subject Mastery', 'Public Speaking', 'Peer Tutoring', 'Communication Skills'] },
      { phase: 'Degree', color: 'purple', title: '🎓 BA/B.Sc/B.Com + B.Ed (5-6 Years)', desc: 'Relevant subject mein graduation karo (BA, B.Sc, B.Com). Phir B.Ed (2 years) — mandatory govt school ke liye. Integrated B.El.Ed (4 year) bhi option hai. Top colleges: DIET, NCERT affiliated colleges.', badges: ['Graduation (BA/BSc)', 'B.Ed 2 Years', 'NCERT Curriculum', 'Practice Teaching'] },
      { phase: 'TET/CTET', color: 'yellow', title: '📝 CTET / State TET Qualification', desc: 'Central Teacher Eligibility Test (CTET) — government school teacher ke liye mandatory. State-level TET bhi hota hai. Paper 1 (Primary) ya Paper 2 (Upper Primary/Secondary). NET/SET university teaching ke liye.', badges: ['CTET Paper 1/2', 'State TET', 'UGC NET (College)', 'Subject Specialization'] },
      { phase: 'Specialize', color: 'green', title: '💡 EdTech / Coaching / Online Teaching', desc: 'Byju\'s, Vedantu, Unacademy, PW (Physics Wallah) mein apply karo. YouTube channel start karo apne subject pe — Khan sir jaisa! Online tutoring se ₹1L+ monthly possible hai. Private coaching institute kholo.', badges: ['Byju\'s / Unacademy', 'YouTube Channel', 'Online Tutor', 'Private Coaching'] },
      { phase: 'Career', color: 'pink', title: '🏫 Govt Teacher / Principal / EdTech Star!', desc: 'KVS, NVS, State Govt schools — stable + pension + perks. Private schools: better salary + growth. EdTech: unlimited earning potential. Padh ke dekho — Khan Sir, Alakh Pandey sab teacher hi the!', badges: ['KVS / NVS Job', 'School Principal Path', 'EdTech ₹ lakhs', '🎉 Respected Educator!'] },
    ],
    resources: [
      { type: 'Exam', name: 'CTET (ctet.nic.in)', desc: 'Central Teacher Eligibility Test — govt school ke liye' },
      { type: 'Exam', name: 'UGC NET', desc: 'College/University teaching + JRF ke liye' },
      { type: 'Platform', name: 'DIKSHA (diksha.gov.in)', desc: 'NCERT ka official teacher training platform — free' },
      { type: 'Exam', name: 'KVS / NVS Recruitment', desc: 'Kendriya / Navodaya Vidyalaya — prestigious govt teaching jobs' },
      { type: 'Platform', name: 'Physics Wallah / Unacademy', desc: 'EdTech giant — join as educator or take inspiration' },
      { type: 'Skill', name: 'Online Teaching (Zoom + LMS)', desc: 'Digital classroom skills — future of education' },
      { type: 'Platform', name: 'YouTube Channel', desc: 'Free-cost way to reach lakhs of students — Khan Sir proof hai!' },
    ]
  },

  // =================== DIGITAL MARKETER ===================
  'Digital Marketer': {
    emoji: '📱', career: 'Digital Marketer',
    tagline: 'Clicks ko customers mein badlo. Digital marketing = future of every business! 🚀',
    duration: '2-4 Years', salary: '₹3L - ₹25L+ (Freelance = Unlimited)', demand: 'Extremely High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Social media pe active raho aur trends samjho. Blog ya YouTube channel start karo. Basic content creation seekho.' },
      { status: 'good', title: 'Class 11-12', desc: 'Google Digital Garage (free) complete karo. Koi bhi stream valid hai. Internship digital agency mein dhundho.' },
      { status: 'possible', title: 'Any Graduate', desc: 'Digital marketing mein koi specific degree nahi chahiye. Certifications + portfolio = job. 3-6 months mein ho sakta hai!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📱 Digital Basics + Content Creation', desc: 'SEO, SEM, Social Media, Email Marketing, Content Marketing — ye 5 pillars samjho. Google Digital Garage, Meta Blueprint free courses karo. Apna blog ya Instagram page shuru karo experiment ke liye.', badges: ['Google Garage', 'SEO Basics', 'Content Writing', 'Social Media'] },
      { phase: 'Certify', color: 'purple', title: '📜 Google + Meta + HubSpot Certifications', desc: 'Google Ads, Google Analytics 4, Meta Ads Manager, HubSpot Content — ye certifications resume mein gold hain. Sab free ya low cost. Parallel internship karo digital agency mein — real campaigns chalao.', badges: ['Google Ads Certified', 'Meta Blueprint', 'HubSpot Cert', 'Agency Internship'] },
      { phase: 'Specialize', color: 'yellow', title: '⚡ Pick Your Superpower', desc: 'Ek niche choose karo: SEO Specialist, Paid Ads Expert, Social Media Manager, Email Marketer, Content Strategist. Generalist se zyada specialist ki demand aur salary hoti hai. Case studies banao real results ke saath.', badges: ['SEO / PPC / SMM', 'Google Analytics 4', 'Email Automation', 'Case Studies'] },
      { phase: 'Portfolio', color: 'green', title: '💼 Real Campaigns + Measurable Results', desc: 'Clients ke liye real campaigns chalao aur ROI track karo. Freelance karo Upwork/Fiverr pe. Portfolio mein numbers daalo — "CTR 3.5%, ROAS 4.2x, Organic traffic +180%". Data-driven marketer bano.', badges: ['Live Campaigns', 'ROI Tracking', 'Freelance Clients', 'Data Analytics'] },
      { phase: 'Senior', color: 'pink', title: '🌟 Marketing Manager / Agency Owner!', desc: 'Startups, brands, MNCs — sabko digital marketers chahiye. Swiggy, Razorpay, D2C brands massive hiring kar rahe hain. Performance Marketing Manager = ₹15L+ easily. Ya apni agency kholo — unlimited ceiling!', badges: ['₹12L+ Package', 'Agency / Brand', 'Team Lead', '🎉 Marketing Expert!'] },
    ],
    resources: [
      { type: 'Course', name: 'Google Digital Garage (free)', desc: 'Digital marketing fundamentals — globally recognized' },
      { type: 'Course', name: 'HubSpot Academy (free)', desc: 'Content, email, inbound marketing free certifications' },
      { type: 'Tool', name: 'Google Analytics 4 + Search Console', desc: 'Data analysis tools — must know for every marketer' },
      { type: 'Platform', name: 'Semrush / Ahrefs', desc: 'SEO tools — free trials available' },
      { type: 'Platform', name: 'Meta Ads Manager', desc: 'Facebook/Instagram paid advertising platform' },
      { type: 'Community', name: 'r/digital_marketing + GrowthHackers', desc: 'Stay updated with trends aur case studies' },
    ]
  },

  // =================== CYBERSECURITY ===================
  'Cybersecurity Expert': {
    emoji: '🛡️', career: 'Cybersecurity Expert',
    tagline: 'Hackers se pehle sochna padta hai. Tum digital India ke rakhwale ho! 🔐',
    duration: '3-5 Years', salary: '₹6L - ₹50L+ (Global demand)', demand: 'Critical & Unlimited',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Ethical hacking ke baare mein curious raho. CTF (Capture The Flag) challenges try karo. Networking basics seekhna shuru karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'PCM/CS stream lo. Linux basics seekho. TryHackMe ya HackTheBox pe practice shuru karo.' },
      { status: 'possible', title: 'Any CS Graduate', desc: 'CEH, CompTIA Security+ certifications lo. Bug bounty se portfolio banao. Kisi bhi CS background se entry possible hai.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🌐 Networking + OS + Linux Basics', desc: 'Networking (TCP/IP, DNS, HTTP, OSI model), Linux command line, aur Python basics — cybersecurity ka bedrock hai. Cisco NetAcad free courses aur Linux Foundation courses karo. TryHackMe beginner path start karo.', badges: ['Linux CLI', 'TCP/IP Networking', 'Python Scripting', 'TryHackMe'] },
      { phase: 'Core Skills', color: 'purple', title: '🔒 Security Fundamentals + Ethical Hacking', desc: 'Web app security (OWASP Top 10), network security, cryptography seekho. Kali Linux use karna seekho. CEH (Certified Ethical Hacker) ya eJPT certification lo. Bug bounty programs explore karo — HackerOne, Bugcrowd.', badges: ['OWASP Top 10', 'Kali Linux', 'CEH Certification', 'Bug Bounty Start'] },
      { phase: 'Specialize', color: 'yellow', title: '⚡ Choose Domain: Pentesting/SOC/Cloud Sec', desc: 'Penetration Testing, SOC Analyst, Cloud Security, Digital Forensics, Malware Analysis — specialization chuno. OSCP (gold standard pentest cert) ya CompTIA Security+ target karo. Real vulnerability reports likho.', badges: ['OSCP / Security+', 'Cloud Security', 'SOC Analysis', 'Forensics'] },
      { phase: 'Certify + Bug Bounty', color: 'green', title: '🏆 Certifications + Real World Hacking', desc: 'Bug bounty se real payouts lo — Hall of Fame mein jaao. CTF competitions jeet ke profile build karo. GitHub pe security tools aur scripts daalo. LinkedIn pe writeups daalo — recruiters notice karte hain.', badges: ['HackerOne Hall of Fame', 'CTF Winner', 'Security Tools GitHub', '₹ Bug Bounty'] },
      { phase: 'Career', color: 'pink', title: '🛡️ Security Engineer / CISO Track!', desc: 'Banks, IT companies, government (CERT-In, NIC), startups — sabko security experts chahiye. Infosys, TCS, Wipro, Deloitte, Accenture cyber divisions massive hiring. Remote global jobs bhi bahut milti hain. CISO = ₹1Cr+ salary!', badges: ['₹15L+ Starting', 'CERT-In / MNC', 'Remote Global', '🎉 Cyber Expert!'] },
    ],
    resources: [
      { type: 'Platform', name: 'TryHackMe (tryhackme.com)', desc: 'Best beginner cybersecurity learning platform — gamified' },
      { type: 'Platform', name: 'HackTheBox (hackthebox.com)', desc: 'Advanced practice lab for pentesting skills' },
      { type: 'Certification', name: 'CEH / OSCP / CompTIA Security+', desc: 'Industry-recognized cybersecurity certifications' },
      { type: 'Platform', name: 'HackerOne / Bugcrowd', desc: 'Bug bounty platforms — earn while you learn' },
      { type: 'Course', name: 'TCM Security Courses', desc: 'Affordable, practical security courses — industry loved' },
      { type: 'Tool', name: 'Kali Linux + Metasploit + Burp Suite', desc: 'Core ethical hacking toolkit' },
    ]
  },

  // =================== MECHANICAL ENGINEER ===================
  'Mechanical Engineer': {
    emoji: '⚙️', career: 'Mechanical Engineer',
    tagline: 'Jo machine chalti hai — uska dil tumne banaya hai. Engineering ka evergreen! 🔩',
    duration: '4 Years B.Tech', salary: '₹4L - ₹35L+ (Core + IT)', demand: 'Very High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Math aur Physics mein strong foundation banao. Machines assembly/disassembly curious rehna. Robotics clubs join karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'PCM mandatory. JEE/BITSAT prepare karo. CAD tools (Fusion 360 free) explore karo.' },
      { status: 'possible', title: 'Diploma Holders', desc: 'Lateral entry route se B.Tech mein 2nd year mein join kar sakte ho. GATE later karo for PSU jobs.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📐 Math + Physics + Curiosity (Class 9-10)', desc: 'Mechanics, thermodynamics, fluid dynamics — ye sab Physics mein aata hai. Math mein calculus foundation banao. YouTube pe "how engines work" series dekho. Local robotics club yaa Atal Tinkering Lab join karo.', badges: ['Calculus Basics', 'Physics Mechanics', 'Tinkering Lab', 'YouTube Engg'] },
      { phase: 'JEE + College', color: 'purple', title: '🎓 JEE → B.Tech Mechanical (4 Years)', desc: 'IIT/NIT/BITS ke liye JEE crack karo. Core subjects: Thermodynamics, Manufacturing, Design, Fluid Mechanics, Materials Science. Internship mandatory from 2nd year — auto, aerospace, manufacturing companies.', badges: ['JEE Main/Adv', 'B.Tech Mech', 'Internship Year 2', 'Core Subjects'] },
      { phase: 'Tools', color: 'yellow', title: '⚡ CAD/CAM/FEA + Industry Tools', desc: 'AutoCAD, SolidWorks, CATIA, ANSYS — ek ya do deeply seekho. CNC programming basics. Industry 4.0: IoT + Automation + Robotics integration seekhna future-proof karta hai. Projects design karo aur build karo.', badges: ['SolidWorks / CATIA', 'ANSYS FEA', 'CNC Programming', 'Industry 4.0'] },
      { phase: 'Specialize', color: 'green', title: '🔧 GATE / Core Job / IT/Analytics', desc: 'GATE crack karo PSU (BHEL, ONGC, NTPC, ISRO, DRDO) ya M.Tech ke liye. Product companies: Tata Motors, L&T, Mahindra, Bosch, Siemens. IT/Consulting switch bhi possible — many Mech engineers go to TCS, Infosys.', badges: ['GATE Score', 'PSU Job', 'Product Companies', 'ISRO / DRDO'] },
      { phase: 'Career', color: 'pink', title: '🏭 Design/Manufacturing/Aerospace Engineer!', desc: 'Senior Mechanical Engineer → Team Lead → Engineering Manager → VP Engg. Aerospace scope growing — HAL, Boeing India, Airbus. EV revolution: massive demand in EV manufacturing. Abroad — Germany, Canada, USA excellent for Mech Engg.', badges: ['₹12L+ Senior', 'EV Sector', 'Aerospace HAL', '🎉 Mech Engineer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'JEE Main + Advanced', desc: 'IIT/NIT admissions ke liye' },
      { type: 'Exam', name: 'GATE Mechanical', desc: 'PSU jobs + IIT M.Tech ke liye' },
      { type: 'Tool', name: 'SolidWorks / AutoCAD / ANSYS', desc: 'Industry-standard CAD/FEA tools — free student licenses' },
      { type: 'Platform', name: 'NPTEL Mechanical', desc: 'IIT prof ke free lectures on all core subjects' },
      { type: 'Certification', name: 'SolidWorks CSWA Certification', desc: 'CAD skill validation — globally recognized' },
      { type: 'Company', name: 'Tata Motors / L&T / ISRO / DRDO', desc: 'Top Indian employers for mechanical engineers' },
    ]
  },

  // =================== FASHION DESIGNER ===================
  'Fashion Designer': {
    emoji: '👗', career: 'Fashion Designer',
    tagline: 'Kapdon mein kahani batao. Fashion = Art + Business + Culture! ✂️',
    duration: '3-4 Years (NIFT/NID)', salary: '₹3L - ₹30L+ (Own Label = Unlimited)', demand: 'Growing Fast',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Sketching aur drawing practice karo daily. Fashion magazines study karo. Sewing basics seekhna start karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'NIFT/NID entrance prep karo. Portfolio build karo. Art/Design subjects lo school mein.' },
      { status: 'possible', title: 'After 12th', desc: 'NIFT ka creative ability + general ability test dono crack karne hote hain. Strong portfolio = your ticket in.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '✏️ Sketching + Sewing + Trend Research', desc: 'Fashion illustration daily practice karo. Basic pattern making aur sewing seekho. Vogue, Harper\'s Bazaar, Elle follow karo. Zara, H&M, Sabyasachi collections analyse karo. Mood boards banana seekho.', badges: ['Fashion Sketching', 'Mood Boards', 'Sewing Basics', 'Trend Analysis'] },
      { phase: 'NIFT/NID', color: 'purple', title: '🎓 NIFT / NID / Pearl Academy Admission', desc: 'NIFT entrance: Creative Ability Test (CAT) + General Ability Test (GAT). NID DAT alag hota hai. 4-year B.Des Fashion Design. Top institutes: NIFT Delhi/Mumbai, NID Ahmedabad, Pearl Academy. Portfolio = most important asset.', badges: ['NIFT CAT/GAT', 'Portfolio Ready', 'B.Des Fashion', 'Studio Projects'] },
      { phase: 'Core Skills', color: 'yellow', title: '🧵 Textile + Construction + CAD', desc: 'Fabric knowledge (silks, cottons, synthetics), garment construction, draping, pattern making deeply seekho. Fashion CAD tools: Adobe Illustrator, CLO 3D, Browzwear. Internship at fashion house — Sabyasachi, Manish Malhotra, FabIndia.', badges: ['Textile Science', 'Pattern Making', 'Adobe Illustrator', 'Fashion Internship'] },
      { phase: 'Launch', color: 'green', title: '👘 Fashion Weeks + Retail + Brand Work', desc: 'Lakmé Fashion Week, Amazon Fashion Week mein assist karo. Retail brands: Reliance Trends, Myntra, Zara India. Costume design for films/OTT. Export houses hire karte hain. Sustainable fashion = growing niche.', badges: ['Fashion Week', 'Retail Brand', 'OTT Costume', 'Export House'] },
      { phase: 'Own Label', color: 'pink', title: '👑 Own Fashion Label / Creative Director!', desc: 'Masaba Gupta, Anita Dongre jaise apna label shuru karo. Instagram pe brand build karo. Direct-to-consumer D2C model bahut effective hai. Niche mein jao: bridal, streetwear, sustainable, ethnic fusion. ₹Crore business possible hai!', badges: ['Own Label', 'D2C Brand', 'Creative Director', '🎉 Fashion Designer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'NIFT Entrance (nift.ac.in)', desc: 'India ka top fashion institute — CAT + GAT test' },
      { type: 'Exam', name: 'NID DAT', desc: 'National Institute of Design entrance' },
      { type: 'Tool', name: 'Adobe Illustrator + CLO 3D', desc: 'Digital fashion design tools — industry standard' },
      { type: 'Platform', name: 'Lakmé Fashion Week', desc: 'India ka premier fashion platform — internship target karo' },
      { type: 'Book', name: 'Fashion Design (Charlotte Fiell)', desc: 'Comprehensive fashion industry reference' },
      { type: 'Platform', name: 'Myntra / Nykaa Fashion', desc: 'D2C opportunity for Indian fashion labels' },
    ]
  },

  // =================== PHARMACIST ===================
  'Pharmacist': {
    emoji: '💊', career: 'Pharmacist',
    tagline: 'Medicines jo life bachati hain — tum unke guardian ho! ⚕️',
    duration: '4 Years B.Pharma after 12th', salary: '₹3.5L - ₹20L+ (Hospital/Industry)', demand: 'Very High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Chemistry aur Biology mein strong interest develop karo. Medicines ke baare mein curious raho.' },
      { status: 'good', title: 'Class 11-12', desc: 'PCB/PCM mandatory. B.Pharma entrance exams prepare karo. NEET optional but helps.' },
      { status: 'possible', title: 'D.Pharma Holders', desc: 'D.Pharma (2 year diploma) ke baad direct practice. B.Pharma lateral entry bhi possible. Industry mein growth fast hai.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🧪 Chemistry + Biology Master (Class 9-10)', desc: 'Organic chemistry aur biology ka strong base banao — ye B.Pharma ka 70% hai. Medicines ke ingredients aur functions ke baare mein curiosity badhaao. Chemistry Olympiad try karo.', badges: ['Organic Chemistry', 'Biology Basics', 'Lab Work', 'Chemistry Olympiad'] },
      { phase: 'B.Pharma', color: 'purple', title: '🎓 B.Pharma Degree (4 Years)', desc: 'Top colleges: Manipal, JSS, Bombay College of Pharmacy. Subjects: Pharmacology, Pharmaceutical Chemistry, Pharmacognosy, Formulations. Hospital training + industry internship mandatory. PCI (Pharmacy Council of India) approved college choose karo.', badges: ['B.Pharma PCI Approved', 'Hospital Training', 'Pharmacology', 'Drug Formulations'] },
      { phase: 'Registration', color: 'yellow', title: '📋 State Pharmacy Council Registration', desc: 'State Pharmacy Council mein register karo practice ke liye. M.Pharma specialization: Clinical Pharmacy, Pharmaceutics, Pharmacology, Drug Regulatory Affairs. Drug regulatory affairs = highest paying specialization.', badges: ['PCI Registration', 'M.Pharma Option', 'Drug Regulatory', 'Clinical Pharmacy'] },
      { phase: 'Industry/Hospital', color: 'green', title: '💉 Hospital / Pharma Industry / Retail', desc: 'Hospital pharmacy: Apollo, Fortis, AIIMS — patient counseling + medication management. Pharma industry: Sun Pharma, Cipla, Dr. Reddy\'s, Zydus — R&D, production, quality control. Medical reps bhi good earning. Own pharmacy kholo.', badges: ['Hospital Pharmacy', 'Sun Pharma / Cipla', 'Quality Control', 'Own Medical Store'] },
      { phase: 'Career', color: 'pink', title: '🌟 Clinical Pharmacist / Drug Inspector!', desc: 'Drug Inspector (government job) — state civil services via PSC. Medical writer, regulatory affairs specialist — ₹20L+ easily. Abroad scope: USA (NAPLEX), UK (GPhC registration). Pharma sector is recession-proof!', badges: ['Drug Inspector', 'Regulatory Affairs ₹20L', 'NAPLEX for USA', '🎉 Pharmacist!'] },
    ],
    resources: [
      { type: 'Exam', name: 'B.Pharma Entrance Exams (State/National)', desc: 'GPAT, state CET for B.Pharma admission' },
      { type: 'Exam', name: 'GPAT (Graduate Pharmacy Aptitude Test)', desc: 'M.Pharma + AICTE scholarships ke liye' },
      { type: 'Body', name: 'PCI (Pharmacy Council of India)', desc: 'Registration aur approved college list' },
      { type: 'Platform', name: 'NPTEL Pharmacy Courses', desc: 'Free pharmacy education from top institutions' },
      { type: 'Company', name: 'Sun Pharma / Cipla / Dr. Reddy\'s', desc: 'India ki top pharma companies — massive hiring' },
      { type: 'Exam', name: 'Drug Inspector via State PSC', desc: 'Government pharmacy officer position' },
    ]
  },

  // =================== PSYCHOLOGIST ===================
  'Psychologist': {
    emoji: '🧠', career: 'Psychologist / Therapist',
    tagline: 'Dimaag ki bhasha samjho. Mental health = India ka biggest emerging need! 💙',
    duration: '5-7 Years (BA + MA + RCI/MCI)', salary: '₹4L - ₹25L+ (Private Practice = More)', demand: 'Rapidly Growing',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Human behaviour mein curious raho. Books padho — psychology pe. Empathy develop karo. Good listener bano.' },
      { status: 'good', title: 'Class 11-12', desc: 'Humanities/Science dono valid. BA Psychology/BSc Psychology decide karo. NIMHANS aur top colleges research karo.' },
      { status: 'possible', title: 'Any Graduate', desc: 'MA/M.Sc Psychology kisi bhi subject ke baad kar sakte ho. Clinical practice ke liye RCI registration mandatory.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📖 Human Behavior + Empathy Building', desc: 'Books padho: Thinking Fast and Slow, Man\'s Search for Meaning. Psychology YouTube (Crash Course, Psych2Go). Volunteer at NGOs working with mental health. Active listening skills develop karo.', badges: ['Psychology Books', 'Empathy Skills', 'NGO Volunteer', 'Active Listening'] },
      { phase: 'Degree', color: 'purple', title: '🎓 BA/BSc Psychology → MA/MSc', desc: 'Reputed colleges: Fergusson, SRCC, Christ, Amity. 3 years UG + 2 years PG. Specialization: Clinical, Counselling, Educational, Organizational, Sports Psychology. NIMHANS Bangalore = gold standard for Clinical.', badges: ['BA/BSc Psych', 'NIMHANS Delhi/Blr', 'MA/MSc Psych', 'Specialization'] },
      { phase: 'Training', color: 'yellow', title: '🏥 Supervised Clinical Training + RCI Reg', desc: 'RCI (Rehabilitation Council of India) registration for clinical practice. NCMHCE exam awareness. 1-2 year supervised practicum under licensed professional. Corporate counselling demand bahut zyada hai currently.', badges: ['RCI Registration', 'Clinical Practicum', 'Supervised Hours', 'Case Studies'] },
      { phase: 'Specialize', color: 'green', title: '💡 Niche: Corporate/Child/Sports/Online', desc: 'Corporate wellness programs — MNCs hire organizational psychologists. Child psychologists — schools, NGOs. Online therapy platforms: iCall, Practo, Wysa, YourDost. Awareness growing = demand exploding.', badges: ['iCall / YourDost', 'School Counsellor', 'Corporate Wellness', 'Online Practice'] },
      { phase: 'Practice', color: 'pink', title: '🌟 Private Practice / Research / NGO Lead!', desc: 'Private clinic ya online practice setup karo. Per session ₹500-₹5000. Scale karke mental health startup bhi start kar sakte ho. PhD pursue karo for academic/research track. India mein 1 psychologist per 83,000 people — massive gap!', badges: ['Private Practice', 'Online Sessions', 'PhD Track', '🎉 Therapist!'] },
    ],
    resources: [
      { type: 'Institute', name: 'NIMHANS Bangalore', desc: 'India ka top mental health institute' },
      { type: 'Body', name: 'RCI (Rehabilitation Council of India)', desc: 'Clinical psychologist registration body' },
      { type: 'Platform', name: 'iCall / YourDost / Vandrevala', desc: 'Online therapy platforms — job + practice opportunity' },
      { type: 'Book', name: 'DSM-5 (Diagnostic and Statistical Manual)', desc: 'Core clinical reference for psychologists' },
      { type: 'Platform', name: 'Coursera Psychology Courses', desc: 'Yale\'s Science of Well-Being — free + popular' },
      { type: 'Community', name: 'Indian Association of Clinical Psychologists', desc: 'Professional body for networking and CPD' },
    ]
  },

  // =================== INTERIOR DESIGNER ===================
  'Interior Designer': {
    emoji: '🏠', career: 'Interior Designer',
    tagline: 'Khaali deewarein tere haath mein aakar zindagi pe jaati hain! 🛋️',
    duration: '3-5 Years (Degree + Portfolio)', salary: '₹3L - ₹25L+ (Freelance = More)', demand: 'Booming with Real Estate',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Spaces observe karo — restaurants, hotels, homes. Sketching practice karo daily. Pinterest boards banao dream interiors ke.' },
      { status: 'good', title: 'Class 11-12', desc: 'NIFT/NID/JEE Arch entrance prep karo. SketchUp free tool explore karo. Architecture magazines follow karo.' },
      { status: 'possible', title: 'Any Background', desc: '1-2 year diploma courses available hain. Strong portfolio + software skills = client base.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🎨 Visual Training + Space Awareness', desc: 'Pinterest aur Houzz pe daily inspiration lo. Color theory, furniture ergonomics, vastu basics samjho. Freehand sketching improve karo. Local interior stores aur model apartments visit karo.', badges: ['Pinterest Boards', 'Color Theory', 'Space Analysis', 'Sketching'] },
      { phase: 'Education', color: 'purple', title: '🎓 BDes Interior / B.Arch / NID', desc: 'NIFT, NID, Symbiosis School of Design, Srishti, Rachna Sansad — top colleges. 3-4 year BDes Interior Design. Alternatively 5-year B.Arch with interior specialization. Studio-based learning mein projects banana zaroori hai.', badges: ['NID / NIFT', 'Studio Projects', 'Material Library', 'Site Visits'] },
      { phase: 'Software', color: 'yellow', title: '💻 AutoCAD + SketchUp + 3ds Max + Lumion', desc: '2D drawings: AutoCAD mandatory. 3D modeling: SketchUp ya 3ds Max. Photorealistic renders: Lumion, Enscape, V-Ray. Revit for BIM. Client presentations mein stunning renders = winning projects. Software sikhna non-negotiable.', badges: ['AutoCAD 2D', 'SketchUp 3D', 'Lumion Render', 'Client Presentation'] },
      { phase: 'Portfolio', color: 'green', title: '🏡 Real Projects + Client Work', desc: 'Friends/family ke ghar redesign karo freely — portfolio ke liye. Freelance projects lo — UrbanClap pe profile banao. Behance pe renders daalo. Architecture firms mein internship lo — commercial projects exposure milti hai.', badges: ['3 Completed Projects', 'Behance Profile', 'Freelance Client', 'Firm Internship'] },
      { phase: 'Career', color: 'pink', title: '🌟 Senior Designer / Own Studio!', desc: 'Interior design firms, real estate developers, hotel chains, retail brands — sabko chahiye. Luxury segment mein ek project ₹5-50L earn kara sakta hai. Content creation on Instagram/YouTube bhi parallel income source. Own studio kholo in 4-5 years.', badges: ['Interior Firm', 'Hotel Chain Projects', 'Own Studio', '🎉 Interior Designer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'NIFT / NID / CEED Entrance', desc: 'Top design schools ke liye entrance exams' },
      { type: 'Tool', name: 'AutoCAD + SketchUp + Lumion', desc: 'Core interior design software — free student versions' },
      { type: 'Platform', name: 'Houzz / Pinterest / Behance', desc: 'Inspiration + portfolio showcase platforms' },
      { type: 'Platform', name: 'Urban Company', desc: 'Freelance interior design projects dhundne ke liye' },
      { type: 'Book', name: 'Interior Design Illustrated (Ching)', desc: 'Fundamental interior design reference Bible' },
      { type: 'Certification', name: 'SketchUp Certified Professional', desc: 'Software skill validation' },
    ]
  },

  // =================== CHEF ===================
  'Chef': {
    emoji: '👨‍🍳', career: 'Chef / Culinary Professional',
    tagline: 'Khana banana ek art hai — aur ek thriving business bhi! 🍽️',
    duration: '2-4 Years (Hotel Management/Training)', salary: '₹2.5L - ₹30L+ (Abroad = More)', demand: 'Always High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Ghar mein cooking mein interest develop karo. YouTube pe Gordon Ramsay, Sanjeev Kapoor dekho. Different cuisines explore karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'Hotel Management entrance (NCHMCT JEE) ki preparation karo. Cooking competitions participate karo.' },
      { status: 'possible', title: 'Any Age', desc: 'Culinary mein passion + practice = career. Private culinary schools mein short courses bhi hote hain.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🍳 Cook Every Day + Explore Cuisines', desc: 'Roze kuch naya cook karo. Indian regional cuisines deeply explore karo — Rajasthani, Bengali, South Indian, Mughlai. International: Italian, Thai, French, Japanese. Knife skills, mise en place, fire control — basics master karo.', badges: ['Daily Cooking', 'Regional Cuisines', 'Knife Skills', 'YouTube Chefs'] },
      { phase: 'Culinary School', color: 'purple', title: '🎓 Hotel Management / Culinary Institute', desc: 'NCHMCT JEE crack karo IHM (Institute of Hotel Management) ke liye — 22 govt IHMs across India. Private: Culinary Academy of India, WGSHA Manipal. 3-year BSc Hospitality + Culinary. Kitchen training hours = most important.', badges: ['NCHMCT JEE', 'IHM Admission', 'Kitchen Training', 'BSc Hospitality'] },
      { phase: 'Train Under Masters', color: 'yellow', title: '👨‍🍳 5-Star Hotel Training + Specialization', desc: 'Taj, Oberoi, Marriott, ITC hotels mein trainee chef se shuru karo. Cuisine specialize karo: Pastry/Bakery, Italian, Continental, Indian. International exposure ke liye cruise ships bhi excellent option hai.', badges: ['5-Star Hotel', 'Cruise Ships', 'Pastry Specialty', 'Internship Certificate'] },
      { phase: 'Grow Fast', color: 'green', title: '⭐ Sous Chef → Head Chef Track', desc: 'Commis → Demi Chef → Sous Chef → Chef de Partie → Head Chef — hierarchy follow karo. Abroad options: UAE, UK, Europe, Canada mein Indian chefs ki massive demand hai. Food content creation bhi parallel karo.', badges: ['Sous Chef Role', 'Head Chef Track', 'Abroad Opportunity', 'Food Content Creator'] },
      { phase: 'Own Business', color: 'pink', title: '🍽️ Own Restaurant / Cloud Kitchen / Brand!', desc: 'Cloud kitchen model se shuru karo — low investment, high margin. Zomato/Swiggy pe list karo. Catering business, cooking classes, YouTube channel — multiple income streams. MasterChef India platform use karo visibility ke liye!', badges: ['Cloud Kitchen', 'Catering Business', 'YouTube Channel', '🎉 Head Chef!'] },
    ],
    resources: [
      { type: 'Exam', name: 'NCHMCT JEE (nta.ac.in)', desc: 'Govt IHM admissions ke liye' },
      { type: 'Institute', name: 'IHM Mumbai / Delhi / Chennai', desc: 'India ke top government culinary institutes' },
      { type: 'Platform', name: 'MasterClass (Gordon Ramsay)', desc: 'World-class culinary education — affordable' },
      { type: 'Platform', name: 'Zomato / Swiggy', desc: 'Cloud kitchen launch platform' },
      { type: 'Course', name: 'Le Cordon Bleu (Online)', desc: 'internationally recognized culinary certification' },
      { type: 'Platform', name: 'YouTube Food Channels', desc: 'Joshua Weissman, Binging with Babish — technique masters' },
    ]
  },

  // =================== FINANCIAL ANALYST ===================
  'Financial Analyst': {
    emoji: '💹', career: 'Financial Analyst / Investment Banker',
    tagline: 'Paisa kaise kaam karta hai — ye tum jante ho. Numbers mein power hai! 📈',
    duration: '4-6 Years', salary: '₹6L - ₹60L+ (IB = ₹1Cr+)', demand: 'Very High',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Maths mein love develop karo. Stocks market kya hota hai jaano. Newspapers mein business section padho.' },
      { status: 'good', title: 'Class 11-12', desc: 'Commerce/Maths stream lo. CA Foundation ya CFA ke baare mein research karo. Excel basics seekhna shuru karo.' },
      { status: 'possible', title: 'Any Grad/MBA', desc: 'CFA charter lete hi opportunities explode ho jaati hain. MBA Finance + CFA = investment banking dream combo.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📊 Finance + Math + Excel Master', desc: 'Financial statements padna seekho — P&L, Balance Sheet, Cash Flow. Excel + financial modeling basics. Zerodha Varsity free course complete karo — India ka best finance education platform. NSE Academy certification explore karo.', badges: ['Financial Statements', 'Excel Basics', 'Zerodha Varsity', 'NSE Academy'] },
      { phase: 'Degree', color: 'purple', title: '🎓 B.Com / BBA Finance / B.Tech + MBA', desc: 'BCom (H) from SRCC/LSR/Hansraj, BBA Finance, ya any engineering + MBA Finance. SRCC Delhi = India ka top commerce college. CA intermediate parallel pursue karo — adds massive value. Internship at bank/NBFC/CA firm mandatory.', badges: ['SRCC / DU Commerce', 'CA Inter Optional', 'Bank Internship', 'Finance Basics'] },
      { phase: 'Certification', color: 'yellow', title: '💎 CFA / FRM / MBA Finance', desc: 'CFA (Chartered Financial Analyst) — 3 levels, globally recognized. FRM for Risk Management. MBA Finance from IIM/XLRI/FMS. CFA Level 1 pass karo — ₹8-10L+ fresher jobs milti hain immediately. Bloomberg Terminal learning add karo.', badges: ['CFA Level 1/2/3', 'FRM Certification', 'IIM/XLRI MBA', 'Bloomberg Terminal'] },
      { phase: 'Domain', color: 'green', title: '⚡ Equity Research / Investment Banking / PE', desc: 'Equity Research: companies analyze karo, buy/sell reports likho. Investment Banking: M&A deals, IPOs, fundraising. Private Equity / Venture Capital: startup investing. Hedge Funds. Each pays differently — IB = highest but most demanding.', badges: ['Equity Research', 'M&A / IB', 'PE / VC', 'Financial Modeling'] },
      { phase: 'Senior', color: 'pink', title: '🏦 VP / Director / Managing Director!', desc: 'Goldman Sachs, Morgan Stanley, JP Morgan, Kotak IB, Axis Capital, ICICI Securities — dream employers. 5-8 years mein VP level. Hedge fund mein partner track. Portfolio Manager bano — AUM ₹1000Cr+ manage karo bada naam karao.', badges: ['Goldman / JP Morgan', '₹30L+ by Year 5', 'Portfolio Manager', '🎉 Finance Pro!'] },
    ],
    resources: [
      { type: 'Platform', name: 'Zerodha Varsity (varsity.zerodha.com)', desc: 'India ka best free finance education platform' },
      { type: 'Certification', name: 'CFA Institute (cfainstitute.org)', desc: 'Gold standard finance certification globally' },
      { type: 'Tool', name: 'Bloomberg Terminal / Excel / Python', desc: 'Core financial analysis tools' },
      { type: 'Platform', name: 'Wall Street Oasis', desc: 'Investment banking career resources aur forums' },
      { type: 'Book', name: 'Security Analysis (Graham & Dodd)', desc: 'Warren Buffett ki recommended value investing bible' },
      { type: 'Platform', name: 'NSE Academy Certifications', desc: 'Indian market-specific certifications — SEBI recognized' },
    ]
  },

  // =================== ANIMATOR / VFX ARTIST ===================
  'Animator': {
    emoji: '🎬', career: 'Animator / VFX Artist',
    tagline: 'Tum life dete ho characters ko. Animation = India ka booming billion-dollar industry! 🎥',
    duration: '3-4 Years', salary: '₹3L - ₹30L+ (Hollywood projects = More)', demand: 'Exploding with OTT/Gaming',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Drawing aur animation YouTube pe freely sikho. Pencil test animations banao. Flipbook animation try karo. Observe how things move.' },
      { status: 'good', title: 'Class 11-12', desc: 'Blender (free 3D tool) explore karo. MAAC/Arena/ZICA short courses consider karo. Digital art skills develop karo.' },
      { status: 'possible', title: 'Any Background', desc: 'Portfolio matters more than degree. Strong showreel = job guarantee. Animation mein passion + practice = career.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '✏️ Drawing + 12 Principles of Animation', desc: '12 principles of animation (Disney) deeply samjho — squash & stretch, anticipation, follow through etc. Daily sketching practice karo. Reference videos study karo — how humans/animals actually move. YouTube: Alan Becker, Toniko Pantoja free tutorials.', badges: ['12 Principles', 'Daily Drawing', 'Reference Study', 'Flipbook Anim'] },
      { phase: 'Software', color: 'purple', title: '💻 Blender + Maya + After Effects', desc: '2D: Toon Boom Harmony, Adobe Animate. 3D: Blender (free!) → Autodesk Maya (industry standard). VFX: Adobe After Effects + Nuke. Game animation: Unity/Unreal. Specialize in 2D or 3D early — both have great careers.', badges: ['Blender 3D', 'Maya / Adobe', 'After Effects', 'Rigging Basics'] },
      { phase: 'Institute', color: 'yellow', title: '🎓 MAAC / Arena / NID / Film Institute', desc: 'NID Ahmedabad (Animation), FTII Pune, Whistling Woods, MAAC, Arena Multimedia, ZICA — top institutes. 2-3 year diploma or degree. Thesis film / graduation project = your most important work.', badges: ['MAAC / Arena', 'FTII / NID', 'Grad Film', 'Production Pipeline'] },
      { phase: 'Showreel', color: 'green', title: '🎥 Build Killer Showreel + Studios', desc: 'Showreel = teri identity. 60-90 second best work compiled karo. Studios: DQ Entertainment, Reliance Animation, DNEG India, Prime Focus World, Technicolor India. Short films banao aur film festivals mein bhejo.', badges: ['Showreel Ready', 'DQ / DNEG India', 'Film Festivals', '3D Character'] },
      { phase: 'Career', color: 'pink', title: '🌟 Lead Animator / VFX Supervisor!', desc: 'OTT boom ne India mein VFX demand 5x kar diya hai. Netflix, Amazon, Hotstar — sab India se VFX outsource kar rahe hain. Gaming companies: Ubisoft India, EA. Hollywood studios: DNEG, Framestore India offices. Abroad: Canada, USA, UK amazing scope.', badges: ['Netflix / OTT VFX', 'Gaming Studio', 'Lead Animator', '🎉 VFX Pro!'] },
    ],
    resources: [
      { type: 'Tool', name: 'Blender (blender.org) — FREE', desc: 'Industry-quality free 3D animation tool' },
      { type: 'Institute', name: 'MAAC / Arena Multimedia', desc: 'India ke top private animation institutes' },
      { type: 'Platform', name: 'ArtStation (artstation.com)', desc: 'Global portfolio platform for animators' },
      { type: 'Course', name: 'Animation Mentor', desc: 'Online school for character animation — industry pros teach' },
      { type: 'Platform', name: 'CGSociety / 11 Second Club', desc: 'Animation practice + competition community' },
      { type: 'Company', name: 'DNEG India / Prime Focus / DQ Entertainment', desc: 'Top VFX studios hiring in India' },
    ]
  },

  // =================== VETERINARIAN ===================
  'Veterinarian': {
    emoji: '🐾', career: 'Veterinarian',
    tagline: 'Jo bol nahi sakte unki bhi awaaz bano. Animal care = noble + growing career! 🐕',
    duration: '5.5 Years BVSc + Internship', salary: '₹4L - ₹25L+ (Own Clinic = More)', demand: 'Growing Fast (Pet Economy)',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Animals ke saath time spend karo. Biology deeply padho. Local animal shelter volunteer karo. Vet clinic shadow experience lo.' },
      { status: 'good', title: 'Class 11-12', desc: 'PCB mandatory. ICAR AIEEA entrance prepare karo. Biology NCERT thoroughly complete karo.' },
      { status: 'possible', title: 'After PCB 12th', desc: 'State vet university entrance exams hoti hain. Strong biology foundation se ho sakta hai.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🐾 Animal Love + Biology Master', desc: 'NCERT Biology thoroughly padho — cellular biology, genetics, physiology — sab ka base hai. Pets ke saath comfort develop karo — dogs, cats, birds, farm animals. NGOs mein volunteer karo animal care ke liye.', badges: ['NCERT Biology', 'Animal Care NGO', 'Zoo Visit', 'Farm Experience'] },
      { phase: 'ICAR AIEEA', color: 'purple', title: '🎓 ICAR AIEEA → BVSc (5.5 Years)', desc: 'ICAR AIEEA (All India Entrance Exam for Admission) crack karo. Top colleges: IVRI Bareilly, Bombay Vet College, GADVASU, Madras Vet College. BVSc curriculum: Anatomy, Physiology, Pharmacology, Surgery, Medicine.', badges: ['ICAR AIEEA', 'BVSc Admission', 'Anatomy Labs', 'Clinical Training'] },
      { phase: 'Internship', color: 'yellow', title: '🏥 Internship — Clinics, Farms, Zoos', desc: '6-month compulsory internship — small animal clinic, large animal (farm), poultry, wildlife. State VCI registration mandatory for practice. MVSc specialization mein jaao — Surgery, Pathology, Medicine, Reproductive Biology.', badges: ['VCI Registration', 'Small Animal Clinic', 'Wildlife Exposure', 'Farm Animals'] },
      { phase: 'Practice', color: 'green', title: '🐕 Small Animal / Large Animal / Wildlife', desc: 'Pet economy boom — dog/cat ki demand exploding post-COVID. Mumbai, Delhi, Bangalore mein pet clinics mushrooming. Dairy industry: cattle vet bahut demand mein. Zoos, wildlife sanctuaries: WII (Wildlife Institute of India). Govt vet hospitals.', badges: ['Pet Clinic', 'Dairy/Cattle Vet', 'Zoo / Wildlife', 'Govt Vet Hospital'] },
      { phase: 'Own Clinic', color: 'pink', title: '🏥 Own Veterinary Clinic + Petcare Brand!', desc: 'Own clinic start karo ₹5-15L investment se. Pet grooming + training + boarding add karo — 360 petcare. Instagram pe pet health content banao — massive following milti hai. PetFed, India Pet Expo mein participate karo.', badges: ['Own Clinic', 'Petcare Brand', 'Instagram Growth', '🎉 Veterinarian!'] },
    ],
    resources: [
      { type: 'Exam', name: 'ICAR AIEEA (icar.org.in)', desc: 'Central vet admission ke liye national entrance' },
      { type: 'Body', name: 'Veterinary Council of India (VCI)', desc: 'Registration + license for practice' },
      { type: 'Institute', name: 'IVRI Bareilly / Bombay Vet College', desc: 'India ke top veterinary institutes' },
      { type: 'Platform', name: 'VetGrad / VetFolio', desc: 'Veterinary CPD and online courses' },
      { type: 'Platform', name: 'India Pet Expo / PetFed Delhi', desc: 'Networking + business opportunities in pet sector' },
      { type: 'Specialization', name: 'MVSc Small Animal Surgery', desc: 'Highest earning specialization in pet economy' },
    ]
  },

  // =================== HOTEL MANAGEMENT ===================
  'Hotel Management': {
    emoji: '🏨', career: 'Hotel Management Professional',
    tagline: 'Hospitality ka matlab hai — har guest ki smile guarantee karna! ✨',
    duration: '3-4 Years (IHM/BHM)', salary: '₹3L - ₹25L+ (Abroad ₹40L+)', demand: 'Bounce-back Post-COVID',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Hosting skills develop karo. Cooking, presentation mein interest banao. Customer service attitude develop karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'NCHMCT JEE prepare karo. Part-time hotel/restaurant job try karo. Communication polish karo.' },
      { status: 'possible', title: 'Any Graduate', desc: 'PG Diploma in Hotel Management available hai. Good communication + grooming = career entry.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🤝 Service Mindset + Communication', desc: 'Hospitality ek mindset hai — genuinely logo ki care karna seekho. English communication polish karo. Fine dining etiquette, table setting, basic cooking exposure lo. Hotels mein dine karo aur observe karo service standards.', badges: ['Communication', 'English Fluency', 'Service Attitude', 'Fine Dining Observer'] },
      { phase: 'Degree', color: 'purple', title: '🎓 NCHMCT JEE → IHM (3 Years)', desc: 'NCHMCT JEE crack karo — 22 govt IHMs mein admission milti hai. Best: IHM Mumbai, Delhi, Chennai, Kolkata. BSc Hospitality & Hotel Administration. Subjects: Food Production, F&B Service, Front Office, Housekeeping.', badges: ['NCHMCT JEE', 'IHM Mumbai/Delhi', '3yr BSc Hospi', 'All Departments'] },
      { phase: 'Operations', color: 'yellow', title: '🏨 5-Star Training — Taj/Oberoi/Marriott', desc: 'Trainee ka role sabse valuable hai — 6-12 months sab departments mein rotate karo. Taj Hotels, Oberoi Group, ITC, Marriott, Hyatt — best training programs hain. Languages seekhna (French, German, Japanese) salary multiply karta hai.', badges: ['Taj / Oberoi Trainee', 'Department Rotation', '2nd Language', 'Guest Handling'] },
      { phase: 'Specialize', color: 'green', title: '⚡ Choose: Rooms / F&B / Events / Revenue', desc: 'Specialization chuno: Rooms Division (Front Office+Housekeeping), Food & Beverage (Restaurant Management), Events & Banquets, Revenue Management, Hotel Sales. Revenue Management + Analytics = highest paid specialization.', badges: ['Revenue Management', 'F&B Management', 'Events & Banquets', 'Hotel Sales'] },
      { phase: 'Senior', color: 'pink', title: '🌟 GM / Regional Director / Own Property!', desc: 'GM (General Manager) of a 5-star = ₹50L+. Regional Director multiple properties manage karta hai. Abroad: UAE, Maldives, Europe mein massive demand. Resort management, boutique hotel ownership — entrepreneurial option.', badges: ['Hotel Manager', '₹20L+ By Year 8', 'Abroad Dubai/Maldives', '🎉 Hospitality Pro!'] },
    ],
    resources: [
      { type: 'Exam', name: 'NCHMCT JEE (nchm.nic.in)', desc: 'National hotel management entrance exam' },
      { type: 'Institute', name: 'IHM Mumbai / Delhi', desc: 'India ka best government hotel management college' },
      { type: 'Certification', name: 'FHRAI Certifications', desc: 'Federation of Hotel & Restaurant Associations of India' },
      { type: 'Platform', name: 'Cornell eCornell Hospitality Courses', desc: 'World-class hospitality management online education' },
      { type: 'Platform', name: 'Taj SATHYA Training', desc: 'India ka most prestigious hospitality training' },
      { type: 'Brand', name: 'Taj / Oberoi / Marriott', desc: 'Best training employers in Indian hospitality' },
    ]
  },

  // =================== SSC / EXCISE / CUSTOMS GOVT OFFICER ===================
  'SSC Officer': {
    emoji: '🏛️', career: 'SSC / Excise & Customs Officer',
    tagline: 'Desh ki seva karo. SSC = Crores ki competition, tera number aayega zaroor! 🇮🇳',
    duration: '2-4 Years Prep after Graduation', salary: '₹25,500 - ₹1,51,100/month + Perks', demand: 'Lakhs of Vacancies Annually',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Maths aur English strong karo — SSC ka 70% yahi se aata hai. General Knowledge ki habit banao.' },
      { status: 'good', title: 'Class 11-12', desc: 'Koi bhi stream lo. Graduation zaroori hai SSC ke liye. Reasoning puzzles roze solve karo.' },
      { status: 'possible', title: 'Any Graduate', desc: 'Graduation complete ho toh aaj se hi SSC CGL/CHSL form bhar sakte ho. 100% possible!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📚 GK + Maths + Reasoning + English', desc: 'SSC CGL ke 4 sections: Quant, Reasoning, English, General Awareness. NCERT Maths Class 6-10 repeat karo. Lucent GK complete karo. 1000+ Reasoning questions solve karo. Daily newspaper padhna mandatory.', badges: ['NCERT Maths', 'Lucent GK', 'Reasoning Daily', 'English Grammar'] },
      { phase: 'Exam Strategy', color: 'purple', title: '📝 SSC CGL / CHSL / CPO Strategy', desc: 'SSC CGL (Group B & C), CHSL (10+2 jobs), CPO (Police), MTS — sab ke alag alag posts hain. Excise Officer, Income Tax Inspector, Preventive Officer — SSC CGL Tier 1+2 se milti hain. Previous year papers 5 saal ke solve karo.', badges: ['SSC CGL Tier 1', 'SSC CGL Tier 2', 'CHSL for 10+2', 'CPO for Police'] },
      { phase: 'Preparation', color: 'yellow', title: '⚡ Test Series + Speed Building', desc: 'Time management critical hai — 60 questions in 60 minutes. Online test series lo — Adda247, Testbook, Gradeup. Mock tests daily analyze karo. Current affairs ke liye monthly magazine (Pratiyogita Darpan/Arihant) lo. Speed = success in SSC.', badges: ['Daily Mock Tests', 'Testbook / Adda247', 'Speed & Accuracy', 'Current Affairs'] },
      { phase: 'Document + Physical', color: 'green', title: '🏋️ CPT / Physical Tests + Documents', desc: 'Kuch SSC posts (CPO, CISF, BSF) mein physical test hota hai. Height, chest, running, biometric — requirements check karo pehle. Document verification process lengthy hoti hai — originals ready rakhna. Medical fitness bhi check hoti hai.', badges: ['Physical Standards', 'Medical Fitness', 'Document Ready', 'Verification'] },
      { phase: 'Posting', color: 'pink', title: '🎉 Excise Inspector / Customs / IT Officer!', desc: 'SSC CGL se milne wale posts: Income Tax Inspector, Excise Inspector, Preventive Officer (Customs), Examiner, Auditor, Assistant Section Officer. Central Government jobs hain — transfer across India, pension, DA, HRA, medical — life set! Promotion track bhi fast.', badges: ['Income Tax Insp.', 'Excise Inspector', 'Customs Officer', '🎉 Govt Officer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'SSC CGL (ssc.nic.in)', desc: 'Combined Graduate Level — top govt officer recruitment' },
      { type: 'Exam', name: 'SSC CHSL / CPO / MTS', desc: 'Other SSC exams for different educational qualifications' },
      { type: 'Platform', name: 'Adda247 / Testbook / Gradeup', desc: 'India ke best SSC preparation platforms' },
      { type: 'Book', name: 'Lucent General Knowledge', desc: 'SSC General Awareness ka Bible — complete karo' },
      { type: 'Book', name: 'R.S. Aggarwal — Quantitative Aptitude', desc: 'Maths for all competitive exams — must have' },
      { type: 'YouTube', name: 'StudyIQ / Wifistudy SSC', desc: 'Free SSC lectures aur current affairs updates' },
    ]
  },

  // =================== BANKING (IBPS / SBI PO) ===================
  'Bank PO': {
    emoji: '🏦', career: 'Bank PO / Banking Officer',
    tagline: 'Banker bano — respect, salary, stability. IBPS + SBI = lakhs ka sapna! 💰',
    duration: '1-3 Years Prep', salary: '₹36,000 - ₹85,000/month + Perks + Pension', demand: 'Very High — 10,000+ vacancies/year',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Maths aur English strong karo. Banking ke baare mein curious raho — how loans, interest, economy works.' },
      { status: 'good', title: 'Class 11-12', desc: 'Commerce/Maths preferred. Graduation ke baad IBPS ya SBI form bhar sakte ho.' },
      { status: 'possible', title: 'Any Graduate', desc: 'Koi bhi graduation valid. Age limit 20-30 years (general). Abhi shuru karo — next notification miss mat karo!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📊 Quant + Reasoning + English + Banking GK', desc: 'IBPS/SBI PO mein 5 sections: Quant, Reasoning, English, GA (Banking Awareness), Computer. Banking terms seekho: Repo Rate, CRR, NPA, Basel Norms. RBI bulletins aur economic survey basics. Daily newspaper + banking news mandatory.', badges: ['Banking Awareness', 'Quant Aptitude', 'Reasoning Puzzles', 'English RC'] },
      { phase: 'Exam Prep', color: 'purple', title: '📝 IBPS PO / SBI PO / Clerk Preparation', desc: 'SBI PO = most prestigious (Phase 1: Prelims, Phase 2: Mains, Phase 3: Interview). IBPS PO for all nationalized banks. IBPS Clerk for Clerk grade. RBI Grade B = officer track peak. Previous year papers minimum 5 saal solve karo.', badges: ['SBI PO Prelims', 'IBPS PO Mains', 'Descriptive Test', 'Interview Prep'] },
      { phase: 'Mock + Analysis', color: 'yellow', title: '⚡ Daily Mocks + Error Analysis', desc: 'Full-length mock tests daily dena mandatory hai last 3 months mein. Oliveboard, Adda247, BYJU\'s Exam Prep pe test series lo. Error log maintain karo — same mistake repeat mat karo. Current affairs: last 6 months revise karo exam se pehle.', badges: ['Full Mock Tests', 'Error Analysis', 'Oliveboard / Adda247', 'Last 6M Current Affairs'] },
      { phase: 'Group Discussion', color: 'green', title: '🗣️ GD/PI Round + Document Prep', desc: 'Mains qualify karne ke baad Group Discussion aur Personal Interview hota hai (SBI PO). Dressing, body language, banking knowledge, current affairs — sab pe prepare karo. Mock interviews practice important hai. Documents: graduation, ID proof, category certificate ready karo.', badges: ['GD Practice', 'Mock PI', 'Banking Current Affairs', 'Document Ready'] },
      { phase: 'Joining', color: 'pink', title: '🏦 Probationary Officer → Branch Manager!', desc: 'PO banne ke baad 2 year probation. Phir confirmed officer. Promotion: PO → Assistant Manager → Deputy Manager → Manager → Senior Manager → Chief Manager → AGM → GM. Travelling Allowance, HRA, Medical, Pension — package excellent hai! Promotions fast after rank exams.', badges: ['Probationary Officer', 'JAIIB / CAIIB', 'Branch Manager Track', '🎉 Bank Officer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'IBPS PO / Clerk (ibps.in)', desc: 'Institute of Banking Personnel Selection — nationalized banks' },
      { type: 'Exam', name: 'SBI PO / Clerk (sbi.co.in)', desc: 'Most prestigious banking exam — highest salary' },
      { type: 'Exam', name: 'RBI Grade B', desc: 'Reserve Bank of India officer — premium banking job' },
      { type: 'Platform', name: 'Oliveboard / Adda247 Banking', desc: 'Top mock test platforms for banking exams' },
      { type: 'Book', name: 'Manorama Year Book / Banking Awareness', desc: 'Banking GK ke liye comprehensive reference' },
      { type: 'YouTube', name: 'BankersAdda / Study Smart', desc: 'Free banking exam preparation videos' },
    ]
  },

  // =================== RAILWAYS RRB ===================
  'Railway Officer': {
    emoji: '🚂', career: 'Railway Officer / RRB Employee',
    tagline: 'Indian Railways — world ki 4th largest network. Isme job = life set! 🛤️',
    duration: '1-3 Years Prep', salary: '₹19,900 - ₹1,12,400/month + Perks', demand: '1 Lakh+ vacancies every cycle',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Maths aur science strong karo. Railway mein engg aur non-engg dono tracks hain. Basic GK ki habit banao.' },
      { status: 'good', title: 'Class 11-12', desc: 'RRB NTPC ke liye 12th pass enough. Engineering ke liye PCM mandatory. Track choose karo.' },
      { status: 'possible', title: 'Any Qualification', desc: '10th pass se leke engineering graduate tak — sab ke liye Railway mein vacancy hai. Koi bhi apply kar sakta hai!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📚 GK + Maths + Reasoning + Science', desc: 'RRB NTPC: CBT 1 mein 100 questions (GK 40, Maths 30, Reasoning 30). RRB Group D: 100 questions (GK 20, Maths 25, Reasoning 30, Science 25). NCERT Science Class 6-10 padho. Railway terminology aur history jaano.', badges: ['Railway GK', 'NCERT Science', 'Maths Shortcuts', 'Reasoning Daily'] },
      { phase: 'Choose Exam', color: 'purple', title: '🎯 RRB NTPC / Group D / JE / ALP Choose', desc: 'RRB NTPC (Graduate): Station Master, Goods Guard, Junior Clerk. RRB Group D (10th): Track Maintainer, Helper. RRB JE (Diploma/Engg): Junior Engineer. ALP (10th+ITI): Assistant Loco Pilot — drive trains! Choose based on qualification.', badges: ['RRB NTPC Graduate', 'Group D 10th Pass', 'JE Diploma/Engg', 'ALP — Loco Pilot'] },
      { phase: 'CBT + Typing', color: 'yellow', title: '⚡ Computer Based Test + Skill Tests', desc: 'CBT 1 then CBT 2 (for shortlisted). NTPC mein Typing Test bhi hoti hai (30/35 WPM English/Hindi). Group D mein Physical Efficiency Test (PET). Document Verification last step. Mock tests online roze do. Railway-specific previous papers solve karo.', badges: ['CBT 1 & 2', 'Typing Test 30WPM', 'Physical Test', 'Document Verification'] },
      { phase: 'Medical', color: 'green', title: '🏥 Medical Examination + PET', desc: 'Railway medical strict hoti hai — ALP ke liye vision standards (A1 category) matlab perfect eyesight zaroori hai. Station Master bhi vision test hota hai. Fitness maintain karo. Colored blindness disqualify kar sakti hai certain posts mein.', badges: ['A1 / B1 Medical', 'Vision Standards', 'Fitness Test', 'No Color Blindness'] },
      { phase: 'Posting', color: 'pink', title: '🚄 Station Master / Loco Pilot / JE!', desc: 'Railway posting family ke saath comfortable life deti hai — quarters, medical, school for kids, pension. Station Master se DRM → Divisional Railway Manager. ALP se Loco Pilot → Senior Loco Pilot → Power Controller. Promotions through LDCE exam.', badges: ['Railway Quarters', 'Medical Benefits', 'Pension + Perks', '🎉 Rail Officer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'RRB NTPC (indianrailways.gov.in)', desc: 'Non-Technical Popular Categories — graduate level posts' },
      { type: 'Exam', name: 'RRB Group D', desc: '10th pass ke liye — lakh vacancies' },
      { type: 'Exam', name: 'RRB ALP', desc: 'Assistant Loco Pilot — drive Indian trains!' },
      { type: 'Platform', name: 'Testbook / Adda247 Railway', desc: 'Railway specific mock tests aur study material' },
      { type: 'YouTube', name: 'Wifistudy / RailwayGyan', desc: 'Free railway exam preparation channels' },
      { type: 'Book', name: 'Arihant RRB NTPC Guide', desc: 'Complete book for all RRB exam types' },
    ]
  },

  // =================== STATE PCS / RAS ===================
  'RAS Officer': {
    emoji: '📋', career: 'State PCS / RAS / SDM Officer',
    tagline: 'SDM, DSP, Tehsildar — tum zila chalate ho! State civil services = real power. 🏛️',
    duration: '2-5 Years Prep after Graduation', salary: '₹56,100 - ₹1,77,500/month + Perks', demand: 'Every Year — State Level',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Newspaper padhna start karo. State ki geography, history, polity mein curious raho. NCERT padho daily.' },
      { status: 'good', title: 'Class 11-12', desc: 'Koi bhi stream chale. State PCS ke liye graduation zaroori hai. Rajasthan ke liye RAS prep alag hoti hai — state specific.' },
      { status: 'possible', title: 'Any Graduate', desc: 'Graduation ke baad state PSC form bhar sakte ho. Age limit: 21-40 general. Many people crack in 2nd attempt. Bilkul possible!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📰 State Specific GK + NCERT + Polity', desc: 'State PCS mein state ka GK bahut aata hai: state history, geography, culture, economy, current affairs. Rajasthan ke liye: Rajasthan GK by Laxmi Publications. NCERT 6th-12th + Laxmikant Polity + State PSC syllabus download karo.', badges: ['State GK Strong', 'NCERT Complete', 'Laxmikant Polity', 'State Current Affairs'] },
      { phase: 'Prelims Prep', color: 'purple', title: '📝 Prelims: GS Paper 1 + CSAT / GS Paper 2', desc: 'State PCS pattern: Prelims (2 papers), Mains (8-9 papers), Interview. CSAT (Aptitude) qualifying hoti hai most states mein. GS Paper 1: History, Geography, Polity, Economy, Science, Current Affairs. State specific topics: 30-40% weightage.', badges: ['GS Paper 1 Prep', 'CSAT Qualifying', 'State History', 'Economy Basics'] },
      { phase: 'Mains + Optional', color: 'yellow', title: '✍️ Mains: Essay + GS + Optional Subject', desc: 'Mains mein Essay, GS papers 1-4, Language papers, aur Optional subject (2 papers). Optional choose wisely — History, Geography, Public Administration, Sociology popular hain. Answer writing practice daily start karo 150+ words structured answers.', badges: ['Optional Subject', 'Answer Writing', 'Essay Practice', 'GS Papers 1-4'] },
      { phase: 'Interview', color: 'green', title: '🎤 State PSC Interview + Personality Test', desc: 'Interview 100-200 marks ka hota hai. State ki current affairs + administrative challenges pe questions. Dress code formal, body language confident. Mock interviews karo seniors se ya coaching se. State ke major issues pe well-prepared raho.', badges: ['Mock Interview', 'State Current Affairs', 'Administrative Knowledge', 'Confident Body Language'] },
      { phase: 'Posting', color: 'pink', title: '🏛️ SDM / DSP / Tehsildar / BDO Posting!', desc: 'RAS mein: SDM, DSP, Tehsildar, BDO, Deputy Director — direct postings. Revenue administration, law & order, development programs run karo. 5-7 saal mein IAS equivalent power milti hai. Quarters, vehicle, staff — perks bahut hain. State ka Real Boss!', badges: ['SDM / Tehsildar', 'Law & Order', 'Revenue Officer', '🎉 State Civil Officer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'RPSC RAS (rpsc.rajasthan.gov.in)', desc: 'Rajasthan Administrative Service — prestigious state PCS' },
      { type: 'Exam', name: 'UPPSC / MPSC / TNPSC / MPPSC', desc: 'Other state PCS exams — apply in your state' },
      { type: 'Book', name: 'Rajasthan GK — Laxmi Publications', desc: 'State-specific GK Bible for RAS' },
      { type: 'Book', name: 'Laxmikant — Indian Polity', desc: 'Polity for all state PCS exams' },
      { type: 'Platform', name: 'RPSC Coaching Jaipur / State Specific', desc: 'Local coaching centers with state-specific material' },
      { type: 'YouTube', name: 'StudyIQ State PCS / Unacademy State', desc: 'State PCS specific free lecture series' },
    ]
  },

  // =================== POLICE / IPS ===================
  'Police Officer': {
    emoji: '👮', career: 'Police Officer / IPS Officer',
    tagline: 'Vardi pehno — zindagi bacho. IPS ya Sub-Inspector — dono mein izzat bebak hai! 🚔',
    duration: '2-5 Years Prep', salary: '₹21,700 - ₹2,25,000/month (SI to IPS)', demand: 'Every Year — State + Central',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Physical fitness abhi se maintain karo. Running, push-ups daily. Law aur justice mein interest develop karo.' },
      { status: 'good', title: 'Class 11-12', desc: 'Sub-Inspector ke liye 12th enough. IPS ke liye graduation + UPSC. State police direct recruitment bhi hoti hai.' },
      { status: 'possible', title: 'Any Graduate', desc: 'UPSC → IPS ka sapna dekho. State PCS → DSP route bhi hai. Sub-Inspector direct recruitment at state level. Fitness ready karo!' },
    ],
    timeline: [
      { phase: 'Fitness', color: 'cyan', title: '🏋️ Physical Fitness — Non-Negotiable', desc: 'Police bhari toh fitness pehli demand hai. Running (1.6 km in 6 min men, 8 min women typically), long jump, high jump — practice daily. Height, chest (men), weight standards check karo state-wise. Injury se bachao — consistency > intensity.', badges: ['Daily Running', 'Physical Standards', 'Push-ups & Sit-ups', 'State Norms Check'] },
      { phase: 'Exam Track', color: 'purple', title: '📝 Choose: UPSC CSE (IPS) / State PCS / Direct', desc: 'IPS: UPSC CSE crack karo → IPS cadre allotment (AIR 1-200 approx). DSP: State PCS route (RAS, UPPSC). Sub-Inspector: State direct written + physical. Constable: Class 10th + physical. Each level has different syllabus — state notification carefully padho.', badges: ['IPS via UPSC', 'DSP via State PCS', 'SI Direct Exam', 'Constable Recruitment'] },
      { phase: 'Written Prep', color: 'yellow', title: '⚡ GK + Law Basics + Reasoning + Maths', desc: 'Sub-Inspector exams: GK, General Intelligence, Reasoning, Numerical Ability, Basic Law. IPC, CrPC, Indian Evidence Act basics jaano. State law amendments follow karo. State current affairs + national. Daily newspaper mandatory. Mock tests lo.', badges: ['IPC / CrPC Basics', 'State Law', 'National GK', 'Aptitude Tests'] },
      { phase: 'Physical + Medical', color: 'green', title: '🏅 Physical Efficiency Test + Medical', desc: 'Written clear karne ke baad PET hota hai. Running, jump, shot put (for men) — state-wise standards different hain. Medical: vision, hearing, flat feet check. Color blindness disqualify karta hai. Document verification. All must clear.', badges: ['PET Running', 'Jump Standards', 'Medical Clear', 'No Flat Feet'] },
      { phase: 'Posting', color: 'pink', title: '👮 IPS / DSP / SI / Constable — Duty Starts!', desc: 'IPS: SVPNPA Hyderabad training → IPS Cadre posting. Sub-Inspector: State police academy training (6-12 months). Posting in field — SHO, CBI, CID, CISF, CRPF — options bahut hain. Uniform pehno, desh ki raksha karo!', badges: ['Police Academy', 'SVPNPA (IPS)', 'Field Posting', '🎉 Police Officer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'UPSC CSE (upsc.gov.in)', desc: 'IPS banne ka rasta — UPSC Civil Services' },
      { type: 'Exam', name: 'State Police SI / Constable Recruitment', desc: 'State police direct recruitment — check state police website' },
      { type: 'Exam', name: 'SSC CPO (Sub-Inspector CAPF)', desc: 'CRPF, BSF, CISF, ITBP ke liye Central Police' },
      { type: 'Platform', name: 'Adda247 / Testbook Police Exams', desc: 'Police exam mock tests aur study material' },
      { type: 'Book', name: 'IPC + CrPC Bare Acts', desc: 'Basic criminal law — must know for police exams' },
      { type: 'YouTube', name: 'Exampur / StudyIQ Police', desc: 'Free police exam preparation videos' },
    ]
  },

  // =================== DEFENCE — ARMY / NAVY / AIR FORCE ===================
  'Defence Officer': {
    emoji: '⚔️', career: 'Defence Officer (Army/Navy/Air Force)',
    tagline: 'Bharat Mata ki raksha karo. Uniform pehno, sar uthake jiyo! 🎖️',
    duration: '4-5 Years (NDA/CDS/AFCAT Training)', salary: '₹56,100 - ₹2,50,000/month + Full Perks', demand: 'Regular Recruitment — NDA/CDS/AFCAT',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Physical fitness abhi se shuru karo. NDA ke liye 12th PCM zaroori hai. Sainik School try karo — 6th standard mein entrance hoti hai.' },
      { status: 'good', title: 'Class 11-12', desc: 'PCM mandatory for NDA. Class 12 ke baad NDA form bhar sakte ho. CDS graduation ke baad. AFCAT graduation ke baad.' },
      { status: 'possible', title: 'Graduate', desc: 'CDS (Combined Defence Services) ya Technical Entry schemes — graduation ke baad. TES (Army), PC(SL) — short service commissions bhi hote hain.' },
    ],
    timeline: [
      { phase: 'Fitness + PCM', color: 'cyan', title: '🏃 Fitness + PCM + NDA Prep', desc: 'NDA entrance: Maths (300 marks) + GAT General Ability Test (600 marks). PCM class 11-12 properly padho. Roze running, push-ups, swimming, obstacle course practice. SSB Interview personality assessment ke liye confident aur leadership-oriented bano.', badges: ['PCM Strong', 'Daily Fitness', 'NDA Maths Prep', 'GAT Awareness'] },
      { phase: 'NDA / CDS Exam', color: 'purple', title: '📝 NDA (After 12th) / CDS (After Grad)', desc: 'NDA: 12th ke baad, PCM mandatory, 3-year NDA Pune + 1 year at respective service academy. CDS: Graduation ke baad, Army OTA/IMA, Naval Academy, Air Force Academy. AFCAT: for Air Force technical + flying branch.', badges: ['NDA Exam', 'CDS Written', 'AFCAT for AF', 'Merchant Navy Option'] },
      { phase: 'SSB Interview', color: 'yellow', title: '🎯 SSB — 5-Day Personality Assessment', desc: 'Services Selection Board (SSB) — most unique interview in the world. 5 days: Screening, Psychology Tests, Group Testing, Interview, Conference. OIR test, PPDT, WAT, SRT, TAT, GTO tasks (command task, group discussion, etc.). Personality matters — not just knowledge.', badges: ['OIR Screening', 'Psychology Tests', 'Group Tasks', 'Personal Interview'] },
      { phase: 'Medical', color: 'green', title: '🏥 Medical Board at Military Hospital', desc: 'Bada medical board — complete physical examination. Vision standards: 6/6 both eyes preferred (or correctable for some branches). Flat feet, weak spine disqualify. Pilot: most strict medical. Dental, hearing, mental health — all checked. 100% honest medical history do.', badges: ['Vision 6/6', 'Spine & Feet', 'Dental Check', 'Pilot Medical (Strict)'] },
      { phase: 'Training + Commission', color: 'pink', title: '🎖️ Academy Training → Commissioned Officer!', desc: 'NDA: 3 yr Pune + service academy. IMA Dehradun (Army): 1 yr. NAUSENA Ezhimala (Navy): 1 yr. AFA Dundigal (Air Force). Passing out parade = commission. Lieutenant/Sub-Lt/Flying Officer se shuru. Promotions: Captain, Major, Lt. Col. Colonel, Brigadier, General.', badges: ['IMA / NDA', 'Commissioned Lt.', 'Pension + Canteen', '🎉 Defence Officer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'NDA (upsc.gov.in)', desc: 'National Defence Academy — after 12th PCM' },
      { type: 'Exam', name: 'CDS (upsc.gov.in)', desc: 'Combined Defence Services — after graduation' },
      { type: 'Exam', name: 'AFCAT (afcat.cdac.in)', desc: 'Air Force Common Admission Test' },
      { type: 'Institute', name: 'Sainik School (sainikschooladmission.in)', desc: 'Class 6 entry — best NDA preparation school' },
      { type: 'Platform', name: 'SSBCrack.com', desc: 'India ka #1 SSB interview preparation website' },
      { type: 'Book', name: 'NDA/NA Chapterwise Solved Papers (Arihant)', desc: 'Complete NDA preparation book' },
    ]
  },

  // =================== FOREST OFFICER (IFS) ===================
  'Forest Officer': {
    emoji: '🌳', career: 'Forest Officer / IFS (Indian Forest Service)',
    tagline: 'Jungle bachao, duniya bachao. IFS = nature ka guardian officer! 🐯',
    duration: '3-5 Years Prep after Graduation', salary: '₹56,100 - ₹1,77,500/month + Forest Bungalow', demand: 'UPSC + State Forest Service annually',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Nature mein interest develop karo. Biology deeply padho. Wildlife documentaries dekho. Environment aur ecology curious raho.' },
      { status: 'good', title: 'Class 11-12', desc: 'PCB ya PCM — science mandatory. Forestry related optional subjects soch ke chuno graduation ke liye.' },
      { status: 'possible', title: 'Science Graduate', desc: 'IFS ke liye science/engineering graduation + graduation mein specific subjects mandatory. Check UPSC eligibility carefully.' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '🌿 Ecology + Biology + NCERT Science', desc: 'IFS Optional subjects: Forestry, Agriculture, Botany, Zoology, Chemistry, Physics, Maths/Stats, Animal Husbandry — dono papers same subject se. Biology + Ecology deeply padho. NCERT Science 6th-12th repeat karo. Wildlife Institute of India resources use karo.', badges: ['NCERT Biology', 'Ecology Basics', 'Optional Subject Pick', 'Environmental Laws'] },
      { phase: 'IFS Prep', color: 'purple', title: '📝 UPSC IFS — Prelims + Mains + Personality', desc: 'IFS Prelims: Same as UPSC Civil Services Prelims (GS + CSAT). Mains: 6 papers including optional (forest-related). Personality test 200 marks. State Forest Service alag hoti hai — Divisional Forest Officer route. Both routes valid.', badges: ['UPSC Prelims (Same)', 'IFS Mains 6 Papers', 'Optional Forestry', 'SSB/Personality Test'] },
      { phase: 'Field Exposure', color: 'yellow', title: '🐆 Wildlife + Forest Conservation Knowledge', desc: 'WII Dehradun Wildlife Institute ka course dekho. Field experience: forest trek, bird watching, tiger reserve visit. Environmental laws: Forest Conservation Act, Wildlife Protection Act, Environment Protection Act — deeply samjho. NGO work also helps.', badges: ['Wildlife Knowledge', 'Forest Acts', 'WII Dehradun', 'Field Treks'] },
      { phase: 'State Forest Service', color: 'green', title: '🌲 State PCS → Range Forest Officer Alt Route', desc: 'State Public Service Commission se bhi Forest Officer bante hain — Range Forest Officer, Deputy Conservator of Forest. RPSC Forest Service Exam (Rajasthan), UPPSC Forest Range Officer. Physical test bhi hoti hai. State-level = easier than IFS but equally respectable.', badges: ['State Forest Exam', 'RPSC / UPPSC', 'Physical Test', 'State Cadre'] },
      { phase: 'Posting', color: 'pink', title: '🏕️ DFO / CCF / Principal Chief Conservator!', desc: 'IFS: ACF → DFO → CCF → PCCF → Additional DGF → DGF. State Forests of India mein deployment. Tiger reserves, national parks, afforestation programs run karo. Forest bungalow, vehicle, staff. Salary + field allowance = excellent package. Desh ki dharohar bachao!', badges: ['Tiger Reserve Duty', 'Afforestation Programs', 'Forest Bungalow', '🎉 Forest Officer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'UPSC IFS (upsc.gov.in)', desc: 'Indian Forest Service — combined prelims with Civil Services' },
      { type: 'Exam', name: 'State Forest Service Exams', desc: 'Range Forest Officer via state PSC' },
      { type: 'Institute', name: 'WII Dehradun (wii.gov.in)', desc: 'Wildlife Institute of India — field courses + research' },
      { type: 'Book', name: 'Forestry Optional by Various Publishers', desc: 'UPSC IFS optional subject preparation books' },
      { type: 'Platform', name: 'ForumIAS / Vision IAS IFS Section', desc: 'IFS specific study material and community' },
      { type: 'Law', name: 'Forest Conservation Act + WPA 1972', desc: 'Must-know environmental laws for IFS' },
    ]
  },

  // =================== INCOME TAX / REVENUE OFFICER ===================
  'Income Tax Officer': {
    emoji: '💼', career: 'Income Tax Officer / Revenue Service',
    tagline: 'Desh ki kamayi jaano, collect karo! IRS Officer = power + respect! 🏛️',
    duration: '2-4 Years Prep', salary: '₹44,900 - ₹1,42,400/month + DA + Perks', demand: 'SSC CGL + UPSC IRS',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Maths aur Accounts mein interest develop karo. Income Tax kya hota hai jaano. Newspaper mein budget news padho.' },
      { status: 'good', title: 'Class 11-12', desc: 'Commerce/Maths best stream. Graduation zaroori hai. CA Foundation bhi parallel start kar sakte ho.' },
      { status: 'possible', title: 'Any Graduate', desc: 'SSC CGL se Income Tax Inspector bante hain. UPSC se IRS (Indian Revenue Service) bante hain. Dono routes open hain!' },
    ],
    timeline: [
      { phase: 'Foundation', color: 'cyan', title: '📊 Tax Laws + Accounts + Maths', desc: 'Income Tax Act 1961, GST Act, TDS provisions basics samjho. Financial statements padhna seekho. CA Foundation ya CS Executive subjects se bhi help milti hai. SSC CGL ke liye standard Maths + Reasoning + GK + English prepare karo.', badges: ['Income Tax Act', 'GST Basics', 'Financial Literacy', 'SSC CGL Prep'] },
      { phase: 'Exam Route', color: 'purple', title: '📝 SSC CGL (Inspector) OR UPSC (IRS Officer)', desc: 'Route 1: SSC CGL → IT Inspector (Group C) → Inspector of Income Tax. Route 2: UPSC CSE → IRS (IT cadre) or IRS (Customs & Central Excise cadre) — rank 200-300 mein milta hai typically. IRS officer zyada powerful aur better salary.', badges: ['SSC CGL Route', 'UPSC IRS Route', 'IT Inspector', 'AC/DC of Income Tax'] },
      { phase: 'Department Exam', color: 'yellow', title: '⚡ Departmental Exams for Promotion', desc: 'Income Tax Department Internal exams: ITI to ITO Exam, ITO to ACIT exam. Promotion fast hai agar departmental exams clear karo. GST Portal, TDS returns, scrutiny assessment learn karo practically on-job. CA exam bhi parallel karne wale bahut hain.', badges: ['ITO Departmental Exam', 'TDS Knowledge', 'GST Portal', 'Promotion Track'] },
      { phase: 'Specialization', color: 'green', title: '🔍 Assessment / Investigation / Policy', desc: 'Income Tax mein work: Assessment of returns, TDS compliance, Search and Seizure (raids!), Transfer Pricing, International Taxation. Investigation wing — CBI jaise cases. Policy wing Delhi posting. International assignments — OECD, BEPS, treaty negotiations.', badges: ['Tax Assessment', 'Search & Seizure', 'Transfer Pricing', 'International Tax'] },
      { phase: 'Senior IRS', color: 'pink', title: '🏛️ ACIT → DCIT → JCIT → CIT → CCIT!', desc: 'IRS career ladder: AC/DC of IT → Joint Commissioner → Additional CIT → Commissioner → Chief Commissioner → Principal CCIT. CBDT (Central Board of Direct Taxes) posting at top. Black money, corporate tax — huge responsibility. Perks: bungalow, car, staff.', badges: ['Bungalow + Car', 'CBDT Posting', '₹1L+ Per Month', '🎉 IRS Officer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'SSC CGL (ssc.nic.in)', desc: 'Income Tax Inspector ke liye SSC Combined Graduate Level' },
      { type: 'Exam', name: 'UPSC CSE → IRS Cadre', desc: 'Indian Revenue Service via Civil Services' },
      { type: 'Resource', name: 'Income Tax Act 1961', desc: 'Must-know for any tax department role' },
      { type: 'Platform', name: 'Adda247 SSC + GK Digest', desc: 'SSC prep for IT Inspector route' },
      { type: 'Book', name: 'Vinod Singhania — Direct Tax (for reference)', desc: 'Comprehensive Income Tax Act reference' },
      { type: 'Platform', name: 'Income Tax Department (incometaxindia.gov.in)', desc: 'Official website — circulars, notifications, forms' },
    ]
  },

  // =================== WATERWORKS / MUNICIPAL ENGINEER ===================
  'Municipal Engineer': {
    emoji: '🚰', career: 'Municipal / Waterworks / PHED Engineer',
    tagline: 'Ghar ghar paani pahunchao. Municipal engineer = shehar ki zindagi! 🏙️',
    duration: '4 Years B.Tech + 1-3 Years Prep for Govt', salary: '₹35,400 - ₹1,12,400/month', demand: 'Jal Jeevan Mission = Massive Recruitment',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Maths aur Physics strong karo. Infrastructure projects mein curious raho. Local PHED office ya waterworks dekho.' },
      { status: 'good', title: 'Class 11-12', desc: 'PCM mandatory. JEE Main ya state engineering entrance prepare karo. Civil ya Mechanical choose karo.' },
      { status: 'possible', title: 'Diploma Holders', desc: 'Junior Engineer (JE) directly diploma se apply kar sakte hain. B.Tech se AEN/AEE track milta hai.' },
    ],
    timeline: [
      { phase: 'Engineering Degree', color: 'cyan', title: '🎓 B.Tech Civil / Mechanical / Environmental', desc: 'Civil Engineering (most relevant) ya Mechanical Engineering se B.Tech karo. Environmental Engineering ek niche branch hai specially for water/sanitation. NCHMCT ke liye nahi, JEE ke liye prepare karo. State engineering colleges bhi valid hain.', badges: ['B.Tech Civil/Mech', 'JEE / State CET', 'Environmental Engg', 'Water Supply Design'] },
      { phase: 'Core Skills', color: 'purple', title: '💧 Water Supply + Sanitation + Design', desc: 'Water treatment processes, distribution network design, sewage treatment, drainage systems — core skills. AutoCAD + AutoCAD Civil 3D + EPANET (water distribution software) seekho. Jal Jeevan Mission ke documents aur guidelines study karo — massive recruitment ho raha hai.', badges: ['Water Treatment', 'EPANET Software', 'Sewage Design', 'Jal Jeevan Mission'] },
      { phase: 'Govt Exam', color: 'yellow', title: '📝 RAS/RJS Technical → AEN / AEE / JE', desc: 'Rajasthan: RPSC AEN (Assistant Engineer) exam — after B.Tech. JE: RSMSSB Junior Engineer exam — diploma/B.Tech. UP: UPPSC AE. Haryana: HSSC JE. Central: SSC JE for CPWD/MES/PHED. GATE score bhi kuch state PSBs accept karte hain.', badges: ['RPSC AEN Exam', 'RSMSSB JE', 'SSC JE', 'GATE Score'] },
      { phase: 'Field Work', color: 'green', title: '🏗️ Site Supervision + Project Management', desc: 'Field mein kaam: pipelines lay karna supervise karna, pump stations, overhead tanks, water treatment plants. Government contractor management. Jal Nigam, PHED, Municipal Corporation — sab mein positions available hain. Rural water supply projects bhi manage karte hain.', badges: ['Pipeline Projects', 'Water Treatment Plant', 'Rural Water Supply', 'Contractor Mgmt'] },
      { phase: 'Senior', color: 'pink', title: '🌊 Executive Engineer → Superintending Engineer!', desc: 'JE → AEN → AEE → Executive Engineer → Superintending Engineer → Chief Engineer. Rajasthan PHED, Jal Jeevan Mission, RERA, PWD — options bahut hain. Jal Jeevan Mission 2024 ne lakhs of positions create ki hain. Abroad bhi scope hai — Middle East water projects.', badges: ['Executive Engineer', 'PHED / JJM', '₹1L+ Monthly', '🎉 Govt Engineer!'] },
    ],
    resources: [
      { type: 'Exam', name: 'RPSC AEN / RSMSSB JE', desc: 'Rajasthan ke liye AEN/JE government engineering exams' },
      { type: 'Exam', name: 'SSC JE (ssc.nic.in)', desc: 'Junior Engineer for Central Govt depts — CPWD, CWC, MES' },
      { type: 'Exam', name: 'GATE Civil Engineering', desc: 'PSU jobs — NMDC, NTPC, GAIL, WAPCOS water sector' },
      { type: 'Platform', name: 'Jal Jeevan Mission (jalshakti.gov.in)', desc: 'Mission for rural water supply — massive recruitment portal' },
      { type: 'Tool', name: 'AutoCAD Civil 3D + EPANET', desc: 'Water supply design tools' },
      { type: 'Platform', name: 'Made Easy / IES Master JE Courses', desc: 'SSC JE + state JE preparation programs' },
    ]
  },

  // =================== GOVERNMENT TEACHER (TET / KVS / NVS) ===================
  'Government Teacher': {
    emoji: '📖', career: 'Government Teacher (KVS / NVS / State)',
    tagline: 'Sarkari teacher = permanent job + pension + respect + summer holidays! 🏫',
    duration: '5-7 Years (Degree + B.Ed + TET + Recruitment)', salary: '₹35,400 - ₹1,42,400/month + 7th Pay', demand: 'Always High — Lakhs of Vacancies',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: 'Apna subject master karo. Communication skills develop karo. Junior students ko tutor karo experience ke liye.' },
      { status: 'good', title: 'Class 11-12', desc: 'Relevant stream lo. B.Ed ya B.El.Ed ke baare mein research karo. CTET pattern samjho.' },
      { status: 'possible', title: 'Any Graduate', desc: 'Graduation + B.Ed = CTET eligible. TET qualify karo aur state recruitment ka wait karo. Bilkul possible!' },
    ],
    timeline: [
      { phase: 'Subject Mastery', color: 'cyan', title: '📚 Subject Expert + Communication', desc: 'Jis subject mein teacher banna ho usme deep expertise banao. Class 1-5 ke liye koi bhi graduation + B.Ed. Class 6-8 ke liye relevant graduation mandatory (e.g. Maths teacher — BSc Maths). Content knowledge = foundation of teaching.', badges: ['Subject Mastery', 'Communication Skills', 'NCERT Curriculum', 'Pedagogy Basics'] },
      { phase: 'B.Ed / D.El.Ed', color: 'purple', title: '🎓 B.Ed (2 Years) / D.El.Ed / B.El.Ed', desc: 'B.Ed: For Class 6-12 teaching — from recognized university (NCTE approved). D.El.Ed / B.El.Ed: For primary (Class 1-5) teaching. Integrated 4-year B.El.Ed bhi option hai from Delhi University. Practice teaching (20 weeks) mandatory — real classroom experience.', badges: ['B.Ed NCTE Approved', 'Practice Teaching', 'D.El.Ed Primary', 'Lesson Planning'] },
      { phase: 'TET / CTET', color: 'yellow', title: '📝 CTET / State TET Qualification', desc: 'CTET (Central): 2 papers — Paper 1 (Class 1-5), Paper 2 (Class 6-8). State TET: REET (Rajasthan), UPTET, MPTET, etc. TET validity: Lifetime (changed recently). UGC NET/SET for college teaching. Score as high as possible — merit mein aao.', badges: ['CTET Paper 1/2', 'REET / UPTET', 'UGC NET', 'Lifetime Validity'] },
      { phase: 'Recruitment Exam', color: 'green', title: '🎯 KVS / NVS / State Direct Recruitment', desc: 'KVS (Kendriya Vidyalaya Sangathan): Written + Demo lesson + Interview. NVS (Navodaya): Online CBT + Interview. State Govt: DSE recruitment via written test. Rajasthan: RPSC 3rd Grade / 2nd Grade Teacher exams. Each has different syllabus — previous papers mandatory practice.', badges: ['KVS Written Exam', 'NVS CBT', 'RPSC Grade 2/3', 'Demo Lesson'] },
      { phase: 'Permanent Job', color: 'pink', title: '🏫 Govt Teacher → HM → Principal!', desc: 'KVS/NVS teacher = Central Govt employee — 7th Pay Commission salary, DA, HRA, CTI, Children Education Allowance, Medical, LTC (Leave Travel Concession). Summer + Winter vacations. Pension on retirement. Promotion: PGT → TGT → Vice Principal → Principal. Job security 100%!', badges: ['7th Pay Commission', 'Full Pension', 'Principal Track', '🎉 Govt Teacher!'] },
    ],
    resources: [
      { type: 'Exam', name: 'CTET (ctet.nic.in)', desc: 'Central Teacher Eligibility Test — mandatory for KVS/NVS' },
      { type: 'Exam', name: 'KVS Recruitment (kvsangathan.nic.in)', desc: 'Kendriya Vidyalaya — prestigious central govt school' },
      { type: 'Exam', name: 'NVS Recruitment (navodaya.gov.in)', desc: 'Navodaya Vidyalaya — residential school teacher jobs' },
      { type: 'Exam', name: 'REET (Rajasthan) / UPTET / MPTET', desc: 'State-level TET exams — mandatory for state schools' },
      { type: 'Platform', name: 'DIKSHA (diksha.gov.in)', desc: 'Official govt teacher training + content platform' },
      { type: 'Platform', name: 'Adda247 Teaching Exams', desc: 'CTET / KVS / NVS preparation platform' },
    ]
  },

};



/* ================================================================
   buildGenericData — Smart Career-Type Detector
   Generates rich, India-specific roadmaps for ANY career not in CAREER_DB
   ================================================================ */
function buildGenericData(career) {
  const c = career.toLowerCase();

  // ── Detect category ──────────────────────────────────────────────
  const isManagement = /manager|management|mba|hr|human resource|marketing|brand|sales|business develop|operations|supply chain|product manager|project manager/i.test(c);
  const isCreativeArt = /painter|artist|sculptor|illustrat|graphic|animator|fashion design|jewel|pottery|craft|comic|cartoonist|calligraph|photographer|videograph|film|director|cinemato/i.test(c);
  const isPerformingArt = /actor|actress|singer|musician|dancer|performer|theatre|drama|comedian|standup|model|anchor|rj |radio jockey/i.test(c);
  const isMedia = /journalist|reporter|editor|content writ|blogger|youtuber|influencer|public relation|copywriter|media/i.test(c);
  const isTrade = /electrician|plumber|carpenter|welder|mechanic|tailor|barber|chef|cook|baker|beautician|salon|spa|makeup artist|tattoo/i.test(c);
  const isHealthcare = /physio|occupational therap|speech therap|dietitian|nutritionist|optometrist|dental|radiograph|medical lab/i.test(c);
  const isSports = /cricketer|footballer|athlete|swimmer|badminton|tennis|boxer|wrestler|coach|sports/i.test(c);
  const isLaw = /lawyer|advocate|judge|legal|solicitor|barrister/i.test(c);
  const isFinance = /finance|banker|invest|stock|trading|insurance|actuari|wealth manag|financial analyst/i.test(c);
  const isEducation = /professor|lecturer|trainer|coach|counsellor|psychologist|social work/i.test(c);

  // ── Category templates ───────────────────────────────────────────

  if (isManagement) {
    return {
      emoji: '📊', career,
      tagline: `${career} — Business ka brain, team ka captain. Lead karo, grow karo! 💼`,
      duration: '4-6 Years after 12th', salary: '₹5L - ₹45L+', demand: 'Very High',
      lateCheck: [
        { status: 'perfect', title: 'Class 9-10', desc: 'Leadership roles lo — class monitor, sports captain. Communication skills develop karo. Business news padhna start karo.' },
        { status: 'good', title: 'Class 11-12', desc: 'Commerce ya koi bhi stream chalo. CAT/MAT prep ke baare mein research shuru karo. Debate, MUNs join karo.' },
        { status: 'possible', title: 'Any Graduate', desc: 'MBA ke liye koi bhi graduation valid hai. CAT/GMAT crack karo aur top B-school mein jaao.' },
      ],
      timeline: [
        { phase: 'Foundation', color: 'cyan', title: '🧠 Leadership & Comm Skills (Class 9-10)', desc: 'School mein leadership roles lo. Public speaking, debate, MUN competitions join karo. Newspapers padhne ki habit banao — business section priority. Finance basics samjho.', badges: ['Leadership Roles', 'Public Speaking', 'Debate/MUN', 'Business Awareness'] },
        { phase: 'Stream + Internship', color: 'purple', title: '📚 Graduation + Early Internships', desc: 'Koi bhi bachelor degree lo — BBA, B.Com, BA, B.Tech sab valid hai MBA ke liye. Part-time internships shuru karo 2nd year se. LinkedIn profile banao aur professionals se connect karo.', badges: ['BBA / BBA / BCom', 'Internship Year 2', 'LinkedIn Active', 'Excel & Analytics'] },
        { phase: 'MBA/PGDM', color: 'yellow', title: '🎓 CAT/GMAT → Top B-School (2 Years)', desc: 'CAT crack karo IIM ke liye — ya GMAT se ISB/Global MBA. PGDM from XLRI, SPJIMR, MDI bhi excellent hai. Specialization: Marketing, Finance, HR, Operations, Strategy — choose wisely.', badges: ['CAT 95%ile+', 'IIM / XLRI / ISB', 'Case Studies', 'B-School Placements'] },
        { phase: 'Specialize', color: 'green', title: '⚡ Dominate Your Specialization', desc: `${career} skills ke liye certifications lo — PMP (Project Mgmt), CFA (Finance), SHRM (HR), Google Analytics (Marketing). Real projects aur leadership experience build karo internships mein.`, badges: ['PMP / CFA / SHRM', 'Cross-functional Experience', 'Data Analytics', 'Strategic Thinking'] },
        { phase: 'Career Growth', color: 'pink', title: `💼 Associate → ${career} → VP!`, desc: 'Top MNCs, startups, consulting firms — MBA grads ke liye best opportunities. McKinsey, Bain, BCG, Goldman Sachs, P&G, Amazon sab IIM se hire karte hain. Goal: VP/Director in 8-10 years.', badges: ['MNC / Big 4', '₹15L+ Starting', 'People Manager', `🎉 Senior ${career}!`] },
      ],
      resources: [
        { type: 'Exam', name: 'CAT (iimcat.ac.in)', desc: 'IIM admissions ke liye India ka toughest MBA exam' },
        { type: 'Exam', name: 'GMAT / GRE', desc: 'ISB, Global MBA programs ke liye' },
        { type: 'Course', name: 'Coursera — Business Foundations (Wharton)', desc: 'World-class free business fundamentals' },
        { type: 'Certification', name: 'PMP / Six Sigma / CFA', desc: 'Role-specific global certifications' },
        { type: 'Platform', name: 'LinkedIn Learning', desc: 'Management skills ke liye best micro-courses' },
        { type: 'Book', name: 'Good to Great (Jim Collins)', desc: 'Management professionals ki must-read bible' },
        { type: 'Platform', name: 'Harvard Business Review (hbr.org)', desc: 'Free articles from world-class business thinkers' },
      ]
    };
  }

  if (isCreativeArt) {
    return {
      emoji: '🎨', career,
      tagline: `${career} — Duniya tere rang mein rang jaaye. Art is your superpower! 🖌️`,
      duration: '3-5 Years (Portfolio + Practice)', salary: '₹3L - ₹30L+ (Freelance = Unlimited)', demand: 'Growing Fast',
      lateCheck: [
        { status: 'perfect', title: 'Class 9-10', desc: 'Best time! Roze practice karo — sketchbook everyday. Art classes join karo. Instagram pe apna art daalna shuru karo.' },
        { status: 'good', title: 'Class 11-12', desc: 'Fine Arts ya commercial art course chuno. Portfolio build karo. NID/NIFT prep start karo.' },
        { status: 'possible', title: 'Any Age', desc: 'Art mein koi age nahi hoti! Strong portfolio + online presence se client base build karo.' },
      ],
      timeline: [
        { phase: 'Foundation', color: 'cyan', title: `✏️ Daily Practice & Art Fundamentals`, desc: 'Anatomy, perspective, color theory, light & shadow — yahi foundations hain. Roze minimum 30 min drawing karo. Copic markers, watercolor, digital art (Procreate/Photoshop) explore karo. Deviantart, Behance account banao.', badges: ['Daily Sketchbook', 'Color Theory', 'Anatomy Study', 'Behance Portfolio'] },
        { phase: 'Formal Training', color: 'purple', title: '🎓 BFA / Diploma / NID / NIFT', desc: 'BFA (Bachelor of Fine Arts) from Baroda, Delhi, Hyderabad universities. NID, NIFT, Symbiosis Design mein admission lo. Entrance exam alag hoti hai. Ya private art institutes se short-term diploma karo.', badges: ['BFA / NID / NIFT', 'Printmaking', 'Mixed Media', 'Art History'] },
        { phase: 'Specialize', color: 'yellow', title: `🖌️ Master Your Medium — ${career}`, desc: `Apna specific medium master karo — oil, acrylic, watercolor, digital illustration, ya sculpture. Style develop karo jo uniquely tera ho. Artist statement likho. Online courses lo skillshare / domestika se.`, badges: ['Signature Style', 'Medium Mastery', 'Art Statement', 'Online Courses'] },
        { phase: 'Portfolio + Sell', color: 'green', title: '💰 Sell Art + Client Work + Exhibitions', desc: 'Instagram, Behance, ArtStation pe strong portfolio banao. Etsy, Saatchi Art, Instamojo pe original art becho. Commissioned work — portraits, murals, logos. Local art exhibitions aur gallery shows mein participate karo.', badges: ['Instagram 10K+', 'First Commission', 'Art Exhibition', 'Online Store'] },
        { phase: 'Career', color: 'pink', title: `🌟 Professional ${career} / Art Studio!`, desc: 'Freelance artist, art director, concept artist (games/films), muralist, designer — options bahut hain. Mumbai, Delhi, Bangalore mein art scene growing fast hai. NFT art bhi explore karo. International clients bhi Fiverr/Upwork se milte hain.', badges: ['Regular Clients', 'Art Studio', '₹ Monthly Revenue', `🎉 Pro ${career}!`] },
      ],
      resources: [
        { type: 'Exam', name: 'NID DAT / NIFT Entrance / CEED', desc: 'Top design schools ke liye entrance exams' },
        { type: 'Platform', name: 'Skillshare / Domestika', desc: 'Online art courses from world-class artists' },
        { type: 'Tool', name: 'Procreate / Photoshop / Clip Studio', desc: 'Digital art ke liye industry-standard tools' },
        { type: 'Platform', name: 'Behance / ArtStation', desc: 'Best portfolio platforms for creative professionals' },
        { type: 'Platform', name: 'Etsy / Saatchi Art', desc: 'Original art bechne ke liye global platforms' },
        { type: 'Book', name: 'Drawing on the Right Side of the Brain', desc: 'Drawing fundamentals seekhne ki best book' },
        { type: 'Community', name: 'Instagram Art Community', desc: '#artistsoninstagram — grow karo, sell karo' },
      ]
    };
  }

  if (isPerformingArt) {
    return {
      emoji: '🎭', career,
      tagline: `${career} — Stage tera hai. Duniya teri audience. Shine karo! ✨`,
      duration: '3-7 Years (Training + Experience)', salary: '₹2L - ₹Crore+ (Based on fame)', demand: 'Competitive but Rewarding',
      lateCheck: [
        { status: 'perfect', title: 'Class 9-10', desc: 'School performances, talent shows mein participate karo. Acting/singing/dancing classes shuru karo. Confidence banao.' },
        { status: 'good', title: 'Class 11-12', desc: 'Formal training institute mein join karo. Auditions dena shuru karo. Social media presence build karo.' },
        { status: 'possible', title: 'Any Age', desc: 'Performing arts mein late bloomers bhot successful hain. Passion aur training se sab ho sakta hai.' },
      ],
      timeline: [
        { phase: 'Foundation', color: 'cyan', title: '🎤 Training + Perform Wherever You Can', desc: 'Formal training — acting schools, music classes, dance academy. School plays, college fests, open mics, local events — perform karo everywhere. Video banao aur YouTube/Instagram pe daalo.', badges: ['Formal Training', 'School Performance', 'Open Mic', 'Social Media'] },
        { phase: 'Institute', color: 'purple', title: '🎓 Film/Music/Drama Institute', desc: 'FTII Pune, NSD Delhi, Anupam Kher Studio, Barry John, Film and Television Institute. Music: KM Music, TSM. Dance: Danceworx, Shiamak Davar. Konkani, Bollywood, Western — specialization chuno.', badges: ['FTII / NSD', 'Acting Workshop', 'Voice Training', 'Dance Certification'] },
        { phase: 'Build Reel/Portfolio', color: 'yellow', title: '🎬 Build Your Showreel + Online Presence', desc: 'Acting reel, music reel, dance reel — yahi teri identity hai. Low-budget short films mein kaam karo (acting). YouTube channel start karo. Instagram Reels viral karo. Casting director se connect karo.', badges: ['Showreel Ready', 'YouTube Channel', '10K+ Followers', 'Casting Register'] },
        { phase: 'Break In', color: 'green', title: '🌟 Auditions + Small Roles + Networking', desc: 'Casting websites: BookMyShow, Talentrack, Casting Call India. Assistant director ya chorus line se shuru karo. Theatre groups join karo. Mumbai/Delhi shifting consider karo for Bollywood. Networking = 60% of success.', badges: ['Talentrack Profile', 'First Paid Role', 'Theatre Group', 'Industry Network'] },
        { phase: 'Stardom', color: 'pink', title: `💫 Recognized ${career}!`, desc: 'OTT platforms (Netflix, Prime, Jio Cinema) ne opportunities explode ki hain. Regional films, web series, music albums — start points bahut hain. Ek big break sab badal deta hai. Consistent quality deliver karo.', badges: ['OTT / Films', 'Fan Base', 'Brand Deals', `🎉 Star ${career}!`] },
      ],
      resources: [
        { type: 'Institute', name: 'FTII Pune / NSD Delhi', desc: 'India ke top film & drama institutes' },
        { type: 'Platform', name: 'Talentrack / BookMyShow Casting', desc: 'Audition opportunities dhundne ke liye' },
        { type: 'Platform', name: 'YouTube / Instagram Reels', desc: 'Free platform to showcase talent globally' },
        { type: 'Workshop', name: 'Anupam Kher Actor Prepares', desc: 'Mumbai ka top acting workshop' },
        { type: 'Skill', name: 'Voice Training / Body Language', desc: 'Performing arts ka core foundation' },
        { type: 'Networking', name: 'Theatre Groups', desc: 'Prithvi Theatre Mumbai, Shri Ram Centre Delhi' },
        { type: 'Platform', name: 'OTT Platforms (Netflix / Prime)', desc: 'New age opportunities for indie creators' },
      ]
    };
  }

  if (isTrade) {
    return {
      emoji: '🔧', career,
      tagline: `${career} — Skilled trades = Guaranteed income. Har jagah demand hai! 💪`,
      duration: '1-4 Years Training + ITI/Experience', salary: '₹2.5L - ₹20L+ (Freelance = More)', demand: 'Very High',
      lateCheck: [
        { status: 'perfect', title: 'Class 9-10', desc: `${career} ke baare mein practically seekhna shuru karo. ITI entrance ke baare mein research karo.` },
        { status: 'good', title: 'Class 11-12', desc: 'Vocational courses ya ITI join karo. Part-time apprenticeship start karo experienced professionals ke saath.' },
        { status: 'possible', title: 'Any Age', desc: 'Skilled trade mein koi minimum education requirement nahi hoti. Practical skills + certification = success.' },
      ],
      timeline: [
        { phase: 'Learn Basics', color: 'cyan', title: `🔧 Apprenticeship & ITI Training`, desc: `${career} field mein experienced person ke under kaam karna shuru karo. ITI (Industrial Training Institute) ya vocational courses join karo. Government ITI sab district mein available hai — practically free education.`, badges: ['ITI Admission', 'Apprenticeship', 'Practical Skills', 'Safety Training'] },
        { phase: 'Certify', color: 'purple', title: '📜 Government Certification (NCVT/SCVT)', desc: 'NCVT (National Council for Vocational Training) ya SCVT certification lo — isse government aur big companies verify karti hain. NSDC (National Skill Development Corporation) certification bhi valuable hai.', badges: ['NCVT Certificate', 'NSDC Training', 'Safety License', 'Advanced Course'] },
        { phase: 'Specialize', color: 'yellow', title: `⚡ Advanced Specialization in ${career}`, desc: `Advanced skills seekho jo teri trade mein highest demand mein hain. Specialized tools aur techniques master karo. Business skills bhi seekho — invoicing, quoting, customer handling.`, badges: ['Specialized Skills', 'Tool Mastery', 'Quality Standards', 'Business Skills'] },
        { phase: 'Solo Work', color: 'green', title: '💰 Independent Work + Regular Clients', desc: 'Regular clients build karo — word of mouth sabse powerful marketing hai skilled trades mein. JustDial, UrbanClap (Urban Company) pe profile banao. WhatsApp Business use karo. Review collect karo.', badges: ['Urban Company', 'JustDial Listed', 'Regular Clients', 'Customer Reviews'] },
        { phase: 'Own Business', color: 'pink', title: `🏢 Own ${career} Business!`, desc: 'Apni workshop ya salon ya restaurant kholo. 2-3 helpers hire karo. B2B contracts lo (housing societies, hotels, builders). Expand karo shahr mein. Skilled trade mein self-employment = freedom + good income!', badges: ['Own Workshop/Shop', 'Team of 3+', 'B2B Contracts', `🎉 Boss of ${career}!`] },
      ],
      resources: [
        { type: 'Platform', name: 'NCVT MIS (ncvtmis.gov.in)', desc: 'ITI admissions aur NCVT certification portal' },
        { type: 'Platform', name: 'Urban Company', desc: 'Skilled professionals ke liye India ka top platform' },
        { type: 'Platform', name: 'NSDC (skillindiadigital.gov.in)', desc: 'Government skill development portal — free courses' },
        { type: 'Platform', name: 'JustDial / Sulekha', desc: 'Local service provider listing for more clients' },
        { type: 'YouTube', name: 'Skill-specific YouTube Channels', desc: 'Free tutorials from master tradespeople' },
        { type: 'Certification', name: 'PMKVY (Pradhan Mantri Kaushal Vikas Yojana)', desc: 'Free government skill training with stipend' },
      ]
    };
  }

  if (isSports) {
    return {
      emoji: '🏆', career,
      tagline: `${career} — Sweat + Discipline + Heart = Champion. Khel mein khud ko dikhao! 🥇`,
      duration: '5-12 Years (Training to Pro Level)', salary: '₹3L - ₹Crore+ (Endorsements)', demand: 'Growing with TOPS Scheme',
      lateCheck: [
        { status: 'perfect', title: 'Class 9-10', desc: 'Best age to specialize! Academy mein join karo. Physical fitness peak pe hai. Sports quota government jobs bhi milti hai.' },
        { status: 'good', title: 'Class 11-12', desc: 'School/state level tournaments mein participate karo. SAI (Sports Authority of India) ke baare mein research karo.' },
        { status: 'possible', title: 'College Level', desc: 'University sports teams join karo. Nationals qualify karne ki koshish karo. Coaching career bhi parallel soch sakte ho.' },
      ],
      timeline: [
        { phase: 'Foundation', color: 'cyan', title: '🏃 Physical Training + Academy', desc: 'Sport-specific academy join karo — SAI training centres, state academies. Physical fitness: endurance, strength, agility daily train karo. Sports diet aur nutrition samjho. Early specialization important hai.', badges: ['SAI Academy', 'Daily Training', 'Physical Fitness', 'Sports Nutrition'] },
        { phase: 'Compete', color: 'purple', title: '🥇 District → State → National Competition', desc: 'District level se shuru karo, phir state, phir national. SGFI (School Games Federation), AIU (Assn of Indian Universities) tournaments target karo. Sports quota se government job bhi milti hai.', badges: ['District Champions', 'State Level', 'SGFI Tournaments', 'Ranking Points'] },
        { phase: 'Professional', color: 'yellow', title: '🎓 Sports Science + Professional Training', desc: 'Sports science, physiology degree saath mein karo (backup). National camp mein selection ke liye consistently perform karo. Foreign coaching exposure bhot faaydemand hota hai. Agent/manager dhundo.', badges: ['National Camp', 'Sports Science', 'Foreign Training', 'Official Ranking'] },
        { phase: 'National Team', color: 'green', title: '🇮🇳 National Team + International Tournaments', desc: 'National team selection target karo. Commonwealth Games, Asian Games, Olympics — hierarchy follow karo. TOPS Scheme (Target Olympic Podium) funding milti hai to elite athletes. Sponsorship explore karo.', badges: ['National Team', 'Asian Games', 'TOPS Funding', 'Brand Sponsorship'] },
        { phase: 'Peak Career', color: 'pink', title: '🌟 Champion + Endorsements + Coaching Legacy', desc: 'Professional leagues — IPL, ISL, PKL, PBL — massive earning. Brand endorsements. Post-career: coaching, commentary, sports management. Khel Ratna, Arjuna Award recognition milti hai. Lifetime income possible hai.', badges: ['Pro League', '₹ Endorsements', 'Khel Ratna', `🎉 Pro ${career}!`] },
      ],
      resources: [
        { type: 'Platform', name: 'SAI (sportsauthorityofindia.nic.in)', desc: 'Government sports academies aur TOPS scheme' },
        { type: 'Scheme', name: 'TOPS Scheme', desc: 'Elite athlete funding — ₹20L+ annual support for top performers' },
        { type: 'Platform', name: 'Sports Quota Jobs', desc: 'Railways, Army, Police — sports quota government jobs' },
        { type: 'Institute', name: 'LNIPE Gwalior / NIS Patiala', desc: 'India ke top sports science institutes' },
        { type: 'Course', name: 'B.P.Ed / M.P.Ed', desc: 'Sports coaching career ke liye degree' },
        { type: 'Platform', name: 'Olympic Gold Quest (OGQ)', desc: 'High-performance athlete support organization' },
      ]
    };
  }

  if (isMedia) {
    return {
      emoji: '📱', career,
      tagline: `${career} — Pen (ya camera) hi teri taqat hai. Stories badal deti hain duniya! 🖊️`,
      duration: '3-5 Years', salary: '₹3L - ₹25L+ (Digital = Unlimited)', demand: 'Transforming Fast',
      lateCheck: [
        { status: 'perfect', title: 'Class 9-10', desc: 'Writing aur reading ki strong habit banao. School magazine mein contribute karo. Social media pe content start karo.' },
        { status: 'good', title: 'Class 11-12', desc: 'Journalism/Mass Comm entrance prep karo. Internship dhundho local newspaper/news channel mein.' },
        { status: 'possible', title: 'Any Graduate', desc: 'PG Diploma in Journalism sab accept karte hain. Portfolio + bylines zyada matter karta hai degree se.' },
      ],
      timeline: [
        { phase: 'Craft', color: 'cyan', title: '✍️ Writing + Content + Storytelling Skills', desc: 'Daily writing practice karo — journal, blog, social media. 5W1H (Who, What, When, Where, Why, How) journalism formula seekho. Different formats try karo: news, features, opinion. Widely read karo — fiction + non-fiction.', badges: ['Daily Writing', 'Blog Started', 'Reading Habit', '5W1H Formula'] },
        { phase: 'Education', color: 'purple', title: '🎓 Mass Comm / Journalism Degree or Diploma', desc: 'IIMC New Delhi, Asian College of Journalism Chennai, Symbiosis, Bangalore University — top programs. 3-year BA Mass Comm ya 1-year PG Diploma. Digital journalism, broadcast, print — specialization chuno.', badges: ['IIMC / ACJ', 'Internship', 'News Reporting', 'Digital Media'] },
        { phase: 'Beat Reporting', color: 'yellow', title: '📰 Internship at News Org + Beat Building', desc: 'Local newspaper, news website, YouTube channel — internship mandatory. Apna beat develop karo (sports, politics, tech, entertainment). Bylines collect karo — yahi tera portfolio hai. Press card apply karo.', badges: ['Byline Published', 'Beat Specialty', 'Press Card', 'Source Building'] },
        { phase: 'Digital + Niche', color: 'green', title: '📲 Digital Media + Personal Brand', desc: 'YouTube, Podcast, Newsletter, Instagram — sabpe apni voice build karo. Niche content creators zyada earn karte hain mainstream se. Substack newsletter start karo. Brand partnerships explore karo.', badges: ['YouTube / Podcast', 'Newsletter 1000+', 'Brand Deal', 'Niche Expert'] },
        { phase: 'Establish', color: 'pink', title: `🌟 Senior ${career} / Editor / Own Media!`, desc: 'NDTV, The Hindu, India Today, HT Media, digital startups — options bahut hain. Senior reporter, editor, editorial director track. Ya apna news website / YouTube channel grow karo. Branded content = massive income.', badges: ['Senior Reporter', 'Editor Track', 'Own Platform', `🎉 Pro ${career}!`] },
      ],
      resources: [
        { type: 'Institute', name: 'IIMC Delhi (iimc.gov.in)', desc: 'India ka top government journalism institute' },
        { type: 'Institute', name: 'Asian College of Journalism', desc: 'Chennai-based world-class journalism school' },
        { type: 'Platform', name: 'Newslaundry / The Wire / Scroll', desc: 'Digital-first Indian media — internship opportunities' },
        { type: 'Tool', name: 'Google Docs + Canva + Adobe Premiere', desc: 'Content creation tools for modern journalists' },
        { type: 'Platform', name: 'Substack', desc: 'Paid newsletter platform — own readership build karo' },
        { type: 'Community', name: 'Press Club of India', desc: 'Journalism community aur networking hub' },
      ]
    };
  }

  // ── Default Generic (still much richer than before) ───────────────
  // Smart emoji and salary guess from keywords
  const emojiMap = { default: '🎯', tech: '💻', health: '🏥', business: '💼', art: '🎨', science: '🔬' };
  const sal = isFinance ? '₹6L - ₹50L+' : isHealthcare ? '₹4L - ₹30L+' : isEducation ? '₹3L - ₹20L+' : '₹4L - ₹30L+';
  const dur = isFinance ? '4-6 Years' : isHealthcare ? '4-5 Years' : '3-5 Years';

  return {
    emoji: '🎯', career,
    tagline: `${career} — Apna rasta khud banao. Tu capable hai, bas shuru toh kar! 💪`,
    duration: dur, salary: sal, demand: 'Growing',
    lateCheck: [
      { status: 'perfect', title: 'Class 9-10', desc: `Ekdum sahi waqt! ${career} ke baare mein seriously research karo. YouTube pe professionals ko follow karo. Core academics strong karo.` },
      { status: 'good', title: 'Class 11-12', desc: `Relevant stream chuno. ${career} ke liye kaunse entrance exams hote hain wo research karo. Skills develop karna shuru karo.` },
      { status: 'possible', title: 'College/Graduate', desc: `Portfolio, certifications, networking — inpe focus karo. ${career} mein experience > degree hoti hai often. Fully possible hai!` },
    ],
    timeline: [
      { phase: 'Explore', color: 'cyan', title: `🔍 Research & Foundation — ${career}`, desc: `${career} industry deeply samjho. LinkedIn pe 10 professionals ko follow karo aur unki journey dekho. Related YouTube channels subscribe karo. Core subjects strong karo jo is field mein kaam aate hain.`, badges: ['Field Research', 'Core Academics', 'LinkedIn Follow', 'YouTube Learning'] },
      { phase: 'Qualification', color: 'purple', title: '🎓 Right Degree / Diploma / Certification', desc: `${career} ke liye relevant degree, diploma ya professional certification lo. Government recognized ya industry-valued courses prefer karo. Internship mandatory — real world exposure irreplaceable hai.`, badges: ['Relevant Degree', 'Certification', '1-2 Internships', 'Projects'] },
      { phase: 'Specialize', color: 'yellow', title: `⚡ Deep Skill — Become the Expert`, desc: `${career} mein specific niche ya sub-specialization choose karo. Advanced courses, workshops ya mentorship lo. Real projects portfolio mein add karo. Industry community mein active raho — conferences, meetups, online forums.`, badges: ['Advanced Courses', 'Portfolio Ready', 'Industry Community', 'Mentorship'] },
      { phase: 'Experience', color: 'green', title: '💼 Build Real Experience + Network', desc: `Junior level pe join karo aur har assignment se seekho. Performance track karo — numbers, results, impact. Manager aur senior colleagues se regularly feedback lo. LinkedIn pe thought leadership content start karo.`, badges: ['Full-time Role', 'Measurable Results', 'Peer Network', 'Thought Leadership'] },
      { phase: 'Senior', color: 'pink', title: `🌟 Senior ${career} — Lead & Inspire!`, desc: `5-8 saal experience ke baad senior level pe jaao. Team lead, manager, ya apna practice / consultancy shuru karo. Industry events mein speaker bano. Juniors ko mentor karo. ${career} mein you will be a recognized name!`, badges: ['Senior/Lead Role', `₹${isFinance?'20':'15'}L+ Salary`, 'Mentor Others', `🎉 Expert ${career}!`] },
    ],
    resources: [
      { type: 'Platform', name: 'LinkedIn', desc: 'Professional networking + job search — non-negotiable' },
      { type: 'Platform', name: 'Internshala / Naukri', desc: 'India mein internships aur entry-level jobs ke liye' },
      { type: 'Course', name: 'Coursera / Udemy / YouTube', desc: `${career}-specific free aur paid online courses` },
      { type: 'Community', name: 'Reddit / Discord / Slack Communities', desc: `Global ${career} professionals se connect karo aur guidance lo` },
      { type: 'Tool', name: 'Google Workspace + Excel / Analytics', desc: 'Professional tools jo har role mein kaam aate hain' },
      { type: 'Book', name: `Top books on ${career} (Goodreads.com)`, desc: 'Field ke best books dhundho aur systematically padho' },
      { type: 'Mentor', name: 'Mentorship (Topmate / Groww Mentors)', desc: 'Paid 1:1 mentorship se career trajectory 5x fast hoti hai' },
    ]
  };
}

// =================== ACTIVE NAV HIGHLIGHT ===================
const allSections = document.querySelectorAll('section[id]');
const navLinkEls2 = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let cur = '';
  allSections.forEach(s => { if (window.scrollY >= s.offsetTop - 110) cur = s.getAttribute('id'); });
  navLinkEls2.forEach(l => { l.classList.toggle('active', l.dataset.section === cur); });
}, { passive: true });

// =================== PRINT / PDF STYLES ===================
const printStyle = document.createElement('style');
printStyle.textContent = `
@media print {
  #matrix-canvas, .navbar, .hero-section, .pillars-section,
  .junction-section, .arena-section, .bazaar-section, .gighub-section,
  .community-section, .footer, #roadmapActionBar,
  .api-key-section, .architect-search-wrap, .pivot-section { display: none !important; }
  .architect-section { border: none; }
  body { background: #fff; color: #000; }
  .roadmap-career-header, .am-i-late-section, .timeline-section, .resources-section {
    border: 1px solid #ddd; margin-bottom: 12px; }
  .gradient-text, .gradient-text-alt { -webkit-text-fill-color: #000; background: none; }
}`;
document.head.appendChild(printStyle);

// =================== CONSOLE BRANDING ===================
console.log('%c🚀 GenZ Coded', 'color:#00f5ff;font-size:20px;font-weight:900;font-family:monospace');
console.log('%cCoded for Your Ambition. Decoded for Your Success.', 'color:#a855f7;font-size:13px;font-family:monospace');
console.log('%cAPI Status: ' + (GEMINI_API_KEY ? '✅ Connected' : '⚠️ Demo Mode'), 'color:#fde047;font-size:12px');
