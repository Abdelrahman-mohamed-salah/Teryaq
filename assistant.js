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
  unknown:['مش فاهم قصدك. جرّب تكتبها بطريقة تانية، أو اكتب اسم الدوا اللي بتدور عليه.','I did not get that. Try writing it another way, or type the name of the medicine you are looking for.'],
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
  gosearch:['افتح صفحة البحث','Open the search page'],
  didy:['قصدك {x}؟','Did you mean {x}?'],
  didyAny:['قصدك أي واحد من دول؟','Did you mean one of these?'],
  didyHead:['مش لاقيين الاسم ده بالظبط. دي أقرب حاجة عندنا، شوف المادة الفعالة قبل ما تختار:','We do not have that exact name. Here is the closest we have, check the active ingredient before choosing:'],
  formNo:['الشكل اللي طلبته مش متوفر دلوقتي، دي أشكال تانية لنفس المادة. اسأل الصيدلي قبل ما تغيّر الشكل.','The form you asked for is not in stock right now. These are other forms of the same ingredient. Ask a pharmacist before switching form.'],
  help:['اكتب اسم الدوا اللي بتدور عليه، أو العَرَض اللي عندك (صداع، حرارة، حساسية…)، وأنا أقولك المتوفر وسعره وأقرب صيدلية.','Type the medicine name you are looking for, or your symptom (headache, fever, allergy…), and I will show what is in stock, the price and the nearest pharmacy.'],
  nameNo:['مفيش دوا بالاسم ده في البيانات اللي عندنا. جرّب اسم المادة الفعالة (زي باراسيتامول) أو اسم تاني للدوا، أو اسأل الصيدلي.','There is no medicine with that name in our data. Try the active ingredient (for example paracetamol) or another brand name, or ask a pharmacist.'],
  nearAsk:['حدد موقعك وأنا أوريك أقرب الصيدليات ليك.','Set your location and I will show the pharmacies nearest to you.'],
  nearH:['أقرب الصيدليات ليك:','Pharmacies nearest to you:'],
  nearNone:['مفيش صيدلية مسجلة إحداثياتها، فمقدرناش نحسب المسافة. تقدر تشوف كل الصيدليات من صفحة الخريطة.','No pharmacy has coordinates saved, so the distance cannot be worked out. You can see every pharmacy on the map page.'],
  mapAll:['كل الصيدليات على الخريطة','All pharmacies on the map'],
  upd_lbl:['آخر تحديث','Last update'],
  stale_tag:['البيانات ممكن تكون قديمة','Data may be out of date'],
  brandEq:['الاسم ده مش عندنا بالظبط، بس دي نفس المادة الفعالة: {x}. المتاح عندنا:','That name is not in our list, but this is the same active ingredient: {x}. Available with us:'],
  mic:['اتكلم بصوتك','Speak'],
  mic_on:['بيسمع… اتكلم','Listening… speak'],
  mic_no:['المتصفح مش سامح بالمايك. اسمحله من إعدادات الموقع.','The browser is blocking the mic. Allow it in the site settings.'],
  mic_empty:['مسمعناش حاجة، جرّب تاني.','We did not hear anything, try again.'],
  mic_err:['المايك مش شغال دلوقتي. اكتب بالعامية عادي.','The mic is not working now. Just type in your own words.']
};
var LANGI = function(){ return (typeof LANG !== 'undefined' && LANG === 'en') ? 1 : 0; };
function T(k, v){ var a = TXT[k], s = a ? a[LANGI()] : k; if (v) for (var x in v) s = s.split('{' + x + '}').join(v[x]); return s; }

