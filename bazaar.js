// ============================================================
// The Bazaar — bazaar.js
// ============================================================

// ===== STORAGE =====
const STORAGE_KEY = 'bazaar_listings_v1';

function getListings() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}

function saveListings(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ===== DEMO SEED DATA =====
function seedDemoData() {
  if (getListings().length > 0) return;
  const demo = [
    {
      id: uid(), title: 'HC Verma — Concepts of Physics Vol 1 & 2',
      category: 'Engineering', condition: 'Like New',
      price: 250, location: 'Karol Bagh, Delhi',
      description: 'Both volumes. Minor highlights in chapter 2. JEE aspirants ke liye perfect. Original price ₹700.',
      seller: 'Arjun S.', whatsapp: '9876543210',
      image: '', emoji: '📘', timestamp: Date.now() - 86400000
    },
    {
      id: uid(), title: 'Vision IAS Mains 365 — 2024 Complete Set',
      category: 'UPSC', condition: 'Good',
      price: 500, location: 'Mukherjee Nagar, Delhi',
      description: 'Complete set of 12 booklets. Some markings in pencil. Very helpful for UPSC mains.',
      seller: 'Priya M.', whatsapp: '9123456789',
      image: '', emoji: '🏛️', timestamp: Date.now() - 172800000
    },
    {
      id: uid(), title: 'Physics Wallah Handwritten Notes — Class 12',
      category: 'Handwritten Notes', condition: 'New',
      price: 120, location: 'Kota, Rajasthan',
      description: 'Freshly written, clean notes for all chapters. Thermodynamics, Optics, Electrostatics covered.',
      seller: 'Ritesh K.', whatsapp: '9988776655',
      image: '', emoji: '✍️', timestamp: Date.now() - 3600000
    },
    {
      id: uid(), title: 'NCERT Biology Class 11 & 12',
      category: 'Medical', condition: 'Good',
      price: 80, location: 'Pune, Maharashtra',
      description: 'Both books together. Minor underlines. NEET students ke kaam aayegi. Selling because moved to online resources.',
      seller: 'Sneha P.', whatsapp: '9765432100',
      image: '', emoji: '🩺', timestamp: Date.now() - 259200000
    },
    {
      id: uid(), title: 'Harry Potter Complete Series (7 Books)',
      category: 'Novels', condition: 'Used',
      price: 400, location: 'Andheri, Mumbai',
      description: 'All 7 books in good reading condition. Perfect for fantasy lovers!',
      seller: 'Zoya A.', whatsapp: '9876512345',
      image: '', emoji: '📖', timestamp: Date.now() - 432000000
    },
    {
      id: uid(), title: 'Laxmikant Indian Polity 6th Edition',
      category: 'UPSC', condition: 'Like New',
      price: 350, location: 'Civil Lines, Jaipur',
      description: 'Barely used. Only first 10 chapters read. Best book for UPSC Polity.',
      seller: 'Vivek T.', whatsapp: '9011223344',
      image: '', emoji: '📗', timestamp: Date.now() - 7200000
    },
  ];
  saveListings(demo);
}

// ===== UTILITY =====
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2); }

function showToast(msg, duration = 3000) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), duration);
}

function updateListingCount() {
  const n = getListings().length;
  document.getElementById('listingCount').textContent = `${n} listing${n !== 1 ? 's' : ''}`;
  document.getElementById('statListings').textContent = n;
}

// ===== TAB SWITCH =====
function switchTab(tab) {
  const buySection = document.getElementById('buySection');
  const sellSection = document.getElementById('sellSection');
  const tabBuyBtn = document.getElementById('tabBuyBtn');
  const tabSellBtn = document.getElementById('tabSellBtn');

  if (tab === 'buy') {
    buySection.style.display = '';
    sellSection.style.display = 'none';
    tabBuyBtn.classList.add('active');
    tabSellBtn.classList.remove('active');
    renderListings(getListings());
  } else {
    buySection.style.display = 'none';
    sellSection.style.display = '';
    tabBuyBtn.classList.remove('active');
    tabSellBtn.classList.add('active');
    updateListingCount();
  }

  window.scrollTo({ top: document.getElementById('appMain').offsetTop - 80, behavior: 'smooth' });
}

