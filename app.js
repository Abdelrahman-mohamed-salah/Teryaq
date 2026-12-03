/* Teryaq - plain JavaScript, no build step, no server.
   Everything is rule-based. There is no AI model and no backend.
   Accounts, orders and messages live in this browser (localStorage) for the demo. */

/* ============ texts: key: [arabic, english] ============ */
var TX = {
brand:['ترياق','Teryaq'], tagline:['صحتك .. أقرب إليك','Your health, closer to you'],
demo:['نسخة تجريبية للمسابقة: الأدوية والصيدليات والمخزون والأسعار كلها بيانات تخيلية.','Competition demo: medicines, pharmacies, stock and prices are all made-up data.'],
safety:['معلومات فقط وليست نصيحة طبية. مفيش جرعات هنا. اسأل الصيدلي أو الدكتور قبل أي تغيير.','Information only, not medical advice. No doses here. Ask the pharmacist or doctor before any change.'],
nav_find:['ابحث عن دواء','Find medicine'], nav_short:['النواقص','Shortages'], nav_about:['قصتنا','Our story'], nav_contact:['تواصل معنا','Contact'],
nav_orders:['طلباتي','My orders'], nav_ph:['شاشة الصيدلي','Pharmacist'], nav_admin:['الإدارة','Admin'], signin:['دخول','Sign in'], signout:['خروج','Sign out'], menu:['القائمة','Menu'],
lang:['English','العربية'],
h1:['الدوا ناقص؟ نلاقيهولك.','Medicine missing? We find it.'],
sub:['اكتب اسم الدواء أو مادته الفعالة. تشوف مين عنده، ولو ناقص تشوف بدايله.','Type a medicine or its active ingredient. See who has it, or what shares the same ingredient.'],
ph_search:['اكتب اسم الدواء… مثال: دولسيت أو باراسيتامول','Type a medicine… e.g. Dolcet or paracetamol'], city_all:['كل المدن','All cities'], popular:['جرّب:','Try:'],
no_match:['مالقيناش دواء بالاسم ده في بيانات العرض. جرّب اسم تاني أو المادة الفعالة.','Nothing with that name in the demo data. Try another name or the active ingredient.'],
how_h:['إزاي بنشتغل','How it works'],
how1t:['تبحث','You search'], how1d:['بالعربي أو الإنجليزي. حتى لو كتبت الاسم غلط شوية.','Arabic or English. Small typos are fine.'],
how2t:['تشوف الصورة كاملة','You see the full picture'], how2d:['كل صيدلية: عندها الدوا ولا لأ، وآخر تحديث امتى. ولو ناقص تظهر المواد المشابهة.','Every pharmacy: in stock or not, and when it was updated. If it is missing, same-ingredient options appear.'],
how3t:['تطلب لحد بيتك','You order to your door'], how3d:['اختار الصيدلية وتابع الطلب لحد ما المندوب يوصل، وخد إيصال.','Pick a pharmacy, follow the order until the rider arrives, and print a receipt.'],
quote:['"الأسوأ إنك تلف على أربع صيدليات وتكتشف إن الدوا ناقص في كلهم."','"The worst part is walking to four pharmacies and finding it missing in all of them."'],
cta_ph_h:['صاحب صيدلية؟','Run a pharmacy?'], cta_ph_d:['حدّث المخزون في ثواني، واستقبل طلبات التوصيل.','Update stock in seconds and receive delivery orders.'], cta_ph_b:['ادخل كصيدلي','Sign in as pharmacist'],
active:['المادة الفعالة','Active ingredient'], strength:['التركيز','Strength'], form:['الشكل','Form'], price:['السعر التجريبي','Demo price'], egp:['جنيه','EGP'],
rx:['غالبًا بتحتاج روشتة','Usually needs a prescription'], rx_hint:['اعرض الروشتة على الصيدلي.','Show the prescription to the pharmacist.'],
sum_ok:['متوفر في {n} من {t} صيدليات','In stock at {n} of {t} pharmacies'], sum_low:['على وشك النفاد: كمية قليلة في {n} من {t}','Almost out: small quantity at {n} of {t}'], sum_bad:['غير متوفر حاليًا في أي صيدلية','Out of stock at every pharmacy right now'],
s_in:['متوفر','In stock'], s_low:['على وشك النفاد','Almost out'], s_out:['غير متوفر','Out of stock'], upd:['آخر تحديث','Updated'],
ago_now:['الآن','just now'], ago_min:['منذ {n} دقيقة','{n} min ago'], ago_h:['منذ {n} ساعة','{n} h ago'], ago_d:['منذ {n} يوم','{n} d ago'],
h24:['24 ساعة','24h'], confirm:['اتصل بالصيدلية للتأكيد قبل ما تروح.','Call the pharmacy to confirm before you go.'], pharm_title:['الصيدليات','Pharmacies'],
order_btn:['اطلب توصيل','Order delivery'],
sub_title:['بدائل بنفس المادة الفعالة','Same-ingredient options'],
sub_exact:['نفس المادة والتركيز والشكل','Same ingredient, strength and form'],
sub_diff:['نفس المادة لكن تركيز أو شكل مختلف','Same ingredient, different strength or form'], sub_diff_ask:['اسأل الصيدلي','Ask the pharmacist'],
sub_none:['مفيش دواء بنفس المادة والتركيز في بيانات العرض.','Nothing with the same ingredient and strength in the demo data.'],
sub_note:['أسماء الأدوية هنا تخيلية. المطابقة بالمادة الفعالة بس، والاسم والسعر والمواد غير الفعالة ممكن تختلف. اسأل الصيدلي قبل ما تغيّر أي دواء.','Medicine names here are fictional. Matching is by active ingredient only; brand, price and inactive ingredients can differ. Ask the pharmacist before you change any medicine.'],
col_name:['الدواء','Medicine'], col_spec:['التركيز والشكل','Strength and form'], col_price:['السعر','Price'], col_diff:['الفرق','Difference'], col_stock:['المخزون','Stock'],
cheaper:['أرخص بـ {n} جنيه','{n} EGP cheaper'], pricier:['أغلى بـ {n} جنيه','{n} EGP more'], same_price:['نفس السعر','Same price'], avail_n:['في {n} صيدلية','at {n} pharmacies'], not_avail:['غير متوفر','Not available'], view:['عرض','View'],
sh_h1:['النواقص الآن','Shortages right now'], sh_sub:['كل دواء ناقص أو قرب يخلص، وكام بديل متوفر له.','Every medicine that is missing or nearly gone, and how many alternatives are in stock.'],
f_all:['الكل','All'], f_out:['غير متوفر','Out'], f_low:['قرب يخلص','Almost out'], col_pharm:['صيدليات فيها','Pharmacies with it'], col_alt:['بدائل متوفرة','Alternatives in stock'], sh_empty:['مفيش حاجة هنا دلوقتي.','Nothing here right now.'],
ab_h1:['ليه عملنا ترياق','Why we made Teryaq'],
ab_p1:['بدأت بمشكلة بسيطة. تروح صيدلية تسأل على دواء. ناقص. تروح التانية. ناقص برضو.','It started with a small problem. You walk into a pharmacy and ask for a medicine. Missing. You try the next one. Missing too.'],
ab_p2:['كل ده وأنت تعبان وعايز تروّح. قلنا: ليه الصيدلية متقولش من بدري؟','All this while you are tired and just want to go home. We asked: why can the pharmacy not say so ahead of time?'],
ab_p3:['ترياق بيجمع المخزون في مكان واحد. تشوف الناقص قبل ما تتحرك، وتشوف المواد المشابهة، وتطلب التوصيل لو حبيت.','Teryaq puts stock in one place. You see what is missing before you move, you see same-ingredient options, and you can order delivery if you like.'],
ab_team:['اتعمل بإيدين فريق طلبة لمسابقة تطوير الواجهات الأمامية.','Built by a student team for a front-end development competition.'],
ab_rules_h:['اللي مش هنعمله أبدًا','What we will never do'],
ab_r1:['مش بنكتب جرعات.','We do not write doses.'], ab_r2:['مش بنشخّص ولا بنقول خد إيه.','We do not diagnose or say what to take.'], ab_r3:['البديل لازم يتأكد من الصيدلي.','A substitute is always confirmed by the pharmacist.'],
ab_real_h:['إيه الحقيقي وإيه تجريبي','What is real and what is demo'],
ab_real_d:['الواجهة والبحث والمطابقة وخطوات الطلب شغالة فعلًا. لكن الأدوية والصيدليات والأسعار تخيلية، والحسابات والطلبات والرسائل بتتحفظ في المتصفح ده بس. مفيش ذكاء اصطناعي: كله قواعد برمجية عادية.','The interface, search, matching and order steps really work. The medicines, pharmacies and prices are made up, and accounts, orders and messages are saved in this browser only. There is no AI: it is all ordinary rule-based code.'],
ct_h1:['كلمنا','Say hello'], ct_sub:['عندك فكرة أو لقيت مشكلة؟ اكتبلنا.','Got an idea or found a problem? Write to us.'],
ct_name:['الاسم','Name'], ct_reach:['طريقة التواصل (اختياري)','How to reach you (optional)'], ct_msg:['رسالتك','Your message'], ct_send:['إرسال','Send'],
ct_ok:['وصلت رسالتك واتحفظت للأدمن. (تجريبي: بتتحفظ في المتصفح ده بس.)','Your message was saved for the admin. (Demo: saved in this browser only.)'],
ct_note:['ده موقع تجريبي: مفيش رقم تليفون أو إيميل حقيقي هنا. الرسائل بتظهر في شاشة الأدمن.','This is a demo site: no real phone or email here. Messages show up on the admin screen.'], ct_map:['موقع تجريبي: الإسكندرية','Demo location: Alexandria'],
si_h1:['تسجيل الدخول','Sign in'], si_sub:['اختار نوع الحساب. دي حسابات تجريبية.','Pick an account type. These are demo accounts.'],
role_patient:['مريض','Patient'], role_pharmacist:['صيدلي','Pharmacist'], role_admin:['أدمن','Admin'],
si_name:['الاسم','Name'], si_pin:['الرمز السري','PIN'], si_pharm:['صيدليتك','Your pharmacy'], si_go:['دخول','Sign in'], si_bad:['الرمز غلط.','Wrong PIN.'], si_noname:['اكتب اسمك.','Enter your name.'],
si_hint:['رموز العرض: مريض 1111، صيدلي 2222، أدمن 3333.','Demo PINs: patient 1111, pharmacist 2222, admin 3333.'],
si_desc_patient:['اطلب توصيل وتابع طلباتك.','Order delivery and follow your orders.'], si_desc_pharmacist:['حدّث المخزون وجهّز الطلبات.','Update stock and prepare orders.'], si_desc_admin:['شوف الرسائل والطلبات كلها.','See all messages and orders.'],
need_in:['لازم تدخل بحساب مناسب لفتح الصفحة دي.','You need to sign in with the right account to open this page.'], need_go:['اذهب للدخول','Go to sign in'],
or_h:['طلباتي','My orders'], or_all:['كل الطلبات','All orders'], or_none:['مفيش طلبات لسه. ابحث عن دواء واطلبه.','No orders yet. Find a medicine and order it.'],
or_new:['اتسجل طلبك!','Your order is placed!'], or_receipt:['الإيصال','Receipt'],
os0:['تم الطلب','Placed'], os1:['الصيدلية أكدت','Pharmacy confirmed'], os2:['جاري التجهيز','Prepared'], os3:['المندوب في الطريق','On the way'], os4:['تم التسليم','Delivered'],
od_h:['اطلب توصيل','Order delivery'], od_qty:['الكمية (عبوات)','Quantity (packs)'], od_addr:['عنوان التوصيل','Delivery address'], od_addr_ph:['عنوان تجريبي، متكتبش عنوانك الحقيقي','Demo address, do not use your real one'],
od_rxn:['الصيدلي هيطلب الروشتة قبل ما يأكد الطلب.','The pharmacist will ask for the prescription before confirming.'], od_cod:['الدفع عند الاستلام (تجريبي، مفيش دفع حقيقي).','Cash on delivery (demo, no real payment).'],
od_place:['تأكيد الطلب','Place order'], od_cancel:['إلغاء','Cancel'], od_need:['سجّل دخول كمريض عشان تطلب.','Sign in as a patient to order.'],
od_fee:['رسوم التوصيل','Delivery fee'], od_total:['الإجمالي','Total'], od_item:['الصنف','Item'], od_pharm:['الصيدلية','Pharmacy'], od_patient:['المريض','Patient'], od_date:['التاريخ','Date'], od_id:['رقم الطلب','Order no.'], od_status:['الحالة','Status'],
rc_h:['إيصال','Receipt'], rc_print:['اطبع الإيصال','Print receipt'], rc_demo:['إيصال تجريبي، مش فاتورة حقيقية.','Demo receipt, not a real invoice.'], rc_none:['الطلب مش موجود.','Order not found.'], back:['رجوع','Back'],
ph_h1:['شاشة الصيدلي','Pharmacist screen'], ph_stock:['المخزون','Stock'], ph_orders:['الطلبات','Orders'], ph_filter:['ابحث في الأدوية…','Filter medicines…'], ph_saved:['اتحفظ','Saved'],
ph_note:['في النسخة التجريبية التحديثات بتتحفظ في المتصفح ده بس. النسخة الحقيقية تحتاج قاعدة بيانات.','In this demo, updates are saved in this browser only. A real version needs a database.'],
ph_no_orders:['مفيش طلبات لصيدليتك.','No orders for this pharmacy.'], next_step:['الخطوة الجاية: {s}','Next: {s}'], done:['اكتمل','Done'],
ad_h1:['لوحة الأدمن','Admin dashboard'], ad_msgs:['رسائل التواصل','Contact messages'], ad_orders:['كل الطلبات','All orders'], ad_none:['مفيش حاجة لسه.','Nothing yet.'], ad_del:['حذف','Delete'],
ad_reset:['إرجاع كل بيانات العرض','Reset all demo data'], ad_reset_ok:['اترجعت بيانات العرض.','Demo data restored.'],
st_orders:['طلب','orders'], st_msgs:['رسالة','messages'], st_out:['دواء ناقص','medicines out']
};
var LANG = localStorage.getItem('ty_lang') || 'ar';
var lp = /[?&]lang=(ar|en)/.exec(location.search); if (lp) LANG = lp[1];
function t(k, v){
  var a = TX[k]; var s = a ? a[LANG === 'ar' ? 0 : 1] : k;
  if (v) for (var x in v) s = s.split('{'+x+'}').join(v[x]);
  return s;
}
function nm(o, f){ var a = LANG === 'ar'; return f ? o[f + (a ? 'Ar' : 'En')] : (a ? o.ar : o.en); }
function num(n){ return LANG === 'ar' ? String(n).replace(/\d/g, function(d){return '٠١٢٣٤٥٦٧٨٩'[d];}) : String(n); }
function fs(x){
  var s = x.strength;
  if (LANG === 'ar') s = s.replace('mcg','مكجم').replace('mg','مجم').replace(/(\d) g$/,'$1 جم');
  return s.replace(/\d/g, function(d){ return num(d); });
}
function el(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function medById(id){ for (var i=0;i<MEDS.length;i++) if (MEDS[i].id===id) return MEDS[i]; return null; }
function phById(id){ for (var i=0;i<PHARMACIES.length;i++) if (PHARMACIES[i].id===id) return PHARMACIES[i]; return null; }
function formName(m){ return nm(FORMS[m.form]); }
function ingName(m){ return nm(ING[m.ing]); }
function jget(k, d){ try { var v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch(e){ return d; } }
function jset(k, v){ localStorage.setItem(k, JSON.stringify(v)); }

/* ============ stock ============ */
function getOv(){ return jget('ty_stock_v2', {}); }
function setOv(pid, mid, s){ var o = getOv(); o[pid] = o[pid] || {}; o[pid][mid] = {s:s, t:Date.now()}; jset('ty_stock_v2', o); }
function stockOf(pid, mid){
  var o = getOv();
  if (o[pid] && o[pid][mid]) return o[pid][mid].s;
  if (ALL_OUT.indexOf(mid) > -1) return 'out';
  if (SCARCE[mid]) return SCARCE[mid] === pid ? 'low' : 'out';
  var p = phById(pid);
  if (p.out.indexOf(mid) > -1) return 'out';
  if (p.low.indexOf(mid) > -1) return 'low';
  return 'in';
}
function agoMin(pid, mid){
  var o = getOv();
  if (o[pid] && o[pid][mid]) return Math.max(0, Math.round((Date.now() - o[pid][mid].t) / 60000));
  return phById(pid).ago;
}
function agoText(min){
  if (min < 1) return t('ago_now');
  if (min < 60) return t('ago_min', {n:num(min)});
  if (min < 1440) return t('ago_h', {n:num(Math.round(min/60))});
  return t('ago_d', {n:num(Math.round(min/1440))});
}
function phList(city){ return PHARMACIES.filter(function(p){ return !city || p.city === city; }); }
function stats(mid, city){
  var r = {in:0, low:0, out:0, total:0};
  phList(city).forEach(function(p){ r[stockOf(p.id, mid)]++; r.total++; });
  return r;
}
function availCount(mid, city){ var s = stats(mid, city); return s.in + s.low; }

/* substitutes: plain rule on active ingredient + strength + form */
function substitutes(m, city){
  var exact = [], diff = [];
  MEDS.forEach(function(x){
    if (x.id === m.id || x.ing !== m.ing) return;
    (x.strength === m.strength && x.form === m.form ? exact : diff).push(x);
  });
  exact.sort(function(a, b){
    var aa = availCount(a.id, city) > 0 ? 0 : 1, bb = availCount(b.id, city) > 0 ? 0 : 1;
    return aa - bb || a.price - b.price;
  });
  return {exact: exact, diff: diff};
}

/* ============ search (Arabic/English, typo tolerant) ============ */
function norm(s){
  return String(s).toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
    .replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
    .replace(/[^a-z0-9\u0600-\u06FF\s.]/g, ' ').replace(/\s+/g, ' ').trim();
}
function lev(a, b){
  var m = a.length, n = b.length, i, j, d = [];
  for (i=0;i<=m;i++){ d[i]=[i]; }
  for (j=1;j<=n;j++){ d[0][j]=j; }
  for (i=1;i<=m;i++) for (j=1;j<=n;j++)
    d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1] + (a[i-1]===b[j-1]?0:1));
  return d[m][n];
}
function tokenScore(q, words){
  var best = 0;
  words.forEach(function(w){
    var s = 0;
    if (w === q) s = 100;
    else if (w.indexOf(q) === 0) s = 85;
    else if (q.length >= 3 && w.indexOf(q) > -1) s = 60;
    else if (q.length >= 3 && Math.abs(w.length - q.length) <= 2 && lev(q, w) <= (q.length >= 6 ? 2 : 1)) s = 55 - 5 * lev(q, w);
    if (s > best) best = s;
  });
  return best;
}
function search(query){
  var q = norm(query);
  if (!q) return [];
  var qt = q.split(' '), out = [];
  MEDS.forEach(function(m){
    var words = norm([m.en, m.ar, ING[m.ing].en, ING[m.ing].ar, m.strength].join(' ')).split(' ');
    var total = 0, ok = true;
    qt.forEach(function(tok){ var s = tokenScore(tok, words); if (!s) ok = false; total += s; });
    if (ok) out.push({m:m, score: total / qt.length});
  });
  out.sort(function(a, b){ return b.score - a.score || a.m.price - b.m.price; });
  return out.map(function(x){ return x.m; });
}