/* ---- fixed knowledge (no dose, no diagnosis) ---- */
/* v18: أوصاف أكتر بكتير، بلهجة مصرية وفرانكو، مع الكلمات اللي بنقولها في الواقع */
var CATS = {
  pain:     {label:['الصداع والألم والسخونية','headache, pain and fever'], ing:['paracetamol','ibuprofen'],
             kw:['صداع','صدع','صداعه','صدعني','صدعت','راسي بتوجعني','راسي بوجعني','وجع راس','وجع دماغ','الم راس','الم في الراس','دماغي بتوجعني','دماغي بوجعني','وجع في الراس',
                 'سخونيه','سخونه','سخنيه','سخنه','سخن','سخون','حراره','حرارتي','حراره عاليه','حمي','محموم','جسمي سخن','حراره',
                 'وجع سنان','وجع سنه','وجع ضرس','ضرسي','ضرسي بوجعني','سناني','الم اسنان','اسناني بتوجعني','سنى بوجعني',
                 'انفلونزا','دور برد','برد','زكام','جسمي مكسر','مكسر','تكسير','وجع جسم','وجع في جسمي','جسمي بوجعني','وجع في العضم','وجع عضم',
                 'وجع بطن','مغص','تقلصات','وجع في بطني','بطني بتوجعني','وجع الدوره','الم الدوره','مغص الدوره','وجع ودن','ودني بتوجعني','الم في الاذن','وجع في الاذن',
                 'headache','fever','pain','toothache','flu','cold','period pain','body ache','ache','soda3','sda3','sodaa','7arara','7arara 3alya','sokhona','sokhoneya','waga3','wga3','waga3 ras','waga3 snan','mogass','dooor bard']},
  muscle:   {label:['وجع العضلات والمفاصل','muscle and joint pain'], ing:['ibuprofen','diclofenac'],
             kw:['عضلات','عضله','مفاصل','مفصل','ضهر','ضهري','ظهر','ظهري','ضهري بوجعني','رقبه','رقبتي','كتف','كتفي','ركبه','ركبتي','كوع','كواعي','التواء','لوي','شد عضلي','شد في العضل','روماتيزم','خشونه','فقرات','عرق النسا','وجع في ضهري','وجع في ركبتي','وجع في كتفي','وجع في رقبتي','وجع في المفاصل','وجع في العضل',
                 'muscle','joint','back pain','sprain','waga3 dahry','dahry','rekby','keta fy','3adalat','mafasel']},
  allergy:  {label:['الحساسية والرشح','allergy and runny nose'], ing:['cetirizine','loratadine','fexofenadine'],
             kw:['حساسيه','حساسية','حساسيه في الجو','حساسيه من الغبار','عطس','عطاس','بعطس','برشح','رشح','انف سايل','مناخيري سايله','مناخيري مسدوده','انفي مسدود','هرش','حكه','بتحكني','بتحك','جيوب','جيوبي','جيوبي بوجعني','حساسيه جلديه','حكه في جسمي','هرش في جسمي',
                 'allergy','sneeze','sneezing','itch','itchy','runny','hay fever','sinus','7asaseya','7asaseyya','3atas','hersh','7akka']},
  heartburn:{label:['الحموضة وحرقان المعدة','heartburn and acid'], ing:['pantoprazole','esomeprazole'],
             kw:['حموضه','حموضة','حرقان','حرقه','حرقان في المعده','حرقان المعده','حرقه في المعده','ارتجاع','معدتي','معدتي بتوجعني','المعده بتوجعني','حموضه في المعده','طعم حامي في بقي',
                 'heartburn','acid','reflux','gerd','7ar2an','7ar2an fel ma3da','7amoda']},
  diarrhea: {label:['الإسهال','diarrhea'], ing:['nifuroxazide'],
             kw:['اسهال','اسهال مائي','بطني بتجري','دخول الحمام كتير','بدخل الحمام كتير','بدخل الحمام','بروح الحمام كتير','بفضل في الحمام','كرشتي بتجري',
                 'diarrhea','diarrhoea','loose stool','eshal','es-haal','batny betegry']},
  /* فئات مفيش لها دوا في الكتالوج: بنقول الحقيقة بدل "مفهمتش" */
  cough:    {label:['الكحة','cough'], ing:[], kw:['كحه','كحة','بكح','بكحه','كحه ناشفه','كحه ببلغم','سعال','كحيت','cough','k7a','ko7a']},
  nausea:   {label:['الترجيع والغثيان','nausea and vomiting'], ing:[], kw:['ترجيع','بترجع','برجع','استفراغ','قيء','غثيان','حاسس اني هرجع','نفسي ارجع','vomit','nausea','targee3','targi3']},
  constip:  {label:['الإمساك','constipation'], ing:[], kw:['امساك','مش قادر ادخل الحمام','قعدتي في الحمام صعبه','constipat','emsak']},
  sleep:    {label:['النوم','sleep'], ing:[], kw:['مش قادر انام','مش بنام','ارق','سهران','سهر','insomnia','can not sleep']},
  dizzy:    {label:['الدوخة','dizziness'], ing:[], kw:['دوخه','دوخة','دايخ','دايخه','دوار','راسي بيلف','dizzy','daw5a']},
  skin:     {label:['الجلد','skin'], ing:[], kw:['حبوب','بثور','طفح','اكزيما','فطريات','جرح','حروق','حكه في جلدي','rash','acne','eczema','boils']},
  eye:      {label:['العين','eye'], ing:[], kw:['عيني','عينى','حرقان في العين','عيني حمرا','عيني بتدمع','عينى بتوجعني','eye','3eny']}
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

var DANGER = ['الم في الصدر','وجع في الصدر','وجع صدر','الم صدر','وجع في قلبي','ضيق نفس','ضيق تنفس','مش قادر اتنفس','مش قادر اخد نفسي','صعوبه في التنفس','اغماء','اغمي عليه','اغمي عليها','فقدان الوعي','نزيف','بيرجع دم','دم في','تشنج','جلطه','سكته','شلل','تورم الوش','تورم الحلق','تورم اللسان','تسمم','ابتلع','بلع علبه','بلع حبوب كتير','سم ','انتحار','chest pain','cannot breathe','fainting','bleeding','seizure','stroke','poison','overdose','waga3 fel sadr','m4 2ader atnafas'];
var PREG = ['حامل','حمل','حامل في','رضاعه','برضع','مرضع','pregnan','breastfeed','7amel','brod3'];
var KID = ['طفل','طفله','اطفال','رضيع','رضيعه','عيل','ابني','بنتي','ابنتي','بيبي','ولدي','baby','child','kid','toddler','tefl','3yal'];
var CHRONIC = ['سكر','السكر','سكري','ضغط','ضغطي','الضغط','كوليسترول','غده','الغده','قلب','قلبي','diabetes','blood pressure','cholesterol','thyroid','sokkar','da8t'];
var ABX = ['مضاد حيوي','مضادات حيويه','التهاب حلق','التهاب لوز','التهاب في الحلق','التهاب في الاذن','التهاب في العين','التهاب','عدوي','عدوى','صديد','antibiotic','infection','eltehab'];
var PAINANY = ['وجع','الم','بتوجعني','بيوجعني','بوجعني','وجعني','بتوجع','waga3','wga3','pain','ache'];
var NEARPH = ['اقرب صيدليه','اقرب صيدلية','اقرب صيدليات','صيدليه قريبه','صيدلية قريبة','فين صيدليه','فين صيدلية','صيدليات قريبه','nearest pharmacy'];
var GREET = ['ازيك','ازيكم','هاي','هلا','مرحبا','السلام عليكم','hello','hi','hey','صباح الخير','مساء الخير','good morning'];
var ASKD = ['عايز دوا','عاوز دوا','محتاج دوا','عايز دواء','محتاج دواء','عايز علاج','help'];
var STOP = ['عندي','عايز','عاوز','عايزه','محتاج','محتاجه','دوا','دواء','ادويه','علاج','لو','سمحت','من','فضلك','في','فيه','عند','انا','اي','ايه','ممكن','اشتري','ادور','دور','على','علي','ل','لل','للـ','بتاع','بتاعت','ده','دي','هل','ازاي','اخد','اكل','ياريت','لازم','موجود','متوفر','عندكم','حاسس','حاسه','بقيت','بقالي','فجاءه','النهارده','امبارح','الصبح','بالليل','كتير','شويه','اوي','جدا','جدا'];

/* ---- text helpers (v18: لهجة مصرية أوسع، فرانكو، وأخطاء كتابة) ---- */
/* توحيد الحروف + تحويل أرقام الفرانكو (3=ع 7=ح 2=ا 5=خ 6=ط 9=ص 8=ق 4=ث 0=و) */
function fnorm(s){
  var t = norm(String(s == null ? '' : s));
  return t.split(' ').map(function(w){
    if (/^[a-z0-9]+$/.test(w) && /\d/.test(w) && /[a-z]/.test(w)){
      return w.replace(/3/g,'ع').replace(/7/g,'ح').replace(/2/g,'ا').replace(/5/g,'خ').replace(/6/g,'ط').replace(/9/g,'ص').replace(/8/g,'ق').replace(/4/g,'ث').replace(/0/g,'و');
    }
    return w;
  }).join(' ');
}
function tokMatch(tok, kw){
  if (!tok || !kw) return false;
  if (tok === kw) return true;
  if (tok.indexOf(kw) === 0) return true;
  if (kw.length >= 4 && tok.indexOf(kw) > -1) return true;
  var t = tok, s;
  for (var i = 0; i < 3; i++){
    s = t.replace(/^(وال|بال|كال|فال|لل|ال|وب|ول|فب|بي|بت|بيس|بيم|هن|ه|و|ب|ل|ف|ت|ن|ي|م)/, '');
    if (s === t || !s) break;
    t = s;
    if (t === kw) return true;
    if (t.indexOf(kw) === 0) return true;
    if (kw.length >= 4 && t.indexOf(kw) > -1) return true;
  }
  return false;
}
function flev(a, b){
  var i, j, m = a.length, n = b.length, k;
  if (!m) return n; if (!n) return m;
  if (Math.abs(m - n) > 2) return 9;
  var prev = [], cur = [];
  for (j = 0; j <= n; j++) prev[j] = j;
  for (i = 1; i <= m; i++){
    cur = [i];
    for (j = 1; j <= n; j++){
      k = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + k);
    }
    prev = cur;
  }
  return prev[n];
}
/* غلطة كتابة واحدة في الكلمة = نفس الكلمة */
function closeEnough(tok, kw){
  if (kw.length < 5 || Math.abs(tok.length - kw.length) > 2) return false;
  return flev(tok, kw) <= (kw.length >= 7 ? 2 : 1);
}
function hasKw(text, kw){
  var k = fnorm(kw); if (!k) return false;
  var tk = text.split(' '), i;
  if (k.indexOf(' ') > -1){
    if (!/[\u0600-\u06FF]/.test(k)) return (' ' + text).indexOf(' ' + k) > -1;   /* لاتيني: الجملة زي ما هي */
    /* عربي: كل كلمة في الجملة لازم تكون موجودة (بأي تصريف/زيادة) */
    return k.split(' ').every(function(p){
      if (p.length < 2) return true;
      for (var j = 0; j < tk.length; j++){ if (tokMatch(tk[j], p) || closeEnough(tk[j], p)) return true; }
      return false;
    });
  }
  if (/[a-z]/.test(k)) return (' ' + text).indexOf(' ' + k) > -1;
  for (i = 0; i < tk.length; i++){
    if (tokMatch(tk[i], k)) return true;
    if (closeEnough(tk[i], k)) return true;
  }
  return false;
}
function anyKw(text, list){ for (var i = 0; i < list.length; i++) if (hasKw(text, list[i])) return true; return false; }
function catOf(text){
  var best = null, bn = 0;
  Object.keys(CATS).forEach(function(c){
    var n = 0;
    CATS[c].kw.forEach(function(k){ if (hasKw(text, k)) n += Math.min(3, k.length / 4); });
    if (n > bn){ bn = n; best = c; }
  });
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
    /* 1) داخل نطاق التوصيل  2) سعر حاطّته الصيدلية نفسها  3) الأقرب  4) الأرخص */
    var oa = dlvCheck(a.id).ok ? 0 : 1, ob = dlvCheck(b.id).ok ? 0 : 1;
    if (oa !== ob) return oa - ob;
    var pa = priceInfo(a.id, mid).src === 'ph' ? 0 : 1, pb = priceInfo(b.id, mid).src === 'ph' ? 0 : 1;
    if (pa !== pb) return pa - pb;
    if (byDist){ var da = phDist(a), db = phDist(b); if (da !== db) return (da === null ? 1e9 : da) - (db === null ? 1e9 : db); }
    return priceAt(a.id, mid) - priceAt(b.id, mid);
  });
  return {p:c[0], byDist:byDist};
}
function catTag(){ return ' <span class="catsrc">' + t('cat_short') + '</span>'; }
function medCard(m, city){
  var n = availCount(m.id, city), mi = minPriceInfo(m.id, city), mp = mi.v, b = n ? bestPh(m.id, city) : null;
  var h = '<div class="ai-med"><div class="ai-mh"><b>' + nm(m) + '</b><span>' + fs(m) + ' · ' + formName(m) + '</span></div>' +
    '<div class="ai-mr">' + (n ? '<span class="pill in">' + availN(n) + '</span>' : '<span class="pill out">' + T('out') + '</span>') +
    (mp !== null ? ' <b>' + num(mp) + ' ' + t('egp') + '</b>' + (mi.src === 'cat' ? catTag() : '') : '') + (RX_ING[m.ing] ? ' <span class="ai-rx">' + T('rxn') + '</span>' : '') + '</div>';
  if (b){
    var km = phDist(b.p), pi = priceInfo(b.p.id, m.id), dc = dlvCheck(b.p.id), sdB = staleDays(b.p.id, m.id);
    h += '<div class="ai-mp">' + (dc.ok === false ? t('rad_out') : (b.byDist ? T('near') : T('cheap'))) + ': <b>' + nm(b.p) + '</b> · ' + nm(b.p, 'area') + (km !== null ? ' · ' + kmText(km) : '') +
      ' · ' + num(pi.v) + ' ' + t('egp') + (pi.src === 'cat' ? catTag() : '') +
      ' · ' + T('upd_lbl') + ' ' + agoText(agoMin(b.p.id, m.id)) + (sdB !== null && sdB > 7 ? ' <span class="ai-stale">' + T('stale_tag') + '</span>' : '') + '</div>';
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
  if (!CATS[cat].ing.length) return (kid ? '<p class="ai-warn">' + esc(T('kid')) + '</p>' : '') + say(T('nocat'));   /* فئة مفيش لها دوا عندنا: نقول الحقيقة */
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
function ingOfQuery(text){
  var tk = text.split(' ').filter(function(w){ return w && w.length >= 4; }), map = {}, k, i, w;
  Object.keys(ING).forEach(function(kk){ map[norm(ING[kk].ar)] = kk; map[norm(ING[kk].en)] = kk; map[norm(kk)] = kk; });
  for (i = 0; i < tk.length; i++){
    if (map[tk[i]]) return map[tk[i]];
    if (tk[i].indexOf('ال') === 0 && map[tk[i].slice(2)]) return map[tk[i].slice(2)];
  }
  for (i = 0; i < tk.length; i++){
    w = tk[i];
    for (k in map){ if (k.length >= 6 && w.length >= 6 && (k.indexOf(w) === 0 || w.indexOf(k) === 0)) return map[k]; }
  }
  return null;
}
function formAskOf(text){
  var F = [['syrup',['شراب','شرب','syrup','suspension','معلق']],['supp',['لبوس','لبوسه','تحاميل','suppos','supp']],
           ['drops',['نقط','قطره','drops']],['inj',['حقن','امبول','فيال','injection','vial','ampoule']],
           ['capsule',['كبسول','كبسولات','capsule','caps']],['tablet',['قرص','اقراص','tab','tablet']],
           ['inhaler',['بخاخ','استنشاق','inhaler','spray']],['cream',['كريم','مرهم','cream','ointment','gel']]];
  for (var i = 0; i < F.length; i++){ for (var j = 0; j < F[i][1].length; j++){ if (hasKw(text, F[i][1][j])) return F[i][0]; } }
  return null;
}
function wordHas(name, q){
  var n = norm(name), i = n.indexOf(q);
  if (!q) return false;
  while (i > -1){
    var before = i === 0 ? ' ' : n.charAt(i - 1);
    if (!/[a-z0-9\u0600-\u06FF]/.test(before)) return true;
    i = n.indexOf(q, i + 1);
  }
  return false;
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
  var q = norm(String(text || '')).split(' ').filter(function(w){ return w && STOP.indexOf(w) < 0; }).join(' ');
  var ing = ingOfQuery(q), form = formAskOf(q), pool = hits.slice(), formMissed = false, same, fm;
  if (ing){
    same = pool.filter(function(m){ return m.ing === ing; });
    if (same.length) pool = same;
    else { same = MEDS.filter(function(m){ return m.ing === ing; }); if (same.length) pool = same; }
  }
  if (form){ fm = pool.filter(function(m){ return m.form === form; }); if (fm.length) pool = fm; else formMissed = true; }
  var exact = q ? pool.filter(function(m){ return wordHas(m.en + ' ' + m.ar, q); }) : [];
  var list = (exact.length ? exact : pool).slice(0, 3);
  var confident = !!exact.length || !!ing || (!!form && !formMissed);
  var h = say(confident ? T('match') : T('didyHead'));
  if (formMissed) h += '<p class="ai-warn">' + esc(T('formNo')) + '</p>';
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

/* ---- تخمين اسم الدوا لو مكتوب غلط (ستامول / سيتاموول / ايبوبرفين) ---- */
function simTok(a, b){
  if (a === b) return 1;
  if (a.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)) return 0.92;
  var mx = Math.max(a.length, b.length);
  if (Math.abs(a.length - b.length) > Math.ceil(mx * 0.45)) return 0;
  return 1 - flev(a, b) / mx;
}
function guessMeds(text){
  var qt = text.split(' ').filter(function(w){ return w.length >= 3 && STOP.indexOf(w) < 0 && !/^\d+$/.test(w); });
  if (!qt.length) return [];
  var out = [];
  MEDS.forEach(function(m){
    var names = [m.ar, m.en, m.ingLabel || '', (ING[m.ing] || {}).ar || '', (ING[m.ing] || {}).en || ''];
    var best = 0;
    names.forEach(function(n){
      fnorm(n).split(' ').forEach(function(w){
        if (w.length < 4 || /^\d+$/.test(w) || STOP.indexOf(w) > -1) return;
        for (var i = 0; i < qt.length; i++){ var s = simTok(w, qt[i]); if (s > best) best = s; }
      });
    });
    if (best >= 0.74) out.push({m:m, s:best});
  });
  out.sort(function(a, b){ return b.s - a.s; });
  var seen = {}, list = [];
  out.forEach(function(x){ var k = x.m.ing + '|' + x.m.form + '|' + (x.m.strength || ''); if (!seen[k]){ seen[k] = 1; list.push(x); } });
  return list.slice(0, 4);
}
function answerGuess(list, kid, city){
  var top = list[0];
  var confident = (list.length === 1) || (top.s >= 0.9 && (!list[1] || (top.s - list[1].s) >= 0.06));
  if (kid) return {html: say(T('didy', {x: nmRaw(top.m)})) + '<p class="ai-warn">' + esc(T('kid')) + '</p>' + medCard(top.m, city) + locBtn()};
  if (confident) return {html: '<p><b>' + T('didy', {x: nm(top.m)}) + '</b></p>' + medCard(top.m, city) + locBtn()};
  var chips = list.slice(0, 3).map(function(x){ return '<button type="button" class="btn small ghost" data-ai-pick="' + esc(x.m.id) + '">' + nm(x.m) + '</button>'; }).join('');
  return {html: '<p><b>' + T('didyAny') + '</b></p><div class="ai-guess">' + chips + '</div>'};
}

/* ---- main flow ---- */
var busy = false, lastQ = '', lastAt = 0, LAST_AI = 0;
function finish(html){
  return html + '<p class="ai-doc">' + esc(DOCTOR[LANGI()]) + '</p>';   /* the one place the doctor line is added */
}
/* ---- أسماء تجارية معروفة عندنا بمادتها الفعالة (لو كتب اسم براند مش موجود) ---- */
var BRANDS = {
  'بانادول':'paracetamol','بنادول':'paracetamol','panadol':'paracetamol','سيتامول':'paracetamol','cetamol':'paracetamol','باراسيتامول':'paracetamol','paracetamol':'paracetamol','باراسيتاموول':'paracetamol','ستامول':'paracetamol',
  'بروفين':'ibuprofen','brufen':'ibuprofen','ايبوبروفين':'ibuprofen','ايبوبرفين':'ibuprofen','ibuprofen':'ibuprofen','بروفينال':'ibuprofen',
  'فولتارين':'diclofenac','voltaren':'diclofenac','ديكلوفيناك':'diclofenac','ديكلوفين':'diclofenac',
  'زيرتك':'cetirizine','zyrtec':'cetirizine','سيتريزين':'cetirizine','سيترزين':'cetirizine','سيتريزين':'cetirizine',
  'كلاريتين':'loratadine','claritine':'loratadine','لوراتادين':'loratadine',
  'تلفاست':'fexofenadine','telfast':'fexofenadine','فيكسوفينادين':'fexofenadine',
  'كنترولوك':'pantoprazole','controloc':'pantoprazole','بانتوبرازول':'pantoprazole',
  'نيكسيوم':'esomeprazole','nexium':'esomeprazole','ايزوميبرازول':'esomeprazole',
  'اوجمنتين':'amoxclav','اوچمنتين':'amoxclav','augmentin':'amoxclav','اموكسيكلاف':'amoxclav',
  'ارسيوفيوريل':'nifuroxazide','ercefuryl':'nifuroxazide','نيفوروكسازيد':'nifuroxazide',
  'فنتولين':'salbutamol','ventolin':'salbutamol','سالبيوتامول':'salbutamol',
  'جلوكوفاج':'metformin','glucophage':'metformin','ميتفورمين':'metformin',
  'كونكور':'bisoprolol','concor':'bisoprolol','بيسوبرولول':'bisoprolol',
  'التروكسين':'levothyroxine','eltroxin':'levothyroxine','ليفوثيروكسين':'levothyroxine',
  'ليبيتور':'atorvastatin','lipitor':'atorvastatin','اتورفاستاتين':'atorvastatin'
};
function brandOf(text){
  var tk = text.split(' '), keys = Object.keys(BRANDS), i, j, k;
  for (i = 0; i < tk.length; i++){
    if (tk[i].length < 4) continue;
    for (j = 0; j < keys.length; j++){
      k = fnorm(keys[j]);
      if (tokMatch(tk[i], k) || closeEnough(tk[i], k)) return BRANDS[keys[j]];
    }
  }
  return null;
}
function answerBrand(ing, kid, city){
  var ms = MEDS.filter(function(m){ return m.ing === ing && (kid ? kidForm(m) : adultForm(m)); });
  ms.sort(function(a, b){
    return (inStock(b, city) ? 1 : 0) - (inStock(a, city) ? 1 : 0) || ((minPrice(a.id, city) || 1e9) - (minPrice(b.id, city) || 1e9));
  });
  var h = '<p><b>' + T('brandEq', {x: nm(ING[ing] || {en:ing, ar:ing})}) + '</b></p>';
  if (kid) h += '<p class="ai-warn">' + esc(T('kid')) + '</p>';
  if (!ms.length) return {html: h + say(T('nocat'))};
  return {html: h + ms.slice(0, 3).map(function(m){ return medCard(m, city); }).join('') + locBtn()};
}

function answerNearest(city){
  var list = phList(city).slice(), h;
  if (!USERLOC){
    return {html: say(T('nearAsk')) + '<p><button type="button" class="btn small ghost" data-ai-loc="1">' + T('loc') + '</button></p>' +
      '<p><a class="btn small ghost" href="map.html">' + T('mapAll') + '</a></p>'};
  }
  list = list.filter(function(p){ return phDist(p) !== null; });
  if (!list.length) return {html: say(T('nearNone'))};
  list.sort(function(a, b){ return phDist(a) - phDist(b); });
  h = say(T('nearH'));
  h += list.slice(0, 3).map(function(p){
    var km = phDist(p), dc = dlvCheck(p.id), fe = dlvFee(p.id);
    return '<div class="ai-med ai-prow"><div class="ai-mh"><b>' + nm(p) + '</b><span>' + nm(p, 'area') + '</span></div><div class="ai-mr">' +
      '<span class="pill ' + (dc.ok ? 'in' : 'out') + '">' + (dc.ok ? kmText(km) : t('rad_out')) + '</span>' +
      (dc.ok && fe !== null ? ' <b>' + t('dlv_fee_short', {n:num(fe)}) + '</b>' : '') + '</div>' +
      '<div class="ai-src">' + T('upd_lbl') + ' ' + (phLastUpd(p.id) === null ? '-' : agoText(phLastUpd(p.id))) + '</div></div>';
  }).join('');
  return {html: h};
}
function localRead(text){
  text = fnorm(text);
  var kid = anyKw(text, KID), city = curCity(), cat, hits, g, br;
  if (anyKw(text, DANGER)) return answerCategory('emergency', kid, city);
  if (anyKw(text, PREG)) return answerCategory('pregnancy', kid, city);
  if (anyKw(text, ABX)) return answerCategory('antibiotic', kid, city);
  if (anyKw(text, CHRONIC)) return answerCategory('chronic', kid, city);
  if (anyKw(text, NEARPH)) return answerNearest(city);
  if (anyKw(text, GREET)) return {html: say(T('hello'))};
  hits = nameHits(text);
  cat = catOf(text);
  if (hits.length && !cat) return {html:answerNames(hits, kid, city, text)};
  if (cat) return answerCategory(cat, kid, city);
  br = brandOf(text);
  if (br) return answerBrand(br, kid, city);
  if (anyKw(text, PAINANY)) return answerCategory('pain', kid, city);
  if (hits.length) return {html:answerNames(hits, kid, city, text)};
  g = guessMeds(text);
  if (g.length) return answerGuess(g, kid, city);
  if (anyKw(text, ASKD)) return {html: say(T('help'))};
  if (text.replace(/\s+/g, '').length >= 3) return {html: say(T('nameNo')) + '<p><a class="btn small ghost" href="finder.html">' + T('gosearch') + '</a></p>'};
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
  if (window.__aiMicStop) window.__aiMicStop();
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
      '<form id="aiForm" autocomplete="off"><input id="aiIn" maxlength="160" placeholder="' + esc(T('ph')) + '" aria-label="' + esc(T('title')) + '"><button type="button" class="ai-mic" id="aiMic" aria-label="' + esc(T('mic')) + '" aria-pressed="false"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button><button class="btn" type="submit">' + T('go') + '</button></form>' +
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

  /* المايك (v18): كلام عربي يتحوّل نص ويتسأل على طول. لو المتصفح مش داعم، الزرار بيتشال خالص. */
  (function(){
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition, mb = el('aiMic');
    if (!mb) return;
    if (!SR){ if (mb.parentNode) mb.parentNode.removeChild(mb); return; }
    var rec = null, on = false;
    function off(){ on = false; if (mb){ mb.classList.remove('on'); mb.setAttribute('aria-pressed', 'false'); mb.setAttribute('aria-label', T('mic')); } }
    function stopMic(){ try { if (rec) rec.stop(); } catch(e){} off(); }
    window.__aiMicStop = stopMic;
    mb.addEventListener('click', function(){
      if (on){ stopMic(); return; }
      if (busy) return;
      try {
        rec = new SR();
        rec.lang = (typeof LANG !== 'undefined' && LANG === 'en') ? 'en-US' : 'ar-EG';
        rec.interimResults = false;
        rec.continuous = false;
        rec.maxAlternatives = 1;
        rec.onstart = function(){ on = true; mb.classList.add('on'); mb.setAttribute('aria-pressed', 'true'); mb.setAttribute('aria-label', T('mic_on')); };
        rec.onend = off;
        rec.onerror = function(e){
          off();
          var c = e && e.error;
          if (typeof toast !== 'function') return;
          if (c === 'not-allowed' || c === 'service-not-allowed') toast(T('mic_no'));
          else if (c === 'no-speech') toast(T('mic_empty'));
          else if (c !== 'aborted') toast(T('mic_err'));
        };
        rec.onresult = function(ev){
          var r = ev.results && ev.results[0] && ev.results[0][0];
          var txt = r ? String(r.transcript || '').replace(/[\u0000-\u001f]/g, ' ').trim() : '';
          if (!txt) return;
          el('aiIn').value = '';
          ask(txt);
        };
        rec.start();
      } catch(e){ off(); if (typeof toast === 'function') toast(T('mic_err')); }
    });
  })();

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
    b = e.target.closest('[data-ai-pick]');
    if (b){
      var gm = (typeof medById === 'function') ? medById(b.getAttribute('data-ai-pick')) : null;
      if (gm) ask(nmRaw(gm));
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
window.TeryaqAI = {read: function(s){ var r = localRead(norm(s)); return r ? finish(r.html) : null; }, doctorLine: function(){ return DOCTOR[LANGI()]; }, probe: function(s){ var r = localRead(norm(s)); return r ? {ok:1, html:r.html} : {ok:0}; }};
})();
