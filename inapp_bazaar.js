// ============================================================
// inapp_bazaar.js — The Bazaar embedded in GenZ Coded
// ============================================================

const BZR_KEY = 'genz_bazaar_v1';

function bzrGetListings() { try { return JSON.parse(localStorage.getItem(BZR_KEY)) || []; } catch { return []; } }
function bzrSave(data) { localStorage.setItem(BZR_KEY, JSON.stringify(data)); }
function bzrUID() { return Date.now().toString(36) + Math.random().toString(36).slice(2); }

// ===== SEED DEMO DATA =====
function bzrSeed() {
  if (bzrGetListings().length > 0) return;
  const demo = [
    { id: bzrUID(), title: 'HC Verma — Concepts of Physics Vol 1 & 2', category: 'Engineering', condition: 'Like New', price: 250, location: 'Karol Bagh, Delhi', description: 'Both volumes. Minor highlights in ch2. JEE aspirants ke liye perfect. Original ₹700.', seller: 'Arjun S.', whatsapp: '9876543210', emoji: '📘', timestamp: Date.now() - 86400000 },
    { id: bzrUID(), title: 'Vision IAS Mains 365 — 2024 Complete Set', category: 'UPSC', condition: 'Good', price: 500, location: 'Mukherjee Nagar, Delhi', description: 'Complete 12 booklets. Pencil markings. Very helpful for UPSC mains prep.', seller: 'Priya M.', whatsapp: '9123456789', emoji: '🏛️', timestamp: Date.now() - 172800000 },
    { id: bzrUID(), title: 'Physics Wallah Handwritten Notes — Class 12', category: 'Handwritten Notes', condition: 'New', price: 120, location: 'Kota, Rajasthan', description: 'Freshly written, clean notes. Thermodynamics, Optics, Electrostatics.', seller: 'Ritesh K.', whatsapp: '9988776655', emoji: '✍️', timestamp: Date.now() - 3600000 },
    { id: bzrUID(), title: 'NCERT Biology Class 11 & 12', category: 'Medical', condition: 'Good', price: 80, location: 'Pune, Maharashtra', description: 'Both books. Minor underlines. Perfect for NEET prep.', seller: 'Sneha P.', whatsapp: '9765432100', emoji: '🩺', timestamp: Date.now() - 259200000 },
    { id: bzrUID(), title: 'Harry Potter Complete Series (7 Books)', category: 'Novels', condition: 'Used', price: 400, location: 'Andheri, Mumbai', description: 'All 7 books in good reading condition. Fantasy lovers ke liye!', seller: 'Zoya A.', whatsapp: '9876512345', emoji: '📖', timestamp: Date.now() - 432000000 },
    { id: bzrUID(), title: 'Laxmikant Indian Polity 6th Edition', category: 'UPSC', condition: 'Like New', price: 350, location: 'Civil Lines, Jaipur', description: 'Barely used. First 10 chapters only read. Best for UPSC Polity.', seller: 'Vivek T.', whatsapp: '9011223344', emoji: '📗', timestamp: Date.now() - 7200000 },
  ];
  bzrSave(demo);
}

// ===== TAB SWITCH =====
function bzrSwitchTab(tab) {
  const buyPanel = document.getElementById('bzrBuyPanel');
  const sellPanel = document.getElementById('bzrSellPanel');
  const buyTab = document.getElementById('bzrBuyTab');
  const sellTab = document.getElementById('bzrSellTab');
  if (!buyPanel) return;
  if (tab === 'buy') {
    buyPanel.style.display = ''; sellPanel.style.display = 'none';
    buyTab.classList.add('active'); sellTab.classList.remove('active');
    bzrRender();
  } else {
    buyPanel.style.display = 'none'; sellPanel.style.display = '';
    buyTab.classList.remove('active'); sellTab.classList.add('active');
  }
}

