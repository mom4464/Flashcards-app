(() => {
const ls = localStorage, ar = document.documentElement.dir === 'rtl', T = (en, a) => ar ? a : en;
const days = [['Sun','الأحد'],['Mon','الاثنين'],['Tue','الثلاثاء'],['Wed','الأربعاء'],['Thu','الخميس'],['Fri','الجمعة'],['Sat','السبت']];
const json = (k, d) => { try { return JSON.parse(ls.getItem(k)) || d; } catch (e) { return d; } };
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const bytes = s => Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0));
let status = '', keys = json('push.keys', null), flow = '';
const show = t => { status = t; const e = document.getElementById('nStatus'); if (e) e.textContent = t; };
async function makeKeys() {
  if (keys) return;
  const k = await crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, true, ['sign', 'verify']);
  keys = {publicKey: b64(await crypto.subtle.exportKey('raw', k.publicKey)), privateKey: (await crypto.subtle.exportKey('jwk', k.privateKey)).d};
  ls.setItem('push.keys', JSON.stringify(keys));
}
async function upload(data) {
  const url = 'https://api.github.com/gists/' + ls.getItem('sync.id');
  const headers = {Authorization: 'Bearer ' + ls.getItem('sync.token'), Accept: 'application/vnd.github+json'};
  const call = async o => { const r = await fetch(url, {headers, cache: 'no-store', ...o}); if (!r.ok) throw Error('GitHub ' + r.status); return r.json(); };
  const before = (await call()).history[0].version;
  const after = await call({method: 'PATCH', body: JSON.stringify({files: {'reminder.json': {content: JSON.stringify(data)}}})});
  // Keep card sync from treating this change as new cards from another device
  if (before === ls.getItem('sync.ver')) ls.setItem('sync.ver', after.history[0].version);
}
async function save(on) {
  if (!ls.getItem('sync.id') || !ls.getItem('sync.token')) return show(T('First connect under Online saving.', 'اتصل أولاً من قسم الحفظ عبر الإنترنت.'));
  if (on && !('PushManager' in window)) return show(T('Open the app from the Home Screen icon (iOS 16.4 or later).', 'افتح التطبيق من أيقونة الشاشة الرئيسية (iOS 16.4 أو أحدث).'));
  if (on && await Notification.requestPermission() !== 'granted') return show(T('Notifications are not allowed. Turn them on in iPhone Settings.', 'الإشعارات غير مسموحة. فعّلها من إعدادات الآيفون.'));
  const time = document.getElementById('rt').value, chosen = [...document.querySelectorAll('.rd:checked')].map(c => c.value);
  if (on && (!time || !chosen.length)) return show(T('Choose a time and a day.', 'اختر الوقت واليوم.'));
  const conf = {on, time, days: chosen};
  let sub = null;
  if (on) {
    await makeKeys();
    const pm = (await navigator.serviceWorker.ready).pushManager;
    sub = await pm.getSubscription();
    if (sub && b64(sub.options.applicationServerKey) !== keys.publicKey) { await sub.unsubscribe(); sub = null; }
    sub = sub || await pm.subscribe({userVisibleOnly: true, applicationServerKey: bytes(keys.publicKey)});
  }
  await upload({...conf, sub, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, title: T('Flashcards', 'البطاقات'), body: T('Time to practice!', 'حان وقت المراجعة!')});
  ls.setItem('ui.rem', JSON.stringify(conf));
  show(on ? T('Reminder saved. Finish the one-time setup in Help.', 'حُفظ التذكير. أكمل الإعداد لمرة واحدة من المساعدة.') : T('Reminder turned off.', 'أُوقف التذكير.'));
}
const base = settings;
settings = function () {
  base();
  const r = json('ui.rem', {}), v = document.getElementById('view');
  v.insertAdjacentHTML('beforeend', `<h2>${T('Practice reminder','تذكير المراجعة')}</h2><div class="row"><input type="time" id="rt" value="${r.time||'19:00'}"></div><div class="row">${days.map(d => `<label class="chk"><input type="checkbox" class="rd" style="width:auto" value="${d[0]}" ${!r.days||r.days.includes(d[0])?'checked':''}>${T(d[0],d[1])}</label>`).join('')}</div><div class="row"><button class="btn pri" id="nOn">${T('Save reminder','احفظ التذكير')}</button><button class="btn" id="nOff">${T('Turn off','إيقاف')}</button></div><p class="hint" id="nStatus"></p>`);
  show(status);
  for (const [id, on] of [['nOn', true], ['nOff', false]]) document.getElementById(id).onclick = () => save(on).catch(e => show(e.message));
};
const repo = () => `https://github.com/${location.hostname.split('.')[0]}/${location.pathname.split('/')[1]}`;
const copy = t => navigator.clipboard.writeText(t).then(() => say(T('Copied.','تم النسخ.')), () => say(T('Could not copy.','تعذر النسخ.')));
const baseRender = render;
render = function () {
  baseRender();
  if (S.tab !== 'help') return;
  const a = (u, t) => `<a href="${u}" target="_blank" style="color:var(--ac)">${t}</a>`;
  const add = a(`${repo()}/new/main?filename=.github/workflows/reminder.yml&value=${encodeURIComponent(flow)}`, T('Add the reminder file','أضف ملف التذكير'));
  const secret = a(`${repo()}/settings/secrets/actions/new`, T('Create a secret','أنشئ سراً (secret)'));
  const run = a(`${repo()}/actions`, T('Open Actions','افتح Actions'));
  document.getElementById('help').insertAdjacentHTML('beforeend', `<h2>${T('Notifications (one-time setup)','الإشعارات (إعداد لمرة واحدة)')}</h2><ol><li>${T('Connect Online saving, then in Settings tap <b>Save reminder</b> and allow notifications.','اتصل بالحفظ عبر الإنترنت، ثم من الإعدادات اضغط <b>احفظ التذكير</b> واسمح بالإشعارات.')}</li><li>${add}${T(', then tap <b>Commit changes</b>.','، ثم اضغط <b>Commit changes</b>.')}</li><li><button class="btn" id="cp">${T('Copy setup code','انسخ رمز الإعداد')}</button></li><li>${secret}${T(': name it <b>PUSH_SETUP</b>, paste the code, save.',': سمّه <b>PUSH_SETUP</b> والصق الرمز ثم احفظ.')}</li><li>${run} → <b>Practice reminder</b> → <b>Run workflow</b>${T(' to send a test.',' لإرسال إشعار تجريبي.')}</li></ol><p>${T('Never share the setup code. Notifications can arrive late.','لا تشارك رمز الإعداد. قد تتأخر الإشعارات.')}</p>`);
  document.getElementById('cp').onclick = () => keys ? copy(JSON.stringify({gist: ls.getItem('sync.id'), ...keys})) : say(T('Save a reminder first.','احفظ تذكيراً أولاً.'));
};
fetch('reminder.yml').then(r => r.text()).then(t => { flow = t; if (S.tab === 'help') render(); });
render();
})();