// ===== RENDER LISTINGS =====
function renderListings(listings) {
  const grid = document.getElementById('listingsGrid');
  const empty = document.getElementById('emptyState');
  updateListingCount();

  if (!listings.length) {
    grid.innerHTML = '';
    empty.style.display = '';
    return;
  }
  empty.style.display = 'none';

  grid.innerHTML = listings.map(item => {
    const waMsg = encodeURIComponent(`Hi! I'm interested in your listing: "${item.title}" for ₹${item.price}. Is it still available? (via The Bazaar)`);
    const waLink = `https://wa.me/91${item.whatsapp}?text=${waMsg}`;
    const conditionColor = { 'New': '#22c55e', 'Like New': '#84cc16', 'Good': '#f59e0b', 'Used': '#94a3b8' }[item.condition] || '#888';

    return `
    <div class="listing-card" onclick="openModal('${item.id}')">
      <div class="card-img-wrap">
        ${item.image
          ? `<img class="card-img" src="${item.image}" alt="${item.title}" />`
          : `<div class="card-img-placeholder">${item.emoji || '📚'}</div>`}
        <span class="card-condition-badge" style="color:${conditionColor}">${item.condition}</span>
        <span class="card-category-badge">${categoryShort(item.category)}</span>
      </div>
      <div class="card-body">
        <div class="card-title">${item.title}</div>
        <div class="card-meta">
          <span class="card-location">📍 ${item.location}</span>
        </div>
        ${item.description ? `<div class="card-desc">${item.description}</div>` : ''}
        <div class="card-footer">
          <div class="card-price">₹${item.price.toLocaleString('en-IN')}</div>
          <a class="btn-whatsapp" href="${waLink}" target="_blank" rel="noopener" onclick="event.stopPropagation()">
            <span>💬</span> Chat
          </a>
        </div>
      </div>
    </div>`;
  }).join('');
}

function categoryShort(cat) {
  const map = {
    'Engineering': '📐 Engg', 'UPSC': '🏛️ UPSC', 'Medical': '🩺 Medical',
    'Novels': '📖 Novel', 'Handwritten Notes': '✍️ Notes', 'Digital Notes': '💻 PDF',
    'School': '🏫 School', 'Other': '📦 Other'
  };
  return map[cat] || cat;
}

// ===== FILTER & SEARCH =====
function filterListings() {
  let listings = getListings();
  const q = (document.getElementById('searchInput').value || '').toLowerCase();
  const cat = document.getElementById('filterCategory').value;
  const cond = document.getElementById('filterCondition').value;
  const sort = document.getElementById('filterSort').value;

  if (q) listings = listings.filter(l =>
    l.title.toLowerCase().includes(q) ||
    (l.description || '').toLowerCase().includes(q) ||
    l.location.toLowerCase().includes(q) ||
    l.seller.toLowerCase().includes(q)
  );
  if (cat) listings = listings.filter(l => l.category === cat);
  if (cond) listings = listings.filter(l => l.condition === cond);

  if (sort === 'price-low') listings.sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') listings.sort((a, b) => b.price - a.price);
  else listings.sort((a, b) => b.timestamp - a.timestamp);

  renderListings(listings);
}