/* ============ accounts (demo only: no real security) ============ */
function user(){ return jget('ty_user', null); }
function signIn(role, name, ph){ jset('ty_user', {role:role, name:name, ph:ph || null}); }
function signOut(){ localStorage.removeItem('ty_user'); }
function hasRole(roles){ var u = user(); return !!u && roles.indexOf(u.role) > -1; }
function gate(roles){
  var ok = hasRole(roles);
  var c = el('content'), g = el('gateMsg');
  if (c) c.style.display = ok ? '' : 'none';
  if (g){ g.style.display = ok ? 'none' : ''; g.innerHTML = '<p>'+t('need_in')+'</p><a class="btn" href="signin.html">'+t('need_go')+'</a>'; }
  return ok;
}

/* ============ orders ============ */
var STEPS = 5, FEE = 20;
function orders(){ return jget('ty_orders', []); }
function saveOrders(o){ jset('ty_orders', o); }
function createOrder(mid, pid, qty, addr){
  var u = user(), list = orders();
  var id = 'TY-' + (10000 + Math.floor(Math.random() * 89999));
  list.unshift({id:id, med:mid, ph:pid, qty:qty, addr:addr, who:u.name, status:0, times:[Date.now()], t:Date.now()});
  saveOrders(list); return id;
}
function advanceOrder(id){
  var list = orders();
  list.forEach(function(o){ if (o.id === id && o.status < STEPS - 1){ o.status++; o.times[o.status] = Date.now(); } });
  saveOrders(list);
}
function orderTotal(o){ return medById(o.med).price * o.qty + FEE; }
function fmtDate(ts){ return new Date(ts).toLocaleString(LANG === 'ar' ? 'ar-EG' : 'en-GB', {dateStyle:'medium', timeStyle:'short'}); }
var SCOOT = '<svg viewBox="0 0 64 44" width="46" height="32" aria-hidden="true"><rect x="2" y="8" width="18" height="14" rx="4" fill="#14a09c"/><rect x="9" y="11" width="4" height="8" rx="1" fill="#fff"/><rect x="7" y="13" width="8" height="4" rx="1" fill="#fff"/><circle cx="34" cy="8" r="5" fill="#0b3563"/><path d="M26 14h12l5 12h-10l-3-5-4 5z" fill="#0b3563"/><path d="M12 28h30l6-2 4 2v4H14z" fill="#0b3563"/><circle cx="16" cy="36" r="6" fill="#0b3563"/><circle cx="48" cy="36" r="6" fill="#0b3563"/><circle cx="16" cy="36" r="2.4" fill="#fff"/><circle cx="48" cy="36" r="2.4" fill="#fff"/></svg>';
function timeline(o){
  var pct = (o.status / (STEPS - 1)) * 100;
  var h = '<div class="tl"><div class="tl-bar"><i style="width:'+pct+'%"></i><span class="scoot" style="inset-inline-start:calc('+pct+'% - 23px)">'+SCOOT+'</span></div><div class="tl-steps">';
  for (var i = 0; i < STEPS; i++){
    h += '<div class="tl-s'+(i <= o.status ? ' on' : '')+(i === o.status ? ' now' : '')+'"><b>'+num(i+1)+'</b><span>'+t('os'+i)+'</span>'+(o.times[i] ? '<small>'+fmtDate(o.times[i])+'</small>' : '')+'</div>';
  }
  return h + '</div></div>';
}
function orderCard(o, withAdvance){
  var m = medById(o.med), p = phById(o.ph);
  var h = '<div class="card ord"><div class="ord-top"><div><b>'+nm(m)+' × '+num(o.qty)+'</b><div class="muted small">'+nm(p)+' · '+nm(p,'area')+'</div></div>'+
    '<div class="ord-r"><span class="muted small">'+t('od_id')+'</span> <b>'+o.id+'</b><div class="muted small">'+esc(o.who)+'</div></div></div>'+timeline(o)+
    '<div class="ord-foot"><span>'+t('od_total')+': <b>'+num(orderTotal(o))+' '+t('egp')+'</b></span><span class="acts">';
  if (withAdvance){
    h += o.status < STEPS - 1 ? '<button type="button" class="btn small" data-adv="'+o.id+'">'+t('next_step', {s:t('os'+(o.status+1))})+'</button>' : '<span class="pill in">'+t('done')+'</span>';
  }
  return h + '<a class="btn small ghost" href="receipt.html?o='+o.id+'">'+t('or_receipt')+'</a></span></div></div>';
}

