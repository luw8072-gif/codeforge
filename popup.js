const W = '0x76485924c7CA4EFcC03e622441fF3ab633c86143';
const PRO = 'cf_pro';

// Tabs
document.querySelectorAll('.tab').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    document.getElementById('panel-' + t.dataset.panel).classList.add('active');
  });
});

// JSON
function fmtJSON() {
  const v = document.getElementById('jsonIn').value.trim();
  if (!v) { show('jsonOut', 'Enter JSON'); return; }
  try { show('jsonOut', JSON.stringify(JSON.parse(v), null, 2)); }
  catch(e) { show('jsonOut', 'Invalid JSON: ' + e.message); }
}
function compactJSON() {
  const v = document.getElementById('jsonIn').value.trim();
  if (!v) return;
  try { show('jsonOut', JSON.stringify(JSON.parse(v))); }
  catch(e) { show('jsonOut', 'Invalid JSON: ' + e.message); }
}

// JWT
function decodeJWT() {
  const v = document.getElementById('jwtIn').value.trim();
  if (!v) { show('jwtOut', 'Paste a JWT'); return; }
  const p = v.split('.');
  if (p.length !== 3) { show('jwtOut', 'Invalid JWT: need 3 parts'); return; }
  try {
    const h = JSON.parse(atob(p[0])), b = JSON.parse(atob(p[1]));
    const exp = b.exp ? new Date(b.exp * 1000).toISOString() : 'none';
    const valid = b.exp ? (Date.now() / 1000 < b.exp ? '✅ valid' : '❌ EXPIRED') : '?';
    show('jwtOut', `HEADER:\n${JSON.stringify(h, null, 2)}\n\nPAYLOAD:\n${JSON.stringify(b, null, 2)}\n\nEXPIRES: ${exp} ${valid}\n\nSIG: ${p[2].slice(0, 30)}...`);
  } catch(e) { show('jwtOut', 'Decode error: ' + e.message); }
}

// Base64
function b64(mode) {
  const v = document.getElementById('b64In').value.trim();
  if (!v) { show('b64Out', 'Enter text'); return; }
  try {
    if (mode === 'encode') show('b64Out', btoa(unescape(encodeURIComponent(v))));
    else show('b64Out', decodeURIComponent(escape(atob(v))));
  } catch(e) { show('b64Out', 'Error: ' + e.message); }
}

// UUID
function genUUID() { show('uuidOut', crypto.randomUUID()); }
function genUUIDs(n) { let r = ''; for (let i = 0; i < n; i++) r += crypto.randomUUID() + '\n'; show('uuidOut', r.trim()); }

// Helpers
function show(id, text) { document.getElementById(id).textContent = text; }
function copyOutput(id) {
  const t = document.getElementById(id).textContent;
  navigator.clipboard.writeText(t);
  toast('Copied!');
}
function toast(m) {
  const t = document.getElementById('toast');
  t.textContent = m; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

// Pro
function upgrade() { document.getElementById('w').textContent; navigator.clipboard.writeText(W); toast('Wallet copied! Send $5 USDC on Base'); }
function verifyPro() {
  const h = document.getElementById('proHash').value.trim();
  if (h.length >= 10) {
    chrome.storage.local.set({[PRO]: true});
    document.getElementById('proStatus').innerHTML = '<span style=color:var(--green)>✅ Pro unlocked!</span>';
    document.getElementById('badge').textContent = 'Pro';
    document.getElementById('badge').className = 'badge pro';
  }
}
chrome.storage.local.get(PRO).then(r => {
  if (r[PRO]) {
    document.getElementById('badge').textContent = 'Pro';
    document.getElementById('badge').className = 'badge pro';
    document.getElementById('proStatus').innerHTML = '<span style=color:var(--green)>✅ Active</span>';
  }
});
