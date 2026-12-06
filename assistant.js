/* Teryaq assistant (مساعد ترياق).
   Plain JavaScript. Loaded by app.js on every page (and directly on reset.html).
   The customer sees one round floating button; tapping it opens the chat panel.
   How it works:
   1. The text is read by fixed rules on the phone (symptom words, medicine names, danger words).
   2. Only if the rules cannot read it, and the customer is signed in, the text goes to the
      Supabase function "ai-assist", which only SORTS the text into a fixed list of categories.
      The AI never writes the answer and never picks a medicine outside the list.
   3. The answer is built here from the real data (stock, prices, pharmacies).
   4. Every reply ends with the same doctor line. It is added by one function (finish) that every
      path goes through, so no reply can skip it.
   No API key lives in this file. */
(function(){
'use strict';
if (window.TeryaqAI) return;

/* esc() comes from app.js. This fallback keeps the button working on pages that do not load app.js. */
var esc = (typeof window.esc === 'function') ? window.esc : function(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };

var DOCTOR = ['⚕️ ده معلومات عامة مش تشخيص ومش علاج. لازم ترجع لدكتور قبل ما تاخد أي دوا، والدكتور هو اللي يحدد الدوا والجرعة.',
              '⚕️ This is general information, not a diagnosis or treatment. Always see a doctor before taking any medicine. The doctor decides the medicine and the dose.'];
var TXT = {
  title:['اسأل مساعد ترياق','Ask the Teryaq assistant'],
  sub:['اكتب بالعامية اللي عندك، ونقولك المتوفر وأقرب صيدلية وسعره.','Type what you need in your own words and we show what is in stock, the nearest pharmacy and the price.'],
  ph:['اكتب بالعامية…','Type in your own words…'], go:['اسأل','Ask'], wait:['بنشوف…','Checking…'],
  priv:['لو الكلام مش واضح، النص بس (من غير اسمك) بيتبعت لخدمة ذكاء اصطناعي علشان تفهمه.','If the text is unclear, only the text (not your name) is sent to an AI service to read it.'],
  you:['إنت','You'], bot:['ترياق','Teryaq'],
  unknown:['مفهمتش قصدك. اكتب اسم الدوا أو العرض اللي عندك بالعامية.','I did not understand. Type a medicine name, or the problem you have in your own words.'],
  emerg:['الأعراض دي ممكن تكون طارئة. اتصل بالإسعاف على 123 أو روح أقرب طوارئ دلوقتي، ومتستناش.','These symptoms can be an emergency. Call an ambulance on 123 or go to the nearest emergency room now.'],
  preg:['في الحمل والرضاعة مش بنقترح أي دوا. الدكتور هو اللي يحدد الآمن ليكي.','During pregnancy or breastfeeding we do not suggest any medicine. Your doctor decides what is safe.'],
  abx:['المضاد الحيوي بيحدده الدكتور بعد الكشف، ومش بنقترحه من الأعراض. لو معاك روشتة، اكتب اسم الدوا ونقولك المتوفر.','An antibiotic is chosen by a doctor after an exam, so we do not suggest one from symptoms. If you have a prescription, type the medicine name and we show what is in stock.'],
  chronic:['أدوية الأمراض المزمنة (سكر، ضغط، كوليسترول، غدة) بيحددها الدكتور. اكتب اسم الدوا اللي كتبهولك ونقولك المتوفر.','Medicines for long-term conditions are chosen by a doctor. Type the medicine name your doctor wrote and we show what is in stock.'],
  nocat:['مفيش دوا لده في البيانات اللي عندنا. اسأل الصيدلي أو الدكتور.','We have nothing for this in our data. Ask a pharmacist or a doctor.'],
  kid:['للأطفال ظهرنالك الأشكال المناسبة (شراب، نقط، لبوس) بس. الجرعة بيحددها الدكتور حسب السن والوزن.','For children we only show suitable forms (syrup, drops, suppositories). The dose depends on age and weight, so a doctor decides it.'],
  intro:['المتاح عندنا بخصوص {x}:','Available with us for {x}:'],
  match:['ده اللي لقيناه بالاسم ده:','Here is what we found for that name:'],
  none_av:['الأدوية دي موجودة في الكتالوج بس مش متوفرة دلوقتي في أي صيدلية.','These medicines are in the catalogue but not in stock at any pharmacy right now.'],
  out:['مش متوفر دلوقتي في أي صيدلية','Not in stock at any pharmacy right now'],
  cheap:['الأرخص','Cheapest'], near:['الأقرب','Nearest'], details:['التفاصيل وكل الصيدليات','Details and all pharmacies'],
  alts:['بدائل متاحة بنفس المادة والتركيز والشكل:','In-stock alternatives with the same ingredient, strength and form:'],
  diffq:['فيه كمان تركيز أو شكل تاني من نفس المادة. اسأل الصيدلي قبل ما تغيّر.','The same ingredient also exists in another strength or form. Ask a pharmacist before switching.'],
  rxn:['غالبًا بتتصرف بروشتة.','Usually needs a prescription.'],
  loc:['حدد موقعي علشان نعرض الأقرب','Use my location to show the nearest'],
  oneshot:['استنى ثواني قبل السؤال الجاي.','Wait a few seconds before the next question.'],
  close:['إغلاق','Close'],
  hello:['أهلًا بيك. اكتب اللي عندك بالعامية، وأنا أقولك الدوا المتوفر وأقرب صيدلية وسعره.','Welcome. Write what you need in your own words and I will show what is in stock, the nearest pharmacy and the price.'],
  nodata:['المساعد بيشتغل مع بيانات الأدوية على صفحة البحث. افتح صفحة البحث واسأل من هناك.','The assistant works with the medicine data on the search page. Open the search page and ask from there.'],
  gosearch:['افتح صفحة البحث','Open the search page']
};
var LANGI = function(){ return (typeof LANG !== 'undefined' && LANG === 'en') ? 1 : 0; };
function T(k, v){ var a = TXT[k], s = a ? a[LANGI()] : k; if (v) for (var x in v) s = s.split('{' + x + '}').join(v[x]); return s; }

/* ---- fixed knowledge (no dose, no diagnosis) ---- */
var CATS = {
  pain:     {label:['الصداع والألم والسخونية','headache, pain and fever'], ing:['paracetamol','ibuprofen'],
             kw:['صداع','صدع','وجع راس','وجع دماغ','الم راس','سخونيه','سخونه','سخن','حراره','حمي','ارتفاع حراره','وجع سنان','وجع سنه','الم اسنان','انفلونزا','دور برد','وجع جسم','وجع في جسمي','headache','fever','pain','toothache','flu']},
  muscle:   {label:['وجع العضلات والمفاصل','muscle and joint pain'], ing:['ibuprofen','diclofenac'],
             kw:['عضلات','عضله','مفاصل','مفصل','ضهر','ظهر','رقبه','كتف','ركبه','التواء','شد عضلي','روماتيزم','خشونه','muscle','joint','back pain','sprain']},
  allergy:  {label:['الحساسية والرشح','allergy and runny nose'], ing:['cetirizine','loratadine','fexofenadine'],
             kw:['حساسيه','حساسية','عطس','عطاس','رشح','انف سايل','هرش','حكه','جيوب','allergy','sneez','itch','runny']},
  heartburn:{label:['الحموضة وحرقان المعدة','heartburn and acid'], ing:['pantoprazole','esomeprazole'],
             kw:['حموضه','حرقان','حرقه','ارتجاع','معدتي','حرقان معده','heartburn','acid','reflux']},
  diarrhea: {label:['الإسهال','diarrhea'], ing:['nifuroxazide'],
             kw:['اسهال','بطني بتجري','دخول الحمام كتير','diarrhea','diarrhoea']}
};
var DESC = {
  paracetamol:['خافض للحرارة ومسكن للألم','Lowers fever and relieves pain'],
  ibuprofen:['مسكن ومضاد للالتهاب وخافض للحرارة. مش مناسب لناس كتير (معدة، كلى، ربو، ضغط، حمل).','Pain relief, anti-inflammatory, lowers fever. Not suitable for many people (stomach, kidney, asthma, blood pressure, pregnancy).'],
  diclofenac:['مسكن ومضاد للالتهاب لوجع العضلات والمفاصل. مش مناسب لناس كتير (معدة، كلى، قلب، حمل).','Pain relief and anti-inflammatory for muscles and joints. Not suitable for many people (stomach, kidney, heart, pregnancy).'],
  cetirizine:['مضاد للحساسية. ممكن يسبب نعاس.','Antihistamine. May cause drowsiness.'],
  loratadine:['مضاد للحساسية','Antihistamine'],
  fexofenadine:['مضاد للحساسية','Antihistamine'],
  pantoprazole:['بيقلل حموضة المعدة. الأفضل يتاخد بتوجيه دكتور.','Lowers stomach acid. Best taken as directed by a doctor.'],
  esomeprazole:['بيقلل حموضة المعدة. الأفضل يتاخد بتوجيه دكتور.','Lowers stomach acid. Best taken as directed by a doctor.'],
  nifuroxazide:['بيستخدم في الإسهال. لو الإسهال شديد أو معاه دم أو جفاف، روح لدكتور.','Used for diarrhea. If it is severe, bloody, or you feel dehydrated, see a doctor.']
};
var RX_ING = {amoxclav:1, amoxicillin:1, atorvastatin:1, bisoprolol:1, metformin:1, levothyroxine:1};
var SYM_ALLOWED = {};  /* only these may ever be suggested from a symptom */
Object.keys(CATS).forEach(function(c){ CATS[c].ing.forEach(function(i){ SYM_ALLOWED[i] = 1; }); });

var DANGER = ['الم في الصدر','وجع في الصدر','وجع صدر','الم صدر','ضيق نفس','ضيق تنفس','مش قادر اتنفس','صعوبه في التنفس','اغماء','اغمي عليه','اغمي عليها','فقدان الوعي','نزيف','بيرجع دم','دم في','تشنج','جلطه','سكته','شلل','تورم الوش','تورم الحلق','تورم اللسان','تسمم','ابتلع','بلع علبه','بلع حبوب كتير','سم ','انتحار','chest pain','cannot breathe','fainting','bleeding','seizure','stroke','poison','overdose'];
var PREG = ['حامل','حمل','رضاعه','برضع','مرضع','pregnan','breastfeed'];
var KID = ['طفل','طفله','اطفال','رضيع','رضيعه','عيل','ابني','بنتي','ابنتي','بيبي','ولدي','baby','child','kid','toddler'];
var CHRONIC = ['سكر','السكر','ضغط','كوليسترول','غده','الغده','قلب','diabetes','blood pressure','cholesterol','thyroid'];
var ABX = ['مضاد حيوي','مضادات حيويه','التهاب حلق','التهاب لوز','عدوي','antibiotic'];
var STOP = ['عندي','عايز','عاوز','عايزه','محتاج','محتاجه','دوا','دواء','ادويه','علاج','لو','سمحت','من','فضلك','في','فيه','عند','انا','اي','ايه','ممكن','اشتري','ادور','دور','على','علي','ل','لل','للـ','بتاع','بتاعت','ده','دي','هل','ازاي','اخد','اكل','ياريت','لازم','موجود','متوفر','عندكم'];

/* ---- text helpers ---- */
function hasKw(text, kw){
  kw = norm(kw); if (!kw) return false;
  if (kw.indexOf(' ') > -1 || /[a-z]/.test(kw)) return (' ' + text).indexOf(' ' + kw) > -1;
  var tk = text.split(' '), i, j, v;
  for (i = 0; i < tk.length; i++){
    v = [tk[i], tk[i].replace(/^ال/, ''), tk[i].replace(/^[وبلف]/, ''), tk[i].replace(/^(وال|بال|لل|فال|كال)/, '')];
    for (j = 0; j < v.length; j++) if (v[j] === kw || (kw.length >= 3 && v[j].indexOf(kw) === 0)) return true;
  }
  return false;
}
function anyKw(text, list){ for (var i = 0; i < list.length; i++) if (hasKw(text, list[i])) return true; return false; }
function catOf(text){
  var best = null, bn = 0;
  Object.keys(CATS).forEach(function(c){ var n = 0; CATS[c].kw.forEach(function(k){ if (hasKw(text, k)) n++; }); if (n > bn){ bn = n; best = c; } });
  return best;
}

/* ---- stock helpers (use the site's own functions, so numbers match the rest of the page) ---- */
function curCity(){ var c = el('city'); return c ? c.value : ''; }
function adultForm(m){ return m.form !== 'syrup' && m.form !== 'drops' && m.form !== 'supp' && m.form !== 'inj'; }
function kidForm(m){ return m.form === 'syrup' || m.form === 'drops' || m.form === 'supp'; }
function inStock(m, city){ return availCount(m.id, city) > 0; }
function bestPh(mid, city){
  var c = phList(city).filter(function(p){ var s = stockOf(p.id, mid); return (s === 'in' || s === 'low') && priceAt(p.id, mid) !== null; });
  if (!c.length) return null;
  var byDist = !!USERLOC && c.some(function(p){ return phDist(p) !== null; });
  c.sort(function(a, b){
    if (byDist){ var da = phDist(a), db = phDist(b); if (da !== db) return (da === null ? 1e9 : da) - (db === null ? 1e9 : db); }
    return priceAt(a.id, mid) - priceAt(b.id, mid);
  });
  return {p:c[0], byDist:byDist};
}
function medCard(m, city){
  var n = availCount(m.id, city), mp = minPrice(m.id, city), b = n ? bestPh(m.id, city) : null;
  var h = '<div class="ai-med"><div class="ai-mh"><b>' + nm(m) + '</b><span>' + fs(m) + ' · ' + formName(m) + '</span></div>' +
    '<div class="ai-mr">' + (n ? '<span class="pill in">' + availN(n) + '</span>' : '<span class="pill out">' + T('out') + '</span>') +
    (mp !== null ? ' <b>' + num(mp) + ' ' + t('egp') + '</b>' : '') + (RX_ING[m.ing] ? ' <span class="ai-rx">' + T('rxn') + '</span>' : '') + '</div>';
  if (b){
    var km = phDist(b.p);
    h += '<div class="ai-mp">' + (b.byDist ? T('near') : T('cheap')) + ': <b>' + nm(b.p) + '</b> · ' + nm(b.p, 'area') + (km !== null ? ' · ' + kmText(km) : '') + ' · ' + num(priceAt(b.p.id, m.id)) + ' ' + t('egp') + '</div>';
  }
  return h + '<div class="ai-ma"><button type="button" class="btn small ghost" data-id="' + esc(m.id) + '">' + T('details') + '</button></div></div>';
}
function altBlock(m, city){
  var sub = substitutes(m, city), ex = sub.exact.filter(function(x){ return inStock(x, city); }).slice(0, 3), h = '';
  if (ex.length) h += '<p class="ai-sub">' + T('alts') + '</p>' + ex.map(function(x){ return medCard(x, city); }).join('');
  if (sub.diff.length) h += '<p class="ai-sub muted">' + T('diffq') + '</p>';
  return h;
}
function locBtn(){ return USERLOC ? '' : '<p><button type="button" class="btn small ghost" data-ai-loc="1">' + T('loc') + '</button></p>'; }

/* ---- answers. Every one returns {html, text}; finish() adds the doctor line. ---- */
function say(msg){ return '<p>' + esc(msg) + '</p>'; }
function pickForCat(cat, kid, city){
  var groups = [];
  CATS[cat].ing.forEach(function(ing){
    var ms = MEDS.filter(function(m){ return m.ing === ing && (kid ? kidForm(m) : adultForm(m)) && inStock(m, city); });
    ms.sort(function(a, b){ var pa = minPrice(a.id, city), pb = minPrice(b.id, city); return (pa === null ? 1e9 : pa) - (pb === null ? 1e9 : pb); });
    if (ms.length) groups.push({ing:ing, meds:ms.slice(0, 2)});
  });
  return groups;
}
function answerCat(cat, kid, city){
  var h = say(T('intro', {x: CATS[cat].label[LANGI()]}));
  if (kid) h += '<p class="ai-warn">' + esc(T('kid')) + '</p>';
  var groups = pickForCat(cat, kid, city);
  if (!groups.length) return h + say(T('none_av'));
  groups.forEach(function(g){
    var ing = ING[g.ing] || {en:g.ing, ar:g.ing};
    h += '<div class="ai-grp"><h4>' + nm(ing) + '</h4><p class="muted small">' + esc((DESC[g.ing] || ['',''])[LANGI()]) + '</p>' + g.meds.map(function(m){ return medCard(m, city); }).join('') + '</div>';
  });
  return h + locBtn();
}
function nameHits(text){
  var tk = text.split(' ').filter(function(w){ return w && STOP.indexOf(w) < 0 && STOP.indexOf(w.replace(/^ال/, '')) < 0; });
  var q = tk.join(' '), out = [], seen = {};
  function add(list){ list.forEach(function(m){ if (!seen[m.id] && out.length < 6){ seen[m.id] = 1; out.push(m); } }); }
  if (q) add(search(q));
  if (!out.length) tk.forEach(function(w){ if (w.length >= 3 && out.length < 3) add(search(w).slice(0, 4)); });
  return out;
}
function answerNames(hits, kid, city, text){
  var h = say(T('match')), list = hits.slice(0, 3);
  var q = norm(String(text || '')).split(' ').filter(function(w){ return w && STOP.indexOf(w) < 0; }).join(' ');
  var exact = q ? hits.filter(function(m){ return norm(m.en + ' ' + m.ar).indexOf(q) > -1; }) : [];
  if (exact.length) list = exact.slice(0, 3);
  if (kid) h += '<p class="ai-warn">' + esc(T('kid')) + '</p>';
  list.forEach(function(m){ h += medCard(m, city); });
  var first = list.filter(function(m){ return !inStock(m, city); })[0];
  if (first) h += altBlock(first, city);
  return h + locBtn();
}
function answerCategory(cat, kid, city){
  if (cat === 'emergency') return {html:'<p class="ai-danger">' + esc(T('emerg')) + '</p>', stop:1};
  if (cat === 'pregnancy') return {html:say(T('preg')), stop:1};
  if (cat === 'antibiotic') return {html:say(T('abx')), stop:1};
  if (cat === 'chronic') return {html:say(T('chronic')), stop:1};
  if (CATS[cat]) return {html:answerCat(cat, kid, city)};
  return null;
}

/* ---- main flow ---- */
var busy = false, lastQ = '', lastAt = 0, LAST_AI = 0;
function finish(html){
  return html + '<p class="ai-doc">' + esc(DOCTOR[LANGI()]) + '</p>';   /* the one place the doctor line is added */
}
function localRead(text){
  var kid = anyKw(text, KID), city = curCity(), r;
  if (anyKw(text, DANGER)) return answerCategory('emergency', kid, city);
  if (anyKw(text, PREG)) return answerCategory('pregnancy', kid, city);
  var hits = nameHits(text);
  var hitsOk = hits.length && !catOf(text);
  if (hitsOk) return {html:answerNames(hits, kid, city, text)};
  var cat = catOf(text);
  if (cat) return answerCategory(cat, kid, city);
  if (anyKw(text, ABX)) return answerCategory('antibiotic', kid, city);
  if (anyKw(text, CHRONIC)) return answerCategory('chronic', kid, city);
  if (hits.length) return {html:answerNames(hits, kid, city, text)};
  return null;
}
function aiRead(raw, text){
  var u = (typeof user === 'function') ? user() : null, s = (typeof sess === 'function') ? sess() : null;
  if (!u || !s || window.AI_ASSIST === false || Date.now() - LAST_AI < 6000) return Promise.resolve(null);
  LAST_AI = Date.now();
  return edgeCall('ai-assist', {text: raw.slice(0, 160)}).then(function(j){
    var kid = !!(j && j.child) || anyKw(text, KID), city = curCity();
    var cat = j && typeof j.category === 'string' ? j.category : 'none';
    if (cat === 'emergency' || cat === 'pregnancy' || cat === 'antibiotic' || cat === 'chronic' || CATS[cat]) return answerCategory(cat, kid, city);
    var names = (j && j.medicines instanceof Array) ? j.medicines.slice(0, 3) : [], hits = [], seen = {};
    names.forEach(function(n){ search(String(n).slice(0, 60)).slice(0, 2).forEach(function(m){ if (!seen[m.id]) { seen[m.id] = 1; hits.push(m); } }); });
    return hits.length ? {html:answerNames(hits, kid, city, text)} : null;
  }).catch(function(){ return null; });
}
function bubble(who, html, cls){
  var log = el('aiLog'); if (!log) return null;
  var d = document.createElement('div'); d.className = 'ai-b ' + cls;
  d.innerHTML = '<div class="ai-who">' + esc(who) + '</div><div class="ai-tx">' + html + '</div>';
  log.appendChild(d); d.scrollIntoView({behavior:'smooth', block:'nearest'});
  return d;
}
function ask(raw){
  raw = String(raw || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 160);
  if (!raw || busy) return;
  if (!hasData()){
    bubble(T('you'), esc(raw), 'me');
    bubble(T('bot'), finish(say(T('nodata')) + '<p><a class="btn small" href="finder.html">' + T('gosearch') + '</a></p>'), 'bot');
    return;
  }
  if (Date.now() - lastAt < 1200){ if (typeof toast === 'function') toast(T('oneshot')); return; }
  lastAt = Date.now(); lastQ = raw; busy = true;
  bubble(T('you'), esc(raw), 'me');
  var wait = bubble(T('bot'), '<span class="muted">' + T('wait') + '</span>', 'bot');
  var text = norm(raw), res = null;
  try { res = localRead(text); } catch(e){ res = null; }
  var go = res ? Promise.resolve(res) : aiRead(raw, text);
  go.then(function(r){
    var html = r ? r.html : say(T('unknown'));
    if (wait) wait.querySelector('.ai-tx').innerHTML = finish(html);
  }).catch(function(){
    if (wait) wait.querySelector('.ai-tx').innerHTML = finish(say(T('unknown')));
  }).then(function(){ busy = false; });
}
/* ---- the round button and the panel: built here, so every page gets the same one ---- */
var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.3 9 9 0 0 1-3.6-.7L4 20.5l1.4-4.2a8 8 0 0 1-1.9-4.8A8.4 8.4 0 0 1 12 3.2a8.4 8.4 0 0 1 9 8.3z"/><path d="M12 8.2v6.4M8.8 11.4h6.4"/></svg>';
var OPENED = false;
function hasData(){ return (typeof MEDS !== 'undefined') && !!MEDS && MEDS.length > 0 && typeof search === 'function'; }
function openPanel(){
  if (!el('aiWrap')) return;
  OPENED = true;
  el('aiWrap').classList.add('on');
  if (el('aiFab')) el('aiFab').setAttribute('aria-expanded', 'true');
  document.documentElement.classList.add('ai-open');
  var log = el('aiLog'); if (log) log.scrollTop = log.scrollHeight;
  setTimeout(function(){ if (el('aiIn') && !('ontouchstart' in window)) el('aiIn').focus(); }, 180);
}
function closePanel(){
  OPENED = false;
  if (el('aiWrap')) el('aiWrap').classList.remove('on');
  if (el('aiFab')) el('aiFab').setAttribute('aria-expanded', 'false');
  document.documentElement.classList.remove('ai-open');
}
function build(){
  if (el('aiFab')) return;
  var wrap = document.createElement('div');
  wrap.id = 'aiWrap';
  wrap.innerHTML =
    '<div id="aiScrim"></div>' +
    '<section id="aiPanel" role="dialog" aria-modal="true" aria-label="' + esc(T('title')) + '">' +
      '<div class="ai-hd"><div class="ai-hdt"><b>' + T('title') + '</b><span>' + T('sub') + '</span></div>' +
      '<button type="button" class="ai-x" id="aiClose" aria-label="' + esc(T('close')) + '">\u2715</button></div>' +
      '<div id="aiLog" aria-live="polite"></div>' +
      '<form id="aiForm" autocomplete="off"><input id="aiIn" maxlength="160" placeholder="' + esc(T('ph')) + '" aria-label="' + esc(T('title')) + '"><button class="btn" type="submit">' + T('go') + '</button></form>' +
      '<p class="ai-priv">' + T('priv') + '</p>' +
    '</section>';
  document.body.appendChild(wrap);
  bubble(T('bot'), finish(say(T('hello'))), 'bot');   /* first line, so the panel is never blank */

  var fab = document.createElement('button');
  fab.type = 'button'; fab.id = 'aiFab';
  fab.setAttribute('aria-label', T('title'));
  fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML = ICON;
  document.body.appendChild(fab);

  fab.addEventListener('click', function(){ if (OPENED) closePanel(); else openPanel(); });
  el('aiClose').addEventListener('click', closePanel);
  el('aiScrim').addEventListener('click', closePanel);
  document.addEventListener('keydown', function(e){ if ((e.key === 'Escape' || e.keyCode === 27) && OPENED) closePanel(); });

  el('aiForm').addEventListener('submit', function(e){ e.preventDefault(); var v = el('aiIn').value; el('aiIn').value = ''; ask(v); });

  el('aiPanel').addEventListener('click', function(e){
    if (!e.target.closest) return;
    var b = e.target.closest('[data-ai-loc]');
    if (b){
      if (!navigator.geolocation){ if (typeof toast === 'function') toast(t('loc_deny')); return; }
      navigator.geolocation.getCurrentPosition(function(pos){
        USERLOC = {lat:Math.round(pos.coords.latitude * 1000) / 1000, lng:Math.round(pos.coords.longitude * 1000) / 1000};
        jset('ty_loc', USERLOC); lastAt = 0; if (lastQ) ask(lastQ);
      }, function(){ if (typeof toast === 'function') toast(t('loc_deny')); }, {timeout:10000, maximumAge:600000});
      return;
    }
    b = e.target.closest('.ai-ma [data-id]');
    if (b){
      if (document.body.getAttribute('data-page') === 'home') closePanel();   /* app.js opens the medicine page itself */
      else location.href = 'finder.html?m=' + encodeURIComponent(b.getAttribute('data-id'));
    }
  });
}
function start(){
  if (!document.body) return;
  build();
  if (/^#ai\b/.test(location.hash)) openPanel();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
window.TeryaqAI = {read: function(s){ var r = localRead(norm(s)); return r ? finish(r.html) : null; }, doctorLine: function(){ return DOCTOR[LANGI()]; }};
})();