/* ============ layout ============ */
function renderChrome(){
  var page = document.body.getAttribute('data-page'), u = user();
  var links = [['home','index.html','nav_find'],['short','shortages.html','nav_short'],['about','about.html','nav_about'],['contact','contact.html','nav_contact']];
  if (u && u.role === 'patient') links.push(['orders','orders.html','nav_orders']);
  if (u && u.role === 'pharmacist') links.push(['pharm','pharmacist.html','nav_ph']);
  if (u && u.role === 'admin') links.push(['admin','admin.html','nav_admin']);
  var nav = links.map(function(l){ return '<a href="'+l[1]+'"'+(l[0]===page?' class="on"':'')+'>'+t(l[2])+'</a>'; }).join('');
  var auth = u ? '<span class="who">'+esc(u.name)+' <em>'+t('role_'+u.role)+'</em></span><button type="button" class="lang" id="outBtn">'+t('signout')+'</button>'
               : '<a class="lang solid" href="signin.html">'+t('signin')+'</a>';
  el('hdr').innerHTML = '<div class="demo">'+t('demo')+'</div><header class="top"><div class="wrap bar">'+
    '<a class="brand" href="index.html" aria-label="'+t('brand')+'"><img class="logo" src="logo.png" alt="'+t('brand')+'"></a>'+
    '<button type="button" class="burger" id="burger" aria-label="'+t('menu')+'" aria-expanded="false"><span></span><span></span><span></span></button>'+
    '<div class="panel" id="panel"><nav>'+nav+'</nav><div class="tools">'+auth+'<button class="lang" id="langBtn" type="button">'+t('lang')+'</button></div></div></div></header>';
  el('ftr').innerHTML = '<footer><div class="wrap"><img class="flogo" src="logo.png" alt=""><p class="safe">'+t('safety')+'</p><p class="small">'+t('demo')+'</p></div></footer>';
  el('langBtn').onclick = function(){ LANG = LANG === 'ar' ? 'en' : 'ar'; localStorage.setItem('ty_lang', LANG); applyLang(); };
  var ob = el('outBtn'); if (ob) ob.onclick = function(){ signOut(); location.href = 'index.html'; };
  el('burger').onclick = function(){ var o = el('panel').classList.toggle('open'); el('burger').setAttribute('aria-expanded', o); };
}
function reveal(){
  var n = document.querySelectorAll('.rv:not(.in)'), i;
  if (!('IntersectionObserver' in window)){ for (i=0;i<n.length;i++) n[i].classList.add('in'); return; }
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, {threshold:.08});
  for (i=0;i<n.length;i++) io.observe(n[i]);
}
function applyLang(){
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  document.title = t('brand') + ' | ' + t('tagline');
  renderChrome();
  var n, i;
  n = document.querySelectorAll('[data-i18n]');
  for (i=0;i<n.length;i++) n[i].textContent = t(n[i].getAttribute('data-i18n'));
  n = document.querySelectorAll('[data-i18n-ph]');
  for (i=0;i<n.length;i++) n[i].setAttribute('placeholder', t(n[i].getAttribute('data-i18n-ph')));
  fillCities();
  var P = PAGES[document.body.getAttribute('data-page')];
  if (P && P.render) P.render();
  reveal();
}
function fillCities(){
  var s = el('city'); if (!s) return;
  var cur = s.value, h = '<option value="">'+t('city_all')+'</option>';
  for (var k in CITIES) h += '<option value="'+k+'">'+nm(CITIES[k])+'</option>';
  s.innerHTML = h; s.value = cur;
}
function pill(s){ return '<span class="pill '+s+'">'+t('s_'+s)+'</span>'; }
function toast(msg){
  var x = el('toast'); if (!x) return; x.textContent = msg; x.className = 'toast show';
  clearTimeout(toast.h); toast.h = setTimeout(function(){ x.className = 'toast'; }, 1700);
}

