(() => {
  const API = 'https://api.github.com', FILE = 'flashcards.json';
  const get = k => localStorage.getItem('sync.' + k) || '';
  const put = (k, v) => localStorage.setItem('sync.' + k, v);
  let status = '', timer, busy = Promise.resolve();

  async function api(path, method = 'GET', body) {
    const r = await fetch(API + path, {method, cache: 'no-store',
      headers: {Authorization: 'Bearer ' + get('token'), Accept: 'application/vnd.github+json'},
      body: body && JSON.stringify(body)});
    if (!r.ok) throw Error(r.status === 401 ? 'Token is wrong or expired.' : 'GitHub error ' + r.status);
    return r.json();
  }
  const show = t => { status = t; const e = document.getElementById('syncStatus'); if (e) e.textContent = t; };
  // One cloud action at a time, so saves never overtake each other
  const run = fn => busy = busy.then(fn).catch(e => show(navigator.onLine ? e.message : 'Offline. Will retry when online.'));
  const version = g => g.history[0].version;
  const linked = () => get('token') && get('id') && get('ready');
  const conflict = () => show('Cloud and this device both changed. Tap "Load from cloud" or "Save to cloud" to pick which to keep.');

  async function push(force) {
    if (!force && version(await api('/gists/' + get('id'))) !== get('ver')) return conflict();
    const sent = localStorage.getItem(KEY);
    const g = await api('/gists/' + get('id'), 'PATCH', {files: {[FILE]: {content: sent}}});
    put('ver', version(g)); put('ready', '1');
    if (localStorage.getItem(KEY) === sent) put('dirty', '');
    show('Saved online ' + new Date().toLocaleTimeString());
  }
  async function pull() {
    const g = await api('/gists/' + get('id'));
    const f = g.files[FILE];
    const text = f.truncated ? await (await fetch(f.raw_url)).text() : f.content;
    if (!Array.isArray(JSON.parse(text).cards)) throw Error('Cloud file is not a flashcards save.');
    localStorage.setItem('flashcards.before-load', localStorage.getItem(KEY) || '');
    set.call(localStorage, KEY, text);
    put('ver', version(g)); put('ready', '1'); put('dirty', '');
    load(); applyTheme(); build(); render();
    show('Loaded from cloud.');
  }
  async function connect(token) {
    put('token', token); put('id', ''); put('ready', ''); put('dirty', '');
    let found;
    for (let p = 1; !found; p++) {
      const list = await api('/gists?per_page=100&page=' + p);
      found = list.find(g => g.files[FILE]);
      if (list.length < 100) break;
    }
    if (found) {
      put('id', found.id); render();
      return show('Found saved cards online. Tap "Load from cloud" to use them.');
    }
    const g = await api('/gists', 'POST', {public: false, description: 'Flashcards sync',
      files: {[FILE]: {content: localStorage.getItem(KEY)}}});
    put('id', g.id); put('ver', version(g)); put('ready', '1'); render();
    show('Connected. Your cards are saved online.');
  }

  const set = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) {
    const changed = this === localStorage && k === KEY && this.getItem(k) !== String(v);
    set.call(this, k, v);
    if (changed && linked()) {
      put('dirty', '1'); clearTimeout(timer);
      timer = setTimeout(() => run(() => push()), 3000);
    }
  };

  async function check() {
    if (!linked()) return;
    if (get('dirty')) return push();
    if (version(await api('/gists/' + get('id'))) !== get('ver')) await pull();
  }
  addEventListener('online', () => run(check));
  document.addEventListener('visibilitychange', () => run(document.hidden ? async () => { if (linked() && get('dirty')) await push(); } : check));

  const base = settings;
  settings = function () {
    base();
    document.getElementById('view').insertAdjacentHTML('beforeend', `<h2>Online saving</h2>` + (get('id')
      ? `<div class="row"><button class="btn" id="sUp">Save to cloud</button><button class="btn" id="sDown">Load from cloud</button><button class="btn" id="sOff">Disconnect</button></div>`
      : `<p class="hint" style="text-align:left">Paste a GitHub token with only the gist permission.</p><div class="row"><input type="password" id="sTok" placeholder="Token" aria-label="GitHub token"><button class="btn" id="sOn">Connect</button></div>`)
      + `<p class="hint" style="text-align:left" id="syncStatus"></p>`);
    show(status);
    const on = (id, fn) => { const e = document.getElementById(id); if (e) e.onclick = fn; };
    on('sOn', () => { const t = document.getElementById('sTok').value.trim(); if (t) { show('Connecting…'); run(() => connect(t)); } });
    on('sUp', () => ask('Replace the online copy with the cards on this device?', 'Save', () => run(() => push(true))));
    on('sDown', () => ask('Replace the cards on this device with the online copy?', 'Load', () => run(pull)));
    on('sOff', () => { ['token', 'id', 'ver', 'ready', 'dirty'].forEach(k => put(k, '')); status = ''; render(); });
  };

  // Makes the Export download button work outside Claude, through the iOS share sheet
  window.claude = window.claude || {use: async () => ({save: async ({filename, data}) => {
    const file = new File([data], filename, {type: 'application/json'});
    try { await navigator.share({files: [file]}); }
    catch (e) { throw e.name === 'AbortError' ? {code: 'declined'} : e; }
  }})};

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
  render(); run(check);
})();