// ===== RENDER LISTINGS =====
function bzrRender() {
  const grid = document.getElementById('bzrGrid');
  const empty = document.getElementById('bzrEmpty');
  const countEl = document.getElementById('bzrCount');
  if (!grid) return;

  let items = bzrGetListings();
  const q = (document.getElementById('bzrSearch')?.value || '').toLowerCase();
  const cat = document.getElementById('bzrFilterCat')?.value || '';
  const cond = document.getElementById('bzrFilterCond')?.value || '';

  if (q) items = items.filter(i => i.title.toLowerCase().includes(q) || (i.description||'').toLowerCase().includes(q) || i.location.toLowerCase().includes(q));
  if (cat) items = items.filter(i => i.category === cat);
  if (cond) items = items.filter(i => i.condition === cond);
  items.sort((a, b) => b.timestamp - a.timestamp);

  if (countEl) countEl.textContent = bzrGetListings().length + ' listings';
  if (!items.length) { grid.innerHTML = ''; empty.style.display = ''; return; }
  empty.style.display = 'none';

  const condColor = { 'New': '#22c55e', 'Like New': '#84cc16', 'Good': '#f59e0b', 'Used': '#94a3b8' };
  const waMsg = (item) => encodeURIComponent(`Hi! I'm interested in your listing: "${item.title}" for ₹${item.price}. Is it available? (via GenZ Coded Bazaar)`);

  grid.innerHTML = items.map(item => `
    <div class="bzr-card" onclick="bzrOpenModal('${item.id}')">
      <div class="bzr-card-img">
        ${item.emoji || '📚'}
        <span class="bzr-card-cond" style="color:${condColor[item.condition]||'#888'}">${item.condition}</span>
        <span class="bzr-card-cat">${item.category.slice(0,10)}</span>
      </div>
      <div class="bzr-card-body">
        <div class="bzr-card-title">${item.title}</div>
        <div class="bzr-card-loc">📍 ${item.location}</div>
        ${item.description ? `<div class="bzr-card-desc">${item.description}</div>` : ''}
        <div class="bzr-card-footer">
          <div class="bzr-price">₹${item.price.toLocaleString('en-IN')}</div>
          <a class="bzr-wa-btn" href="https://wa.me/91${item.whatsapp}?text=${waMsg(item)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">💬 Chat</a>
        </div>
      </div>
    </div>`).join('');
}

// ===== MODAL =====
function bzrOpenModal(id) {
  const item = bzrGetListings().find(i => i.id === id);
  if (!item) return;
  const waMsg = encodeURIComponent(`Hi ${item.seller}! I'm interested in: "${item.title}" for ₹${item.price}. Available? (GenZ Coded Bazaar)`);
  const waLink = `https://wa.me/91${item.whatsapp}?text=${waMsg}`;
  document.getElementById('bzrModalContent').innerHTML = `
    <div class="bzr-m-placeholder">${item.emoji || '📚'}</div>
    <div class="bzr-m-body">
      <div class="bzr-m-title">${item.title}</div>
      <div class="bzr-m-badges">
        <span class="bzr-m-badge green">${item.category}</span>
        <span class="bzr-m-badge green">${item.condition}</span>
        <span class="bzr-m-badge gray">📍 ${item.location}</span>
      </div>
      <div class="bzr-m-price">₹${item.price.toLocaleString('en-IN')}</div>
      ${item.description ? `<p class="bzr-m-desc">${item.description}</p>` : ''}
      <div class="bzr-m-seller">👤 <strong>${item.seller}</strong> — Click Chat to contact.</div>
      <div class="bzr-m-actions">
        <a class="bzr-wa-big" href="${waLink}" target="_blank" rel="noopener">💬 Chat on WhatsApp</a>
        <button class="bzr-copy-btn" onclick="bzrCopyNum('${item.whatsapp}')" title="Copy number">📋</button>
      </div>
      <p style="font-size:11px;color:rgba(255,255,255,0.2);margin-top:12px;text-align:center">🛡️ Always meet in public places. Never share OTP.</p>
    </div>`;
  document.getElementById('bzrModal').classList.add('open');
}
function bzrCloseModal() { document.getElementById('bzrModal')?.classList.remove('open'); }
function bzrCopyNum(n) { navigator.clipboard.writeText('+91' + n).then(() => showToast && showToast('📋 Number copied!')); }

// ===== POST LISTING =====
function bzrPostListing(e) {
  e.preventDefault();
  const wa = document.getElementById('bzrWA').value.trim();
  if (wa.length !== 10 || isNaN(wa)) { alert('Valid 10-digit WhatsApp number enter karo!'); return; }
  const emojiMap = { Engineering:'📘', UPSC:'🏛️', Medical:'🩺', Novels:'📖', 'Handwritten Notes':'✍️', 'Digital Notes':'💻', School:'🏫', Other:'📦' };
  const cat = document.getElementById('bzrCat').value;
  const item = {
    id: bzrUID(),
    title: document.getElementById('bzrTitle').value.trim(),
    seller: document.getElementById('bzrSeller').value.trim(),
    category: cat,
    condition: document.getElementById('bzrCond').value,
    price: parseInt(document.getElementById('bzrPrice').value),
    location: document.getElementById('bzrLoc').value.trim(),
    description: document.getElementById('bzrDesc').value.trim(),
    whatsapp: wa,
    emoji: emojiMap[cat] || '📚',
    timestamp: Date.now()
  };
  const items = bzrGetListings();
  items.unshift(item);
  bzrSave(items);
  document.getElementById('bzrTitle').value = '';
  document.getElementById('bzrSeller').value = '';
  document.getElementById('bzrCat').value = '';
  document.getElementById('bzrCond').value = '';
  document.getElementById('bzrPrice').value = '';
  document.getElementById('bzrLoc').value = '';
  document.getElementById('bzrDesc').value = '';
  document.getElementById('bzrWA').value = '';
  if (typeof showToast === 'function') showToast('🎉 Listing posted! Buyers can now contact you via WhatsApp.');
  setTimeout(() => bzrSwitchTab('buy'), 1200);
}

// ===== INIT =====
bzrSeed();
bzrRender();