/* ============ pages ============ */
var PAGES = {};
var curMed = null;

PAGES.home = {
  init: function(){
    el('q').addEventListener('input', function(){ curMed = null; PAGES.home.render(); });
    el('city').addEventListener('change', PAGES.home.render);
    el('searchForm').addEventListener('submit', function(e){ e.preventDefault(); var r = search(el('q').value); if (r.length) PAGES.home.pick(r[0].id); });
    document.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('[data-id]') : null;
      if (b) PAGES.home.pick(b.getAttribute('data-id'));
      var o = e.target.closest ? e.target.closest('[data-order]') : null;
      if (o) PAGES.home.openOrder(o.getAttribute('data-order'));
      if (e.target.id === 'odCancel' || e.target.id === 'odBack' || e.target.id === 'odBox') el('odBox').style.display = 'none';
    });
    el('odForm').addEventListener('submit', function(e){
      e.preventDefault();
      var f = el('odForm'), addr = el('odAddr').value.trim();
      if (!addr){ el('odAddr').focus(); return; }
      var id = createOrder(f.getAttribute('data-med'), f.getAttribute('data-ph'), parseInt(el('odQty').value, 10), addr);
      location.href = 'orders.html?new=' + id;
    });
    var m = /[?&]m=([a-z0-9]+)/.exec(location.search);
    if (m && medById(m[1])) curMed = m[1];
  },
  pick: function(id, noScroll){
    curMed = id; el('sug').innerHTML = ''; el('q').value = nm(medById(id));
    try { history.replaceState(null, '', '?m=' + id + (LANG === 'en' ? '&lang=en' : '')); } catch(e){}
    PAGES.home.render();
    if (!noScroll) el('result').scrollIntoView({behavior:'smooth', block:'start'});
  },
  render: function(){
    var q = el('q').value, sug = el('sug');
    if (!q.trim() || curMed) sug.innerHTML = '';
    else {
      var res = search(q).slice(0, 6);
      if (!res.length){ sug.innerHTML = '<div class="nomatch"></div>'; sug.firstChild.textContent = t('no_match'); }
      else sug.innerHTML = res.map(function(m){ return '<button type="button" class="sg" data-id="'+m.id+'"><b>'+nm(m)+'</b><span>'+ingName(m)+' · '+fs(m)+'</span></button>'; }).join('');
    }
    el('chips').innerHTML = '<span>'+t('popular')+'</span>' + ['dolcet','clavira','diclorapid','thyrora','ventix'].map(function(id){ return '<button type="button" class="chip" data-id="'+id+'">'+nm(medById(id))+'</button>'; }).join('');
    el('story').style.display = curMed ? 'none' : '';
    PAGES.home.result();
  },
  result: function(){
    var box = el('result');
    if (!curMed){ box.innerHTML = ''; return; }
    var m = medById(curMed), city = el('city').value, st = stats(m.id, city), avail = st.in + st.low;
    var cls = st.in > 0 ? 'ok' : (st.low > 0 ? 'warn' : 'bad');
    var sumTxt = st.in > 0 ? t('sum_ok', {n:num(st.in), t:num(st.total)}) : (st.low > 0 ? t('sum_low', {n:num(st.low), t:num(st.total)}) : t('sum_bad'));
    var h = '<div class="card med rv in"><div class="medhead"><div><h2>'+nm(m)+'</h2><p class="muted">'+t('active')+': <b>'+ingName(m)+'</b></p></div>'+
      '<div class="price">'+num(m.price)+' <small>'+t('egp')+'</small><em>'+t('price')+'</em></div></div>'+
      '<div class="facts"><span>'+t('strength')+': <b>'+fs(m)+'</b></span><span>'+t('form')+': <b>'+formName(m)+'</b></span>'+(m.rx ? '<span class="rx">'+t('rx')+'. '+t('rx_hint')+'</span>' : '')+'</div>'+
      '<div class="banner '+cls+'"><b>'+sumTxt+'</b></div></div>';
    var ph = phList(city).slice().sort(function(a, b){ var o = {in:0, low:1, out:2}; return o[stockOf(a.id, m.id)] - o[stockOf(b.id, m.id)] || a.ago - b.ago; });
    var hp = '<div class="card rv in"><h3>'+t('pharm_title')+'</h3><div class="plist">' + ph.map(function(p){
      var s = stockOf(p.id, m.id);
      return '<div class="prow '+s+'"><div><b>'+nm(p)+'</b> '+(p.h24?'<span class="tag">'+t('h24')+'</span>':'')+'<div class="muted">'+nm(p,'area')+' · '+nm(CITIES[p.city])+'</div></div>'+
        '<div class="pr-r">'+pill(s)+'<div class="muted small">'+t('upd')+': '+agoText(agoMin(p.id, m.id))+'</div>'+(s !== 'out' ? '<button type="button" class="btn small" data-order="'+p.id+'">'+t('order_btn')+'</button>' : '')+'</div></div>';
    }).join('') + '</div><p class="muted small">'+t('confirm')+'</p></div>';
    var sub = substitutes(m, city);
    var hs = '<div class="card subs rv in"><h3>'+t('sub_title')+'</h3><h4>'+t('sub_exact')+'</h4>';
    if (sub.exact.length){
      hs += '<table class="tbl"><thead><tr><th>'+t('col_name')+'</th><th>'+t('col_spec')+'</th><th>'+t('col_price')+'</th><th>'+t('col_diff')+'</th><th>'+t('col_stock')+'</th><th></th></tr></thead><tbody>' + sub.exact.map(function(x){
        var n = availCount(x.id, city), d = x.price - m.price;
        var diff = d < 0 ? t('cheaper', {n:num(-d)}) : d > 0 ? t('pricier', {n:num(d)}) : t('same_price');
        return '<tr class="'+(n?'':'dim')+'"><td data-l="'+t('col_name')+'"><b>'+nm(x)+'</b></td><td data-l="'+t('col_spec')+'">'+fs(x)+' · '+formName(x)+'</td><td data-l="'+t('col_price')+'">'+num(x.price)+' '+t('egp')+'</td>'+
          '<td data-l="'+t('col_diff')+'" class="'+(d<0?'good':'')+'">'+diff+'</td><td data-l="'+t('col_stock')+'">'+(n ? '<span class="pill in">'+t('avail_n', {n:num(n)})+'</span>' : '<span class="pill out">'+t('not_avail')+'</span>')+'</td>'+
          '<td><button type="button" class="btn small" data-id="'+x.id+'">'+t('view')+'</button></td></tr>';
      }).join('') + '</tbody></table>';
    } else hs += '<p class="muted">'+t('sub_none')+'</p>';
    if (sub.diff.length){
      hs += '<h4>'+t('sub_diff')+'</h4><div class="ask">' + sub.diff.map(function(x){ return '<span class="askchip">'+nm(x)+' · '+fs(x)+' · '+formName(x)+'</span>'; }).join('') + '</div><p class="askline">'+t('sub_diff_ask')+'</p>';
    }
    hs += '<p class="note">'+t('sub_note')+'</p></div>';
    box.innerHTML = avail === 0 ? hs + hp : hp + hs;
  },
  openOrder: function(pid){
    var u = user(), m = medById(curMed), p = phById(pid);
    el('odBox').style.display = 'flex';
    if (!u || u.role !== 'patient'){
      el('odForm').style.display = 'none'; el('odNeed').style.display = '';
      el('odSign').setAttribute('href', 'signin.html?next=' + encodeURIComponent('index.html?m=' + m.id));
      return;
    }
    el('odNeed').style.display = 'none'; el('odForm').style.display = '';
    el('odForm').setAttribute('data-med', m.id); el('odForm').setAttribute('data-ph', pid);
    el('odTitle').textContent = nm(m) + ' · ' + nm(p);
    el('odRx').style.display = m.rx ? '' : 'none';
  }
};