// ===== OPEN MODAL =====
function openModal(id) {
  const item = getListings().find(l => l.id === id);
  if (!item) return;

  const waMsg = encodeURIComponent(`Hi ${item.seller}! I'm interested in your listing: "${item.title}" for ₹${item.price}. Is it still available? (via The Bazaar)`);
  const waLink = `https://wa.me/91${item.whatsapp}?text=${waMsg}`;

  document.getElementById('modalContent').innerHTML = `
    ${item.image
      ? `<img class="modal-img" src="${item.image}" alt="${item.title}" />`
      : `<div class="modal-img-placeholder">${item.emoji || '📚'}</div>`}
    <div class="modal-body">
      <div class="modal-title">${item.title}</div>
      <div class="modal-badges">
        <span class="modal-badge badge-orange">${item.category}</span>
        <span class="modal-badge badge-green">${item.condition}</span>
        <span class="modal-badge badge-gray">📍 ${item.location}</span>
      </div>
      <div class="modal-price">₹${item.price.toLocaleString('en-IN')}</div>
      ${item.description ? `<p class="modal-desc">${item.description}</p>` : ''}
      <div class="modal-seller">
        <div class="seller-avatar">👤</div>
        <div class="seller-info">
          <small>Seller</small>
          <strong>${item.seller}</strong>
        </div>
      </div>
      <div class="modal-actions">
        <a class="btn-wa-big" href="${waLink}" target="_blank" rel="noopener">
          💬 Chat on WhatsApp
        </a>
        <button class="btn-copy-num" onclick="copyNumber('${item.whatsapp}')" title="Copy number">📋</button>
      </div>
      <p style="font-size:11px;color:#555;margin-top:12px;text-align:center;">🛡️ Always meet in public places for exchange. Never share OTP or UPI PIN.</p>
    </div>`;

  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

function copyNumber(num) {
  navigator.clipboard.writeText('+91' + num).then(() => showToast('📋 Number copied to clipboard!'));
}

// ===== IMAGE UPLOAD =====
function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { showToast('⚠️ Image too large! Max 5MB.'); return; }
  const reader = new FileReader();
  reader.onload = (e) => {
    const preview = document.getElementById('previewImg');
    const inner = document.getElementById('uploadInner');
    preview.src = e.target.result;
    preview.style.display = 'block';
    inner.style.display = 'none';
  };
  reader.readAsDataURL(file);
}

// ===== CHAR COUNT =====
document.addEventListener('DOMContentLoaded', () => {
  const desc = document.getElementById('description');
  const count = document.getElementById('charCount');
  if (desc && count) {
    desc.addEventListener('input', () => {
      count.textContent = `${desc.value.length} / 300`;
    });
  }
});

// ===== POST LISTING =====
function postListing(e) {
  e.preventDefault();

  const title = document.getElementById('bookTitle').value.trim();
  const category = document.getElementById('category').value;
  const condition = document.getElementById('condition').value;
  const price = parseInt(document.getElementById('price').value);
  const location = document.getElementById('location').value.trim();
  const description = document.getElementById('description').value.trim();
  const whatsapp = document.getElementById('whatsapp').value.trim();
  const seller = document.getElementById('sellerName').value.trim();
  const previewImg = document.getElementById('previewImg');
  const image = previewImg.style.display !== 'none' ? previewImg.src : '';

  // Validate WhatsApp number
  if (whatsapp.length !== 10 || isNaN(whatsapp)) {
    showToast('⚠️ Valid 10-digit WhatsApp number enter karo!');
    return;
  }

  const emojiMap = {
    'Engineering': '📘', 'UPSC': '🏛️', 'Medical': '🩺',
    'Novels': '📖', 'Handwritten Notes': '✍️', 'Digital Notes': '💻',
    'School': '🏫', 'Other': '📦'
  };

  const newListing = { id: uid(), title, category, condition, price, location, description, seller, whatsapp, image, emoji: emojiMap[category] || '📚', timestamp: Date.now() };

  const listings = getListings();
  listings.unshift(newListing);
  saveListings(listings);

  // Reset form
  document.getElementById('sellForm').reset();
  document.getElementById('previewImg').style.display = 'none';
  document.getElementById('uploadInner').style.display = '';
  document.getElementById('charCount').textContent = '0 / 300';

  showToast('🎉 Listing posted! Buyers can now contact you via WhatsApp.', 4000);

  setTimeout(() => switchTab('buy'), 1500);
}

// ===== KEYBOARD CLOSE MODAL =====
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// ===== INIT =====
seedDemoData();
renderListings(getListings());
updateListingCount();

console.log('%c🛒 The Bazaar', 'color:#FF6B00;font-size:20px;font-weight:900;font-family:monospace');
console.log('%cStudents ke liye. Students dwara. 100% Free.', 'color:#88888;font-size:12px');
