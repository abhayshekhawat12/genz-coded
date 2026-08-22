/* ============================================================
   VARTALAAP – Real-time Community Chat Engine
   Uses BroadcastChannel for cross-tab sync
   localStorage for 24-hour message history
   ============================================================ */
(function () {
  'use strict';

  /* ── CONSTANTS ── */
  const CHANNEL_NAME  = 'vartalaap_v2';
  const HISTORY_KEY   = 'vt_chaupal_history';
  const USERS_KEY     = 'vt_online_users';
  const SESSION_KEY   = 'vt_my_session';
  const SUTRADHAAR    = '🎭 Sutradhaar';
  const HISTORY_TTL   = 24 * 60 * 60 * 1000; // 24 hours
  const PING_INTERVAL = 8000;
  const TYPING_CLEAR  = 2500;
  const EMOJIS        = ['😄','🔥','👏','💡','🚀','❤️','👍','😂','🤔','💯','⚡','🎯'];

  /* ── STATE ── */
  let myAlias      = null;
  let myId         = null;
  let channel      = null;
  let pingTimer    = null;
  let typingTimer  = null;
  let isTyping     = false;
  let blockedUsers = new Set(JSON.parse(localStorage.getItem('vt_blocked') || '[]'));
  const dmStore    = {}; // { aliasKey: [{...}] }
  let activeDM     = null;  // alias of open DM
  let dmUnread     = {}; // { alias: count }

  /* ── HELPERS ── */
  const $ = id => document.getElementById(id);
  const genId = () => Math.random().toString(36).slice(2, 9);
  const now = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  const dmKey = (a, b) => [a, b].sort().join('::');

  /* ── LOCAL STORAGE HELPERS ── */
  function saveHistory(msg) {
    const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    raw.push(msg);
    // Keep only last 24h
    const cutoff = Date.now() - HISTORY_TTL;
    const clean = raw.filter(m => m.ts > cutoff);
    // Cap at 200 messages
    const final = clean.slice(-200);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(final));
  }

  function loadHistory() {
    const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    const cutoff = Date.now() - HISTORY_TTL;
    return raw.filter(m => m.ts > cutoff);
  }

  function registerUser() {
    const users = getOnlineUsers();
    users[myId] = { alias: myAlias, ts: Date.now() };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function unregisterUser() {
    const users = getOnlineUsers();
    delete users[myId];
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getOnlineUsers() {
    const raw = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
    // Remove stale users (no ping in 20s)
    const cutoff = Date.now() - 20000;
    Object.keys(raw).forEach(id => {
      if (raw[id].ts < cutoff) delete raw[id];
    });
    localStorage.setItem(USERS_KEY, JSON.stringify(raw));
    return raw;
  }

  function liveUserCount() {
    return Object.keys(getOnlineUsers()).length;
  }

  /* ── BROADCAST CHANNEL ── */
  function initChannel() {
    try { channel = new BroadcastChannel(CHANNEL_NAME); } catch(e) { channel = null; }
    if (!channel) return;

    channel.onmessage = e => {
      const d = e.data;
      if (!d || !d.type) return;

      switch (d.type) {
        case 'message':
          if (!blockedUsers.has(d.alias)) appendPublicMsg(d, false);
          break;
        case 'join':
          appendSystem(`${d.alias} joined the Chaupal 🙏`);
          updateOnlineList();
          updateLiveCount();
          break;
        case 'leave':
          appendSystem(`${d.alias} left the Chaupal 👋`);
          updateOnlineList();
          updateLiveCount();
          break;
        case 'typing_start':
          if (d.alias !== myAlias && !blockedUsers.has(d.alias)) showPublicTyping(d.alias);
          break;
        case 'typing_stop':
          clearPublicTyping(d.alias);
          break;
        case 'dm':
          if (d.to === myAlias && !blockedUsers.has(d.from)) receiveDM(d);
          break;
        case 'dm_typing_start':
          if (d.to === myAlias) showDMTyping(d.from);
          break;
        case 'dm_typing_stop':
          if (d.to === myAlias) clearDMTyping(d.from);
          break;
        case 'ping':
          // refresh user in storage so we know they're online
          const users = getOnlineUsers();
          if (d.id && d.alias) {
            users[d.id] = { alias: d.alias, ts: Date.now() };
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
          }
          updateOnlineList();
          updateLiveCount();
          break;
      }
    };
  }

  function broadcast(obj) {
    if (channel) try { channel.postMessage(obj); } catch(e) {}
  }

  /* ── JOIN FLOW ── */
  function initJoinScreen() {
    const joinBtn = $('vt-join-btn');
    const aliasInput = $('vt-alias-input');
    if (!joinBtn) return;

    joinBtn.addEventListener('click', enterVartalaap);
    aliasInput.addEventListener('keydown', e => { if (e.key === 'Enter') enterVartalaap(); });
  }

  function enterVartalaap() {
    const raw = $('vt-alias-input').value.trim();
    if (!raw) { $('vt-alias-input').focus(); shakInput(); return; }
    if (raw.length > 20) { alert('Alias must be 20 characters or less!'); return; }

    myAlias = raw;
    myId    = genId();
    localStorage.setItem(SESSION_KEY, JSON.stringify({ alias: myAlias, id: myId }));

    $('vt-join-screen').style.display = 'none';
    $('vt-chat-screen').style.display = 'block';
    $('vt-my-alias-label').textContent = '👤 ' + myAlias;

    initChannel();
    registerUser();
    startPing();
    loadPublicHistory();
    updateOnlineList();
    updateLiveCount();
    broadcast({ type: 'join', alias: myAlias, id: myId });

    // Sutradhaar welcome
    setTimeout(() => {
      appendBotMsg(`Namaste, <strong>${myAlias}</strong>! 🙏 Main hoon Sutradhaar — is Chaupal ka mitra. Apni baat kahiye, yahan sabka swagat hai! ✨`);
    }, 600);

    // Focus input
    setTimeout(() => $('vt-pub-input')?.focus(), 800);
  }

  function shakInput() {
    const el = $('vt-alias-input');
    el.style.transition = 'transform 0.08s';
    const steps = ['-6px','6px','-4px','4px','0px'];
    let i = 0;
    const go = () => { if (i < steps.length) { el.style.transform = `translateX(${steps[i++]})`; setTimeout(go, 80); } };
    go();
  }

  /* ── PING (heartbeat) ── */
  function startPing() {
    pingTimer = setInterval(() => {
      registerUser();
      broadcast({ type: 'ping', alias: myAlias, id: myId });
      updateOnlineList();
      updateLiveCount();
    }, PING_INTERVAL);
  }

  /* ── PUBLIC CHAT (CHAUPAL) ── */
  function loadPublicHistory() {
    const msgs = loadHistory();
    const feed = $('vt-pub-feed');
    if (!feed) return;
    if (msgs.length === 0) {
      appendSystem('Chaupal mein aapka swagat hai! Baat shuru karo 🔥');
      return;
    }
    appendSystem(`--- Last ${msgs.length} messages (24h history) ---`);
    msgs.forEach(m => appendPublicMsg(m, false, true));
  }

  function appendPublicMsg(d, save = true, skipScroll = false) {
    const feed = $('vt-pub-feed');
    if (!feed) return;
    const isMine = d.alias === myAlias;
    const isBot  = d.alias === SUTRADHAAR;

    const div = document.createElement('div');
    div.className = `vt-msg ${isMine ? 'mine' : isBot ? 'bot' : 'other'}`;
    div.innerHTML = `
      ${!isMine ? `<div class="vt-msg-meta">
        <span class="vt-msg-alias" style="color:${aliasColor(d.alias)}"
          onclick="vtOpenDM('${escHtml(d.alias)}')">${escHtml(d.alias)}</span>
        <span class="vt-msg-time">${d.time || now()}</span>
      </div>` : `<div class="vt-msg-meta" style="justify-content:flex-end">
        <span class="vt-msg-time">${d.time || now()}</span>
        <span class="vt-msg-alias" style="color:${aliasColor(d.alias)}">${escHtml(d.alias)}</span>
      </div>`}
      <div class="vt-bubble">${d.text}</div>
    `;
    feed.appendChild(div);
    if (!skipScroll) feed.scrollTop = feed.scrollHeight;

    if (save) {
      const record = { alias: d.alias, text: d.text, time: d.time || now(), ts: Date.now() };
      saveHistory(record);
    }
  }

  function appendSystem(text) {
    const feed = $('vt-pub-feed');
    if (!feed) return;
    const div = document.createElement('div');
    div.className = 'vt-msg system';
    div.innerHTML = `<div class="vt-bubble">${text}</div>`;
    feed.appendChild(div);
    feed.scrollTop = feed.scrollHeight;
  }

  function appendBotMsg(html) {
    const feed = $('vt-pub-feed');
    if (!feed) return;
    const div = document.createElement('div');
    div.className = 'vt-msg bot';
    div.innerHTML = `
      <div class="vt-msg-meta">
        <span class="vt-msg-alias">${SUTRADHAAR}</span>
        <span class="vt-msg-time">${now()}</span>
      </div>
      <div class="vt-bubble">${html}</div>
    `;
    feed.appendChild(div);
    feed.scrollTop = feed.scrollHeight;
  }

  function sendPublicMsg() {
    const inp = $('vt-pub-input');
    const text = inp.value.trim();
    if (!text || !myAlias) return;
    inp.value = '';
    stopPublicTyping();

    const d = { alias: myAlias, text: escHtml(text), time: now(), ts: Date.now() };
    appendPublicMsg(d, true);
    broadcast({ type: 'message', alias: d.alias, text: d.text, time: d.time });
  }

  /* ── TYPING (PUBLIC) ── */
  function onPubInput() {
    if (!isTyping) { isTyping = true; broadcast({ type: 'typing_start', alias: myAlias }); }
    clearTimeout(typingTimer);
    typingTimer = setTimeout(stopPublicTyping, TYPING_CLEAR);
  }

  function stopPublicTyping() {
    if (!isTyping) return;
    isTyping = false;
    broadcast({ type: 'typing_stop', alias: myAlias });
  }

  let pubTypingUsers = {};
  let pubTypingTimeout = {};

  function showPublicTyping(alias) {
    pubTypingUsers[alias] = true;
    clearTimeout(pubTypingTimeout[alias]);
    pubTypingTimeout[alias] = setTimeout(() => { delete pubTypingUsers[alias]; renderPublicTyping(); }, 3000);
    renderPublicTyping();
  }
  function clearPublicTyping(alias) {
    delete pubTypingUsers[alias];
    renderPublicTyping();
  }
  function renderPublicTyping() {
    const bar = $('vt-pub-typing');
    if (!bar) return;
    const names = Object.keys(pubTypingUsers);
    if (names.length === 0) { bar.innerHTML = ''; return; }
    const label = names.length === 1 ? `${names[0]} is typing` : `${names.slice(0,-1).join(', ')} and ${names.slice(-1)} are typing`;
    bar.innerHTML = `${label}<span class="vt-typing-dots"><span></span><span></span><span></span></span>`;
  }

  /* ── ONLINE USERS LIST ── */
  function updateOnlineList() {
    const users = getOnlineUsers();
    const list = $('vt-users-list');
    if (!list) return;
    list.innerHTML = '';
    Object.values(users).forEach(u => {
      if (u.alias === myAlias) return;
      const row = document.createElement('div');
      row.className = 'vt-user-row';
      row.innerHTML = `
        <div class="vt-user-dot"></div>
        <div class="vt-user-name" style="color:${aliasColor(u.alias)}">${escHtml(u.alias)}</div>
        <div class="vt-user-dm-btn">💬</div>
      `;
      row.addEventListener('click', () => vtOpenDM(u.alias));
      list.appendChild(row);
    });
    if (list.children.length === 0) {
      list.innerHTML = `<div style="padding:16px 14px;font-size:11.5px;color:var(--vt-muted);line-height:1.5;">You're the first one here!<br>Share the link to invite others 🚀</div>`;
    }
  }

  function updateLiveCount() {
    const el = $('vt-live-count');
    if (el) el.textContent = liveUserCount() + ' online';
  }

  /* ── PRIVATE MESSAGES (GUPT-GOO) ── */
  window.vtOpenDM = function(alias) {
    if (alias === myAlias || alias === SUTRADHAAR) return;
    if (blockedUsers.has(alias)) { alert(`You have blocked ${alias}.`); return; }

    activeDM = alias;
    if (!dmStore[alias]) dmStore[alias] = [];
    dmUnread[alias] = 0;
    updateDMBadge();

    // Switch to DM tab
    switchTab('vt-dm-panel', $('vt-tab-dm'));

    renderDMList();
    renderDMChat(alias);
  };

  function receiveDM(d) {
    if (!dmStore[d.from]) dmStore[d.from] = [];
    dmStore[d.from].push({ from: d.from, text: d.text, time: d.time, mine: false });

    if (activeDM === d.from) {
      renderDMChat(d.from);
    } else {
      dmUnread[d.from] = (dmUnread[d.from] || 0) + 1;
      updateDMBadge();
      renderDMList();
    }
  }

  function sendDM() {
    if (!activeDM) return;
    const inp = $('vt-dm-input');
    const text = inp.value.trim();
    if (!text) return;
    inp.value = '';

    const msg = { from: myAlias, to: activeDM, text: escHtml(text), time: now() };
    if (!dmStore[activeDM]) dmStore[activeDM] = [];
    dmStore[activeDM].push({ from: myAlias, text: msg.text, time: msg.time, mine: true });
    broadcast({ type: 'dm', ...msg });
    renderDMChat(activeDM);
  }

  function renderDMList() {
    const wrap = $('vt-dm-threads');
    if (!wrap) return;
    const keys = Object.keys(dmStore);
    if (keys.length === 0) {
      wrap.innerHTML = `<div class="vt-no-dms">No conversations yet.<br>Click a user in Chaupal to start a private chat! 💬</div>`;
      return;
    }
    wrap.innerHTML = '';
    keys.forEach(alias => {
      const msgs = dmStore[alias];
      const last = msgs[msgs.length - 1];
      const div = document.createElement('div');
      div.className = 'vt-dm-thread' + (activeDM === alias ? ' active' : '');
      div.innerHTML = `
        <div class="vt-dm-avatar">${alias.charAt(0).toUpperCase()}</div>
        <div class="vt-dm-info">
          <div class="vt-dm-name" style="color:${aliasColor(alias)}">${escHtml(alias)}</div>
          <div class="vt-dm-preview">${last ? escHtml(last.text).slice(0, 22) + (last.text.length > 22 ? '…' : '') : ''}</div>
        </div>
        <div class="vt-dm-unread ${(dmUnread[alias] || 0) > 0 ? 'show' : ''}">${dmUnread[alias] || ''}</div>
      `;
      div.addEventListener('click', () => {
        activeDM = alias;
        dmUnread[alias] = 0;
        updateDMBadge();
        renderDMList();
        renderDMChat(alias);
      });
      wrap.appendChild(div);
    });
  }

  function renderDMChat(alias) {
    const header = $('vt-dm-header');
    const feed   = $('vt-dm-feed');
    if (!header || !feed) return;
    header.innerHTML = `
      <div class="vt-dm-avatar" style="width:30px;height:30px;font-size:12px;">${alias.charAt(0).toUpperCase()}</div>
      <div>
        <div class="vt-dm-header-name" style="color:${aliasColor(alias)}">${escHtml(alias)}</div>
        <div class="vt-dm-header-status">🟢 Active in Chaupal</div>
      </div>
      <button class="vt-report-btn" onclick="vtReport('${escHtml(alias)}')">🚩 Report</button>
      <button class="vt-block-btn" onclick="vtBlock('${escHtml(alias)}')">🚫 Block</button>
    `;
    feed.innerHTML = '';
    const msgs = dmStore[alias] || [];
    if (msgs.length === 0) {
      feed.innerHTML = `<div style="flex:1;display:flex;align-items:center;justify-content:center;font-size:13px;color:var(--vt-muted);">Start a private conversation with <strong style="color:${aliasColor(alias)};margin:0 4px;">${escHtml(alias)}</strong> ✨</div>`;
      return;
    }
    msgs.forEach(m => {
      const div = document.createElement('div');
      div.className = `vt-msg ${m.mine ? 'mine' : 'other'}`;
      div.innerHTML = `
        ${!m.mine ? `<div class="vt-msg-meta"><span class="vt-msg-alias" style="color:${aliasColor(alias)}">${escHtml(alias)}</span><span class="vt-msg-time">${m.time}</span></div>` :
        `<div class="vt-msg-meta" style="justify-content:flex-end"><span class="vt-msg-time">${m.time}</span><span class="vt-msg-alias" style="color:${aliasColor(myAlias)}">${escHtml(myAlias)}</span></div>`}
        <div class="vt-bubble">${m.text}</div>
      `;
      feed.appendChild(div);
    });
    feed.scrollTop = feed.scrollHeight;
  }

  /* ── DM TYPING ── */
  let dmTypingTimer = null;
  let dmIsTyping = false;

  function onDMInput() {
    if (!activeDM) return;
    if (!dmIsTyping) { dmIsTyping = true; broadcast({ type: 'dm_typing_start', from: myAlias, to: activeDM }); }
    clearTimeout(dmTypingTimer);
    dmTypingTimer = setTimeout(() => {
      dmIsTyping = false;
      broadcast({ type: 'dm_typing_stop', from: myAlias, to: activeDM });
    }, TYPING_CLEAR);
  }

  let dmTypingTimeout = null;
  function showDMTyping(from) {
    if (activeDM !== from) return;
    const bar = $('vt-dm-typing');
    if (bar) bar.innerHTML = `${escHtml(from)} is typing<span class="vt-typing-dots"><span></span><span></span><span></span></span>`;
    clearTimeout(dmTypingTimeout);
    dmTypingTimeout = setTimeout(() => { if (bar) bar.innerHTML = ''; }, 3000);
  }
  function clearDMTyping(from) {
    const bar = $('vt-dm-typing');
    if (bar) bar.innerHTML = '';
  }

  function updateDMBadge() {
    const count = Object.values(dmUnread).reduce((a, b) => a + b, 0);
    const badge = $('vt-dm-badge');
    if (badge) { badge.className = 'vt-tab-badge' + (count > 0 ? ' show' : ''); }
  }

  /* ── REPORT / BLOCK ── */
  window.vtReport = function(alias) {
    $('vt-report-target').textContent = alias;
    $('vt-report-modal').classList.add('open');
  };
  window.vtBlock = function(alias) {
    if (!confirm(`Block ${alias}? You won't see their messages.`)) return;
    blockedUsers.add(alias);
    localStorage.setItem('vt_blocked', JSON.stringify([...blockedUsers]));
    appendSystem(`You blocked ${alias}. Refresh to apply.`);
    $('vt-report-modal').classList.remove('open');
  };
  window.vtSubmitReport = function(reason) {
    const alias = $('vt-report-target').textContent;
    appendSystem(`🚩 Report submitted for "${alias}" — Reason: ${reason}. Thank you!`);
    $('vt-report-modal').classList.remove('open');
  };
  window.vtCloseReport = function() { $('vt-report-modal').classList.remove('open'); };

  /* ── TAB SWITCHING ── */
  function switchTab(panelId, btn) {
    document.querySelectorAll('.vt-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.vt-tab').forEach(b => b.classList.remove('active'));
    const panel = $(panelId);
    if (panel) panel.classList.add('active');
    if (btn) btn.classList.add('active');
  }
  window.vtSwitchTab = function(panelId, btn) { switchTab(panelId, btn); };

  /* ── EMOJI PICKER ── */
  window.vtToggleEmoji = function() {
    const picker = $('vt-emoji-picker');
    if (picker) picker.classList.toggle('open');
  };
  window.vtPickEmoji = function(e) {
    const inp = $('vt-pub-input');
    if (inp) { inp.value += e; inp.focus(); }
    const picker = $('vt-emoji-picker');
    if (picker) picker.classList.remove('open');
  };

  /* ── LEAVE ── */
  window.vtLeave = function() {
    if (!confirm('Leave Vartalaap?')) return;
    broadcast({ type: 'leave', alias: myAlias, id: myId });
    unregisterUser();
    clearInterval(pingTimer);
    if (channel) { channel.close(); channel = null; }
    myAlias = null; myId = null;
    localStorage.removeItem(SESSION_KEY);
    $('vt-chat-screen').style.display = 'none';
    $('vt-join-screen').style.display = 'block';
    $('vt-alias-input').value = '';
    $('vt-pub-feed').innerHTML = '';
  };

  /* ── UTILITY ── */
  function escHtml(s) {
    return String(s)
      .replace(/&/g,'&amp;')
      .replace(/</g,'&lt;')
      .replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;');
  }

  const COLOR_PALETTE = [
    '#FF7722','#0D9488','#8B5CF6','#EC4899',
    '#F59E0B','#06B6D4','#10B981','#F43F5E',
    '#3B82F6','#84CC16','#A78BFA','#FB923C',
  ];
  const colorCache = {};
  function aliasColor(alias) {
    if (!colorCache[alias]) {
      let h = 0; for (let i = 0; i < alias.length; i++) h = alias.charCodeAt(i) + ((h << 5) - h);
      colorCache[alias] = COLOR_PALETTE[Math.abs(h) % COLOR_PALETTE.length];
    }
    return colorCache[alias];
  }

  /* ── INIT on DOMContentLoaded ── */
  document.addEventListener('DOMContentLoaded', () => {
    initJoinScreen();

    // Check for existing session
    const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    if (saved && saved.alias) {
      $('vt-alias-input').value = saved.alias;
    }

    // Wire public chat
    const pubInput = $('vt-pub-input');
    const pubSend  = $('vt-pub-send');
    if (pubInput) {
      pubInput.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendPublicMsg(); } });
      pubInput.addEventListener('input', onPubInput);
    }
    if (pubSend) pubSend.addEventListener('click', sendPublicMsg);

    // Wire DM chat
    const dmInput = $('vt-dm-input');
    const dmSend  = $('vt-dm-send');
    if (dmInput) {
      dmInput.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendDM(); } });
      dmInput.addEventListener('input', onDMInput);
    }
    if (dmSend) dmSend.addEventListener('click', sendDM);

    // Close emoji picker on outside click
    document.addEventListener('click', e => {
      const picker = $('vt-emoji-picker');
      const btn = $('vt-emoji-btn');
      if (picker && !picker.contains(e.target) && e.target !== btn) {
        picker.classList.remove('open');
      }
    });

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
      if (myAlias) {
        broadcast({ type: 'leave', alias: myAlias, id: myId });
        unregisterUser();
      }
    });
  });

})();