PAGES.short = {
  filt: 'all',
  init: function(){
    el('city').addEventListener('change', PAGES.short.render);
    document.addEventListener('click', function(e){ var b = e.target.closest ? e.target.closest('[data-f]') : null; if (b){ PAGES.short.filt = b.getAttribute('data-f'); PAGES.short.render(); } });
  },
  render: function(){
    var city = el('city').value, f = PAGES.short.filt, rows = [];
    MEDS.forEach(function(m){
      var n = availCount(m.id, city), st = n === 0 ? 'out' : (n <= 2 ? 'low' : null);
      if (!st) return;
      var alts = substitutes(m, city).exact.filter(function(x){ return availCount(x.id, city) > 0; }).length;
      rows.push({m:m, n:n, st:st, alts:alts});
    });
    rows.sort(function(a, b){ return (a.st === 'out' ? 0 : 1) - (b.st === 'out' ? 0 : 1) || a.n - b.n; });
    if (f !== 'all') rows = rows.filter(function(r){ return r.st === f; });
    el('shFilters').innerHTML = [['all','f_all'],['out','f_out'],['low','f_low']].map(function(x){ return '<button type="button" class="chip'+(f===x[0]?' on':'')+'" data-f="'+x[0]+'">'+t(x[1])+'</button>'; }).join('');
    el('shBody').innerHTML = rows.length ? rows.map(function(r){
      return '<tr><td data-l="'+t('col_name')+'"><b>'+nm(r.m)+'</b><div class="muted small">'+ingName(r.m)+' · '+fs(r.m)+'</div></td><td data-l="'+t('col_stock')+'">'+pill(r.st)+'</td>'+
        '<td data-l="'+t('col_pharm')+'">'+num(r.n)+'</td><td data-l="'+t('col_alt')+'"><span class="pill '+(r.alts?'in':'out')+'">'+num(r.alts)+'</span></td>'+
        '<td><a class="btn small" href="index.html?m='+r.m.id+(LANG==='en'?'&lang=en':'')+'">'+t('view')+'</a></td></tr>';
    }).join('') : '<tr><td colspan="5" class="muted">'+t('sh_empty')+'</td></tr>';
  }
};

