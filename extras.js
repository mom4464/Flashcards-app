(() => {
const ls = localStorage, lang = ls.getItem('ui.lang') || (navigator.language.startsWith('ar') ? 'ar' : 'en'), ar = lang === 'ar';
const T = (en, a) => ar ? a : en;
const D = {};
`Study|مراجعة
Words|الكلمات
Add|إضافة
Settings|الإعدادات
All languages|كل اللغات
Show front first|اعرض الوجه أولاً
Show back first|اعرض الظهر أولاً
Session complete|انتهت الجلسة
Ready|جاهز
Start session|ابدأ الجلسة
No cards yet. Open|لا توجد بطاقات بعد. افتح
Add / Import|إضافة / استيراد
to add words.|لإضافة كلمات.
✎ Edit|✎ تعديل
⧉ Copy this side|⧉ انسخ هذا الوجه
✗ Not yet|✗ ليس بعد
✓ Got it|✓ عرفتها
Tap card to flip. Swipe right if you remembered, left if not. The speaker button reads the front word aloud.|اضغط على البطاقة لقلبها. اسحب يميناً إذا تذكرتها ويساراً إذا لم تتذكرها. زر السماعة ينطق الكلمة الأمامية.
Voice: best available|الصوت: أفضل المتاح
Voice: device default|الصوت: افتراضي الجهاز
Voice: from language name|الصوت: حسب اسم اللغة
▶ Test|▶ تجربة
Auto-speak|نطق تلقائي
Speed: Slow|السرعة: بطيئة
Speed: Normal|السرعة: عادية
Speed: Fast|السرعة: سريعة
French|الفرنسية
Spanish|الإسبانية
German|الألمانية
Italian|الإيطالية
Portuguese|البرتغالية
Dutch|الهولندية
Swedish|السويدية
Polish|البولندية
Turkish|التركية
Greek|اليونانية
Russian|الروسية
Arabic|العربية
Hindi|الهندية
Japanese|اليابانية
Korean|الكورية
Chinese|الصينية
English|الإنجليزية
Edit card|تعديل البطاقة
Front|الوجه
Back|الظهر
Language|اللغة
Right ✓|صحيح ✓
Wrong ✗|خطأ ✗
Last answer|آخر إجابة
None|لا شيء
Right|صحيح
Wrong|خطأ
Reset scores to 0|صفّر النتائج
Delete|حذف
Cancel|إلغاء
Save|حفظ
Delete card|حذف البطاقة
Delete this card?|حذف هذه البطاقة؟
and its scores will be removed. This cannot be undone.|ستُحذف مع نتائجها. لا يمكن التراجع.
Enter both the front and the back.|أدخل الوجه والظهر.
Card saved.|حُفظت البطاقة.
Card deleted.|حُذفت البطاقة.
Card added.|أضيفت البطاقة.
That card already exists.|هذه البطاقة موجودة.
Reset scores|تصفير النتائج
Delete all lists|حذف كل القوائم
Search words or translations|ابحث عن كلمة أو ترجمة
Search cards|بحث في البطاقات
No cards match your search.|لا توجد نتائج.
No cards in this list.|لا توجد بطاقات في هذه القائمة.
Edit|تعديل
Pronounce|نطق
Show first|اعرض أولاً
Voice|الصوت
Speech speed|سرعة النطق
Voice language|لغة الصوت
Theme|المظهر
Appearance|المظهر
System|النظام
Light|فاتح
Dark|داكن
System follows your device's light or dark setting.|خيار النظام يتبع إعداد جهازك.
Speech|النطق
Display|العرض
⛶ Toggle full screen|⛶ ملء الشاشة
On iPhone or iPad, full screen works once the page is added to the Home Screen (Share, then Add to Home Screen).|على آيفون يعمل ملء الشاشة بعد إضافة الصفحة إلى الشاشة الرئيسية.
Add a card|إضافة بطاقة
Language (e.g. Spanish)|اللغة (مثال: Spanish)
Word or sentence|كلمة أو جملة
Translation|الترجمة
Add card|أضف البطاقة
Add a list|إضافة قائمة
One per line: word = translation|سطر لكل كلمة: الكلمة = الترجمة
Add list|أضف القائمة
Import JSON|استيراد JSON
Choose a file and it imports right away. Or paste JSON below and tap the button.|اختر ملفاً ليُستورد مباشرة، أو الصق JSON ثم اضغط الزر.
Import pasted JSON|استورد النص الملصق
Export JSON|تصدير JSON
Download .json|تنزيل الملف
Refresh|تحديث
Copy|نسخ
Copied.|تم النسخ.
Saved.|تم الحفظ.
Download cancelled.|أُلغي التنزيل.
Download failed. Use Copy instead.|فشل التنزيل. استخدم النسخ.
Enter both the word and its translation.|أدخل الكلمة وترجمتها.
Could not read that file.|تعذرت قراءة الملف.
Nothing to import yet. Choose a file above, or paste JSON here first.|لا يوجد ما يُستورد. اختر ملفاً أو الصق JSON أولاً.
No new cards found. They are already in your list.|لا توجد بطاقات جديدة.
Online saving|الحفظ عبر الإنترنت
Save to cloud|احفظ في السحابة
Load from cloud|استرجع من السحابة
Disconnect|قطع الاتصال
Paste a GitHub token with only the gist permission.|الصق رمز GitHub بصلاحية gist فقط.
Token|الرمز
Connect|اتصال
Connecting…|جارٍ الاتصال…
Load|استرجاع
Replace the online copy with the cards on this device?|استبدال النسخة السحابية ببطاقات هذا الجهاز؟
Replace the cards on this device with the online copy?|استبدال بطاقات هذا الجهاز بالنسخة السحابية؟
Token is wrong or expired.|الرمز خاطئ أو منتهي.
Offline. Will retry when online.|لا يوجد اتصال. ستُعاد المحاولة لاحقاً.
Loaded from cloud.|تم الاسترجاع من السحابة.
Connected. Your cards are saved online.|تم الاتصال وحُفظت بطاقاتك.
Found saved cards online. Tap "Load from cloud" to use them.|وُجدت بطاقات محفوظة. اضغط «استرجع من السحابة».
Cloud and this device both changed. Tap "Load from cloud" or "Save to cloud" to pick which to keep.|تغيرت السحابة وهذا الجهاز معاً. اختر «استرجع» أو «احفظ» لتحديد ما يبقى.`
.split('\n').forEach(l => { const [k, v] = l.split('|'); D[k] = v; });
const R = [
  [/^(\d+) left$/, 'المتبقي: $1'], [/^Right (\d+) · Wrong (\d+)$/, 'صحيح $1 · خطأ $2'],
  [/^(\d+) remembered, (\d+) missed\.$/, 'تذكرت $1 وفاتك $2.'], [/^(\d+) cards\. Missed words come first\.$/, 'البطاقات: $1. الأخطاء أولاً.'],
  [/^(\d+) cards?( found)?\. Tap a card to edit it\.$/, 'البطاقات: $1. اضغط على بطاقة لتعديلها.'],
  [/^Delete (.+) list$/, 'حذف قائمة $1'], [/^(\d+) cards added\.$/, 'أضيف $1 من البطاقات.'],
  [/^(\d+) cards imported.*$/, 'استُورد $1 من البطاقات.'], [/^Copied: (.*)$/, 'تم نسخ: $1'],
  [/^Saved online (.*)$/, 'حُفظ في السحابة $1'],
  [/^Reset the right\/wrong scores of (\d+) cards.*$/, 'تصفير نتائج $1 من البطاقات؟ ستبقى الكلمات.'],
  [/^Delete (.+) \((\d+) cards\) and their scores\?.*$/, 'حذف $2 من البطاقات ونتائجها؟ لا يمكن التراجع. خذ نسخة احتياطية أولاً.']
];
const tr = s => { const k = s.trim(); if (!k) return s; let v = Object.hasOwn(D, k) ? D[k] : null;
  if (v === null) for (const [re, to] of R) if (re.test(k)) { v = k.replace(re, to); break; }
  return v === null ? s : s.replace(k, () => v); };
const SKIP = '.word,.tag,.t,datalist,.box p b,#deck option:not([value=""]),textarea,script,style,#help,[data-l]';
function walk(n) {
  if (n.nodeType === 3) { if (!n.parentElement.closest(SKIP)) { const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; } return; }
  if (n.nodeType !== 1) return;
  for (const a of ['placeholder', 'aria-label']) if (n.hasAttribute(a)) { const v = tr(n.getAttribute(a)); if (v !== n.getAttribute(a)) n.setAttribute(a, v); }
  n.childNodes.forEach(walk);
}
if (ar) {
  document.documentElement.lang = 'ar'; document.documentElement.dir = 'rtl';
  document.head.insertAdjacentHTML('beforeend', '<style>.hint{text-align:right!important}.tag{left:auto;right:18px}.spk{right:auto;left:10px}.acts{direction:ltr}.word,#ex,#ij,#sTok{unicode-bidi:plaintext}#ex,#ij{direction:ltr}</style>');
  new MutationObserver(m => m.forEach(x => x.type === 'childList' ? x.addedNodes.forEach(walk) : walk(x.target)))
    .observe(document.body, {subtree: true, childList: true, characterData: true});
}

const days = [['SU','Sun','الأحد'],['MO','Mon','الاثنين'],['TU','Tue','الثلاثاء'],['WE','Wed','الأربعاء'],['TH','Thu','الخميس'],['FR','Fri','الجمعة'],['SA','Sat','السبت']];
const rem = () => { try { return JSON.parse(ls.getItem('ui.rem')) || {}; } catch (e) { return {}; } };
function calendar() {
  const time = document.getElementById('rt').value, on = [...document.querySelectorAll('.rd:checked')].map(c => c.value);
  if (!time || !on.length) return say(T('Choose a time and at least one day.', 'اختر الوقت ويوماً واحداً على الأقل.'));
  ls.setItem('ui.rem', JSON.stringify({time, on}));
  const d = new Date(); d.setHours(...time.split(':').map(Number), 0, 0);
  while (d <= new Date() || !on.includes(days[d.getDay()][0])) d.setDate(d.getDate() + 1);
  const p = n => String(n).padStart(2, '0');
  const at = `${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
  const title = T('Practice your flashcards', 'حان وقت مراجعة البطاقات');
  const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Flashcards//EN','BEGIN:VEVENT','UID:flashcards-practice','DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g,''),
    'DTSTART:' + at, 'DURATION:PT10M', 'RRULE:FREQ=WEEKLY;BYDAY=' + on.join(), 'SUMMARY:' + title, 'URL:' + location.href.split('#')[0],
    'BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY','DESCRIPTION:' + title,'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics); a.download = 'practice.ics';
  document.body.appendChild(a); a.click(); a.remove();
}
const baseSettings = settings;
settings = function () {
  baseSettings();
  const r = rem(), v = document.getElementById('view');
  v.insertAdjacentHTML('afterbegin', `<h2 style="margin-top:6px">اللغة / Language</h2><div class="seg"><button class="${ar?'on':''}" data-l="ar">العربية</button><button class="${ar?'':'on'}" data-l="en">English</button></div>`);
  v.insertAdjacentHTML('beforeend', `<h2>${T('Practice reminder','تذكير المراجعة')}</h2><div class="row"><input type="time" id="rt" value="${r.time||'19:00'}"></div><div class="row">${days.map(d => `<label class="chk"><input type="checkbox" class="rd" style="width:auto" value="${d[0]}" ${(r.on||days.map(x=>x[0])).includes(d[0])?'checked':''}>${T(d[1],d[2])}</label>`).join('')}</div><div class="row"><button class="btn pri" id="rc">${T('Add to Calendar','أضف إلى التقويم')}</button></div>`);
  v.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { ls.setItem('ui.lang', b.dataset.l); location.reload(); });
  document.getElementById('rc').onclick = calendar;
};

const tokenUrl = 'https://github.com/settings/tokens/new?scopes=gist&description=Flashcards';
const list = a => `<ol>${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const link = t => `<a href="${tokenUrl}" target="_blank" style="color:var(--ac)">${t}</a>`;
const help = () => ar ? `<h2>الحفظ عبر الإنترنت</h2>${list([`${link('افتح صفحة إنشاء الرمز')} وسجّل الدخول إلى GitHub.`,'اختر مدة الصلاحية، وتأكد أن <b>gist</b> وحدها محددة.','اضغط <b>Generate token</b> وانسخ الرمز فوراً، فلن يظهر مرة أخرى.','في التطبيق: الإعدادات ← الحفظ عبر الإنترنت، الصق الرمز ثم <b>اتصال</b>.','على جهاز جديد اضغط <b>استرجع من السحابة</b>.'])}<p>لا تشارك الرمز مع أحد. إذا انتهت صلاحيته فاقطع الاتصال وأنشئ رمزاً جديداً.</p><h2>التذكير</h2><p>من الإعدادات اختر الوقت والأيام ثم «أضف إلى التقويم» ووافق على الإضافة. لتغييره احذف الحدث القديم من التقويم ثم أضفه من جديد. إن لم يفتح التقويم، أنشئ تذكيراً متكرراً في تطبيق التذكيرات.</p>`
: `<h2>Saving online</h2>${list([`${link('Open the token page')} and sign in to GitHub.`,'Pick an expiry and check that only <b>gist</b> is ticked.','Tap <b>Generate token</b> and copy it right away. It is shown only once.','In the app: Settings → Online saving, paste it and tap <b>Connect</b>.','On a new device, tap <b>Load from cloud</b>.'])}<p>Never share the token. If it expires, disconnect and create a new one.</p><h2>Reminders</h2><p>In Settings choose a time and days, tap Add to Calendar and accept. To change it, delete the old event in Calendar first. If Calendar does not open, make a repeating reminder in the Reminders app.</p>`;
const baseNav = nav;
nav = function () { baseNav(); document.getElementById('nav').insertAdjacentHTML('beforeend', `<button class="${S.tab==='help'?'on':''}" onclick="go('help')">${T('Help','مساعدة')}</button>`); };
const baseRender = render;
render = function () { if (S.tab !== 'help') return baseRender(); nav(); document.getElementById('view').innerHTML = `<div id="help">${help()}</div>`; };
render();
if (ar) walk(document.body);
})();