PAGES.about = {};

PAGES.contact = {
  init: function(){
    el('ctForm').addEventListener('submit', function(e){
      e.preventDefault();
      var txt = el('ctMsg').value.trim(); if (!txt){ el('ctMsg').focus(); return; }
      var list = jget('ty_msgs', []);
      list.unshift({id:'m'+Date.now(), name:el('ctName').value.trim() || '-', reach:el('ctReach').value.trim(), text:txt, t:Date.now()});
      jset('ty_msgs', list);
      el('ctForm').reset(); el('ctOk').style.display = '';
    });
  }
};

PAGES.signin = {
  role: 'patient',
  init: function(){
    var m = /[?&]r=(patient|pharmacist|admin)/.exec(location.search); if (m) PAGES.signin.role = m[1];
    document.addEventListener('click', function(e){ var b = e.target.closest ? e.target.closest('[data-role]') : null; if (b){ PAGES.signin.role = b.getAttribute('data-role'); PAGES.signin.render(); } });
    el('siForm').addEventListener('submit', function(e){
      e.preventDefault();
      var r = PAGES.signin.role, name = el('siName').value.trim();
      if (r === 'admin') name = 'Admin';
      if (!name){ el('siErr').textContent = t('si_noname'); return; }
      if (el('siPin').value !== DEMO_PINS[r]){ el('siErr').textContent = t('si_bad'); return; }
      signIn(r, name, r === 'pharmacist' ? el('siPh').value : null);
      var nx = /[?&]next=([^&]+)/.exec(location.search);
      var dest = nx ? decodeURIComponent(nx[1]) : (r === 'patient' ? 'index.html' : r === 'pharmacist' ? 'pharmacist.html' : 'admin.html');
      if (!/^[a-z]+\.html/.test(dest)) dest = 'index.html';
      location.href = dest;
    });
  },
  render: function(){
    var r = PAGES.signin.role;
    el('siRoles').innerHTML = ['patient','pharmacist','admin'].map(function(x){ return '<button type="button" class="rolebtn'+(x===r?' on':'')+'" data-role="'+x+'"><b>'+t('role_'+x)+'</b><span>'+t('si_desc_'+x)+'</span></button>'; }).join('');
    el('siNameRow').style.display = r === 'admin' ? 'none' : '';
    el('siPhRow').style.display = r === 'pharmacist' ? '' : 'none';
    var s = el('siPh'), cur = s.value;
    s.innerHTML = PHARMACIES.map(function(p){ return '<option value="'+p.id+'">'+nm(p)+' - '+nm(p,'area')+'</option>'; }).join(''); if (cur) s.value = cur;
    el('siErr').textContent = '';
  }
};

PAGES.orders = {
  init: function(){
    document.addEventListener('click', function(e){ var b = e.target.closest ? e.target.closest('[data-adv]') : null; if (b){ advanceOrder(b.getAttribute('data-adv')); PAGES.orders.render(); } });
  },
  render: function(){
    if (!gate(['patient','admin'])) return;
    var u = user(), list = orders().filter(function(o){ return u.role === 'admin' || o.who === u.name; });
    var nw = /[?&]new=(TY-\d+)/.exec(location.search);
    el('orTitle').textContent = u.role === 'admin' ? t('or_all') : t('or_h');
    el('orNew').style.display = nw ? '' : 'none';
    el('orList').innerHTML = list.length ? list.map(function(o){ return orderCard(o, u.role === 'admin'); }).join('') : '<p class="muted">'+t('or_none')+'</p>';
  }
};

PAGES.receipt = {
  render: function(){
    if (!gate(['patient','pharmacist','admin'])) return;
    var m = /[?&]o=(TY-\d+)/.exec(location.search), o = null;
    orders().forEach(function(x){ if (m && x.id === m[1]) o = x; });
    var u = user();
    if (!o || (u.role === 'patient' && o.who !== u.name)){ el('rcBody').innerHTML = '<p>'+t('rc_none')+'</p>'; return; }
    var med = medById(o.med), p = phById(o.ph);
    el('rcBody').innerHTML = '<div class="paper"><div class="paper-top"><img src="logo.png" alt="'+t('brand')+'"><div><h2>'+t('rc_h')+'</h2><b>'+o.id+'</b></div></div>'+
      '<dl><dt>'+t('od_date')+'</dt><dd>'+fmtDate(o.t)+'</dd><dt>'+t('od_patient')+'</dt><dd>'+esc(o.who)+'</dd><dt>'+t('od_pharm')+'</dt><dd>'+nm(p)+' · '+nm(p,'area')+'</dd><dt>'+t('od_status')+'</dt><dd>'+t('os'+o.status)+'</dd></dl>'+
      '<table class="rtbl"><tr><th>'+t('od_item')+'</th><th>'+t('col_price')+'</th><th>×</th><th></th></tr><tr><td>'+nm(med)+' ('+fs(med)+')</td><td>'+num(med.price)+'</td><td>'+num(o.qty)+'</td><td>'+num(med.price*o.qty)+'</td></tr>'+
      '<tr><td colspan="3">'+t('od_fee')+'</td><td>'+num(FEE)+'</td></tr><tr class="tot"><td colspan="3">'+t('od_total')+' ('+t('egp')+')</td><td>'+num(orderTotal(o))+'</td></tr></table>'+
      '<p class="muted small">'+t('rc_demo')+' '+t('od_cod')+'</p><p class="safe small">'+t('safety')+'</p></div>'+
      '<div class="noprint acts"><button type="button" class="btn" onclick="window.print()">'+t('rc_print')+'</button> <a class="btn ghost" href="orders.html">'+t('back')+'</a></div>';
  }
};

PAGES.pharm = {
  phSel: null, tab: 'stock',
  init: function(){
    el('phSel').addEventListener('change', function(){ PAGES.pharm.phSel = el('phSel').value; PAGES.pharm.render(); });
    el('phFilter').addEventListener('input', PAGES.pharm.render);
    document.addEventListener('click', function(e){
      var s = e.target.closest ? e.target.closest('.seg') : null;
      if (s){ setOv(PAGES.pharm.phSel, s.getAttribute('data-m'), s.getAttribute('data-s')); PAGES.pharm.render(); toast(t('ph_saved')); }
      var tb = e.target.closest ? e.target.closest('[data-tab]') : null;
      if (tb){ PAGES.pharm.tab = tb.getAttribute('data-tab'); PAGES.pharm.render(); }
      var a = e.target.closest ? e.target.closest('[data-adv]') : null;
      if (a){ advanceOrder(a.getAttribute('data-adv')); PAGES.pharm.render(); }
    });
  },
  render: function(){
    if (!gate(['pharmacist','admin'])) return;
    var u = user(), P = PAGES.pharm;
    if (!P.phSel) P.phSel = u.ph || 'p1';
    var s = el('phSel');
    s.innerHTML = PHARMACIES.map(function(p){ return '<option value="'+p.id+'">'+nm(p)+' - '+nm(p,'area')+'</option>'; }).join('');
    s.value = P.phSel; s.disabled = u.role === 'pharmacist';
    el('phTabs').innerHTML = [['stock','ph_stock'],['orders','ph_orders']].map(function(x){ return '<button type="button" class="chip'+(P.tab===x[0]?' on':'')+'" data-tab="'+x[0]+'">'+t(x[1])+'</button>'; }).join('');
    el('phStock').style.display = P.tab === 'stock' ? '' : 'none';
    el('phOrders').style.display = P.tab === 'orders' ? '' : 'none';
    var f = norm(el('phFilter').value);
    var list = MEDS.filter(function(m){ return !f || norm(m.en+' '+m.ar+' '+ING[m.ing].en+' '+ING[m.ing].ar).indexOf(f) > -1; });
    el('phRows').innerHTML = list.map(function(m){
      var cur = stockOf(P.phSel, m.id);
      function b(st){ return '<button type="button" class="seg '+st+(cur===st?' on':'')+'" data-m="'+m.id+'" data-s="'+st+'">'+t('s_'+st)+'</button>'; }
      return '<div class="phrow"><div><b>'+nm(m)+'</b><div class="muted small">'+ingName(m)+' · '+fs(m)+'</div></div><div class="segs">'+b('in')+b('low')+b('out')+'</div></div>';
    }).join('');
    var mine = orders().filter(function(o){ return o.ph === P.phSel; });
    el('phOrdList').innerHTML = mine.length ? mine.map(function(o){ return orderCard(o, true); }).join('') : '<p class="muted">'+t('ph_no_orders')+'</p>';
  }
};

PAGES.admin = {
  init: function(){
    document.addEventListener('click', function(e){
      var d = e.target.closest ? e.target.closest('[data-del]') : null;
      if (d){ jset('ty_msgs', jget('ty_msgs', []).filter(function(m){ return m.id !== d.getAttribute('data-del'); })); PAGES.admin.render(); }
      var a = e.target.closest ? e.target.closest('[data-adv]') : null;
      if (a){ advanceOrder(a.getAttribute('data-adv')); PAGES.admin.render(); }
    });
    el('adReset').addEventListener('click', function(){ ['ty_stock_v2','ty_orders','ty_msgs'].forEach(function(k){ localStorage.removeItem(k); }); PAGES.admin.render(); toast(t('ad_reset_ok')); });
  },
  render: function(){
    if (!gate(['admin'])) return;
    var msgs = jget('ty_msgs', []), ords = orders(), out = 0;
    MEDS.forEach(function(m){ if (availCount(m.id) === 0) out++; });
    el('adStats').innerHTML = '<div><b>'+num(ords.length)+'</b><span>'+t('st_orders')+'</span></div><div><b>'+num(msgs.length)+'</b><span>'+t('st_msgs')+'</span></div><div class="r"><b>'+num(out)+'</b><span>'+t('st_out')+'</span></div>';
    el('adMsgs').innerHTML = msgs.length ? msgs.map(function(m){
      return '<div class="msg"><div><b>'+esc(m.name)+'</b> <span class="muted small">'+esc(m.reach || '')+' · '+fmtDate(m.t)+'</span><p>'+esc(m.text)+'</p></div><button type="button" class="btn small ghost" data-del="'+m.id+'">'+t('ad_del')+'</button></div>';
    }).join('') : '<p class="muted">'+t('ad_none')+'</p>';
    el('adOrds').innerHTML = ords.length ? ords.map(function(o){ return orderCard(o, true); }).join('') : '<p class="muted">'+t('ad_none')+'</p>';
  }
};

document.addEventListener('DOMContentLoaded', function(){
  var page = document.body.getAttribute('data-page'), P = PAGES[page];
  if (P && P.init) P.init();
  applyLang();
  if (page === 'home' && curMed) PAGES.home.pick(curMed, true);
});
