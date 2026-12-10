/* Teryaq - plain JavaScript, no build step, no server. Data is kept in this browser (localStorage). */

/* v17: the assistant is one round floating button on every page. It is loaded from here so no page
   needs extra tags, and it does nothing until the customer taps the button. */
(function(){
  if (window.__TYAI_LOADED) return;
  window.__TYAI_LOADED = 1;
  var head = document.head || document.getElementsByTagName('head')[0];
  if (head && !document.getElementById('aiCss')){
    var l = document.createElement('link');
    l.id = 'aiCss'; l.rel = 'stylesheet'; l.href = 'assistant.css';
    head.appendChild(l);
  }
  var b = document.body || head;
  if (b){
    var sc = document.createElement('script');
    sc.src = 'assistant.js?v=23'; sc.async = false;
    b.appendChild(sc);
  }
})();

/* v18: pharmacy ratings. One small style block so no page needs extra CSS for the stars. */
(function(){
  if (document.getElementById('rateCss')) return;
  var st = document.createElement('style');
  st.id = 'rateCss';
  st.textContent = '.rbadge{display:inline-block;background:#fff6e0;color:#a15c00;border-radius:999px;padding:1px 9px;font-size:12px;font-weight:700;white-space:nowrap;vertical-align:middle;margin-inline-start:6px}' +
    '.rbox{margin-top:10px;padding:10px 12px;border:1.5px dashed var(--line);border-radius:16px}' +
    '.rstars{display:inline-flex;gap:2px;align-items:center;direction:ltr}' +
    '.rstar{background:none;border:0;padding:0 3px;font-size:26px;line-height:1;cursor:pointer;color:#c9d6dd}' +
    '.rstar.on{color:#e8a317}' +
    '.rbox textarea{width:100%;box-sizing:border-box;min-height:46px;margin-top:8px;font-size:15px}' +
    '.rbox .acts{margin-top:8px}';
  (document.head || document.documentElement).appendChild(st);
})();

/* ============ texts: key: [arabic, english] ============ */
var TX = {
ocr_h:['اقرأ روشتة بصورة','Read a prescription photo'], ocr_sub:['صوّر الروشتة، ونحاول نقرا أسماء الأدوية ونطلع كل دوا في البحث.','Photograph the prescription and we will try to read the medicine names and open each one in search.'],
ocr_btn:['اختار صورة الروشتة','Choose prescription photo'], ocr_wait:['بنقرا الصورة… أول مرة ممكن تاخد شوية وقت.','Reading the image… the first time can take a moment.'],
ocr_none:['مفيش نص واضح في الصورة. جرّب صورة أوضح وإضاءة أحسن.','No clear text in that image. Try a sharper photo with better light.'],
ocr_nomatch:['لقينا نص، بس مفيش دوا معروف في البيانات.','We found text, but no medicine we know in the data.'],
ocr_found:['لقينا في الروشتة:','Found in the prescription:'], ocr_img_only:['الملف لازم يكون صورة.','That file is not an image.'],
ocr_fail:['مش عرفنا نقرا الصورة. جرّب صورة تانية.','We could not read that image. Try another one.'],
ocr_note:['بيقرا النص المطبوع الواضح بس. مش تشخيص، ومش بيقترح بديل، والصيدلي هو اللي بيراجع الروشتة.','Reads clear printed text only. Not a diagnosis, it never suggests a substitute, and the pharmacist still reviews the prescription.'],
ocr_exact:['مطابق للجرعة','matches the strength'],
ocr_check:['الجرعة أو الشكل مش واضح في الصورة. دي أقرب أدوية، راجع الجرعة والشكل في الروشتة واختار الصح.','The strength or form is not clear from the photo. These are the closest matches, check the strength and form on the prescription and pick the right one.'],
/* --- v12: cart, cancel, filters, map, pwa --- */
os5:['ملغي','Cancelled'], cancel_btn:['إلغاء الطلب','Cancel order'], cancel_q:['تلغي الطلب ده؟ مش هينفع ترجع بعده.','Cancel this order? This cannot be undone.'],
cancel_ok:['الطلب اتلغى.','Order cancelled.'], cancel_late:['مش ينفع تلغي بعد ما الصيدلية وافقت على الطلب.','You cannot cancel after the pharmacy confirmed it.'],
cart_add:['أضف للسلة','Add to cart'], cart:['السلة','Cart'], cart_n:['السلة ({n})','Cart ({n})'], cart_open:['اعرض السلة','View cart'],
cart_empty:['السلة فاضية.','Your cart is empty.'], cart_other:['السلة فيها أدوية من صيدلية تانية. نبدأ سلة جديدة؟','Your cart has medicines from another pharmacy. Start a new cart?'],
cart_clear:['امسح السلة','Clear cart'], cart_added:['اتضاف للسلة.','Added to cart.'], cart_one_ph:['الطلب الواحد من صيدلية واحدة.','One order comes from one pharmacy.'],
ord_items_n:['{n} أدوية','{n} medicines'], od_items:['أدوية الطلب','Order items'], od_rm:['حذف','Remove'],
fulfil_h:['توصيل ولا استلام؟','Delivery or pickup?'], fulfil_dlv:['توصيل للعنوان','Deliver to my address'], fulfil_pick:['أستلم من الصيدلية','I will pick it up'],
addr_street:['الشارع','Street'], addr_area:['المنطقة','Area'], addr_bldg:['رقم العمارة / الدور','Building / floor'], addr_land:['علامة مميزة','Landmark'], addr_notes:['ملاحظات للمندوب (اختياري)','Notes for the courier (optional)'],
addr_need:['اكتب الشارع والمنطقة ورقم العمارة.','Enter street, area and building number.'], pickup_addr:['استلام من الصيدلية','Pickup from the pharmacy'],
filt_h:['فلتر وترتيب','Filter and sort'], filt_avail:['المتوفر بس','In stock only'], filt_near:['الأقرب ليّا','Nearest to me'], filt_max:['أقصى سعر','Max price'],
filt_reset:['مسح الفلاتر','Clear filters'], sort_by:['ترتيب','Sort'], sort_dist:['الأقرب','Nearest'], sort_price:['الأرخص','Cheapest'], sort_name:['الاسم','Name'],
filt_none:['مفيش صيدلية مطابقة للفلتر ده. جرّب تشيل الفلتر.','No pharmacy matches these filters. Try clearing them.'],
nav_map:['الخريطة','Map'], map_h:['خريطة الصيدليات','Pharmacy map'], map_sub:['كل صيدلية على الخريطة، وبعدها بالكيلومتر. اضغط العلامة تشوف تفاصيلها.','Every pharmacy on the map with its distance. Tap a pin for details.'],
map_none:['مفيش صيدلية بموقع محدد لحد دلوقتي.','No pharmacy has a saved location yet.'], map_noloc:['صيدليات من غير موقع على الخريطة','Pharmacies without a map location'],
map_go:['افتح في خرائط جوجل','Open in Google Maps'], map_order:['اطلب من الصيدلية','Order from this pharmacy'], map_you:['موقعك','You are here'],
loc_wait:['بنجيب موقعك…','Getting your location…'],
pwa_off:['مفيش نت دلوقتي. الصفحات اللي زرتها بتفتح من الكاش، والبيانات بتتحدث لما النت يرجع.','You are offline. Pages you visited open from the cache; data refreshes when the connection is back.'],
pwa_off_go:['روح للبحث','Go to search'],
ar_one_ph:['صيدلية واحدة','one pharmacy'], ar_two_ph:['صيدليتين','two pharmacies'],
nav_health:['صحتي','My health'], map_open:['الموقع على الخريطة','Open on map'], ad_pm_map:['رابط الموقع من خرائط جوجل (اختياري)','Google Maps link (optional)'], ad_pm_map_h:['افتح الصيدلية في خرائط جوجل، اضغط مشاركة، انسخ الرابط والصقه هنا.','Open the pharmacy in Google Maps, tap Share, copy the link and paste it here.'], ad_map_bad:['الرابط لازم يبدأ بـ https://','The link must start with https://'],
au_h_title:['اختياري: عندك مرض مزمن؟','Optional: do you have a chronic condition?'], au_h_note:['علشان نفكرك بميعاد تجديد أدويتك. بتتحفظ في حسابك بس، ومش بتظهر للصيدلي ولا للمندوب. تقدر تعدلها أو تمسحها في أي وقت.','So we can remind you to refill your medicines. It is saved on your account only and is never shown to pharmacists or couriers. You can change or delete it any time.'],
c_dia:['سكر','Diabetes'], c_hyp:['ضغط','Hypertension'], c_asth:['ربو','Asthma'], c_oth:['حاجة تانية','Other'], au_h_consent:['أوافق إن ترياق يحفظ ده في حسابي.','I agree Teryaq saves this on my account.'], au_h_need:['علّم على الموافقة لو اخترت مرض.','Tick the consent box if you choose a condition.'],
hl_h:['صحتي','My health'], hl_sub:['خاص بيك بس. الصيدلي والمندوب مش بيشوفوه.','Private to you. Pharmacists and couriers do not see it.'], hl_cond:['الأمراض المزمنة','Chronic conditions'], hl_save:['حفظ','Save'], hl_saved:['اتحفظ.','Saved.'], hl_del:['امسح كل بياناتي الصحية','Delete all my health data'], hl_del_ok:['اتمسحت.','Deleted.'], hl_del_q:['تمسح الحالات والأدوية المسجلة؟','Delete the saved conditions and medicines?'],
hl_meds:['أدويتي المنتظمة','My regular medicines'], hl_med_name:['اسم الدوا','Medicine name'], hl_days:['بيكفي كام يوم','Lasts how many days'], hl_last:['آخر مرة جبته','Last refill date'], hl_add:['أضف','Add'], hl_none:['مفيش أدوية مسجلة لسه.','No medicines saved yet.'], hl_refill:['جبته النهارده','Refilled today'], hl_rm:['حذف','Remove'], hl_next:['التجديد:','Refill by:'],
hl_over:['فات ميعاد التجديد','Refill is overdue'], hl_today:['التجديد النهارده','Refill today'], hl_in:['فاضل {n} يوم','{n} days left'], hl_bad:['اكتب اسم الدوا وعدد الأيام وتاريخ صحيح.','Enter the medicine name, days and a valid date.'],
hl_note:['التذكير بيحسب من التاريخ اللي بتكتبه بس، وبيظهر هنا وفي صفحة البحث. مفيش جرعات ولا نصايح طبية. اسأل الصيدلي أو الدكتور.','Reminders are counted from the date you enter and show here and on the search page. No doses or medical advice. Ask your pharmacist or doctor.'],
hb_title:['تذكير بتجديد الدوا','Refill reminder'], hb_go:['افتح صحتي','Open My health'],
brand:['ترياق','Teryaq'], tagline:['صحتك .. أقرب إليك','Your health, closer to you'],
safety:['معلومات فقط وليست نصيحة طبية. مفيش جرعات هنا. اسأل الصيدلي أو الدكتور قبل أي تغيير.','Information only, not medical advice. No doses here. Ask the pharmacist or doctor before any change.'],
nav_find:['ابحث عن دواء','Find medicine'], nav_short:['النواقص','Shortages'], nav_about:['قصتنا','Our story'], nav_contact:['تواصل معنا','Contact'],
nav_orders:['طلباتي','My orders'], nav_ph:['شاشة الصيدلي','Pharmacist'], nav_admin:['الإدارة','Admin'], signin:['دخول','Sign in'], signout:['خروج','Sign out'], menu:['القائمة','Menu'],
lang:['English','العربية'],
h1:['الدوا ناقص؟ نلاقيهولك.','Medicine missing? We find it.'],
sub:['اكتب اسم الدواء أو مادته الفعالة. تشوف مين عنده، ولو ناقص تشوف بدايله.','Type a medicine or its active ingredient. See who has it, or what shares the same ingredient.'],
ph_search:['اكتب اسم الدواء…','Type a medicine…'], city_all:['كل المدن','All cities'],
no_match:['مالقيناش دواء بالاسم ده في بيانات العرض. جرّب اسم تاني أو المادة الفعالة.','Nothing with that name in the demo data. Try another name or the active ingredient.'],
how_h:['إزاي بنشتغل','How it works'],
how1t:['تبحث','You search'], how1d:['بالعربي أو الإنجليزي. حتى لو كتبت الاسم غلط شوية.','Arabic or English. Small typos are fine.'],
how2t:['تشوف الصورة كاملة','You see the full picture'], how2d:['كل صيدلية: عندها الدوا ولا لأ، وآخر تحديث امتى. ولو ناقص تظهر المواد المشابهة.','Every pharmacy: in stock or not, and when it was updated. If it is missing, same-ingredient options appear.'],
how3t:['تطلب لحد بيتك','You order to your door'], how3d:['اختار الصيدلية وتابع الطلب لحد ما المندوب يوصل، وخد إيصال.','Pick a pharmacy, follow the order until the rider arrives, and print a receipt.'],
quote:['"الأسوأ إنك تلف على أربع صيدليات وتكتشف إن الدوا ناقص في كلهم."','"The worst part is walking to four pharmacies and finding it missing in all of them."'],
active:['المادة الفعالة','Active ingredient'], strength:['التركيز','Strength'], form:['الشكل','Form'], price:['السعر','Price'], egp:['جنيه','EGP'],
rx:['غالبًا بتحتاج روشتة','Usually needs a prescription'], rx_hint:['اعرض الروشتة على الصيدلي.','Show the prescription to the pharmacist.'],
sum_ok:['متوفر في {n} من {t} صيدليات','In stock at {n} of {t} pharmacies'], sum_low:['على وشك النفاد: كمية قليلة في {n} من {t}','Almost out: small quantity at {n} of {t}'], sum_bad:['غير متوفر حاليًا في أي صيدلية','Out of stock at every pharmacy right now'],
s_in:['متوفر','In stock'], s_low:['على وشك النفاد','Almost out'], s_out:['غير متوفر','Out of stock'], upd:['آخر تحديث','Updated'],
ago_now:['الآن','just now'], ago_min:['منذ {n} دقيقة','{n} min ago'], ago_h:['منذ {n} ساعة','{n} h ago'], ago_d:['منذ {n} يوم','{n} d ago'],
h24:['24 ساعة','24h'], confirm:['اتصل بالصيدلية للتأكيد قبل ما تروح.','Call the pharmacy to confirm before you go.'], pharm_title:['الصيدليات','Pharmacies'],
order_btn:['اطلب توصيل','Order delivery'],
au_phone:['رقم الموبايل (علشان المندوب يكلمك)','Mobile number (so the courier can call you)'], au_phone_bad:['اكتب رقم موبايل مصري صحيح، زي 01012345678.','Enter a valid Egyptian mobile number, like 01012345678.'], od_phone:['موبايل','Mobile'],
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
ct_h1:['كلمنا','Say hello'], ct_sub:['عندك فكرة أو لقيت مشكلة؟ اكتبلنا.','Got an idea or found a problem? Write to us.'],
ct_name:['الاسم','Name'], ct_reach:['طريقة التواصل (اختياري)','How to reach you (optional)'], ct_msg:['رسالتك','Your message'], ct_send:['إرسال','Send'],
ct_ok:['وصلت رسالتك واتحفظت للأدمن. (تجريبي: بتتحفظ في المتصفح ده بس.)','Your message was saved for the admin. (Demo: saved in this browser only.)'],
ct_note:['ده موقع تجريبي: مفيش رقم تليفون أو إيميل حقيقي هنا. الرسائل بتظهر في شاشة الأدمن.','This is a demo site: no real phone or email here. Messages show up on the admin screen.'], ct_map:['موقع تجريبي: الإسكندرية','Demo location: Alexandria'],
role_patient:['مريض','Patient'], role_pharmacist:['صيدلي','Pharmacist'], role_admin:['أدمن','Admin'],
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
ph_no_orders:['مفيش طلبات لصيدليتك.','No orders for this pharmacy.'], next_step:['الخطوة الجاية: {s}','Next: {s}'], done:['اكتمل','Done'],
ad_h1:['لوحة الأدمن','Admin dashboard'], ad_msgs:['رسائل التواصل','Contact messages'], ad_orders:['كل الطلبات','All orders'], ad_none:['مفيش حاجة لسه.','Nothing yet.'], ad_del:['حذف','Delete'],
st_orders:['طلب','orders'], st_msgs:['رسالة','messages'], st_out:['دواء ناقص','medicines out']
};
var LANG = localStorage.getItem('ty_lang') || 'ar';
var lp = /[?&]lang=(ar|en)/.exec(location.search); if (lp) LANG = lp[1];

(function(o){ for (var k in o) TX[k] = o[k]; })({
del_tab:['التوصيل والموقع','Delivery & location'], del_h:['التوصيل والموقع','Delivery and location'],
del_note:['لما تقفل التوصيل، العميل هيشوف "استلام من الصيدلية" ومش هيدفع رسوم توصيل ولا عنوان.','When delivery is off, customers see "Pickup from the pharmacy" with no delivery fee and no address.'],
del_state_on:['التوصيل: متاح (دوس تقفله)','Delivery: on (tap to turn off)'], del_state_off:['التوصيل: مقفول (دوس تفتحه)','Delivery: off (tap to turn on)'],
del_saved:['اتحفظ','Saved'],
loc_h:['موقع الصيدلية','Pharmacy location'],
loc_ll:['الصق رابط خرائط جوجل أو الإحداثيات','Paste a Google Maps link or the coordinates'],
loc_ll_ph:['31.1340, 30.1336','31.1340, 30.1336'],
loc_save:['حفظ الموقع','Save location'], loc_cur:['الإحداثيات المحفوظة:','Saved coordinates:'],
loc_none:['لسه مفيش إحداثيات محفوظة، فالمسافات والتوصيل المتوقع مش بيظهروا للعميل.','No coordinates saved yet, so distance and ETA stay hidden from customers.'],
loc_bad:['مش لاقيين إحداثيات في اللي كتبته. افتح الصيدلية على جوجل ماب، دوس مشاركة وانسخ الرابط، أو الصق الإحداثيات زي 31.1340, 30.1336','No coordinates found in that. Open the pharmacy on Google Maps, tap Share and copy the link, or paste coordinates like 31.1340, 30.1336'],
loc_ok:['الموقع اتحفظ','Location saved'],
pickup:['استلام من الصيدلية','Pickup from the pharmacy'],
pickup_note:['الصيدلية دي مقفولة التوصيل دلوقتي، فتقدر تستلم الدوا منها بنفسك من غير عنوان ولا رسوم توصيل.','This pharmacy is not delivering right now, so you pick the medicine yourself, with no address and no delivery fee.'],
pickup_fee:['استلام من الصيدلية (بدون رسوم توصيل)','Pickup (no delivery fee)'],
pickup_plain:['استلام من الصيدلية: من غير عنوان ومن غير رسوم توصيل.','Pickup from the pharmacy: no address and no delivery fee.'],
od_sum_pick:['الإجمالي: {n} جنيه (بدون توصيل - استلام من الصيدلية)','Total: {n} EGP (pickup, no delivery)'],
sql_need:['لازم تشغّل ملف teryaq_delivery_settings.sql في Supabase الأول.','Run teryaq_delivery_settings.sql in Supabase first.']
});

/* v23: فحص السلة، الروشتة، بيانات قديمة، أرقام الصيدليات، اطلب تاني */
(function(o){ for (var k in o) TX[k] = o[k]; })({
safe_h:['تنبيه أمان','Safety check'],
safe_same:['في السلة أكتر من دوا بنفس المادة الفعالة: {x}.','More than one item in the cart has the same active ingredient: {x}.'],
safe_max_h:['الحد الأقصى اليومي للكبار من {x}','Adult daily maximum of {x}'],
safe_max_u:['في اليوم، والجرعة بتحددها الصيدلية أو الدكتور.','per day, and the pharmacist or doctor sets your dose.'],
safe_doctor:['{x}: الجرعة بتحددها الصيدلية أو الدكتور، فاسأل قبل ما تاخد الاتنين مع بعض.','{x}: the dose is set by the pharmacist or doctor, so ask before taking both together.'],
safe_ok:['فهمت، هراجع الصيدلي قبل ما أستلم','I understand, I will check with the pharmacist'],
safe_need:['لازم تأكد إنك شفت تنبيه الأمان الأول.','Please confirm you have read the safety check first.'],
addr_saved:['العنوان ده محفوظ من آخر طلب — عدّله لو اتغيّر.','This address is saved from your last order, edit it if it changed.'],
stale_tag:['البيانات ممكن تكون قديمة','Data may be out of date'],
stale_ord:['الطلب مقفول لحد ما الصيدلية تحدّث مخزونها','Ordering is paused until the pharmacy updates its stock'],
stale_old:['آخر تحديث للمخزون بقاله أكتر من ٣٠ يوم، فمش بناخد طلب من الصيدلية دي غير لما تحدّث. اضغط «بلغني لما يرجع» ونقولك أول ما يتحدّث.','This stock has not been updated in over 30 days, so orders to this pharmacy are paused until it updates. Tap the notify button and we will tell you when it does.'],
upd_lbl:['آخر تحديث','Last update'],
ph_call_btn:['اتصل','Call'],
ph_wa_btn:['واتساب','WhatsApp'],
ph_nophone:['مفيش رقم متسجل للصيدلية دي.','No phone number is saved for this pharmacy.'],
re_btn:['اطلب تاني','Order again'],
re_none:['اللي في الطلب ده مش متوفر دلوقتي في نفس الصيدلية.','Nothing from that order is in stock at the same pharmacy right now.'],
re_ok:['رجّعنا نفس الطلب للسلة. راجعه وأكّد.','We put the same items back in the cart. Review and confirm.'],
re_some:['رجّعنا اللي متوفر بس من نفس الطلب.','We added only the items that are in stock.'],
rx_read:['اللي قاريناه من الصورة','What we read from the photo'],
rx_conf_hi:['ثقة عالية','High confidence'],
rx_conf_lo:['ثقة قليلة','Low confidence'],
rx_review:['الصيدلي يراجع','Pharmacist reviews'],
rx_sel:['مختار','Selected'],
rx_ai_ok:['اتقرأت بموديل الرؤية. راجعها بنفسك قبل ما تطلب.','Read with the vision model. Check it yourself before ordering.'],
rx_vision_off:['قراءة الصورة بالذكاء الاصطناعي مش متفعّلة عندنا، فبنقرا النص بس وثقة القراءة قليلة، والصيدلي بيراجع.','AI photo reading is not switched on here, so we only read the text, the confidence is low and the pharmacist reviews it.'],
rx_vision_fail:['موديل الرؤية مقدرش يقرا الصورة، فجرّبنا قراءة النص. الصيدلي هيراجع.','The vision model could not read the photo, so we tried reading the text. The pharmacist will review.'],
rx_brand:['الاسم','Brand'], rx_str:['التركيز','Strength'], rx_form:['الشكل','Form'], rx_conf:['الثقة','Confidence'],
ocr_timeout:['القراءة خدت وقت أطول من المتوقع ووقفت. جرّب تاني، أو اكتب اسم الدوا بنفسك، أو اسأل الصيدلي.','Reading took longer than expected and stopped. Try again, or type the medicine name yourself, or ask the pharmacist.'],
ocr_retry:['جرّب تاني','Try again'],
ocr_retry_h:['لو فشلت تاني، اكتب اسم الدوا أو اسأل الصيدلي.','If it fails again, type the medicine name or ask the pharmacist.'],
ocr_nosupport:['المتصفح ده مش قادر يقرا الصور. اكتب اسم الدوا أو اسأل الصيدلي.','This browser cannot read photos. Type the medicine name or ask the pharmacist.'],
short_qty_ph:['{q} في {p}','{q} at {p}'],
of_ph:['من {p}','of {p}'],
sum_ok:['متوفر في {p}','In stock at {p}'],
sum_low:['على وشك النفاد في {p}','Almost out at {p}'],
sum_ok_q:['متوفر: {q} في {p}','In stock: {q} at {p}'],
sum_low_q:['على وشك النفاد: {q} في {p}','Running low: {q} at {p}']
});

(function(o){ for (var k in o) TX[k] = o[k]; })({
price:['السعر','Price'], role_patient:['عميل','Customer'], od_patient:['العميل','Customer'],
no_match:['مالقيناش دواء بالاسم ده. جرّب اسم تاني أو المادة الفعالة.','Nothing with that name. Try another name or the active ingredient.'],
sub_none:['مفيش دواء بنفس المادة والتركيز دلوقتي.','Nothing with the same ingredient and strength right now.'],
sub_note:['المطابقة بالمادة الفعالة بس، والاسم والسعر والمواد غير الفعالة ممكن تختلف. اسأل الصيدلي قبل ما تغيّر أي دواء.','Matching is by active ingredient only; brand, price and inactive ingredients can differ. Ask the pharmacist before you change any medicine.'],
od_addr_ph:['الشارع، المنطقة، رقم العمارة','Street, area, building number'],
od_cod:['الدفع عند الاستلام.','Cash on delivery.'],
rc_demo:['الإيصال ده من موقع ترياق.','This receipt was issued by Teryaq.'],
ct_ok:['وصلت رسالتك. شكرًا.','Message received. Thank you.'],
ct_note:['الرسائل بتتحفظ للإدارة.','Messages are saved for the team.'], ct_map:['الإسكندرية','Alexandria'],
ph_h1:['شاشة الصيدلية','Pharmacy stock'],
au_h1:['أهلًا بيك في ترياق','Welcome to Teryaq'], au_sub:['سجّل دخولك، أو اعمل حساب جديد لو أنت عميل.','Sign in, or create an account if you are a customer.'],
au_in:['دخول','Sign in'], au_up:['حساب جديد','Create account'], au_go_in:['دخول','Sign in'], au_go_up:['إنشاء الحساب','Create account'],
au_user:['اسم المستخدم','Username'], au_pass:['كلمة المرور','Password'],
au_bad:['اسم المستخدم أو كلمة المرور غلط.','Wrong username or password.'], au_short:['اسم المستخدم حرفين على الأقل وكلمة المرور 6 على الأقل.','Username needs 2+ characters and password 6+.'], au_taken:['الاسم ده مستخدم قبل كده.','That username is taken.'], au_ph_taken:['رقم الموبايل ده مستخدم بالفعل في حساب تاني. جرّب رقم تاني أو سجّل دخول.','This mobile number is already registered. Use another number or sign in.'],
au_guest:['كمّل بدون حساب (بحث فقط)','Continue without an account (search only)'],
f_name:['اسم الدواء','Medicine name'], f_ing:['المادة الفعالة','Active ingredient'], f_strength:['التركيز','Strength'], f_form:['الشكل','Form'], f_price:['السعر','Price'], f_qty:['الكمية','Qty'],
ph_add:['إضافة دواء','Add a medicine'], ph_add_btn:['أضف','Add'], ph_remove:['حذف','Remove'], ph_empty:['لسه مفيش أدوية. أضف دواء أو ارفع ملف.','No medicines yet. Add one or upload a file.'],
ph_low_note:['الكمية {n} أو أقل بتظهر "على وشك النفاد"، والصفر "غير متوفر".','{n} or fewer shows as "Almost out", zero shows as "Out of stock".'],
im_h:['رفع ملف','Upload a file'], im_sub:['ارفع ملف Excel (xlsx) أو CSV من جهازك. الأعمدة: الاسم، المادة الفعالة، التركيز، الشكل، السعر، الكمية.','Upload an Excel (xlsx) or CSV file from your computer. Columns: name, active ingredient, strength, form, price, quantity.'],
im_tpl:['حمّل نموذج جاهز','Download a template'], im_csv:['صدّر قائمتي CSV','Export my list (CSV)'], im_share:['ملف نسخة احتياطية للإدارة','Backup file for the admin'],
im_prev:['معاينة (أول 8 صفوف)','Preview (first 8 rows)'], im_rows:['{n} دواء في الملف','{n} medicines in the file'],
im_noqty:['مفيش عمود كمية: اعتبرنا كل الأصناف متوفرة.','No quantity column: every item is treated as in stock.'], im_cut:['أخدنا أول 3000 صنف.','Only the first 3000 rows were used.'], im_skip:['{n} صف بدون اسم اتخطّى.','{n} rows without a name were skipped.'],
im_replace:['استبدل قائمتي الحالية بالملف','Replace my current list with this file'], im_go:['استورد','Import'], im_cancel:['إلغاء','Cancel'],
im_none:['مالقيناش أدوية في الملف.','No medicines found in the file.'], im_err:['مقدرناش نقرا الملف. جرّب تحفظه CSV أو xlsx.','Could not read the file. Try saving it as CSV or xlsx.'],
im_err_fmt:['الصيغة دي مش مدعومة. افتح الملف في Excel واحفظه باسم CSV أو xlsx.','This format is not supported. Open it in Excel and save as CSV or xlsx.'],
im_done:['اتضاف {n} دواء','{n} medicines imported'],
ad_pm_h:['إضافة حساب صيدلية','Add a pharmacy account'], ad_pm_name:['اسم الصيدلية','Pharmacy name'], ad_pm_city:['المدينة','City'], ad_pm_area:['المنطقة','Area'], ad_pm_user:['اسم مستخدم الصيدلي','Pharmacist username'], ad_pm_pass:['كلمة مرور (6 أحرف على الأقل)','Password (6+ characters)'], ad_pm_go:['إنشاء الحساب','Create account'],
ad_fill:['املأ كل الخانات (كلمة المرور 6 أحرف على الأقل).','Fill every field (password 6+ characters).'], ad_exists:['اسم المستخدم ده موجود.','That username already exists.'],
ad_pm_ok:['اتعمل الحساب. اعطي الصيدلي اسم المستخدم وكلمة المرور. عشان الحساب يشتغل على أي جهاز، الصق السطر ده داخل PRELOADED في ملف data.js وارفعه.','Account created. Give the pharmacist the username and password. To make it work on every device, paste this line inside PRELOADED in data.js and upload it.'],
ad_accts:['حسابات الصيدليات','Pharmacy accounts'], ad_items:['{n} صنف','{n} items'],
ad_share_h:['استيراد ملف من صيدلي','Import a pharmacist file'], ad_share_d:['الصيدلي يضغط "ملف نسخة احتياطية للإدارة" ويبعتلك الملف. اختاره هنا.','The pharmacist taps "Backup file for the admin" and sends you the file. Choose it here.'], ad_import_ok:['اتستورد: {n}','Imported: {n}'], ad_import_bad:['الملف مش صحيح.','Invalid file.'],
ad_h1:['لوحة الإدارة','Admin'], ad_orders:['كل الطلبات','All orders'], ad_msgs:['الرسائل','Messages'],
ph_orders:['الطلبات','Orders'], ph_stock:['المخزون','Stock']
});

(function(o){ for (var k in o) TX[k] = o[k]; })({
sync_err:['مقدرناش نحفظ على السيرفر','Could not save to the server'], au_confirm:['الحساب اتعمل بس لازم تأكيد الإيميل متقفلش من إعدادات Supabase.','Account needs email confirmation to be switched off in Supabase settings.'],
au_net:['مفيش اتصال بالسيرفر. جرّب تاني.','Cannot reach the server. Try again.'], au_err:['حصل خطأ:','Something went wrong:'],
au_user_fmt:['اسم المستخدم: حروف إنجليزي وأرقام فقط (من 2 لـ 30).','Username: English letters and numbers only (2 to 30).'],
ad_confirm_del:['تحذف حساب الصيدلي ومخزونه؟','Delete this pharmacist account and its stock?'], im_wait:['جاري الرفع…','Uploading…'],
ad_pm_ok:['اتعمل الحساب. أعطِ الصيدلي اسم المستخدم وكلمة المرور اللي كتبتها. يقدر يدخل من أي جهاز.','Account created. Give the pharmacist the username and the password you typed. He can sign in from any device.'],
ad_share_h:['',''], ad_share_d:['','']
});

(function(o){ for (var k in o) TX[k] = o[k]; })({
search_btn:['ابحث','Search'],
h1:['الدوا ناقص؟ نلاقيهولك.','Medicine missing? We find it.'],
sub:['اكتب اسم الدوا أو مادته الفعالة. هنقولك مين عنده، ولو خلصان هنوريك اللي بنفس المادة.','Type the medicine or its active ingredient. We show who has it, and if it is gone, what shares the same ingredient.'],
how_h:['',''], how1t:['اكتب اسم الدوا','Type the name'], how1d:['بالعربي أو بالإنجليزي، وغلطة إملائية صغيرة مش مشكلة.','Arabic or English. A small typo is fine.'],
how2t:['شوف مين عنده','See who has it'], how2d:['كل صيدلية، موجود ولا لأ، وبكام، وآخر تحديث امتى.','Each pharmacy: in stock or not, the price, and when it was last updated.'],
how3t:['اطلب أو روح','Order or walk in'], how3d:['اطلب توصيل لحد الباب وتابع الطلب، أو اتصل بالصيدلية وروح.','Order to your door and follow it, or call the pharmacy and go.'],
quote:['الأسوأ إنك تلف على أربع صيدليات وتكتشف إن الدوا ناقص في كلهم.','The worst part is walking to four pharmacies and finding it missing in all of them.'],
popular:['جرّب:','Try:']
});
Object.assign(TX, {
pn_h:['أرقام الدفع بتاعتي','My payment numbers'], pn_note:['اكتب الأرقام اللي عايز العملاء يحولوا عليها. كلها اختيارية. أنت بس اللي تقدر تغيرها، والأدمن مش بيقدر. العملاء بيشوفوها وقت الدفع.','Enter the numbers you want customers to pay to. All optional. Only you can change them, the admin cannot. Customers see them when paying.'], pn_vf:['فودافون كاش','Vodafone Cash'], pn_or:['أورانج كاش','Orange Cash'], pn_we:['WE Pay','WE Pay'], pn_bk:['إنستاباي / حساب بنكي','InstaPay / bank account'], pn_bk_ph:['زي name@instapay أو رقم الحساب','e.g. name@instapay or account number'], pn_save:['حفظ الأرقام','Save numbers'], pn_saved:['اتحفظت.','Saved.'], pn_bad:['أرقام المحافظ لازم تكون 11 رقم وتبدأ بـ 01.','Wallet numbers must be 11 digits starting with 01.'], ph_pay_tab:['أرقام الدفع','Payment numbers'],
ad_pm_pay:['أرقام الدفع (اختياري، ممكن تسيبها فاضية)','Payment numbers (optional, can be left empty)'], ad_pm_pay_h:['بعد الإنشاء الصيدلي بس هو اللي يقدر يعدلها من صفحته.','After creating the account only the pharmacist can edit these, from his own page.'],
od_pay_tr:['تحويل على محفظة / إنستاباي الصيدلية','Transfer to the pharmacy wallet / InstaPay'], od_pay_tr_none:['الصيدلية دي لسه ما سجلتش أرقام دفع.','This pharmacy has not added payment numbers yet.'], od_pay_tr_h:['حوّل الإجمالي على الرقم من تطبيق المحفظة بتاعك، واكتب هنا رقم عملية التحويل أو الرقم اللي حولت منه. الصيدلي بيتأكد إن الفلوس وصلت قبل التجهيز. ترياق مش بيمسك فلوسك ومش بيتأكد من التحويل.','Send the total to the number from your wallet app, then write the transfer reference or the number you sent from. The pharmacist checks the money arrived before preparing. Teryaq does not hold your money and does not verify the transfer.'], od_ref:['رقم التحويل أو الرقم اللي حولت منه','Transfer reference or the number you sent from'], od_ref_need:['اكتب رقم التحويل.','Enter the transfer reference.'], pay_transfer:['تحويل على المحفظة','Wallet transfer'], via_vodafone:['فودافون كاش','Vodafone Cash'], via_orange:['أورانج كاش','Orange Cash'], via_we:['WE Pay','WE Pay'], via_bank:['إنستاباي / بنك','InstaPay / bank'],
pay_wait:['في انتظار تأكيد الصيدلي إن الفلوس وصلت','Waiting for the pharmacist to confirm the money arrived'], pay_ok:['الصيدلي أكد وصول الفلوس','Pharmacist confirmed the money arrived'], pay_ref_l:['رقم التحويل','Reference'], pay_confirm:['أكد وصول الفلوس','Confirm money received'], pay_confirm_first:['أكد وصول الفلوس الأول','Confirm the money first']
});
Object.assign(TX, {
loc_btn:['استخدم موقعي لأقرب صيدلية','Use my location to find the nearest'], loc_on:['مرتبة من الأقرب ليك.','Sorted from nearest to you.'], loc_deny:['مقدرناش نعرف موقعك. اسمح للمتصفح بالموقع وجرب تاني.','Could not get your location. Allow location in the browser and try again.'], loc_note:['موقعك بيفضل على جهازك ومش بيتسجل.','Your location stays on your device and is not saved.'],
near_h:['أقرب صيدلية عندها الدوا','Nearest pharmacy that has it'], km:['{n} كم','{n} km'], eta_t:['التوصيل المتوقع حوالي {a} إلى {b} دقيقة','Expected delivery about {a} to {b} min'], eta_note:['تقدير تقريبي حسب المسافة. الصيدلية بتأكد الميعاد.','A rough estimate from distance. The pharmacy confirms the time.'], eta_short:['حوالي {a} إلى {b} دقيقة','about {a} to {b} min'],
ad_pm_ll:['إحداثيات الصيدلية (اختياري)','Pharmacy coordinates (optional)'], ad_pm_ll_h:['علشان ميزة "الأقرب" تشتغل: في خرائط جوجل اضغط بزر الماوس اليمين على مكان الصيدلية، واضغط على الأرقام اللي فوق عشان تتنسخ، وألصقها هنا زي 31.2001, 29.9187. لو رابط الخريطة طويل وفيه الإحداثيات بناخدها منه لوحدنا.','To make "nearest" work: in Google Maps right-click the pharmacy spot, click the numbers at the top to copy them, and paste them here like 31.2001, 29.9187. If the map link is a long one with coordinates in it, we read them from it.'], ad_ll_bad:['الإحداثيات مش مفهومة. اكتبها كده: 31.2001, 29.9187','Coordinates not understood. Write them like 31.2001, 29.9187'],
od_file:['صورة الروشتة (اختياري)','Prescription photo (optional)'], od_file_h:['لو دواك محتاج روشتة ارفع صورة واضحة JPG أو PNG. بتتحفظ بشكل خاص، والصيدلية اللي بتطلب منها بس هي اللي تشوفها، والصيدلي بيراجعها بنفسه. الموقع مش بيقرا الصورة لوحده.','If your medicine needs a prescription, attach a clear JPG or PNG photo. It is stored privately, only the pharmacy you order from can see it, and the pharmacist reviews it by hand. The site does not read the image itself.'], od_file_bad:['مقدرناش نقرأ الصورة. استخدم JPG أو PNG.','Could not read the image. Use JPG or PNG.'], od_file_up:['فشل رفع الصورة. الطلب ماتسجلش، جرب تاني.','Photo upload failed. The order was not placed, try again.'],
od_pay:['طريقة الدفع','Payment method'], pay_cod:['كاش عند الاستلام','Cash on delivery'], pay_card:['كارت','Card'], od_pay_card:['كارت (قريبًا)','Card (coming soon)'], od_pay_card_h:['الدفع بالكارت محتاج حساب تاجر عند مزود دفع (زي Paymob أو Fawry) ومفاتيح سرية على سيرفر. لسه مش متوصل، فمفيش أي خصم بيحصل دلوقتي.','Card payment needs a merchant account with a payment provider (such as Paymob or Fawry) and secret keys on a server. It is not connected yet, so nothing is ever charged now.'], od_sum:['الإجمالي: {n} جنيه (شامل التوصيل)','Total: {n} EGP (delivery included)'],
or_eta:['التوصيل المتوقع: خلال حوالي {n} دقيقة من وقت الطلب','Expected delivery: within about {n} min of ordering'], or_pay:['الدفع','Payment'],
rx_h:['الروشتة','Prescription'], rx_view:['عرض الصورة','View photo'], rx_s_pending:['في انتظار مراجعة الصيدلي','Waiting for the pharmacist'], rx_s_approved:['الصيدلي وافق عليها','Pharmacist approved it'], rx_s_rejected:['الصيدلي رفضها','Pharmacist rejected it'], rx_ok:['قبول الروشتة','Approve'], rx_no:['رفض','Reject'], rx_reason:['سبب الرفض (هيظهر للعميل):','Reason for rejecting (the customer will see it):'], rx_review_first:['راجع الروشتة الأول','Review the prescription first'], rx_rej_stop:['الروشتة مرفوضة. اتصل بالعميل.','Prescription rejected. Call the customer.'], rx_loadfail:['مقدرناش نفتح الصورة.','Could not open the photo.'],
ch_h:['اسأل الصيدلي','Ask the pharmacist'], ch_h_ph:['رسائل العميل','Customer messages'], ch_ph:['اكتب سؤالك...','Type your question...'], ch_send:['إرسال','Send'], ch_you:['أنت','You'], ch_pharm:['الصيدلي','Pharmacist'], ch_cust:['العميل','Customer'], ch_none:['مفيش رسايل لسه.','No messages yet.'], ch_note:['للاستفسار عن الطلب بس. مش للحالات الطارئة ولا للنصايح الطبية، اتصل بالإسعاف أو دكتور.','About this order only. Not for emergencies or medical advice: call emergency services or a doctor.'],
nt_h:['الإشعارات','Notifications'], nt_none:['مفيش جديد.','Nothing new.'], nt_clear:['علّم الكل كمقروء','Mark all as read'], nt_status:['طلب {id}: {s}','Order {id}: {s}'], nt_rx:['طلب {id}: {s}','Order {id}: {s}'], nt_msg:['رسالة جديدة في طلب {id}','New message on order {id}'], nt_new:['طلب جديد {id}','New order {id}'], nt_newrx:['طلب جديد {id} ومعاه روشتة','New order {id} with a prescription'], nt_note:['الإشعارات بتظهر هنا وانت فاتح الموقع وبتتحدث كل نص دقيقة. مفيش رسايل على الموبايل.','Notifications show here while the site is open and refresh every 30 seconds. No phone messages.']
});
Object.assign(TX, {
ph_open_now:['مفتوح الآن','Open now'], ph_closed_now:['مقفول دلوقتي','Closed now'],
ph_hours:['من {a} لـ {b}','{a} to {b}'], ph_call:['اتصل','Call'],
dlv_tag:['توصيل','Delivery'], pick_tag:['استلام من الفرع','Pickup at the branch'],
dlv_fee_short:['التوصيل {n} جنيه','Delivery {n} EGP'],
dlv_fee_ask:['رسوم التوصيل تحددها الصيدلية وتتأكد عند قبول الطلب.','The pharmacy sets the delivery fee and confirms it when it accepts the order.'],
  cat_short:['سعر الكتالوج','Catalogue price'], cat_note:['ده سعر الكتالوج، الصيدلية لسه محددتش سعرها.','This is the catalogue price; the pharmacy has not set its own price yet.'],
  price_none:['السعر مش مسجل','No price recorded'],
  qty_avail:['المتاح في الصيدلية دي: {n}','Available at this pharmacy: {n}'],
  qty_max:['وصلت لأقصى كمية موجودة ({n}).','That is the maximum in stock ({n}).'],
  qty_capped:['الكمية اتظبطت على {n}، ده المتاح في الصيدلية.','Quantity set to {n}, all this pharmacy has.'],
  qty_over:['الكمية أكبر من المتاح. أقصى كمية {n}.','More than in stock. The maximum is {n}.'],
  qty_none:['الصيدلية دي مش مسجلة كمية للدوا ده، فمينفعش يتحجز.','This pharmacy has no quantity recorded for this medicine, so it cannot be ordered.'],
  qty_total:['{n}','{n}'],
  out_city:['مفيش صيدلية في {c} فيها الدوا ده.','No pharmacy in {c} has this medicine.'], out_city2:['مش متوفر في {c} دلوقتي.','Not available in {c} right now.'],
  out_city_where:['متوفر في: {c}','Available in: {c}'],
  dlv_rad:['توصيل لحد {n} كم','Delivers up to {n} km'],
  rad_out:['برا نطاق التوصيل','Outside the delivery range'],
  radius_no:['التوصيل مش متاح للعنوان ده: المسافة {d} كم والصيدلية بتوصل لحد {r} كم. تقدر تستلم من الصيدلية.','Delivery is not available to this address: it is {d} km away and the pharmacy delivers up to {r} km. You can pick it up from the pharmacy.'],
  radius_ask:['الصيدلية بتوصل لحد {r} كم من مكانها.','The pharmacy delivers up to {r} km from its location.'],
od_sum_fee:['الإجمالي: {n} جنيه (شامل التوصيل {f} جنيه)','Total: {n} EGP (includes {f} EGP delivery)'],
set_h:['بيانات الصيدلية','Pharmacy details'],
set_phone:['تليفون الصيدلية','Pharmacy phone'], set_open:['يفتح الساعة','Opens at'], set_close:['يقفل الساعة','Closes at'],
set_closed_days:['أيام الإجازة (الصيدلية مقفولة فيها)','Closed days'], set_h24:['شغال 24 ساعة','Open 24 hours'],
set_fee:['رسوم التوصيل (جنيه)','Delivery fee (EGP)'], set_radius:['نطاق التوصيل (كم)','Delivery radius (km)'],
set_save:['حفظ البيانات','Save details'], set_saved:['اتحفظت.','Saved.'],
set_bad_time:['الوقت لازم يكون زي 09:00 أو 23:30.','Times must look like 09:00 or 23:30.'],
set_bad_num:['الأرقام لازم تكون صفر أو أكتر.','Numbers must be zero or more.'],
set_bad_phone:['رقم التليفون لازم يبدأ بـ 0 ويكون 10 أو 11 رقم.','The phone must start with 0 and be 10 or 11 digits.'],
d0:['الأحد','Sun'], d1:['الاثنين','Mon'], d2:['الثلاثاء','Tue'], d3:['الأربعاء','Wed'], d4:['الخميس','Thu'], d5:['الجمعة','Fri'], d6:['السبت','Sat'],
sh_search:['ابحث في النواقص بالاسم أو المادة الفعالة…','Search shortages by name or ingredient…'],
sh_count:['{n} دواء','{n} medicines'], pg_prev:['السابق','Previous'], pg_next:['التالي','Next'], pg_of:['صفحة {a} من {b}','Page {a} of {b}'],
eye_show:['إظهار كلمة المرور','Show password'], eye_hide:['إخفاء كلمة المرور','Hide password'],
notify_me:['بلغني لما يرجع','Notify me when it is back'], notify_ok:['هنبلغك أول ما الدوا يرجع عند الصيدلية دي.','We will let you know as soon as this pharmacy has it again.'],
notify_need:['سجّل دخول عشان نبلغك.','Sign in so we can notify you.'], notify_fail:['مقدرناش نسجل الطلب. جرّب تاني.','Could not save the request. Try again.'],
fp_link:['نسيت كلمة المرور؟','Forgot your password?'],
recover_h:['استعادة كلمة المرور','Reset your password'],
recover_note:['اكتب الإيميل اللي على حسابك، وهنبعتلك رابط تغيّر بيه كلمة المرور. الحسابات اللي بتدخل باسم مستخدم بس ملهاش إيميل حقيقي، فلو مش عارف الإيميل كلّم الإدارة تغيّرلك كلمة المرور.','Enter the email on your account and we will send you a link to set a new password. Accounts that only have a username have no real email, so if you do not have one, ask the admin to reset it for you.'],
recover_btn:['ابعت الرابط','Send the link'], recover_sent:['لو الإيميل ده على حساب، الرابط اتبعت. شوف بريدك (وكمان السبام).','If that email is on an account, the link has been sent. Check your inbox and spam.'],
recover_bad:['اكتب إيميل صحيح.','Enter a valid email.'],
newpass_h:['كلمة مرور جديدة','New password'], newpass_btn:['احفظ كلمة المرور','Save the password'],
newpass_ok:['كلمة المرور اتغيرت. تقدر تدخل بيها دلوقتي.','Your password is changed. You can sign in with it now.'],
newpass_bad:['كلمة المرور 6 حروف على الأقل.','The password needs 6+ characters.'],
newpass_none:['الرابط ده انتهت صلاحيته أو مش صحيح. اطلب رابط جديد.','This link is expired or not valid. Request a new one.']
});
Object.assign(TX, {
ad_reset_h:['تغيير كلمة مرور حساب','Change an account password'],
ad_reset_note:['للحسابات اللي ملهاش إيميل حقيقي (زي حسابات الصيدليات). اكتب كلمة مرور جديدة وادّيها لصاحب الحساب.','For accounts with no real email (such as the pharmacist accounts). Type a new password and give it to the account owner.'],
ad_reset_acct:['الحساب','Account'], ad_reset_pw:['كلمة مرور جديدة (6 على الأقل)','New password (6+)'],
ad_reset_go:['غيّر كلمة المرور','Change the password'],
ad_reset_ok:['كلمة المرور اتغيرت. ادّيها لصاحب الحساب.','Password changed. Give it to the account owner.'],
ad_reset_fail:['مش عرفنا نغيّر كلمة المرور. اتأكد إن دالة admin-reset معمولها Deploy.','Could not change the password. Make sure the admin-reset function is deployed.'],
nt_push_on:['الإشعارات على الموبايل اتفعّلت.','Phone notifications are on.'],
nt_push_off:['هنبلغك هنا في الموقع. لو عايز إشعار على الموبايل، اسمح بالإشعارات من المتصفح.','We will tell you here on the site. For a phone notification, allow notifications in the browser.'],
nt_push_ios:['على الآيفون: ضيف الموقع للشاشة الرئيسية الأول، وبعدها الإشعارات هتشتغل.','On iPhone: add the site to your home screen first, then notifications work.']
});
Object.assign(TX, {
rt_q:['قيّم الصيدلية','Rate the pharmacy'],
rt_ph:['تعليق (اختياري)','Comment (optional)'],
rt_send:['ابعت التقييم','Send rating'],
rt_done:['تقييمك','Your rating'],
rt_ok:['شكرًا لتقييمك','Thanks for your rating'],
rt_need:['اختار النجوم الأول.','Pick the stars first.'],
rt_fail:['مقدرناش نبعت التقييم، جرّب تاني.','Could not send the rating, try again.'],
rt_sql:['لازم تشغّل ملف teryaq_v18.sql في Supabase الأول.','Run teryaq_v18.sql in Supabase first.'],
rt_login:['سجّل دخول تاني وافتح طلباتك.','Sign in again and open your orders.'],
rt_star:['{n} نجوم','{n} stars'],
rt_avg:['متوسط تقييم العملاء','Average customer rating'],
fc_h:['توقع النواقص','Shortage forecast'],
fc_note:['آخر ٣٠ يوم: أدوية ناس مستنياها ("بلغني لما يرجع")، وبحث مالقاش نتيجة. الأعلى فوق.','Last 30 days: medicines people are waiting for ("notify me"), and searches that found nothing. Highest first.'],
fc_med:['الدواء','Medicine'],
fc_wait:['مستنيين','Waiting'],
fc_miss:['بحث من غير نتيجة','Searches, no result'],
fc_stock:['متوفر في','In stock at'],
fc_last:['آخر مرة','Last time'],
fc_out:['ناقص','Out'],
fc_nocat:['مش في الكتالوج','Not in the catalogue'],
fc_none:['مفيش بيانات كفاية لسه. أول ما الناس تدوس "بلغني لما يرجع" أو تبحث عن دوا مش عندنا، التوقع هيظهر هنا.','Not enough data yet. Once people tap "notify me" or search for something we do not have, the forecast shows here.'],
fc_sql:['لازم تشغّل ملف teryaq_v18.sql في Supabase الأول.','Run teryaq_v18.sql in Supabase first.'],
fc_fail:['مقدرناش نجيب التوقع دلوقتي.','Could not load the forecast right now.']
});
/* v25: new copy */
Object.assign(TX, {
  ct_need:['اكتب رسالتك الأول.','Write your message first.'],
  od_file_btn:['اختار صورة','Choose photo'],
  od_file_none:['مفيش صورة مختارة','No photo chosen']
});

/* v26: OCR reads only the Rx block, weak matches go in a separate box */
Object.assign(TX, {
  rx_conf_name:['الاسم موجود في الصورة','name found in the photo'],
  ocr_weak_h:['اقتراحات (مطابقة تقريبية)','Suggestions (approximate match)'],
  ocr_weak_n:['دي مش متقريّة من الروشتة. أسماء اتطابقت تقريبًا وممكن تكون غلط. راجعها بنفسك أو اكتب الاسم.','These were not read from the prescription. They are approximate matches and may be wrong. Check them yourself or type the name.'],
  ocr_onlyweak:['مفيش اسم دوا واضح في الصورة. فيه اقتراحات تقريبية تحت.','No clear medicine name in the photo. There are approximate suggestions below.'],
  ocr_above_rx:['بيقرا بس السطور اللي تحت Rx، وبيتجاهل التشخيص والكلام اللي فوق.','Reads only the lines under Rx and ignores the diagnosis and anything above it.']
});

/* v27: مفيش نص إنجليزي من المتصفح في الوضع العربي (زرار رفع الملف + أسماء الأشكال) */
Object.assign(TX, {
  im_file_btn:['اختار ملف الاستيراد','Choose import file'],
  im_file_none:['مفيش ملف مختار','No file chosen'],
  frm_tab:['أقراص','Tablets'],
  frm_cap:['كبسولات','Capsules'],
  frm_syr:['شراب','Syrup'],
  frm_inj:['حقن','Injection'],
  frm_cre:['كريم / جل','Cream'],
  frm_drp:['نقط','Drops'],
  frm_oth:['أخرى','Other']
});
/* v28: active-ingredient fallback copy */
Object.assign(TX, {
  ocr_ing_h:['الدوا مش موجود بالاسم ده','That exact name is not in our data'],
  ocr_ing_n:['بس دي الأدوية اللي فيها نفس المادة الفعالة. مش بديل طبي، والصيدلي لازم يراجع.','These are the medicines with the same active ingredient. Not a medical substitute, and the pharmacist must review.']
});
function t(k, v){
  var a = TX[k]; var s = a ? a[LANG === 'ar' ? 0 : 1] : k;
  if (v) for (var x in v) s = s.split('{'+x+'}').join(v[x]);
  return s;
}
function nmRaw(o, f){ var a = LANG === 'ar'; var v = f ? o[f + (a ? 'Ar' : 'En')] : (a ? o.ar : o.en); return v === undefined || v === null ? '' : String(v); }
function nm(o, f){ return esc(nmRaw(o, f)); }
function num(n){ return LANG === 'ar' ? String(n).replace(/\d/g, function(d){return '٠١٢٣٤٥٦٧٨٩'[d];}) : String(n); }
/* جمع عربي سليم: ١ صيدلية / صيدليتين / ٣ صيدليات / ١١ صيدلية */
function arPlural(n, one, two, few, many){
  var m = Math.abs(n) % 100;
  if (m === 1) return one;
  if (m === 2) return two;
  if (m >= 3 && m <= 10) return few;
  return many;
}
function phWord(n){
  if (LANG !== 'ar') return num(n) + ' ' + enPlural(n, 'pharmacy', 'pharmacies');
  return arPlural(n, t('ar_one_ph'), t('ar_two_ph'), num(n) + ' صيدليات', num(n) + ' صيدلية');
}
/* جمع العبوات صح: ١ عبوة / عبوتين / ٣ عبوات / ٦٧ عبوة */
function packPhrase(n){
  n = Math.round(+n || 0);
  if (LANG !== 'ar') return num(n) + ' ' + enPlural(n, 'pack', 'packs');
  return arPlural(n, num(n) + ' عبوة', 'عبوتين', num(n) + ' عبوات', num(n) + ' عبوة');
}
/* "متوفر في صيدليتين من ٣ صيدليات" بدل "متوفر في ٢ من ٣ صيدليات" */
/* v24: الكمية (عبوات) هي الأساس، وعدد الصيدليات بيتبني عليها مش العكس */
function sumLine(kind, n, total, qty){
  if (!n) return t('sum_bad');
  var tail = (total > 1 && n < total) ? ' ' + t('of_ph', {p:phWord(total)}) : '';
  if (qty === null || qty === undefined) return kind === 'ok' ? t('sum_ok', {p:phWord(n)}) : t('sum_low', {p:phWord(n)});
  return t(kind === 'ok' ? 'sum_ok_q' : 'sum_low_q', {q:packPhrase(qty), p:phWord(n)}) + tail;
}
function enPlural(n, one, many){ return Number(n) === 1 ? one : many; }
function availN(n){
  if (LANG !== 'ar') return 'at ' + num(n) + ' ' + enPlural(n, 'pharmacy', 'pharmacies');
  return 'في ' + phWord(n);
}
function fs(x){
  var s = String(x.strength || '');
  if (LANG === 'ar') s = s.replace('mcg','مكجم').replace('mg','مجم').replace(/(\d) g$/,'$1 جم');
  return esc(s.replace(/\d/g, function(d){ return num(d); }));
}
function el(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function medById(id){ for (var i=0;i<MEDS.length;i++) if (MEDS[i].id===id) return MEDS[i]; return null; }
function phById(id){ for (var i=0;i<PHARMACIES.length;i++) if (PHARMACIES[i].id===id) return PHARMACIES[i]; return null; }
function deliveryOn(pid){ var p = phById(pid); return !p || p.delivery !== false; }
function formName(m){
  if (m.form && m.form !== 'other' && FORMS[m.form]) return nm(FORMS[m.form]);
  var k = formKeyFor(m.formLabel || '');
  if (k !== 'other' && FORMS[k]) return nm(FORMS[k]);
  return esc(m.formLabel || (m.form && FORMS[m.form] ? nmRaw(FORMS[m.form]) : '') || '');
}
function ingName(m){ return ING[m.ing] ? nm(ING[m.ing]) : esc(m.ingLabel || '-'); }
function jget(k, d){ try { var v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch(e){ return d; } }
function jset(k, v){ localStorage.setItem(k, JSON.stringify(v)); }

/* ============ data layer: sample data + data entered by pharmacists ============ */
var LOWQ = 5, LOWTOT = 10, MAXQ = 20, MEDS = [], PHARMACIES = [], CITY = {};
function copy(o){ var r = {}; for (var k in o) r[k] = o[k]; return r; }
function loadData(){
  MEDS = DBC.meds.slice();
  PHARMACIES = DBC.phs.slice();
  CITY = copy(CITIES);
  DBC.phs.forEach(function(p){ if (!CITY[p.city]) CITY[p.city] = {en: p.cityLabelEn || p.cityLabel || p.city, ar: p.cityLabel || p.city}; });
}
function cityKeyFor(label){
  var n = norm(label), k, i;
  for (k in CITIES) if (norm(CITIES[k].en) === n || norm(CITIES[k].ar) === n) return k;
  for (i = 0; i < DBC.phs.length; i++) if (norm(DBC.phs[i].cityLabel || '') === n) return DBC.phs[i].city;
  return 'c_' + n.replace(/\s+/g, '_');
}
function getOv(){ return DBC.stock; }
function recOf(pid, mid){ var o = DBC.stock; return (o[pid] && o[pid][mid]) || null; }
function syncErr(e){ try { toast(t('sync_err') + (e && e.message ? ': ' + e.message : '')); } catch(x){} }
function saveErr(e){ var m = String((e && e.message) || ''); if (/set_my_pharmacy|does not exist|schema cache/i.test(m)) { try { toast(t('sql_need')); } catch(x){} } else syncErr(e); }
function setRec(pid, mid, rec){
  var o = DBC.stock; o[pid] = o[pid] || {};
  if (rec === null){
    delete o[pid][mid];
    return rest('stock', 'pharmacy_id=eq.' + encodeURIComponent(pid) + '&med_id=eq.' + encodeURIComponent(mid), {method:'DELETE'}).catch(syncErr);
  }
  o[pid][mid] = rec;
  return rest('stock', 'on_conflict=pharmacy_id,med_id', {method:'POST', prefer:'resolution=merge-duplicates,return=minimal', body:{pharmacy_id:pid, med_id:mid, qty:rec.q, price:rec.p === undefined ? null : rec.p, updated_at:new Date(rec.t || Date.now()).toISOString()}}).catch(syncErr);
}

function qStatus(q){ return q <= 0 ? 'out' : (q <= LOWQ ? 'low' : 'in'); }
/* returns in | low | out, or na when the pharmacy does not carry the medicine */
function stockOf(pid, mid){
  var r = recOf(pid, mid);
  if (r) return qStatus(r.q);
  return 'na';
}
function priceAt(pid, mid){
  var r = recOf(pid, mid);
  if (r && r.p !== null && r.p !== undefined && r.p !== '' && !isNaN(r.p)) return +r.p;
  var m = medById(mid);
  return (m && m.price !== null && m.price !== undefined && !isNaN(m.price) && m.price !== '') ? +m.price : null;
}
/* مصدر السعر: ph = سعر الصيدلية نفسها، cat = سعر الكتالوج.
   سعر الكتالوج مش سعر الصيدلية، فممنوع يتعرض على إنه سعرها. */
function priceInfo(pid, mid){
  var r = recOf(pid, mid);
  if (r && r.p !== null && r.p !== undefined && r.p !== '' && !isNaN(r.p)) return {v:+r.p, src:'ph'};
  var m = medById(mid);
  if (m && m.price !== null && m.price !== undefined && m.price !== '' && !isNaN(m.price)) return {v:+m.price, src:'cat'};
  return {v:null, src:null};
}
/* الكمية اللي الصيدلية مسجلاها للدوا ده (null = مش مسجل) */
function qtyAt(pid, mid){
  var r = recOf(pid, mid);
  return (r && r.q !== null && r.q !== undefined && !isNaN(r.q)) ? Math.max(0, Math.round(+r.q)) : null;
}
/* أقصى كمية العميل يقدر يطلبها من الصيدلية دي */
function maxQty(pid, mid){
  var q = qtyAt(pid, mid);
  if (q === null) return 0;
  return Math.min(MAXQ, q);
}
/* إجمالي الكمية في المدينة (أو في كل الصيدليات لو مفيش مدينة مختارة) */
function totalQty(mid, city){
  var t = 0;
  phList(city).forEach(function(p){ var q = qtyAt(p.id, mid); if (q !== null && q > 0) t += q; });
  return t;
}
/* المدن اللي فيها الدوا ده فعلاً */
function citiesWith(mid){
  var out = [];
  for (var k in CITY){ if (totalQty(mid, k) > 0) out.push(nmRaw(CITY[k])); }
  return out;
}
/* نطاق التوصيل المسجل للصيدلية (كم) */
function radiusOf(pid){
  var p = phById(pid);
  return (p && p.radius !== null && p.radius !== undefined && !isNaN(p.radius) && +p.radius > 0) ? +p.radius : null;
}
/* التوصيل مسموح؟ بيرجع المسافة والنطاق عشان نقول السبب */
function dlvCheck(pid){
  var p = phById(pid), km = phDist(p), r = radiusOf(pid);
  if (km === null || r === null) return {ok:true, km:km, r:r};
  return {ok: km <= r, km:km, r:r};
}
/* رسوم التوصيل النهائية: سعر الصيدلية، ولو مش محدد بنستخدم FEE */
function dlvFeeFinal(pid){
  var f = dlvFee(pid);
  return (f === null || f === undefined || isNaN(f)) ? FEE : +f;
}
function packTxt(n){
  n = +n || 0;
  return LANG === 'ar' ? num(n) + ' ' + (n === 1 ? 'عبوة' : 'عبوات') : num(n) + ' ' + enPlural(n, 'pack', 'packs');
}
function phRadTag(p){
  var dc = dlvCheck(p.id);
  if (dc.ok === false) return '<span class="tag off">' + t('rad_out') + '</span>';
  return '';
}
/* ---- v23: الحد الأقصى اليومي، تكرار المادة الفعالة، قدم البيانات، أرقام الصيدليات ---- */
/* أرقام إرشادية للكبار من المراجع المعتادة. الجرعة النهائية للصيدلي أو الدكتور. */
var DAYMAX = {paracetamol:{n:4000,u:'mg'}, ibuprofen:{n:1200,u:'mg'}, diclofenac:{n:150,u:'mg'}, aspirin:{n:4000,u:'mg'},
  cetirizine:{n:10,u:'mg'}, loratadine:{n:10,u:'mg'}, fexofenadine:{n:180,u:'mg'}, pantoprazole:{n:40,u:'mg'},
  esomeprazole:{n:40,u:'mg'}, metformin:{n:2550,u:'mg'}, atorvastatin:{n:80,u:'mg'}, bisoprolol:{n:10,u:'mg'}, levothyroxine:{n:200,u:'mcg'}};
function ingGroups(lines){
  var g = {}, out = [];
  (lines || []).forEach(function(x){ var m = medById(x.m); if (!m) return; var k = m.ing || 'other'; (g[k] = g[k] || []).push({m:m, q:x.q}); });
  for (var k in g){ if (g[k].length > 1) out.push({ing:k, items:g[k]}); }
  return out;
}
function safetyHtml(lines){
  var g = ingGroups(lines);
  if (!g.length) return '';
  var h = '<div class="safety"><b>' + t('safe_h') + '</b>';
  g.forEach(function(x){
    var ing = ING[x.ing] ? nm(ING[x.ing]) : esc(x.ing);
    var names = x.items.map(function(it){ return nm(it.m); }).join(' + ');
    var d = DAYMAX[x.ing];
    /* الرقم بأرقام لاتينية وبخط أوضح: الأرقام العربية الصغيرة بتتقري غلط (٤٠٠٠ بتظهر زي ٠٠٠) */
    var dose = d ? '<b class="dose" dir="ltr">' + d.n + ' ' + (d.u === 'mcg' ? 'mcg' : 'mg') + '</b>' : '';
    h += '<p>' + t('safe_same', {x:ing}) + ' ' + names + '</p>' +
      (d ? '<p class="small">' + t('safe_max_h', {x:ing}) + '</p><p class="doseline">' + dose + ' <span>' + t('safe_max_u') + '</span></p>'
         : '<p class="small">' + t('safe_doctor', {x:ing}) + '</p>');
  });
  return h + '<label class="chk"><input type="checkbox" id="odSafeOK"><span>' + t('safe_ok') + '</span></label></div>';
}
/* آخر تحديث مخزون للصيدلية كلها (أحدث صف) */
function phLastUpd(pid){
  var o = DBC.stock[pid] || {}, best = null;
  for (var k in o){ if (o[k] && o[k].t && (best === null || o[k].t > best)) best = o[k].t; }
  return best === null ? null : Math.max(0, Math.round((Date.now() - best) / 60000));
}
function staleDays(pid, mid){
  var r = recOf(pid, mid);
  if (!r || !r.t) return null;
  return Math.floor((Date.now() - r.t) / 86400000);
}
function phPhone(p){ var v = String((p && p.phone) || '').replace(/[^\d]/g, ''); return v.length >= 8 ? v : ''; }
function waPhone(p){
  var v = phPhone(p); if (!v) return '';
  if (v.indexOf('20') === 0) return v;
  if (v.charAt(0) === '0') return '20' + v.slice(1);
  return v;
}
function phContact(p){
  var tel = phPhone(p); if (!tel) return '';
  var wa = waPhone(p);
  return '<span class="phcontact"><a class="maplink" href="tel:' + esc(tel) + '">' + t('ph_call_btn') + ' <span dir="ltr">' + esc(tel) + '</span></a>' +
    (wa ? ' <a class="maplink wa" href="https://wa.me/' + esc(wa) + '" target="_blank" rel="noopener">' + t('ph_wa_btn') + '</a>' : '') + '</span>';
}
function minPriceInfo(mid, city){
  var best = null, src = null;
  phList(city).forEach(function(p){
    var s = stockOf(p.id, mid); if (s === 'na' || s === 'out') return;
    var x = priceAt(p.id, mid); if (x !== null && (best === null || x < best)){ best = x; src = priceInfo(p.id, mid).src; }
  });
  if (best === null){
    /* مفيش صيدلية في المدينة المختارة فيها الدوا: منعرضش سعر كتالوج كأنه متاح */
    if (city) return {v:null, src:null};
    var m = medById(mid);
    if (m && m.price !== null && m.price !== undefined && !isNaN(m.price)) return {v:+m.price, src:'cat'};
  }
  return {v:best, src:src};
}
function minPrice(mid, city){ return minPriceInfo(mid, city).v; }
function agoMin(pid, mid){
  var r = recOf(pid, mid);
  if (r && r.t) return Math.max(0, Math.round((Date.now() - r.t) / 60000));
  var p = phById(pid); return p && p.ago ? p.ago : 0;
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
  phList(city).forEach(function(p){ var s = stockOf(p.id, mid); if (s === 'na') return; r[s]++; r.total++; });
  return r;
}
function availCount(mid, city){ var s = stats(mid, city); return s.in + s.low; }

/* ---- custom medicines (from a pharmacist) ---- */
function normS(s){
  return String(s || '').toLowerCase().replace(/\s+/g, '').replace(/مكجم|ميكروجرام/g, 'mcg').replace(/ملجم|مجم|ملجرام/g, 'mg').replace(/جرام|جم|gm/g, 'g').replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function hash32(s){ var h = 5381, i; for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
function ingKeyFor(label){
  var n = norm(label), k; if (!n) return '';
  for (k in ING) if (k === n || norm(ING[k].en) === n || norm(ING[k].ar) === n) return k;
  return 'x:' + n;
}
function formKeyFor(label){
  var n = norm(label);
  if (!n) return 'other';
  if (/disp|ذائب/.test(n)) return 'disp';
  if (/tab|قرص|اقراص/.test(n)) return 'tablet';
  if (/cap|كبسول/.test(n)) return 'capsule';
  if (/inhal|بخاخ/.test(n)) return 'inhaler';
  if (/syr|susp|شراب|معلق/.test(n)) return 'syrup';
  if (/inj|amp|حقن|امبول/.test(n)) return 'inj';
  if (/cream|oint|gel|كريم|مرهم|جل/.test(n)) return 'cream';
  if (/drop|نقط|قطره/.test(n)) return 'drops';
  if (/suppos|لبوس|تحاميل/.test(n)) return 'supp';
  if (/lotion|غسول|شامبو/.test(n)) return 'lotion';
  if (/sachet|powder|أكياس|اكياس|مسحوق|فوار/.test(n)) return 'powder';
  if (/spray|سبراي|بخاخ/.test(n)) return 'inhaler';
  return 'other';
}
function cleanStr(s, max){ return String(s === undefined || s === null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 80); }
function medObj(r){
  return {id:r.id, en:r.name, ar:r.name, ing:ingKeyFor(r.ingredient || ''), ingLabel:r.ingredient || '', strength:r.strength || '', form:formKeyFor(r.form_label || ''), formLabel:r.form_label || '', price:(r.price === null || r.price === undefined) ? null : +r.price, rx:false, custom:true};
}
function medRow(m){ return {id:m.id, name:m.en, ingredient:m.ingLabel || null, strength:m.strength || null, form_label:m.formLabel || null, price:m.price}; }
function upsertMed(row){
  var name = cleanStr(row.name, 80), strength = cleanStr(row.strength, 30);
  var id = 'c' + hash32(norm(name) + '|' + normS(strength)), i, cur = null;
  for (i = 0; i < DBC.meds.length; i++) if (DBC.meds[i].id === id) cur = DBC.meds[i];
  if (cur) return id;
  var fl = cleanStr(row.form, 30), il = cleanStr(row.ing, 80);
  var price = (row.price !== null && row.price !== undefined && !isNaN(row.price)) ? +row.price : null;
  var m = {id:id, en:name, ar:name, ing:ingKeyFor(il), ingLabel:il, strength:strength, form:formKeyFor(fl), formLabel:fl, price:price, rx:false, custom:true};
  DBC.meds.push(m);
  rest('meds', 'on_conflict=id', {method:'POST', prefer:'resolution=ignore-duplicates,return=minimal', body:medRow(m)}).catch(syncErr);
  return id;
}

function medKnownIds(){ var o = {}; MEDS.forEach(function(m){ o[m.id] = 1; }); return o; }

/* substitutes: plain rule on active ingredient + strength + form */
function sameForm(a, b){ return a.form === b.form && (a.form !== 'other' || norm(a.formLabel || '') === norm(b.formLabel || '')); }
function substitutes(m, city){
  var exact = [], diff = [];
  if (!m.ing) return {exact: exact, diff: diff};
  MEDS.forEach(function(x){
    if (x.id === m.id || x.ing !== m.ing) return;
    (normS(x.strength) === normS(m.strength) && sameForm(x, m) ? exact : diff).push(x);
  });
  exact.sort(function(a, b){
    var aa = availCount(a.id, city) > 0 ? 0 : 1, bb = availCount(b.id, city) > 0 ? 0 : 1;
    var pa = minPrice(a.id, city), pb = minPrice(b.id, city);
    return aa - bb || (pa === null ? 1e9 : pa) - (pb === null ? 1e9 : pb);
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
/* v20: قراءة الجرعة والشكل من أي نص (بحث أو روشتة) */
function parseStrength(txt){
  var s = String(txt || '').replace(/[\u0660-\u0669]/g, function(d){ return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(d); });
  var m = /(\d+(?:[.,]\d+)?)\s*(mcg|\u00b5g|ug|mg|gm|g|ml|iu|units?|%)/i.exec(s);
  if (!m) return null;
  var n = parseFloat(String(m[1]).replace(',', '.'));
  var u = String(m[2]).toLowerCase();
  if (u === 'gm' || u === 'g'){ n = n * 1000; u = 'mg'; }
  if (u === '\u00b5g' || u === 'ug') u = 'mcg';
  if (u === 'unit' || u === 'units') u = 'iu';
  if (!isFinite(n) || n <= 0) return null;
  return {n: n, unit: u, raw: m[0]};
}
/* 2 = نفس الجرعة بالظبط، 1 = قريبة، -1 = جرعة تانية، 0 = مش معروف */
function strengthMatch(a, b){
  if (!a || !b) return 0;
  if (a.unit !== b.unit) return -1;
  var d = Math.abs(a.n - b.n);
  if (d < 0.001) return 2;
  if (d / Math.max(a.n, b.n) <= 0.02) return 1;
  return -1;
}
var CHILD_ASK = /\u0627\u0637\u0641\u0627\u0644|\u0623\u0637\u0641\u0627\u0644|\u0637\u0641\u0644|child|kid|baby|\u0631\u0636\u064a\u0639|\u0634\u0631\u0627\u0628|\u0644\u0628\u0648\u0633|\u0646\u0642\u0637|syrup|suppos|drop/i;
var CHILD_NAME = /اطفال|أطفال|للاطفال|رضع|رضيع|طفل|بيبي|kids?|child|infant|baby/i;
/* ترتيب الدوا المناسب: الجرعة، الشكل، المتوفر، والسعر آخر حاجة */
function rankMed(m, qs, qf, childAsk){
  var s = 0, f = m.form || formKeyFor(m.formLabel || '');
  if (qs){
    var c = strengthMatch(qs, parseStrength(m.strength || ''));
    s += c === 2 ? 400 : c === 1 ? 150 : (c === -1 ? -350 : 0);
  }
  if (qf && qf !== 'other') s += (f === qf ? 300 : -120);
  else if (!childAsk){
    if (f === 'tablet' || f === 'capsule') s += 120;
    else if (f === 'supp') s -= 220;
    else if (f === 'drops' || f === 'syrup') s -= 140;
    /* منتج مكتوب عليه للأطفال مش أول اختيار لسؤال عن الكبار */
    if (CHILD_NAME.test(String((m.ar || '') + ' ' + (m.en || '')))) s -= 180;
  }
  var st = stats(m.id);
  if (st.in > 0) s += 60;
  else if (st.low > 0) s += 20;
  else if (st.total > 0) s -= 30;
  return s;
}
function search(query){
  var q = norm(query);
  if (!q) return [];
  var qs = parseStrength(query), qf = formKeyFor(query), childAsk = CHILD_ASK.test(String(query || ''));
  var qt = q.split(' '), out = [];
  MEDS.forEach(function(m){
    /* مادة فعالة مش من القايمة كانت بتكسر البحث كله — بنرجع لاسمها زي ما هو */
    var ing = ING[m.ing] || {en:m.ingLabel || '', ar:m.ingLabel || ''};
    var words = norm([m.en, m.ar, ing.en, ing.ar, m.ingLabel || '', m.strength, m.formLabel || ''].join(' ')).split(' ');
    var total = 0, ok = true;
    qt.forEach(function(tok){ var s = tokenScore(tok, words); if (!s) ok = false; total += s; });
    if (ok) out.push({m:m, score: total / qt.length, rank: rankMed(m, qs, qf, childAsk)});
  });
  out.sort(function(a, b){
    var d = b.score - a.score;
    if (Math.abs(d) > 0.0001) return d;
    return (b.rank - a.rank) || ((a.m.price === null ? 1e9 : a.m.price) - (b.m.price === null ? 1e9 : b.m.price));
  });
  return out.map(function(x){ return x.m; });
}
/* اللي بيفتح لوحده لما يدوس Enter: بس لو مطابق وواضح */
function bestPick(q, r){
  if (!r || !r.length) return null;
  var top = r[0], qs = parseStrength(q);
  if (qs && strengthMatch(qs, parseStrength(top.strength || '')) !== 2) return null;
  var f = top.form || formKeyFor(top.formLabel || '');
  if ((f === 'supp' || f === 'drops' || f === 'syrup') && !CHILD_ASK.test(String(q || ''))) return null;
  return top;
}

/* ============ accounts (browser-only: not real security) ============ */
/* ============ Supabase connection (shared database + accounts) ============ */
var DBC = {meds:[], phs:[], stock:{}, orders:[], msgs:[], accts:[], ratings:{}, reviews:{}, forecast:null, fcErr:''};
function sbJson(url, method, headers, body){
  return fetch(url, {method:method, headers:headers, body: body === undefined ? undefined : JSON.stringify(body)}).then(function(r){
    return r.text().then(function(tx){
      var j = null; try { j = tx ? JSON.parse(tx) : null; } catch(e){}
      if (!r.ok){
        var e = new Error((j && (j.message || j.msg || j.error_description || j.error)) || ('HTTP ' + r.status));
        e.status = r.status; e.code = j && (j.error_code || j.code); throw e;
      }
      return j;
    });
  });
}
function sess(){ return jget('ty_sess', null); }
function rest(table, qs, opt){
  opt = opt || {};
  var s = sess(), h = {apikey:SUPABASE_KEY, 'Content-Type':'application/json'};
  if (s && s.access_token) h.Authorization = 'Bearer ' + s.access_token;
  if (opt.prefer) h.Prefer = opt.prefer;
  return sbJson(SUPABASE_URL + '/rest/v1/' + table + (qs ? '?' + qs : ''), opt.method || 'GET', h, opt.body);
}
function rpc(fn, body){ return rest('rpc/' + fn, '', {method:'POST', body:body}); }
function restAll(table, qs){
  var out = [];
  function page(off){
    return rest(table, (qs ? qs + '&' : '') + 'limit=1000&offset=' + off).then(function(rows){
      out = out.concat(rows || []);
      return (rows && rows.length === 1000) ? page(off + 1000) : out;
    });
  }
  return page(0);
}
function authCall(path, body){
  return sbJson(SUPABASE_URL + '/auth/v1' + path, 'POST', {apikey:SUPABASE_KEY, 'Content-Type':'application/json'}, body);
}
function emailFor(u){ return u.toLowerCase() + '@teryaq.app'; }
function cleanUser(u){ u = String(u || '').trim().toLowerCase(); return /^[a-z0-9._-]{2,30}$/.test(u) ? u : null; }
function saveSession(j){
  jset('ty_sess', {access_token:j.access_token, refresh_token:j.refresh_token, expires_at:Date.now() + ((j.expires_in || 3600) * 1000) - 60000, uid:j.user ? j.user.id : null});
}
function refreshSession(){
  var s = sess();
  if (!s) return Promise.resolve();
  if (s.expires_at > Date.now()) return Promise.resolve();
  return authCall('/token?grant_type=refresh_token', {refresh_token:s.refresh_token}).then(function(j){ saveSession(j); }).catch(function(e){
    if (e.status && e.status < 500){ localStorage.removeItem('ty_sess'); localStorage.removeItem('ty_user'); }
  });
}
function loadProfile(){
  var s = sess();
  return rest('profiles', 'select=username,role,pharmacy_id,phone&id=eq.' + s.uid).then(function(rows){
    var r = rows && rows[0];
    if (!r) throw new Error('no profile');
    jset('ty_user', {role:r.role, name:r.username, ph:r.pharmacy_id || null, phone:r.phone || ''});
    return user();
  });
}
function user(){ return jget('ty_user', null); }
function signOut(){
  try { var s = sess(); if (s) authCall('/logout', {}).catch(function(){}); } catch(e){}
  localStorage.removeItem('ty_sess'); localStorage.removeItem('ty_user');
}
var PH_COLS = 'id,owner,name,city,area,map_url,lat,lng,delivery,phone,open_time,close_time,closed_days,h24,delivery_fee,delivery_radius_km,name_en,area_en,city_en';
function phObj(p){
  var days = [];
  if (p.closed_days !== null && p.closed_days !== undefined && String(p.closed_days) !== ''){
    String(p.closed_days).split(',').forEach(function(x){ var d = parseInt(x, 10); if (!isNaN(d) && d >= 0 && d <= 6 && days.indexOf(d) < 0) days.push(d); });
  }
  return {id:p.id, owner:p.owner, en:(p.name_en || p.name), ar:p.name, areaEn:(p.area_en || p.area || ''), areaAr:(p.area || ''), city:cityKeyFor(p.city), cityLabel:p.city, cityLabelEn:(p.city_en || p.city),
    map:p.map_url || '', lat:numOrNull(p.lat), lng:numOrNull(p.lng), delivery:(p.delivery === false ? false : true),
    phone:p.phone || '', open:(p.open_time ? String(p.open_time).slice(0, 5) : ''), close:(p.close_time ? String(p.close_time).slice(0, 5) : ''),
    closed:days, h24:!!p.h24, fee:numOrNull(p.delivery_fee), radius:numOrNull(p.delivery_radius_km)};
}
function loadPublic(){
  return Promise.all([
    restAll('pharmacies', 'select=' + PH_COLS + '&order=created_at').catch(function(){
      return restAll('pharmacies', 'select=id,owner,name,city,area,map_url,lat,lng,delivery&order=created_at').catch(function(){
        return restAll('pharmacies', 'select=id,owner,name,city,area,map_url,lat,lng&order=created_at').then(function(rows){ rows.forEach(function(r){ r.delivery = true; }); return rows; });
      });
    }),
    restAll('meds', 'select=id,name,ingredient,strength,form_label,price&order=created_at'),
    restAll('stock', 'select=pharmacy_id,med_id,qty,price,updated_at'),
    restAll('pharmacy_ratings', 'select=pharmacy_id,avg_stars,ratings_count').catch(function(){ return []; })
  ]).then(function(r){
    DBC.phs = (r[0] || []).map(phObj);
    DBC.meds = r[1].map(medObj);
    DBC.stock = {};
    r[2].forEach(function(x){ DBC.stock[x.pharmacy_id] = DBC.stock[x.pharmacy_id] || {}; DBC.stock[x.pharmacy_id][x.med_id] = {q:x.qty, p:(x.price === null ? null : +x.price), t:Date.parse(x.updated_at)}; });
    DBC.ratings = {};
    (r[3] || []).forEach(function(x){ DBC.ratings[x.pharmacy_id] = {a:+x.avg_stars, n:+x.ratings_count}; });
  });
}
function rowToOrder(r){
  return {id:r.id, med:r.med_id, ph:r.pharmacy_id, qty:r.qty, addr:r.address, items:(r.items || null), fulfil:(r.fulfil || ''), who:r.customer_name, phone:r.customer_phone || '', price:(r.unit_price === null ? null : +r.unit_price),
    mn:{en:r.med_name, ar:r.med_name_ar || r.med_name, strength:r.med_strength || ''}, pn:{en:r.pharmacy_name, ar:r.pharmacy_name_ar || r.pharmacy_name, areaEn:r.pharmacy_area || '', areaAr:r.pharmacy_area_ar || r.pharmacy_area || ''},
    status:r.status, times:r.times || [], t:Date.parse(r.created_at), pay:r.payment || 'cod', eta:(r.eta_min === null || r.eta_min === undefined ? null : r.eta_min), rx:r.rx_path || '', rxs:r.rx_status || '', rxn:r.rx_note || '', via:r.pay_via || '', ref:r.pay_ref || '', paid:!!r.paid};
}
function loadPrivate(){
  var u = user(), jobs = [restAll('orders', 'select=*&order=created_at.desc').then(function(rows){ DBC.orders = rows.map(rowToOrder); })];
  if (u && u.role === 'patient') jobs.push(restAll('reviews', 'select=order_id,stars,comment').then(function(rows){ DBC.reviews = {}; (rows || []).forEach(function(x){ DBC.reviews[x.order_id] = {stars:x.stars, comment:x.comment}; }); }).catch(function(){ DBC.reviews = {}; }));
  if (u && (u.role === 'patient' || u.role === 'pharmacist')) jobs.push(restAll('order_msgs', 'select=order_id,side,body,created_at&order=created_at').then(function(rows){ DBC.chat = {}; rows.forEach(function(m){ (DBC.chat[m.order_id] = DBC.chat[m.order_id] || []).push(m); }); }).catch(function(){ DBC.chat = {}; }));
  if (u && u.role === 'admin'){
    jobs.push(restAll('messages', 'select=*&order=created_at.desc').then(function(rows){ DBC.msgs = rows; }));
    jobs.push(loadForecast());
    jobs.push(restAll('profiles', 'select=id,username,pharmacy_id&role=eq.pharmacist').then(function(rows){ DBC.accts = rows; }));
  }
  return Promise.all(jobs);
}
function boot(){
  var page = document.body.getAttribute('data-page');
  return refreshSession().then(function(){
    var jobs = [loadPublic()];
    if (user() && sess() && /^(orders|pharm|admin|receipt)$/.test(page)) jobs.push(loadPrivate());
    return Promise.all(jobs);
  }).catch(function(e){ window.BOOT_ERR = e; });
}

function hasRole(roles){ var u = user(); return !!u && roles.indexOf(u.role) > -1; }
function homeFor(u){ return !u ? 'finder.html' : u.role === 'pharmacist' ? 'pharmacist.html' : u.role === 'admin' ? 'admin.html' : 'finder.html'; }
function gate(roles){
  var ok = hasRole(roles);
  var c = el('content'), g = el('gateMsg');
  if (c) c.style.display = ok ? '' : 'none';
  if (g){ g.style.display = ok ? 'none' : ''; g.innerHTML = '<p>'+t('need_in')+'</p><a class="btn" href="login.html">'+t('need_go')+'</a>'; }
  return ok;
}

/* ============ delivery estimate, prescription photo, chat, notifications (v11) ============ */
var PAY_CARD_READY = !!(window.PAYMENT && window.PAYMENT.card);
var USERLOC = jget('ty_loc', null), RXURL = {}, CHATOPEN = {}, NOTIF = {items:[], cur:{}, prev:0};
DBC.chat = {};
function distKm(a, b){
  var rad = Math.PI / 180, dl = (b.lat - a.lat) * rad, dn = (b.lng - a.lng) * rad;
  var x = Math.pow(Math.sin(dl / 2), 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.pow(Math.sin(dn / 2), 2);
  return 2 * 6371 * Math.asin(Math.sqrt(x));
}
function phDist(p){ return (USERLOC && p && typeof p.lat === 'number' && typeof p.lng === 'number') ? distKm(USERLOC, p) : null; }
function hm2(s){ var m = /^(\d{1,2}):(\d{2})/.exec(String(s || '')); return m ? (+m[1]) * 60 + (+m[2]) : null; }
/* true = open now, false = closed now, null = the pharmacy has not set its hours */
function phOpen(p){
  if (!p) return null;
  if (p.h24) return true;
  var o = hm2(p.open), c = hm2(p.close);
  if (o === null || c === null) return null;
  var d = new Date();
  if (p.closed && p.closed.indexOf(d.getDay()) > -1) return false;
  var m = d.getHours() * 60 + d.getMinutes();
  if (c === o) return true;
  return c > o ? (m >= o && m < c) : (m >= o || m < c);
}
function phHoursTxt(p){ if (!p) return ''; if (p.h24) return t('h24'); return (p.open && p.close) ? t('ph_hours', {a:esc(p.open), b:esc(p.close)}) : ''; }
function phTags(p){
  var h = '';
  if (p.h24) h += '<span class="tag">' + t('h24') + '</span>';
  var op = phOpen(p);
  if (op === true) h += '<span class="tag ok">' + t('ph_open_now') + '</span>';
  else if (op === false) h += '<span class="tag off">' + t('ph_closed_now') + '</span>';
  return h;
}
function phCall(p){ return (p && p.phone) ? ' <a class="maplink" href="tel:' + esc(p.phone) + '">' + t('ph_call') + '</a>' : ''; }
function dlvFee(pid){ var p = phById(pid); return (p && p.fee !== null && p.fee !== undefined && !isNaN(p.fee)) ? +p.fee : null; }
function numOrNull(v){ return (v === null || v === undefined || v === '' || isNaN(+v)) ? null : +v; }
var DAYS = [0, 1, 2, 3, 4, 5, 6];
/* ---- Web Push: تسجيل الجهاز عشان "بلغني" يوصل إشعار على الموبايل ---- */
function pushSupported(){ return ('serviceWorker' in navigator) && ('PushManager' in window) && !!window.VAPID_PUBLIC; }
function b64ToU8(s){
  var pad = '='.repeat((4 - (s.length % 4)) % 4), b = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/')), out = new Uint8Array(b.length), i;
  for (i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
  return out;
}
function askPush(){
  if (!pushSupported()) return Promise.resolve(false);
  var s = sess(); if (!s) return Promise.resolve(false);
  return navigator.serviceWorker.ready.then(function(reg){
    return reg.pushManager.getSubscription().then(function(sub){
      if (sub) return sub;
      return Notification.requestPermission().then(function(p){
        if (p !== 'granted') return null;
        return reg.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:b64ToU8(window.VAPID_PUBLIC)});
      });
    }).then(function(sub){
      if (!sub) return false;
      var j = sub.toJSON(), k = j.keys || {};
      return rest('push_subs', 'on_conflict=endpoint', {method:'POST', prefer:'resolution=merge-duplicates,return=minimal',
        body:{customer:s.uid, endpoint:j.endpoint, p256dh:k.p256dh || '', auth:k.auth || ''}}).then(function(){ return true; });
    });
  }).catch(function(){ return false; });
}
function edgeCall(fn, body){
  var s = sess();
  return sbJson((window.EDGE || (SUPABASE_URL + '/functions/v1')) + '/' + fn, 'POST',
    {apikey:SUPABASE_KEY, 'Content-Type':'application/json', Authorization:'Bearer ' + (s ? s.access_token : '')}, body);
}
function etaOf(km){ if (km === null) return null; var lo = Math.round((15 + km * 4) / 5) * 5; return {a:lo, b:lo + 15}; }
function etaText(km){ var e = etaOf(km); return e ? t('eta_short', {a:num(e.a), b:num(e.b)}) : ''; }
function kmText(km){ return t('km', {n:num(km < 10 ? km.toFixed(1) : Math.round(km))}); }
function coordsFrom(link, ll){
  var m;
  if (ll){ m = /(-?\d{1,2}(?:\.\d+)?)\s*[,،;\s]\s*(-?\d{1,3}(?:\.\d+)?)/.exec(ll.replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })); if (!m) return 'bad'; }
  else if (link){ m = /@(-?\d+\.\d+),(-?\d+\.\d+)/.exec(link) || /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/.exec(link) || /[?&](?:q|ll|query|destination)=(-?\d+\.\d+)(?:,|%2C)(-?\d+\.\d+)/.exec(link); if (!m) return null; }
  else return null;
  var a = parseFloat(m[1]), b = parseFloat(m[2]);
  return (a >= -90 && a <= 90 && b >= -180 && b <= 180) ? {lat:a, lng:b} : 'bad';
}
function compressImage(file){
  return new Promise(function(ok, bad){
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return bad(new Error('fmt'));
    var img = new Image(), url = URL.createObjectURL(file);
    img.onload = function(){
      var k = Math.min(1, 1400 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
      var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(function(b){ b ? ok(b) : bad(new Error('fmt')); }, 'image/jpeg', 0.8);
    };
    img.onerror = function(){ URL.revokeObjectURL(url); bad(new Error('fmt')); };
    img.src = url;
  });
}
function uploadRx(path, blob){
  var s = sess();
  return fetch(SUPABASE_URL + '/storage/v1/object/prescriptions/' + path, {method:'POST', headers:{apikey:SUPABASE_KEY, Authorization:'Bearer ' + s.access_token, 'Content-Type':'image/jpeg'}, body:blob}).then(function(r){ if (!r.ok) throw new Error('upload ' + r.status); });
}
function rxBlobUrl(path){
  var s = sess();
  return fetch(SUPABASE_URL + '/storage/v1/object/authenticated/prescriptions/' + path, {headers:{apikey:SUPABASE_KEY, Authorization:'Bearer ' + s.access_token}}).then(function(r){ if (!r.ok) throw new Error('rx ' + r.status); return r.blob(); }).then(function(b){ return URL.createObjectURL(b); });
}
function findOrder(id){ var r = null; DBC.orders.forEach(function(o){ if (o.id === id) r = o; }); return r; }
function ordersRerender(){ var P = PAGES[document.body.getAttribute('data-page')]; if (P && P.render) P.render(); }
function setRx(id, st, note){
  var o = findOrder(id); if (!o) return;
  rest('orders', 'id=eq.' + encodeURIComponent(id), {method:'PATCH', prefer:'return=minimal', body:{rx_status:st, rx_note:note || null}}).then(function(){ o.rxs = st; o.rxn = note || ''; ordersRerender(); }).catch(syncErr);
}
function sendChat(id){
  var u = user(), inp = document.querySelector('[data-chi="' + id + '"]'); if (!inp || !u) return;
  var body = cleanStr(inp.value, 500); if (!body){ inp.focus(); return; }
  var side = u.role === 'patient' ? 'c' : 'p';
  rest('order_msgs', '', {method:'POST', prefer:'return=minimal', body:{order_id:id, side:side, body:body}}).then(function(){
    (DBC.chat[id] = DBC.chat[id] || []).push({order_id:id, side:side, body:body, created_at:new Date().toISOString()});
    CHATOPEN[id] = true; ordersRerender();
  }).catch(syncErr);
}
function rxBlock(o, role){
  if (!o.rx) return '';
  var h = '<div class="rxbox"><b>'+t('rx_h')+'</b> <span class="pill '+(o.rxs === 'approved' ? 'in' : o.rxs === 'rejected' ? 'out' : 'low')+'">'+t('rx_s_' + (o.rxs || 'pending'))+'</span>';
  if (o.rxn) h += '<div class="small">'+esc(o.rxn)+'</div>';
  if (role === 'pharmacist' || role === 'patient'){
    h += ' <button type="button" class="btn small ghost" data-rxv="'+esc(o.id)+'">'+t('rx_view')+'</button>';
    if (role === 'pharmacist' && o.rxs === 'pending') h += ' <button type="button" class="btn small" data-rxok="'+esc(o.id)+'">'+t('rx_ok')+'</button> <button type="button" class="btn small ghost" data-rxno="'+esc(o.id)+'">'+t('rx_no')+'</button>';
    if (RXURL[o.id]) h += '<img class="rximg" src="'+RXURL[o.id]+'" alt="">';
  }
  return h + '</div>';
}
function chatBlock(o, role){
  if (role !== 'patient' && role !== 'pharmacist') return '';
  var mine = role === 'patient' ? 'c' : 'p', list = DBC.chat[o.id] || [];
  var h = '<details class="chat" data-oc="'+esc(o.id)+'"'+(CHATOPEN[o.id] ? ' open' : '')+'><summary>'+t(role === 'patient' ? 'ch_h' : 'ch_h_ph')+(list.length ? ' ('+num(list.length)+')' : '')+'</summary><div class="chlist">';
  h += list.length ? list.map(function(m){ return '<div class="cm'+(m.side === mine ? ' me' : '')+'"><small>'+t(m.side === mine ? 'ch_you' : (role === 'patient' ? 'ch_pharm' : 'ch_cust'))+' · '+fmtDate(Date.parse(m.created_at))+'</small><p>'+esc(m.body)+'</p></div>'; }).join('') : '<p class="muted small">'+t('ch_none')+'</p>';
  return h + '</div><div class="chin"><input maxlength="500" data-chi="'+esc(o.id)+'" placeholder="'+esc(t('ch_ph'))+'"><button type="button" class="btn small" data-chsend="'+esc(o.id)+'">'+t('ch_send')+'</button></div><p class="muted small">'+t('ch_note')+'</p></details>';
}
document.addEventListener('click', function(e){
  var T = function(s){ return e.target.closest ? e.target.closest(s) : null; }, b, id, o;
  if ((b = T('[data-rxv]'))){ id = b.getAttribute('data-rxv'); o = findOrder(id); if (!o) return;
    if (RXURL[id]){ delete RXURL[id]; ordersRerender(); } else rxBlobUrl(o.rx).then(function(u){ RXURL[id] = u; ordersRerender(); }).catch(function(){ toast(t('rx_loadfail')); }); }
  if ((b = T('[data-rxok]'))) setRx(b.getAttribute('data-rxok'), 'approved', '');
  if ((b = T('[data-rxno]'))){ var why = window.prompt(t('rx_reason'), ''); if (why !== null) setRx(b.getAttribute('data-rxno'), 'rejected', cleanStr(why, 200)); }
  if ((b = T('[data-chsend]'))) sendChat(b.getAttribute('data-chsend'));
  if ((b = T('[data-paid]'))){ id = b.getAttribute('data-paid'); o = findOrder(id); if (o) rest('orders', 'id=eq.' + encodeURIComponent(id), {method:'PATCH', prefer:'return=minimal', body:{paid:true}}).then(function(){ o.paid = true; ordersRerender(); }).catch(syncErr); }
  if ((b = T('#bell'))){ var p = el('bellP'); if (p){ p.classList.toggle('open'); if (p.classList.contains('open')) placeBell(p); } }
  else if (!T('#bellP') && el('bellP')) el('bellP').classList.remove('open');
  if (T('#bellClear')) notifMarkAll();
});
document.addEventListener('keydown', function(e){ if (e.key === 'Enter' && e.target.getAttribute && e.target.getAttribute('data-chi')){ e.preventDefault(); sendChat(e.target.getAttribute('data-chi')); } });
document.addEventListener('toggle', function(e){ var d = e.target; if (d && d.getAttribute && d.getAttribute('data-oc')) CHATOPEN[d.getAttribute('data-oc')] = d.open; }, true);

var PAYNUM = {};
var VIAS = [['vodafone','pn_vf'], ['orange','pn_or'], ['we','pn_we'], ['bank','pn_bk']];
function loadPay(pid){
  if (PAYNUM[pid] !== undefined) return Promise.resolve(PAYNUM[pid]);
  return rest('pharmacy_pay', 'pharmacy_id=eq.' + encodeURIComponent(pid) + '&select=*').then(function(r){ PAYNUM[pid] = (r && r[0]) || {}; return PAYNUM[pid]; }).catch(function(){ return {}; });
}
function cleanWallet(v){ v = String(v || '').replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[\s-]/g, ''); return v; }
function walletOk(v){ return !v || /^01\d{9}$/.test(v); }
function seenKey(){ var s = sess(); return 'ty_seen_' + (s ? s.uid : ''); }
function notifText(it){
  return it.k === 'status' ? t('nt_status', {id:it.id, s:t('os' + it.s)}) : it.k === 'rx' ? t('nt_rx', {id:it.id, s:t('rx_s_' + it.r)}) : it.k === 'msg' ? t('nt_msg', {id:it.id}) : it.k === 'newrx' ? t('nt_newrx', {id:it.id}) : t('nt_new', {id:it.id});
}
function paintBell(){
  var n = el('bellN'), p = el('bellP'); if (!n || !p) return;
  var c = NOTIF.items.length, u = user();
  n.style.display = c ? '' : 'none'; n.textContent = num(c);
  p.innerHTML = '<b>'+t('nt_h')+'</b>' + (c ? NOTIF.items.map(function(it){ return '<a href="'+notifHref(it, u)+'">'+esc(notifText(it))+'</a>'; }).join('') + '<button type="button" class="btn small ghost" id="bellClear">'+t('nt_clear')+'</button>' : '<p class="muted small">'+t('nt_none')+'</p>') + '<p class="muted small">'+t('nt_note')+'</p>';
}
/* v19: لوحة الإشعارات لازم تفضل جوه الشاشة على الموبايل (عربي أو إنجليزي) */
function placeBell(p){
  if (!p) return;
  p.style.transform = '';
  var r = p.getBoundingClientRect();
  var vw = document.documentElement.clientWidth || window.innerWidth || 0;
  var pad = 8, dx = 0;
  if (!vw || !r.width) return;
  if (r.left < pad) dx = pad - r.left;
  else if (r.right > vw - pad) dx = (vw - pad) - r.right;
  if (dx) p.style.transform = 'translateX(' + Math.round(dx) + 'px)';
}
window.addEventListener('resize', function(){ var p = el('bellP'); if (p && p.classList.contains('open')) placeBell(p); });

/* v19: كل إشعار بيفتح مكانه هو */
function notifHref(it, u){
  if (!it) return 'orders.html';
  if (it.k === 'stock' || it.k === 'med') return 'finder.html?m=' + encodeURIComponent(it.med || it.id || '');
  if (it.k === 'ph') return 'finder.html?ph=' + encodeURIComponent(it.id || '');
  if (u && u.role === 'pharmacist') return 'pharmacist.html#orders&o=' + encodeURIComponent(it.id || '');
  return 'orders.html#o=' + encodeURIComponent(it.id || '');
}

/* v19: نروح على الطلب نفسه ونعلّمه */
function orderHashId(){
  var m = /(?:^|[#&?])o=([^&]+)/.exec(String(location.hash || ''));
  return m ? decodeURIComponent(m[1]) : '';
}
function focusOrderCard(tries){
  var id = orderHashId(); if (!id) return;
  if (focusOrderCard.done === id) return;
  var els = document.querySelectorAll('[data-oid]'), hit = null, i;
  for (i = 0; i < els.length; i++){ if (els[i].getAttribute('data-oid') === id){ hit = els[i]; break; } }
  if (!hit){
    tries = (tries || 0) + 1;
    if (tries < 8) setTimeout(function(){ focusOrderCard(tries); }, 400);
    return;
  }
  focusOrderCard.done = id;
  try { hit.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (x) { try { hit.scrollIntoView(); } catch (y) {} }
  hit.classList.add('flash');
  setTimeout(function(){ hit.classList.remove('flash'); }, 3000);
}
window.addEventListener('hashchange', function(){ focusOrderCard.done = ''; focusOrderCard(0); });
function notifMarkAll(){ var seen = jget(seenKey(), {}); for (var k in NOTIF.cur) seen[k] = NOTIF.cur[k]; jset(seenKey(), seen); NOTIF.items = []; NOTIF.prev = 0; paintBell(); }
function notifScan(){
  var u = user(), s = sess(); if (!u || !s || (u.role !== 'patient' && u.role !== 'pharmacist')) return Promise.resolve();
  var mine = u.role === 'patient' ? 'c' : 'p';
  return Promise.all([rest('orders', 'select=id,status,rx_status&order=created_at.desc&limit=200'), rest('order_msgs', 'select=order_id,side&limit=2000').catch(function(){ return []; })]).then(function(r){
    var seen = jget(seenKey(), {}), items = [], cnt = {};
    r[1].forEach(function(m){ if (m.side !== mine) cnt[m.order_id] = (cnt[m.order_id] || 0) + 1; });
    NOTIF.cur = {};
    r[0].forEach(function(o){
      var cur = {s:o.status, r:o.rx_status || '', m:cnt[o.id] || 0}, was = seen[o.id];
      NOTIF.cur[o.id] = cur;
      if (!was){
        if (u.role === 'pharmacist' && cur.s === 0) items.push({k:cur.r ? 'newrx' : 'new', id:o.id});
        else seen[o.id] = cur;
        return;
      }
      if (u.role === 'patient' && cur.s !== was.s) items.push({k:'status', id:o.id, s:cur.s});
      if (u.role === 'patient' && cur.r !== was.r && cur.r && cur.r !== 'pending') items.push({k:'rx', id:o.id, r:cur.r});
      if (cur.m > was.m) items.push({k:'msg', id:o.id});
    });
    jset(seenKey(), seen);
    NOTIF.items = items; paintBell();
    if (items.length > NOTIF.prev) toast(notifText(items[0]));
    NOTIF.prev = items.length;
  }).catch(function(){});
}

/* ============ orders ============ */
var STEPS = 5, FEE = 20;
function orders(){ return DBC.orders; }
/* ============ cart (one pharmacy per order) ============ */
var CART = jget('ty_cart', {ph:null, items:[]});
if (!CART || !CART.items) CART = {ph:null, items:[]};
function cartSave(){ jset('ty_cart', CART); paintCart(); }
function cartCount(){ var n = 0; CART.items.forEach(function(x){ n += x.q; }); return n; }
function cartPrice(mid){
  var pr = priceAt(CART.ph, mid);
  if (pr === null || pr === undefined){ var m = medById(mid); pr = m && m.price !== null ? m.price : 0; }
  return pr;
}
function cartTotal(){ var t = 0; CART.items.forEach(function(x){ t += cartPrice(x.m) * x.q; }); return t; }
function cartAdd(pid, mid){
  if (CART.ph && CART.ph !== pid && CART.items.length && !confirm(t('cart_other'))) return false;
  var cap = maxQty(pid, mid);
  if (!cap){ toast(t('qty_none')); return false; }
  if (CART.ph !== pid){ CART.ph = pid; CART.items = []; }
  var f = null;
  CART.items.forEach(function(x){ if (x.m === mid) f = x; });
  if (f){ if (f.q >= cap){ toast(t('qty_max', {n:packTxt(cap)})); return true; } f.q = Math.min(cap, f.q + 1); }
  else CART.items.push({m:mid, q:1});
  cartSave(); return true;
}
function cartSetQty(mid, q){ var cap = (CART.ph && maxQty(CART.ph, mid)) || MAXQ; CART.items.forEach(function(x){ if (x.m === mid) x.q = Math.max(0, Math.min(cap, q)); }); CART.items = CART.items.filter(function(x){ return x.q > 0; }); if (!CART.items.length) CART.ph = null; cartSave(); }
function cartRemove(mid){ CART.items = CART.items.filter(function(x){ return x.m !== mid; }); if (!CART.items.length) CART.ph = null; cartSave(); }
function cartClear(){ CART.ph = null; CART.items = []; cartSave(); }
function paintCart(){
  var bar = el('cartBar'); if (!bar) return;
  var n = cartCount();
  if (!n){ bar.className = 'cartbar'; bar.innerHTML = ''; return; }
  bar.className = 'cartbar show';
  bar.innerHTML = '<div class="wrap"><b>'+t('cart_n', {n:num(n)})+'</b> <span class="cartsum">'+num(cartTotal())+' '+t('egp')+'</span>'+
    '<button type="button" class="btn small" id="cartOpen">'+t('cart_open')+'</button>'+
    '<button type="button" class="btn small ghost" id="cartClear">'+t('cart_clear')+'</button></div>';
}

function createOrder(mid, pid, qty, addr, opt){
  opt = opt || {};
  var u = user(), p = phById(pid), s = sess();
  var raw = (opt.items && opt.items.length) ? opt.items : [{m:mid, q:qty}];
  var lines = [], tq = 0, over = null;
  raw.forEach(function(it){
    var m = medById(it.m) || {en:'?', ar:'?', strength:'', price:0};
    var cap = maxQty(pid, it.m);
    if (!cap){ over = over || t('qty_none'); return; }
    var q = Math.max(1, parseInt(it.q, 10) || 1);
    if (q > cap){ q = cap; over = over || t('qty_over', {n:packTxt(cap)}); }
    var pr = priceAt(pid, it.m);
    if (pr === null || pr === undefined) pr = (m.price === null || m.price === undefined) ? null : m.price;
    lines.push({m:it.m, q:q, p:pr, n:m.en, a:m.ar, s:m.strength || ''});
    tq += q;
  });
  if (!lines.length || over) return Promise.reject(new Error(over || t('qty_none')));
  var first = lines[0], fm = medById(first.m) || {en:'?', ar:'?', strength:''};
  var id = 'TY-' + (100000 + Math.floor(Math.random() * 899999)), now = Date.now();
  var dlv = opt.fulfil !== 'pickup' && deliveryOn(pid);
  if (dlv){ var dchk = dlvCheck(pid); if (!dchk.ok) return Promise.reject(new Error(t('radius_no', {d:num(dchk.km.toFixed(1)), r:num(dchk.r)}))); }
  var e = dlv ? etaOf(phDist(p)) : null;
  var row = {id:id, customer:s.uid, customer_name:u.name, customer_phone:u.phone || null, pharmacy_id:pid, med_id:first.m, qty:tq, address:(addr || t('pickup_addr')), unit_price:first.p,
    med_name:fm.en, med_name_ar:fm.ar, med_strength:fm.strength || '', pharmacy_name:p.en, pharmacy_name_ar:p.ar, pharmacy_area:p.areaEn || '', pharmacy_area_ar:p.areaAr || '', status:0, times:[now],
    payment:opt.pay === 'transfer' ? 'transfer' : 'cod', eta_min:e ? e.b : null, fulfil:dlv ? 'delivery' : 'pickup'};
  if (lines.length > 1) row.items = lines;
  if (opt.pay === 'transfer'){ row.pay_via = opt.via; row.pay_ref = cleanStr(opt.ref, 60); row.paid = false; }
  if (opt.pay === 'card' && !PAY_CARD_READY) return Promise.reject(new Error(t('od_pay_card_h')));
  var up = Promise.resolve();
  if (opt.file){
    var path = s.uid + '/' + id + '.jpg';
    up = compressImage(opt.file).catch(function(){ throw new Error(t('od_file_bad')); }).then(function(b){ return uploadRx(path, b).catch(function(){ throw new Error(t('od_file_up')); }); }).then(function(){ row.rx_path = path; row.rx_status = 'pending'; });
  }
  return up.then(function(){ return rest('orders', '', {method:'POST', prefer:'return=minimal', body:row}); }).then(function(){
    row.created_at = new Date(now).toISOString(); DBC.orders.unshift(rowToOrder(row)); return id;
  });
}

/* RPC مش موجود = SQL لسه متشغّلش: نرجّع للطريقة القديمة ونقول للمستخدم */
function rpcMissing(e){
  var m = String((e && e.message) || '') + ' ' + String((e && e.code) || '');
  return /does not exist|schema cache|PGRST202|42883|set_my_pharmacy/i.test(m);
}

function advanceOrder(id){
  var o = findOrder(id); if (!o) return Promise.resolve();
  var from = o.status;
  if (from >= STEPS - 1 || o.rxs === 'pending' || o.rxs === 'rejected' || (o.pay === 'transfer' && !o.paid)) return Promise.resolve();
  return rpc('advance_order', {p_order_id:id, p_from:from}).then(function(nv){
    o.status = (typeof nv === 'number') ? nv : from + 1;
    o.times = o.times || []; o.times[o.status] = Date.now();
  }).catch(function(e){
    if (!rpcMissing(e)){ syncErr(e); return; }
    o.status = from + 1; o.times = o.times || []; o.times[o.status] = Date.now();
    rest('orders', 'id=eq.' + encodeURIComponent(id), {method:'PATCH', prefer:'return=minimal', body:{status:o.status, times:o.times}}).catch(syncErr);
    try { toast(t('sql_need')); } catch(x){}
  });
}

function cancelOrder(id){
  var o = findOrder(id); if (!o) return Promise.resolve();
  if (o.status !== 0){ toast(t('cancel_late')); return Promise.resolve(); }
  if (!confirm(t('cancel_q'))) return Promise.resolve();
  return rpc('cancel_order', {p_order_id:id}).then(function(){
    o.status = 5; o.times = o.times || []; o.times[5] = Date.now();
    toast(t('cancel_ok')); ordersRerender();
  }).catch(function(e){
    if (!rpcMissing(e)){ syncErr(e); return; }
    o.status = 5; o.times = o.times || []; o.times[5] = Date.now();
    rest('orders', 'id=eq.' + encodeURIComponent(id), {method:'PATCH', prefer:'return=minimal', body:{status:5, times:o.times}}).catch(syncErr);
    try { toast(t('sql_need')); } catch(x){}
    ordersRerender();
  });
}


function ordMed(o){ return o.mn || medById(o.med) || {en:'?', ar:'?', strength:''}; }
function mapLink(u){ return (u && /^https:\/\//.test(u)) ? ' <a class="maplink" href="'+esc(u)+'" target="_blank" rel="noopener"><svg width="13" height="15" viewBox="0 0 13 15" aria-hidden="true"><path d="M6.5 0A5.5 5.5 0 0 0 1 5.5C1 9.4 6.5 15 6.5 15S12 9.4 12 5.5A5.5 5.5 0 0 0 6.5 0zm0 7.6a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2z" fill="currentColor"/></svg> '+t('map_open')+'</a>' : ''; }
function ordPh(o){ return o.pn || phById(o.ph) || {en:'?', ar:'?', areaEn:'', areaAr:''}; }
function unitPrice(o){ var m = medById(o.med); return (o.price !== null && o.price !== undefined) ? o.price : (m && m.price ? m.price : 0); }
/* سطور الطلب: سلة (items) أو دواء واحد */
function ordLines(o){
  if (o.items && o.items.length) return o.items;
  var m = ordMed(o);
  return [{m:o.med, q:o.qty, p:unitPrice(o), n:m.en, a:m.ar, s:m.strength || ''}];
}
function linePrice(x, o){ return (x.p === null || x.p === undefined) ? (o ? unitPrice(o) : 0) : +x.p; }
function lineName(x, o){
  if (x.n) return {en:x.n, ar:x.a || x.n, strength:x.s || ''};
  return medById(x.m) || ordMed(o);
}
/* استلام من الصيدلية: اختيار العميل، وإلا إعداد الصيدلية */
function orderPickup(o){ return o.fulfil ? o.fulfil === 'pickup' : !deliveryOn(o.ph); }
/* رسوم التوصيل: نفس الرقم اللي العميل شافه في الشيك أوت (سعر الصيدلية، ولو مش محدد FEE) */
function orderFee(o){ return orderPickup(o) ? 0 : dlvFeeFinal(o.ph); }
function orderTotal(o){
  var fee = orderFee(o), t = 0;
  ordLines(o).forEach(function(x){ t += linePrice(x, o) * (x.q || 0); });
  return t + fee;
}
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
/* ============ ratings (v18): stars after delivery, average per pharmacy ============ */
function loadRatings(){
  return restAll('pharmacy_ratings', 'select=pharmacy_id,avg_stars,ratings_count').then(function(rows){
    DBC.ratings = {};
    (rows || []).forEach(function(x){ DBC.ratings[x.pharmacy_id] = {a:+x.avg_stars, n:+x.ratings_count}; });
  }).catch(function(){ if (!DBC.ratings) DBC.ratings = {}; });
}
function ratingOf(pid){ return (DBC.ratings && DBC.ratings[pid]) || null; }
function starsTxt(n){
  var s = '', i;
  for (i = 1; i <= 5; i++) s += (i <= n ? '★' : '☆');
  return '<span class="rbadge">' + s + '</span>';
}
/* المتوسط جنب اسم الصيدلية في البحث والخرايط */
function ratingBadge(pid){
  var r = ratingOf(pid);
  if (!r || !r.n) return '';
  return '<span class="rbadge" title="' + t('rt_avg') + '">★ ' + num(r.a.toFixed(1)) + ' (' + num(r.n) + ')</span>';
}
/* تقييم الطلب: بيظهر للعميل بس، وبعد التسليم بس، ومرة واحدة لكل طلب */
function ratingBlock(o, role){
  if (role !== 'patient' || o.status !== STEPS - 1) return '';
  var mine = (DBC.reviews || {})[o.id];
  if (mine) return '<div class="rbox"><p class="muted small">' + t('rt_done') + '</p>' + starsTxt(mine.stars) + (mine.comment ? '<p class="small">' + esc(mine.comment) + '</p>' : '') + '</div>';
  var b = '';
  for (var i = 1; i <= 5; i++) b += '<button type="button" class="rstar" data-star="' + i + '" data-rid="' + esc(o.id) + '" aria-label="' + t('rt_star', {n: num(i)}) + '">★</button>';
  return '<div class="rbox"><p class="small"><b>' + t('rt_q') + '</b></p><div class="rstars" data-rstars="' + esc(o.id) + '">' + b + '</div>' +
    '<textarea data-rcomment="' + esc(o.id) + '" maxlength="200" placeholder="' + t('rt_ph') + '"></textarea>' +
    '<div class="acts"><button type="button" class="btn small" data-rsend="' + esc(o.id) + '" disabled>' + t('rt_send') + '</button></div>' +
    '<p class="err" data-rerr="' + esc(o.id) + '"></p></div>';
}
function pickStar(id, n){
  var box = document.querySelector('[data-rstars="' + id + '"]'); if (!box) return;
  box.setAttribute('data-pick', String(n));
  Array.prototype.forEach.call(box.querySelectorAll('[data-star]'), function(b){ b.className = 'rstar' + (+b.getAttribute('data-star') <= n ? ' on' : ''); });
  var btn = document.querySelector('[data-rsend="' + id + '"]'); if (btn) btn.disabled = false;
}
function sendRating(id){
  var o = findOrder(id), s = sess();
  var box = document.querySelector('[data-rstars="' + id + '"]'), err = document.querySelector('[data-rerr="' + id + '"]');
  var ta = document.querySelector('[data-rcomment="' + id + '"]'), btn = document.querySelector('[data-rsend="' + id + '"]');
  var n = box ? (parseInt(box.getAttribute('data-pick'), 10) || 0) : 0;
  if (!o || !s){ if (err) err.textContent = t('rt_login'); return; }
  if (!n){ if (err) err.textContent = t('rt_need'); return; }
  if (btn) btn.disabled = true;
  var cm = cleanStr(ta ? ta.value : '', 200);
  rest('reviews', '', {method:'POST', prefer:'return=minimal', body:{order_id:id, pharmacy_id:o.ph, customer:s.uid, stars:n, comment:(cm || null)}}).then(function(){
    DBC.reviews[id] = {stars:n, comment:cm};
    return loadRatings();
  }).then(function(){
    toast(t('rt_ok')); ordersRerender();
  }).catch(function(e){
    if (btn) btn.disabled = false;
    var m = String((e && e.message) || '') + ' ' + String((e && e.code) || '');
    if (err) err.textContent = /does not exist|schema cache|relation|PGRST|42P01|42501/i.test(m) ? t('rt_sql') : t('rt_fail');
  });
}

/* ============ shortage forecast (v18): waiting alerts + searches that found nothing ============ */
function loadForecast(){
  DBC.forecast = null; DBC.fcErr = '';
  return rpc('shortage_forecast', {}).then(function(rows){
    DBC.forecast = (rows || []).map(function(r){
      return {kind:r.kind, med:r.med_id, label:r.label, waiting:(+r.waiting || 0), misses:(+r.misses || 0), last:(r.last_at ? Date.parse(r.last_at) : 0)};
    });
  }).catch(function(e){
    DBC.forecast = [];
    var m = String((e && e.message) || '');
    DBC.fcErr = /does not exist|schema cache|PGRST|42883|42P01/i.test(m) ? t('fc_sql') : t('fc_fail');
  });
}
/* بحث مالقاش حاجة: بيتسجل مرة واحدة بعد ما العميل يوقف كتابة، علشان التوقع */
var MISSQ = {tm:0, last:''};
function logMiss(q){
  q = String(q || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 80);
  if (q.length < 3) return;
  var k = norm(q);
  if (!k || k === MISSQ.last) return;
  MISSQ.last = k;
  var c = el('city') ? el('city').value : '';
  rest('search_misses', '', {method:'POST', prefer:'return=minimal', body:{q:q, city:(c || null)}}).catch(function(){});
}
function missLater(q){
  clearTimeout(MISSQ.tm);
  MISSQ.tm = setTimeout(function(){ logMiss(q); }, 1500);
}
function fcDate(ts){ return ts ? new Date(ts).toLocaleDateString(LANG === 'ar' ? 'ar-EG' : 'en-GB') : '-'; }
function fcHtml(){
  if (DBC.fcErr) return '<p class="err">'+esc(DBC.fcErr)+'</p>';
  var fc = DBC.forecast || [];
  if (!fc.length) return '<p class="muted">'+t('fc_none')+'</p>';
  return '<table class="tbl"><thead><tr><th>'+t('fc_med')+'</th><th>'+t('fc_wait')+'</th><th>'+t('fc_miss')+'</th><th>'+t('fc_stock')+'</th><th>'+t('fc_last')+'</th></tr></thead><tbody>'+
    fc.map(function(x){
      var title = x.kind === 'waiting' ? (x.label || x.med) : x.label, stock;
      if (x.kind === 'waiting'){ var n = availCount(x.med); stock = n ? '<span class="pill in">'+num(n)+'</span>' : '<span class="pill out">'+t('fc_out')+'</span>'; }
      else stock = '<span class="muted small">'+t('fc_nocat')+'</span>';
      return '<tr><td data-l="'+t('fc_med')+'"><b>'+esc(title)+'</b></td><td data-l="'+t('fc_wait')+'">'+(x.waiting ? num(x.waiting) : '-')+'</td><td data-l="'+t('fc_miss')+'">'+(x.misses ? num(x.misses) : '-')+'</td><td data-l="'+t('fc_stock')+'">'+stock+'</td><td data-l="'+t('fc_last')+'" class="muted small">'+fcDate(x.last)+'</td></tr>';
    }).join('')+'</tbody></table>';
}

/* v23: اطلب تاني — نفس السطور من نفس الصيدلية، ونقصّها على المتاح */
function reorder(o){
  var lines = ordLines(o), keep = [], cut = 0;
  lines.forEach(function(x){
    var cap = maxQty(o.ph, x.m);
    if (!cap){ cut++; return; }
    var q = Math.min(x.q, cap); if (q < x.q) cut++;
    keep.push({m:x.m, q:q});
  });
  if (!keep.length){ toast(t('re_none')); return; }
  CART = {ph:o.ph, items:keep}; cartSave();
  toast(cut ? t('re_some') : t('re_ok'));
  setTimeout(function(){ location.href = 'finder.html?cart=1'; }, 650);
}
function orderCard(o, withAdvance){
  var m = ordMed(o), p = ordPh(o), role = (user() || {}).role, blocked = o.rxs === 'pending' || o.rxs === 'rejected', unpaid = o.pay === 'transfer' && !o.paid;
  var lines = ordLines(o), dead = o.status === 5;
  var head = lines.length === 1 ? nm(lineName(lines[0], o)) + ' × ' + num(lines[0].q) : t('ord_items_n', {n:num(lines.length)});
  var items = lines.length > 1 ? '<ul class="ordlines">' + lines.map(function(x){ var lm = lineName(x, o); return '<li><b>'+nm(lm)+'</b> <span class="muted small">'+esc(lm.strength || '')+'</span> <span>× '+num(x.q)+'</span> <span class="muted small">'+num(linePrice(x, o) * x.q)+' '+t('egp')+'</span></li>'; }).join('') + '</ul>' : '';
  var h = '<div class="card ord'+(dead ? ' dead' : '')+'" data-oid="'+esc(o.id)+'"><div class="ord-top"><div><b>'+head+'</b>'+items+'<div class="muted small">'+nm(p)+' · '+nm(p,'area')+mapLink((phById(o.ph) || {}).map)+'</div></div>'+
    '<div class="ord-r"><span class="muted small">'+t('od_id')+'</span> <b>'+esc(o.id)+'</b><div class="muted small">'+esc(o.who)+'</div>'+(o.phone ? '<div class="small"><a href="tel:'+esc(o.phone)+'" dir="ltr"><b>'+esc(o.phone)+'</b></a></div>' : '')+'</div></div>'+
    (dead ? '<p class="deadline"><b>'+t('os5')+'</b></p>' : timeline(o))+
    '<p class="muted small"><b>'+t(orderPickup(o) ? 'fulfil_pick' : 'fulfil_dlv')+'</b>'+(orderPickup(o) ? '' : ': '+esc(o.addr || ''))+'</p>'+
    (o.eta && o.status < STEPS - 1 ? '<p class="muted small">'+t('or_eta', {n:num(o.eta)})+'</p>' : '')+

    '<p class="muted small">'+t('or_pay')+': '+t('pay_' + (o.pay || 'cod'))+(o.pay === 'transfer' ? ' ('+t('via_' + o.via)+(o.ref ? ', '+t('pay_ref_l')+': <b dir="ltr">'+esc(o.ref)+'</b>' : '')+') · <b>'+t(o.paid ? 'pay_ok' : 'pay_wait')+'</b>' : '')+(unpaid && role === 'pharmacist' ? ' <button type="button" class="btn small" data-paid="'+esc(o.id)+'">'+t('pay_confirm')+'</button>' : '')+'</p>'+rxBlock(o, role)+ratingBlock(o, role)+
    '<div class="ord-foot"><span>'+t('od_total')+': <b>'+num(orderTotal(o))+' '+t('egp')+'</b></span><span class="acts">';
  if (withAdvance){
    h += dead ? '<span class="pill out">'+t('os5')+'</span>' : blocked ? '<span class="muted small">'+t(o.rxs === 'pending' ? 'rx_review_first' : 'rx_rej_stop')+'</span>' : unpaid ? '<span class="muted small">'+t('pay_confirm_first')+'</span>' : o.status < STEPS - 1 ? '<button type="button" class="btn small" data-adv="'+esc(o.id)+'">'+t('next_step', {s:t('os'+(o.status+1))})+'</button>' : '<span class="pill in">'+t('done')+'</span>';
  } else if (role === 'patient' && o.status === 0){
    h += '<button type="button" class="btn small ghost" data-cancel="'+esc(o.id)+'">'+t('cancel_btn')+'</button>';
  }
  if (role === 'patient' && !dead) h += '<button type="button" class="btn small ghost" data-re="'+esc(o.id)+'">'+t('re_btn')+'</button>';
  return h + '<a class="btn small ghost" href="receipt.html?o='+esc(o.id)+'">'+t('or_receipt')+'</a></span></div>'+chatBlock(o, role)+'</div>';
}

/* ============ import: CSV / TSV / TXT / XLSX ============ */
function parseDelimited(text){
  text = String(text).replace(/^\uFEFF/, '');
  var first = text.split(/\r?\n/)[0] || '';
  var cand = [',', ';', '\t', '|'], best = ',', bc = -1;
  cand.forEach(function(d){ var c = first.split(d).length; if (c > bc){ bc = c; best = d; } });
  var rows = [], row = [], cur = '', q = false, i, ch;
  for (i = 0; i < text.length; i++){
    ch = text[i];
    if (q){
      if (ch === '"'){ if (text[i+1] === '"'){ cur += '"'; i++; } else q = false; } else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === best){ row.push(cur); cur = ''; }
    else if (ch === '\n' || ch === '\r'){ if (ch === '\r' && text[i+1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; }
    else cur += ch;
  }
  if (cur !== '' || row.length){ row.push(cur); rows.push(row); }
  return rows.filter(function(r){ return r.some(function(c){ return String(c).trim() !== ''; }); });
}
function u16(b, o){ return b[o] | (b[o+1] << 8); }
function u32(b, o){ return (b[o] | (b[o+1] << 8) | (b[o+2] << 16) | (b[o+3] << 24)) >>> 0; }
function inflateRaw(data){
  if (typeof DecompressionStream === 'undefined') return Promise.reject(new Error('nodecomp'));
  var ds = new DecompressionStream('deflate-raw'), w = ds.writable.getWriter();
  w.write(data); w.close();
  return new Response(ds.readable).arrayBuffer().then(function(b){ return new Uint8Array(b); });
}
function zipEntries(buf){
  var b = new Uint8Array(buf), i, eocd = -1;
  for (i = b.length - 22; i >= Math.max(0, b.length - 70000); i--) if (b[i] === 0x50 && b[i+1] === 0x4b && b[i+2] === 5 && b[i+3] === 6){ eocd = i; break; }
  if (eocd < 0) throw new Error('notzip');
  var n = u16(b, eocd + 10), off = u32(b, eocd + 16), out = {}, k, nl, el_, cl, name, method, csize, lho;
  for (k = 0; k < n; k++){
    method = u16(b, off + 10); csize = u32(b, off + 20); nl = u16(b, off + 28); el_ = u16(b, off + 30); cl = u16(b, off + 32); lho = u32(b, off + 42);
    name = new TextDecoder().decode(b.subarray(off + 46, off + 46 + nl));
    out[name] = {method:method, csize:csize, lho:lho};
    off += 46 + nl + el_ + cl;
  }
  return {b:b, files:out};
}
function zipRead(z, name){
  var f = z.files[name]; if (!f) return Promise.resolve(null);
  var o = f.lho, nl = u16(z.b, o + 26), el_ = u16(z.b, o + 28), start = o + 30 + nl + el_;
  var data = z.b.subarray(start, start + f.csize);
  if (f.method === 0) return Promise.resolve(new TextDecoder().decode(data));
  return inflateRaw(data).then(function(u){ return new TextDecoder().decode(u); });
}
function colIndex(ref){ var m = /^([A-Z]+)/.exec(ref), n = 0, i; if (!m) return 0; for (i = 0; i < m[1].length; i++) n = n * 26 + (m[1].charCodeAt(i) - 64); return n - 1; }
function parseXlsx(buf){
  var z = zipEntries(buf), sheetName = null, k;
  for (k in z.files) if (/^xl\/worksheets\/sheet\d+\.xml$/.test(k) && (!sheetName || k < sheetName)) sheetName = k;
  if (z.files['xl/worksheets/sheet1.xml']) sheetName = 'xl/worksheets/sheet1.xml';
  if (!sheetName) return Promise.reject(new Error('nosheet'));
  return Promise.all([zipRead(z, 'xl/sharedStrings.xml'), zipRead(z, sheetName)]).then(function(r){
    var strings = [], dp = new DOMParser();
    if (r[0]){
      var sd = dp.parseFromString(r[0], 'application/xml'), si = sd.getElementsByTagName('si'), i, j, ts, s;
      for (i = 0; i < si.length; i++){ ts = si[i].getElementsByTagName('t'); s = ''; for (j = 0; j < ts.length; j++) s += ts[j].textContent; strings.push(s); }
    }
    var d = dp.parseFromString(r[1], 'application/xml'), rows = [], rs = d.getElementsByTagName('row'), a, c, cells, cell, t_, v, idx, row;
    for (a = 0; a < rs.length; a++){
      row = []; cells = rs[a].getElementsByTagName('c');
      for (c = 0; c < cells.length; c++){
        cell = cells[c]; t_ = cell.getAttribute('t'); idx = colIndex(cell.getAttribute('r') || 'A1');
        var ve = cell.getElementsByTagName('v')[0], val = '';
        if (t_ === 'inlineStr'){ var te = cell.getElementsByTagName('t')[0]; val = te ? te.textContent : ''; }
        else if (ve){ v = ve.textContent; val = t_ === 's' ? (strings[parseInt(v, 10)] || '') : v; }
        row[idx] = val;
      }
      for (c = 0; c < row.length; c++) if (row[c] === undefined) row[c] = '';
      rows.push(row);
    }
    return rows.filter(function(r){ return r.some(function(x){ return String(x).trim() !== ''; }); });
  });
}
function readFileRows(file){
  var name = (file.name || '').toLowerCase();
  if (/\.(xlsx|xlsm)$/.test(name)) return file.arrayBuffer().then(parseXlsx);
  if (/\.(xls|ods|numbers|pdf|doc|docx)$/.test(name)) return Promise.reject(new Error('format'));
  return file.text().then(parseDelimited);
}
var HDR = {
  name:['name','medicine','drug','item','product','الاسم','اسم الدواء','الدواء','الصنف','اسم الصنف','المنتج'],
  ing:['ingredient','active','generic','scientific','active ingredient','المادة الفعالة','الاسم العلمي','المادة','الفعال'],
  strength:['strength','concentration','التركيز','العيار','القوه'],
  form:['form','type','الشكل','النوع','الشكل الدوائي'],
  price:['price','cost','السعر','سعر'],
  qty:['qty','quantity','stock','count','amount','الكميه','الكمية','الرصيد','المخزون','العدد']
};
function toNum(v){
  var s = String(v === undefined || v === null ? '' : v).replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/٫/g, '.').replace(/[^\d.\-]/g, '');
  if (s === '' || s === '.' || s === '-') return null;
  var n = parseFloat(s); return isNaN(n) ? null : n;
}
function rowsToItems(rows){
  if (!rows.length) return {items:[], warn:[], hasQty:false};
  var map = {}, head = rows[0].map(function(c){ return norm(c); }), found = 0, k;
  for (k in HDR) head.forEach(function(h, i){ if (map[k] === undefined && HDR[k].some(function(x){ return norm(x) === h; })){ map[k] = i; found++; } });
  var hasHeader = map.name !== undefined, start = hasHeader ? 1 : 0;
  if (!hasHeader) map = {name:0, ing:1, strength:2, form:3, price:4, qty:5};
  var items = [], warn = [], skipped = 0, i, r, name;
  var hasQty = map.qty !== undefined && (hasHeader ? true : rows.some(function(x){ return x.length > 5; }));
  for (i = start; i < rows.length; i++){
    r = rows[i]; name = cleanStr(r[map.name], 80);
    if (!name){ skipped++; continue; }
    items.push({name:name, ing:cleanStr(r[map.ing], 80), strength:cleanStr(r[map.strength], 30), form:cleanStr(r[map.form], 30), price:toNum(r[map.price]), qty: hasQty ? Math.max(0, Math.round(toNum(r[map.qty]) || 0)) : 10});
  }
  if (skipped) warn.push('skip:' + skipped);
  if (!hasQty) warn.push('noqty');
  if (items.length > 3000){ items = items.slice(0, 3000); warn.push('cut'); }
  return {items:items, warn:warn, hasQty:hasQty};
}
function importItems(pid, items, replace){
  var o = DBC.stock; o[pid] = replace ? {} : (o[pid] || {});
  var byId = {}, newMeds = {}, stockRows = {}, now = Date.now(), added = 0;
  DBC.meds.forEach(function(m){ byId[m.id] = m; });
  items.forEach(function(it){
    var id = 'c' + hash32(norm(it.name) + '|' + normS(it.strength)), cur = byId[id], il = it.ing, price = it.price;
    if (!cur){
      cur = {id:id, en:it.name, ar:it.name, ing:ingKeyFor(il), ingLabel:il, strength:it.strength, form:formKeyFor(it.form), formLabel:it.form, price:price, rx:false, custom:true};
      DBC.meds.push(cur); byId[id] = cur; newMeds[id] = cur; added++;
    }
    o[pid][id] = {q:it.qty, p:price, t:now};
    stockRows[id] = {pharmacy_id:pid, med_id:id, qty:it.qty, price:price, updated_at:new Date(now).toISOString()};
  });
  var mrows = Object.keys(newMeds).map(function(k){ return medRow(newMeds[k]); }), srows = Object.keys(stockRows).map(function(k){ return stockRows[k]; });
  function chunks(rows, size){ var out = [], i; for (i = 0; i < rows.length; i += size) out.push(rows.slice(i, i + size)); return out; }
  var p = replace ? rest('stock', 'pharmacy_id=eq.' + encodeURIComponent(pid), {method:'DELETE'}) : Promise.resolve();
  chunks(mrows, 400).forEach(function(c){ p = p.then(function(){ return rest('meds', 'on_conflict=id', {method:'POST', prefer:'resolution=ignore-duplicates,return=minimal', body:c}); }); });
  chunks(srows, 400).forEach(function(c){ p = p.then(function(){ return rest('stock', 'on_conflict=pharmacy_id,med_id', {method:'POST', prefer:'resolution=merge-duplicates,return=minimal', body:c}); }); });
  return p.then(function(){ return {count:items.length, added:added}; });
}

function csvCell(v){ v = String(v === null || v === undefined ? '' : v); return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
function myItemsCsv(pid){
  var lines = ['name,active ingredient,strength,form,price,quantity'];
  MEDS.forEach(function(m){
    var r = recOf(pid, m.id); if (!r) return;
    lines.push([m.en, m.ingLabel || (ING[m.ing] ? ING[m.ing].en : ''), m.strength, m.formLabel || (FORMS[m.form] ? FORMS[m.form].en : ''), r.p === null || r.p === undefined ? '' : r.p, r.q].map(csvCell).join(','));
  });
  return '\uFEFF' + lines.join('\r\n');
}
function download(name, text, mime){
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type: mime || 'text/plain'}));
  a.download = name; document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ============ OCR: read a prescription photo inside the browser ============ */
var OCR = {busy:false, worker:null, lang:'ara+eng'};
var OCR_CDN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
function loadScript(src){
  return new Promise(function(res, rej){
    var x = document.createElement('script');
    x.src = src; x.onload = function(){ res(); }; x.onerror = function(){ rej(new Error('cdn')); };
    document.head.appendChild(x);
  });
}
/* كلام الروشتة -> أسماء أدوية معروفة (بنستخدم نفس البحث اللي بيسامح الأخطاء) */
/* v20: الروشتة — بنقرا الجرعة والشكل، وبنطابق الجرعة بالظبط، ومش بنختار أرخص دوا */
function ocrPick(r, qs, qf){
  var best = null, bestScore = -1e9;
  r.slice(0, 15).forEach(function(m){
    var sc = 0, f = m.form || formKeyFor(m.formLabel || '');
    if (qs){
      var c = strengthMatch(qs, parseStrength(m.strength || ''));
      sc += c === 2 ? 200 : c === 1 ? 60 : -150;
    }
    if (qf && qf !== 'other') sc += (f === qf ? 80 : -40);
    else if (f === 'tablet' || f === 'capsule') sc += 30;
    else if (f === 'supp' || f === 'drops') sc -= 40;
    var st = stats(m.id); if (st.in > 0) sc += 10;
    if (sc > bestScore){ bestScore = sc; best = m; }
  });
  if (!best) return null;
  var exact = qs ? strengthMatch(qs, parseStrength(best.strength || '')) === 2 : false;
  var alts = r.filter(function(m){ return m.id !== best.id; }).slice(0, 2);
  return {best: best, exact: exact, alts: alts};
}
/* v26: بنقرا من تحت Rx بس، وبنفصل المطابقة القوية عن التقريبية */
var RX_MARK = /^[\s\u2022\-.]*(rx|r\/x|r x|prescription|medicines?|medications?|treatment|plan|drugs?)\b|^[\s\u2022\-.]*(الادوية|الأدوية|الروشتة|الروشته|العلاج)\b/i;
function rxBlockLines(text){
  var lines = String(text || '').split(/[\n\r]+/);
  for (var i = 0; i < lines.length; i++){
    var l = String(lines[i] || '').replace(/[^\u0600-\u06FFA-Za-z\/\s:.]/g, ' ').trim();
    if (!l) continue;
    if (RX_MARK.test(String(lines[i] || '').trim())){
      /* v32: السطور اللي بعد علامة الروشتة الأول، وبعدها اللي فوقها — مش بنرمي حاجة،
         لأن علامة زي "Rx:" ممكن تيجي في آخر روشتة أجنبية والدوا فوقها */
      var head = String(lines[i]).replace(RX_MARK, ' ').replace(/\s+/g, ' ').trim();
      var rest = lines.slice(i + 1);
      if (/[A-Za-z\u0600-\u06FF]{4}/.test(head)) rest.unshift(head);
      return rest.concat(lines.slice(0, i));
    }
  }
  return lines;
}
/* v26: مطابقة قوية = اسم الدوا نفسه موجود في السطر */
var RX_NOISE = {};
(function(){
  var w = 'قرص اقراص كبسول كبسوله كبسولة اكياس كيس فوار شراب نقطه نقط مرهم كريم امبول لبوس فيال بخاخ قطره قطرة جرعه جرعة محلول معلق لوشن تحاميل tablet tablets capsule capsules syrup sachet sachets drops cream ointment suspension solution spray vial injection gel lotion';
  w.split(' ').forEach(function(x){ var k = norm(x); if (k) RX_NOISE[k] = 1; });
})();
/* v30: مرادفات الأسماء الشائعة -> المادة الفعالة في الداتا */
var RX_SYN = {
  acetaminophen:'paracetamol', tylenol:'paracetamol', tempra:'paracetamol', paracetamol:'paracetamol',
  albuterol:'salbutamol', ventolin:'salbutamol',
  coamoxiclav:'amoxclav', augmentin:'amoxclav', clavulanate:'amoxclav', amoxclav:'amoxclav',
  glucophage:'metformin', metformin:'metformin',
  thyroxine:'levothyroxine', synthroid:'levothyroxine', eltroxin:'levothyroxine',
  lipitor:'atorvastatin', concor:'bisoprolol',
  controloc:'pantoprazole', nexium:'esomeprazole',
  voltaren:'diclofenac', cataflam:'diclofenac',
  zyrtec:'cetirizine', claritine:'loratadine', telfast:'fexofenadine',
  ercefuryl:'nifuroxazide', acetylsalicylic:'aspirin'
};
var RX_KEYS = {};
function rxNameKeys(m){
  var id = (m && m.id) || '';
  if (id && RX_KEYS[id]) return RX_KEYS[id];
  var out = [], seen = {};
  var raw = String((m && m.en) || '') + ' \u00b7 ' + String((m && m.ar) || '');
  raw.split(/[\u00b7|]/).forEach(function(p){
    String(p).replace(/[\d\u0660-\u0669]/g, ' ').split(/[^A-Za-z\u0600-\u06FF]+/).forEach(function(tk){
      var k = norm(tk);
      if (!k || k.length < 4 || RX_NOISE[k] || seen[k]) return;
      seen[k] = 1; out.push(k);
    });
  });
  if (id) RX_KEYS[id] = out;
  return out;
}
function rxLev1(a, b){
  if (Math.abs(a.length - b.length) > 1) return false;
  var i = 0, j = 0, ed = 0;
  while (i < a.length && j < b.length){
    if (a.charAt(i) === b.charAt(j)){ i++; j++; continue; }
    if (++ed > 1) return false;
    if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
  }
  if (i < a.length || j < b.length) ed++;
  return ed <= 1;
}
function rxNameIn(nc, keys){
  for (var i = 0; i < keys.length; i++){
    var k = keys[i];
    if (k.length >= 5 ? nc.indexOf(k) > -1 : hasWord(nc, k)) return k.length;
  }
  return 0;
}
function rxStrongPick(line, nc){
  var all = (typeof MEDS !== 'undefined' && MEDS) ? MEDS : [];
  var qs = parseStrength(line), qf = formKeyFor(line), best = null, bs = -1;
  all.forEach(function(m){
    var hit = rxNameIn(nc, rxNameKeys(m));
    if (!hit) return;
    var sc = hit;
    if (qs){ var qm = strengthMatch(qs, parseStrength(m.strength || '')); if (qm === 2) sc += 100; else if (qm === 1) sc += 30; }
    if (qf && formKeyFor(String(m.form || '') + ' ' + String(m.formLabel || '')) === qf) sc += 15;
    if (sc > bs){ bs = sc; best = m; }
  });
  return best;
}
function rxLooseOk(m, tokens){
  var keys = rxNameKeys(m);
  for (var i = 0; i < tokens.length; i++){
    var tk = tokens[i];
    for (var j = 0; j < keys.length; j++){
      var k = keys[j];
      if (k.indexOf(tk) > -1 || tk.indexOf(k) > -1) return true;
      if (rxLev1(tk, k)) return true;
    }
  }
  return false;
}
var RX_INGTAB = null;
function rxIngOk(q){ return q && q.length >= 5 && !RX_NOISE[q]; }
function rxIngTable(){
  if (RX_INGTAB) return RX_INGTAB;
  var tab = [];
  for (var k in ING){
    var en = String(ING[k].en || '').split('+');
    var ar = String(ING[k].ar || '').split('+');
    var parts = [];
    en.forEach(function(comp, i){
      var keys = norm(comp).split(' ').filter(rxIngOk);
      if (ar[i]) keys = keys.concat(norm(ar[i]).split(' ').filter(rxIngOk));
      if (keys.length) parts.push(keys);
    });
    if (parts.length) tab.push({key: k, parts: parts});
  }
  RX_INGTAB = tab;
  return tab;
}
function rxIngFind(nc){
  /* المطابقة الكاملة الأول (نفس المادة لوحدها)، وبعدها المركبات اللي فيها المادة دي مع حاجة تانية */
  var full = [], part = [];
  rxIngTable().forEach(function(row){
    var got = 0;
    for (var i = 0; i < row.parts.length; i++){
      var keys = row.parts[i], ok = false;
      for (var j = 0; j < keys.length; j++){ if (nc.indexOf(keys[j]) > -1){ ok = true; break; } }
      if (ok) got++;
    }
    if (got === row.parts.length) full.push(row.key);
    else if (got > 0 && row.parts.length > 1) part.push(row.key);
  });
  return full.concat(part);
}
function rxSynFind(nc){
  var out = [];
  for (var k in RX_SYN){
    var target = RX_SYN[k];
    if (!ING[target]) continue;
    if (hasWord(nc, k)) out.push(target);
  }
  return out;
}
function rxIngLabel(k){
  var o = ING[k];
  if (!o) return String(k);
  return LANG === 'ar' ? String(o.ar || o.en) : String(o.en || o.ar);
}
function rxIngMeds(key, qs, qf){
  var rows = [];
  MEDS.forEach(function(m){
    if (m.ing !== key) return;
    var sc = 0;
    if (qs){ var qm = strengthMatch(qs, parseStrength(m.strength || '')); sc += qm === 2 ? 100 : (qm === 1 ? 30 : 0); }
    if (qf && formKeyFor(String(m.form || '') + ' ' + String(m.formLabel || '')) === qf) sc += 20;
    var st = stats(m.id);
    if (st.in > 0) sc += 10; else if (st.low > 0) sc += 5;
    rows.push({m: m, sc: sc, price: (m.price === null || m.price === undefined) ? 1e9 : m.price});
  });
  rows.sort(function(a, b){ return b.sc - a.sc || a.price - b.price; });
  return rows.slice(0, 4).map(function(r){ return r.m; });
}
function ocrIngBox(ing){
  if (!ing || !ing.length) return '';
  var h = '<div class="rxweak rxing"><b>' + t('ocr_ing_h') + '</b><p class="muted small">' + t('ocr_ing_n') + '</p>';
  ing.forEach(function(g){
    if (!g.meds || !g.meds.length) return;
    h += '<div class="rxingg"><span class="muted small">' + esc(g.label) + '</span><div class="ocrchips">' +
      g.meds.map(function(m){ return ocrChip(m, false); }).join('') + '</div></div>';
  });
  return h + '</div>';
}
function ocrScan(text){
  var out = [], weak = [], ing = [], seen = {};
  rxBlockLines(text).forEach(function(line){
    var qs = parseStrength(line), qf = formKeyFor(line);
    var clean = line.replace(/[0-9\u0660-\u0669]/g, ' ').replace(/[^\u0600-\u06FFa-zA-Z\s.\-]/g, ' ').replace(/\s+/g, ' ').trim();
    if (clean.replace(/\s/g, '').length < 4) return;
    var nc = norm(clean), shown = String(line).replace(/\s+/g, ' ').trim().slice(0, 60);
    var m = rxStrongPick(line, nc);
    if (m){
      if (!seen[m.id]){ seen[m.id] = 1; out.push({m: m, raw: shown, qs: qs, exact: true, alts: []}); }
      return;
    }
    var ings = rxIngFind(nc).concat(rxSynFind(nc)).filter(function(k, i, a){ return a.indexOf(k) === i; });
    if (ings.length){
      for (var gi = 0; gi < ings.length && ing.length < 3; gi++){
        var ik = ings[gi];
        if (seen['i:' + ik]) continue;
        seen['i:' + ik] = 1;
        ing.push({key: ik, label: rxIngLabel(ik), meds: rxIngMeds(ik, qs, qf)});
      }
      return;
    }
    var tokens = nc.split(' ').filter(function(x){ return x.length >= 5 && !RX_NOISE[x]; });
    if (!tokens.length) return;
    var tries = [clean], w = clean.split(' ');
    for (var i = 0; i < w.length; i++){
      if (w[i].length >= 4) tries.push(w[i]);
      if (i + 1 < w.length && w[i].length >= 3 && w[i + 1].length >= 3) tries.push(w[i] + ' ' + w[i + 1]);
    }
    for (var j = 0; j < tries.length; j++){
      var t0 = tries[j]; if (t0.replace(/\s/g, '').length < 4) continue;
      var r = search(t0); if (!r || !r.length) continue;
      var pick = ocrPick(r, qs, qf);
      if (!pick || !pick.best || !rxLooseOk(pick.best, tokens)) continue;
      if (!seen[pick.best.id]){ seen[pick.best.id] = 1; weak.push({m: pick.best, raw: t0, qs: qs, exact: pick.exact, alts: pick.alts}); }
      break;
    }
  });
  return {hits: out.slice(0, 6), weak: weak.slice(0, 3), ing: ing.slice(0, 3)};
}
/* v29: كارت الدوا في نتايج الروشتة — اسم البراند عربي، سطر واحد للجرعة والشكل والعدد، وبعده الاسم الإنجليزي */
var MED_FORMS_AR = {};
('نقط قطرة قطره قطرات فموية فموي لبوس اقماع أقماع شراب معلق اقراص أقراص قرص كبسول كبسولة اكياس أكياس كيس امبولات أمبولات امبول فيال زجاجة زجاجه مرهم كريم بخاخ تحاميل فوار كابلت مسحوق بودرة باودر').split(' ').forEach(function(w){ MED_FORMS_AR[w] = 1; });
function medNameBits(m){
  var bits = String((m && (m.ar || m.en)) || '').split(/\s*[\u00b7|]\s*/);
  var ar = (bits[0] || '').trim(), en = (bits[1] || '').trim();
  if (!en && ar && !/[\u0600-\u06FF]/.test(ar)){ en = ar; ar = ''; }
  return {ar: ar, en: en};
}
function medBrand(m){
  var b = medNameBits(m);
  var s = String(b.ar || '').split(/[\d\u0660-\u0669]/)[0].replace(/\s+/g, ' ').trim();
  var w = s.split(' ');
  while (w.length > 1 && MED_FORMS_AR[w[w.length - 1]]) w.pop();
  return w.join(' ').trim() || String(b.ar || b.en || '').trim();
}
function medCount(m){
  var s = String(medNameBits(m).ar || '');
  var re = /([\d\u0660-\u0669]+)\s*(قرص|اقراص|أقراص|كبسول|كبسولة|كيس|اكياس|أكياس|زجاجة|زجاجه|مل|امبول|امبولات|أمبولات|اقماع|أقماع|كابلت|فيال)/g;
  var last = null, x;
  while ((x = re.exec(s))) last = x;
  return last ? (num(last[1]) + ' ' + last[2]) : '';
}
function medMeta(m){
  return [fs(m), formName(m), medCount(m)].filter(function(x){ return !!x; }).join(' \u00b7 ');
}
function ocrChip(m, exact, on){
  var b = medNameBits(m), ar = medBrand(m), en = b.en;
  var top = LANG === 'ar' ? (ar || en) : (en || ar);
  var sub = LANG === 'ar' ? en : ar;
  var meta = medMeta(m);
  return '<button type="button" class="chip medchip'+(on ? ' on' : '')+'" aria-pressed="'+(on ? 'true' : 'false')+'" data-id="'+esc(m.id)+'">'+
    '<b class="mcn">'+esc(top)+'</b>'+
    (meta ? '<span class="mcm">'+meta+'</span>' : '')+
    ((sub && sub !== top) ? '<span class="mce" dir="ltr">'+esc(sub)+'</span>' : '')+
    (exact ? '<b class="ocrok">\u2713 '+t('ocr_exact')+'</b>' : '')+'</button>';
}
/* v23: قراءة الروشتة بموديل رؤية، وإلا قراءة نص عادية.
   العقد لو حبيت تظبط موديل: POST <url> بالجسم {image: dataURL, lang} ويرجّع
   {brand, strength, form, confidence} — confidence رقم من 0 لـ1 أو "high"/"low".
   الـurl بينحط في window.RX_VISION_URL (مثلاً دالة Supabase اسمها rx-vision). */
var RXV = {url: String((window.RX_VISION_URL || '')).trim()};
function hasWord(hay, q){
  var n = norm(hay), k = norm(q); if (!k) return false;
  var i = n.indexOf(k);
  while (i > -1){ var b = i === 0 ? ' ' : n.charAt(i - 1); if (!/[a-z0-9\u0600-\u06FF]/.test(b)) return true; i = n.indexOf(k, i + 1); }
  return false;
}
function rxVision(file){
  if (!RXV.url) return Promise.resolve(null);
  return compressImage(file).then(function(b){
    return new Promise(function(res, rej){ var fr = new FileReader(); fr.onload = function(){ res(fr.result); }; fr.onerror = rej; fr.readAsDataURL(b); });
  }).then(function(dataUrl){
    return fetch(RXV.url, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({image:dataUrl, lang:LANG})});
  }).then(function(r){ if (!r || !r.ok) throw new Error('rx ' + (r && r.status)); return r.json(); }).then(function(j){
    if (!j || !j.brand) return null;
    var cf = (typeof j.confidence === 'number') ? j.confidence : (String(j.confidence || '').toLowerCase() === 'high' ? 0.9 : 0.3);
    return {brand: cleanStr(j.brand, 80), strength: cleanStr(j.strength, 20), form: cleanStr(j.form, 20), confidence: cf};
  });
}
/* نتيجة الموديل -> دوا من الكتالوج + ثقة. الثقة عالية بس لو الاسم اتطابق والتركيز اتطابق */
function rxHitsFromVision(v){
  var r = search(v.brand) || [], qs = parseStrength(v.strength || ''), qf = formKeyFor(v.form || '');
  var pick = ocrPick(r, qs, qf);
  if (!pick || !pick.best) return [];
  var nameOk = hasWord(pick.best.en + ' ' + pick.best.ar, v.brand);
  var strOk = qs ? strengthMatch(qs, parseStrength(pick.best.strength || '')) === 2 : true;
  var hi = v.confidence >= 0.8 && nameOk && strOk;
  return [{m: pick.best, raw: v.brand, qs: v.strength || '', form: v.form || '', conf: hi ? 'hi' : 'lo', alts: pick.alts || []}];
}
function ocrWeakBox(weak){
  if (!weak || !weak.length) return '';
  return '<div class="rxweak"><b>' + t('ocr_weak_h') + '</b><p class="muted small">' + t('ocr_weak_n') + '</p><div class="ocrchips">' +
    weak.map(function(x){ return ocrChip(x.m, false); }).join('') + '</div></div>';
}
function rxPaint(hits, note){
  var st = el('rxStatus'), out = el('rxOut');
  if (!st || !out) return;
  if (!hits.length){ st.textContent = t('ocr_nomatch'); out.innerHTML = ''; return; }
  st.textContent = '';
  var sel = null;
  hits.forEach(function(x){ if (!sel && (x.conf === 'hi' || x.conf === 'name')) sel = x.m.id; });
  var h = '<div class="rxreadbox"><b>' + t('rx_read') + '</b>' + (note ? '<p class="muted small">' + note + '</p>' : '') +
    '<table class="tbl rxtbl"><thead><tr><th>' + t('rx_brand') + '</th><th>' + t('rx_str') + '</th><th>' + t('rx_form') + '</th><th>' + t('rx_conf') + '</th></tr></thead><tbody>' +
    hits.map(function(x){
      return '<tr><td data-l="' + t('rx_brand') + '"><b>' + esc(x.raw || nmRaw(x.m)) + '</b>' + (x.m.id === sel ? ' <span class="tag ok">' + t('rx_sel') + '</span>' : '') + '</td>' +
        '<td data-l="' + t('rx_str') + '"><span dir="auto">' + esc(x.qs || fs(x.m)) + '</span></td>' +
        '<td data-l="' + t('rx_form') + '">' + esc(x.form || formName(x.m)) + '</td>' +
        '<td data-l="' + t('rx_conf') + '"><span class="tag ' + (x.conf === 'lo' ? 'off' : 'ok') + '">' + t(x.conf === 'hi' ? 'rx_conf_hi' : (x.conf === 'name' ? 'rx_conf_name' : 'rx_conf_lo')) + '</span></td></tr>';
    }).join('') + '</tbody></table></div>';
  if (hits.some(function(x){ return x.conf === 'lo'; })) h += '<p class="rxrev"><b>' + t('rx_review') + '</b> <span class="muted small">' + t('ocr_check') + '</span></p>';
  h += '<div class="ocrchips">' + hits.map(function(x){
    var one = ocrChip(x.m, x.conf === 'hi', x.m.id === sel);
    if (x.conf !== 'hi' && x.alts && x.alts.length) one += x.alts.map(function(a){ return ocrChip(a, false); }).join('');
    return one;
  }).join('') + '</div>';
  out.innerHTML = h;
}
function ocrPaint(text, note){
  var st = el('rxStatus'), out = el('rxOut');
  if (!st || !out) return;
  if (!String(text || '').trim()){ st.textContent = t('ocr_none'); out.innerHTML = ''; return; }
  /* قراءة نص بس: القايمة الأساسية فيها بس اللي اسمه مكتوب في الصورة، والباقي اقتراحات منفصلة */
  var res = ocrScan(text);
  var hits = (res.hits || []).map(function(h){ return {m: h.m, raw: nmRaw(h.m), qs: h.m.strength || '', form: formName(h.m), conf: 'name', alts: []}; });
  var weak = (res.weak || []).map(function(h){ return {m: h.m, raw: nmRaw(h.m), qs: h.m.strength || '', form: formName(h.m)}; });
  var ing = (res.ing || []).filter(function(g){ return g.meds && g.meds.length; });
  if (!hits.length && !weak.length && !ing.length){ st.textContent = t('ocr_nomatch'); out.innerHTML = ''; return; }
  if (!hits.length && !ing.length){ st.textContent = t('ocr_onlyweak'); out.innerHTML = ocrWeakBox(weak); return; }
  st.textContent = '';
  if (hits.length) rxPaint(hits, note); else out.innerHTML = '';
  if (ing.length) out.innerHTML += ocrIngBox(ing);
  if (weak.length) out.innerHTML += ocrWeakBox(weak);
}
/* v24: القراءة عمرها ما تعلّق — مهلة قصوى، وبعدها رسالة واضحة وزرار «جرّب تاني».
   الـworker بيتعمل من الأول كل محاولة وبيتقفل بعدها، وأي خطأ بيتلقط. */
var RXTO = 50000;
var RXTRY = 15000;
var RXTRIES = 3;
function withTimeout(p, ms){
  return new Promise(function(res, rej){
    var done = false;
    var tm = setTimeout(function(){ if (done) return; done = true; rej(new Error('rx-timeout')); }, ms);
    p.then(function(v){ if (done) return; clearTimeout(tm); done = true; res(v); },
           function(e){ if (done) return; clearTimeout(tm); done = true; rej(e); });
  });
}
function ocrTry(file){
  var w = null;
  function kill(){ if (w){ try { w.terminate(); } catch(e){} w = null; } }
  return withTimeout(ocrWorker().then(function(x){ w = x; return x.recognize(file); }).then(function(res){
    var txt = (res && res.data && res.data.text) || '';
    kill();
    return txt;
  }).catch(function(e){ kill(); throw e; }), RXTRY);
}
function rxFail(msg){
  var st = el('rxStatus'), out = el('rxOut');
  if (st) st.textContent = msg;
  if (!out) return;
  out.innerHTML = '<p class="rxrev"><b>' + t('ocr_retry_h') + '</b></p>' +
    '<p><button type="button" class="btn small" id="rxRetry">' + t('ocr_retry') + '</button></p>';
  var b = el('rxRetry');
  if (b) b.addEventListener('click', function(){ if (OCR.lastFile) runOCR(OCR.lastFile); });
}
function ocrWorker(){
  return loadScript(OCR_CDN).then(function(){
    if (!window.Tesseract) throw new Error('no-tesseract');
    return Tesseract.createWorker(OCR.lang, 1, {errorHandler: function(){}});
  });
}
function runOCR(file){
  var st = el('rxStatus'), out = el('rxOut'), btn = el('rxPick');
  if (!st || !out) return Promise.resolve();
  out.innerHTML = '';
  if (!file) return Promise.resolve();
  if (!/^image\//.test(file.type || '')){ st.textContent = t('ocr_img_only'); return Promise.resolve(); }
  if (OCR.busy) return Promise.resolve();
  OCR.busy = true; OCR.lastFile = file; if (btn) btn.disabled = true;
  st.textContent = t('ocr_wait');
  var worker = null;
  if (!(window.Worker && window.WebAssembly)){ OCR.busy = false; if (btn) btn.disabled = false; rxFail(t('ocr_nosupport')); return Promise.resolve(); }
  return withTimeout(rxVision(file).catch(function(){ return null; }).then(function(v){
    if (v){
      var vh = rxHitsFromVision(v);
      if (vh.length){ rxPaint(vh, t('rx_ai_ok')); return; }
    }
    var note = RXV.url ? t('rx_vision_fail') : t('rx_vision_off');
    var txt = '', tries = 0;
    function go(){
      tries++;
      return ocrTry(file).then(function(x){ txt = x; }).catch(function(e){
        if (tries < RXTRIES) return new Promise(function(r){ setTimeout(r, 500); }).then(go);
        throw e;
      });
    }
    return go().then(function(){
      OCR.lastText = txt;
      if (!String(txt).trim()){ rxFail(t('ocr_none')); return; }
      ocrPaint(txt, note);
    });
  }), RXTO).catch(function(e){
    var m = String((e && e.message) || '');
    rxFail(m === 'rx-timeout' ? t('ocr_timeout') : t('ocr_fail'));
  }).then(function(){
    if (worker){ try { worker.terminate(); } catch(e){} worker = null; }
    OCR.worker = null;
    OCR.busy = false; if (btn) btn.disabled = false;
  });
}

/* ============ layout ============ */
function renderChrome(){
  var page = document.body.getAttribute('data-page'), u = user();
  var links = [['home','finder.html','nav_find'],['map','map.html','nav_map'],['short','shortages.html','nav_short'],['contact','contact.html','nav_contact']];
  if (u && u.role === 'patient') links.push(['orders','orders.html','nav_orders'], ['health','health.html','nav_health']);
  if (u && u.role === 'pharmacist') links.push(['pharm','pharmacist.html','nav_ph']);
  if (u && u.role === 'admin') links.push(['admin','admin.html','nav_admin']);
  if (page === 'auth') links = [];
  var nav = links.map(function(l){ return '<a href="'+l[1]+'"'+(l[0]===page?' class="on"':'')+'>'+t(l[2])+'</a>'; }).join('');
  var auth = u ? '<span class="who">'+esc(u.name)+' <em>'+t('role_'+u.role)+'</em></span><button type="button" class="lang" id="outBtn">'+t('signout')+'</button>'
               : '<a class="lang solid" href="login.html">'+t('signin')+'</a>';
  var bell = (u && (u.role === 'patient' || u.role === 'pharmacist')) ? '<span class="bellw"><button type="button" class="bellb" id="bell" aria-label="'+t('nt_h')+'"><svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M9 20a2.2 2.2 0 0 0 2.2-2.2H6.8A2.2 2.2 0 0 0 9 20zm7-6V9a7 7 0 0 0-5.2-6.8V1.5a1.8 1.8 0 0 0-3.6 0v.7A7 7 0 0 0 2 9v5L0 16v1h18v-1z" fill="currentColor"/></svg><b id="bellN" style="display:none"></b></button><div class="bellp" id="bellP"></div></span>' : '';
  el('hdr').innerHTML = '<header class="top"><div class="wrap bar">'+
    '<a class="brand" href="finder.html" aria-label="'+t('brand')+'"><img class="logo" src="logo.png" alt="'+t('brand')+'"></a>'+
    '<button type="button" class="burger" id="burger" aria-label="'+t('menu')+'" aria-expanded="false"><span></span><span></span><span></span></button>'+
    '<div class="panel" id="panel"><nav>'+nav+'</nav><div class="tools">'+bell+auth+'<button class="lang" id="langBtn" type="button">'+t('lang')+'</button></div></div></div></header>';
  el('ftr').innerHTML = '<footer><div class="wrap"><img class="flogo" src="logo.png" alt=""><p class="safe">'+t('safety')+'</p>'+'<p class="small"><a class="flink" href="about.html">'+t('nav_about')+'</a></p></div></footer>';
  el('langBtn').onclick = function(){ LANG = LANG === 'ar' ? 'en' : 'ar'; localStorage.setItem('ty_lang', LANG); applyLang(); };
  var ob = el('outBtn'); if (ob) ob.onclick = function(){ signOut(); location.href = 'login.html'; };
  paintBell();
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
  n = document.querySelectorAll('[data-i18n-aria]');
  for (i=0;i<n.length;i++) n[i].setAttribute('aria-label', t(n[i].getAttribute('data-i18n-aria')));
  fillCities();
  var P = PAGES[document.body.getAttribute('data-page')];
  if (P && P.render) P.render();
  reveal();
}
function fillCities(){
  var s = el('city'); if (!s) return;
  var cur = s.value, h = '<option value="">'+t('city_all')+'</option>';
  for (var k in CITY) h += '<option value="'+esc(k)+'">'+nm(CITY[k])+'</option>';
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

var FILT = jget('ty_filt', {avail:false, near:false, max:'', sort:'dist'});
if (!FILT || typeof FILT !== 'object') FILT = {avail:false, near:false, max:'', sort:'dist'};
function filtSave(){ jset('ty_filt', FILT); }

PAGES.home = {
  mode: 'single', pharm: null, lines: [],
  init: function(){
    var P = PAGES.home;
    /* v23: صناديق التنبيه ورقم الصيدلية جوه الفورم (من غير ما نلمس الـhtml) */
    var frm = el('odForm'), eta = el('odEta');
    if (frm && eta && !el('odSafe')){
      var dsafe = document.createElement('div'); dsafe.id = 'odSafe';
      var dph = document.createElement('div'); dph.id = 'odPh'; dph.className = 'odph';
      frm.insertBefore(dph, eta); frm.insertBefore(dsafe, eta);
    }
    el('q').addEventListener('input', function(){ curMed = null; P.render(); });
    el('city').addEventListener('change', P.render);
    var oF = el('odFile');
    if (oF) oF.addEventListener('change', function(){ var f1 = oF.files && oF.files[0], lab = el('odFileName'); if (lab) lab.textContent = f1 ? f1.name : t('od_file_none'); });
    el('searchForm').addEventListener('submit', function(e){ e.preventDefault(); var qv = el('q').value, r = search(qv), pick = bestPick(qv, r); if (pick) P.pick(pick.id); else P.render(); });
    document.addEventListener('click', function(e){
      var T = function(sel){ return e.target.closest ? e.target.closest(sel) : null; }, b;
      if ((b = T('[data-id]'))) P.pick(b.getAttribute('data-id'));
      if ((b = T('[data-order]'))) P.openOrder(b.getAttribute('data-order'));
      if ((b = T('[data-cart]'))){ if (cartAdd(b.getAttribute('data-cart'), curMed)) toast(t('cart_added')); return; }
      if ((b = T('[data-ff]'))){
        var f = b.getAttribute('data-ff');
        if (f === 'reset'){ FILT = {avail:false, near:false, max:'', sort:FILT.sort}; }
        else FILT[f] = !FILT[f];
        filtSave();
        if (f === 'near' && FILT.near && !USERLOC){
          /* مفيش موقع محفوظ: نطلبه بدل ما نفضي القائمة */
          if (!navigator.geolocation){ FILT.near = false; filtSave(); toast(t('loc_deny')); P.result(); return; }
          toast(t('loc_wait'));
          navigator.geolocation.getCurrentPosition(function(pos){
            USERLOC = {lat:Math.round(pos.coords.latitude * 1000) / 1000, lng:Math.round(pos.coords.longitude * 1000) / 1000};
            jset('ty_loc', USERLOC); P.result();
          }, function(){ FILT.near = false; filtSave(); toast(t('loc_deny')); P.result(); }, {timeout:10000, maximumAge:600000});
          return;
        }
        P.result(); return;
      }
      if ((b = T('[data-lrm]'))){ var rm = b.getAttribute('data-lrm'); P.lines = P.lines.filter(function(x){ return x.m !== rm; }); if (P.mode === 'cart') cartRemove(rm); P.paintLines(); P.sum(); return; }
      if (e.target.id === 'cartOpen'){ P.openCart(); return; }
      if (e.target.id === 'cartClear'){ cartClear(); return; }
      if (T('[data-locate]')){
        if (!navigator.geolocation){ toast(t('loc_deny')); return; }
        navigator.geolocation.getCurrentPosition(function(pos){ USERLOC = {lat:Math.round(pos.coords.latitude * 1000) / 1000, lng:Math.round(pos.coords.longitude * 1000) / 1000}; jset('ty_loc', USERLOC); P.render(); }, function(){ toast(t('loc_deny')); }, {timeout:10000, maximumAge:600000});
      }
      if (e.target.id === 'odCancel' || e.target.id === 'odBack' || e.target.id === 'odBox') el('odBox').style.display = 'none';
      if ((b = T('[data-notify]'))){
        var uu = user(), ss = sess();
        if (!uu || !ss){ toast(t('notify_need')); setTimeout(function(){ location.href = 'login.html?next=' + encodeURIComponent('finder.html?m=' + (curMed || '')); }, 900); return; }
        var mid = curMed, pid2 = b.getAttribute('data-notify');
        rest('alerts', 'on_conflict=customer,med_id,pharmacy_id', {method:'POST', prefer:'resolution=merge-duplicates,return=minimal', body:{customer:ss.uid, med_id:mid, pharmacy_id:pid2}}).then(function(){
          toast(t('notify_ok'));
          askPush().then(function(on){ if (on) toast(t('nt_push_on')); });
        }).catch(function(){ toast(t('notify_fail')); });
        return;
      }
    });
    document.addEventListener('change', function(e){
      if (e.target.name === 'odPay') el('odTr').style.display = e.target.value === 'transfer' ? '' : 'none';
      if (e.target.name === 'odFul') P.addrToggle();
      if (e.target.id === 'fMax'){ FILT.max = toNum(e.target.value); filtSave(); P.result(); }
      if (e.target.id === 'fSort'){ FILT.sort = e.target.value; filtSave(); P.result(); }
      if (e.target.getAttribute && e.target.getAttribute('data-lq')){
        var mid = e.target.getAttribute('data-lq'), cap = maxQty(P.pharm, mid) || 1, want = Math.max(1, parseInt(e.target.value, 10) || 1), q = Math.min(cap, want);
        if (want > cap) toast(t('qty_capped', {n:packTxt(cap)}));
        P.lines.forEach(function(x){ if (x.m === mid) x.q = q; });
        if (P.mode === 'cart'){ cartSetQty(mid, q); if (!CART.items.length){ el('odBox').style.display = 'none'; return; } }
        P.paintLines(); P.sum();
      }
    });
    el('odForm').addEventListener('submit', function(e){
      e.preventDefault();
      var file = el('odFile').files[0], btn = el('odGo'), er = el('odErr'), pid = P.pharm, lines = P.lines, dlv = P.isDlv(), addr = '';
      er.textContent = '';
      if (!pid || !lines.length){ er.textContent = t('cart_empty'); return; }
      var sdOld = 0; lines.forEach(function(x){ var d = staleDays(pid, x.m); if (d !== null && d > sdOld) sdOld = d; });
      if (sdOld > 30){ er.textContent = t('stale_old'); return; }
      if (ingGroups(lines).length && el('odSafeOK') && !el('odSafeOK').checked){ er.textContent = t('safe_need'); el('odSafeOK').focus(); return; }
      if (dlv){
        var st = cleanStr(el('odStreet').value, 80), ar = cleanStr(el('odArea').value, 60), bl = cleanStr(el('odBldg').value, 40), ld = cleanStr(el('odLand').value, 80), nt = cleanStr(el('odNotes').value, 140);
        if (!st || !ar || !bl){ er.textContent = t('addr_need'); el(!st ? 'odStreet' : !ar ? 'odArea' : 'odBldg').focus(); return; }
        addr = [st, ar, 'عمارة ' + bl].join('، ') + (ld ? ' — ' + ld : '') + (nt ? ' — ' + nt : '');
        jset('ty_addr', {st:st, ar:ar, bl:bl, ld:ld});
      } else addr = t('pickup_addr');
      var pay = document.querySelector('input[name=odPay]:checked').value, viaEl = document.querySelector('input[name=odVia]:checked'), ref = el('odRef').value.trim();
      if (pay === 'transfer' && (!viaEl || !ref)){ er.textContent = t('od_ref_need'); el('odRef').focus(); return; }
      btn.disabled = true;
      createOrder(null, pid, 0, addr, {items:lines, fulfil:dlv ? 'delivery' : 'pickup', file:file, pay:pay, via:viaEl ? viaEl.value : '', ref:ref}).then(function(id){
        if (P.mode === 'cart') cartClear();
        el('odBox').style.display = 'none';
        location.href = 'orders.html?new=' + id;
      }).catch(function(err){ btn.disabled = false; er.textContent = (err && err.message) || t('sync_err'); });
    });
    if (el('rxPick')) el('rxPick').addEventListener('click', function(){ el('rxFile').click(); });
    if (el('rxFile')) el('rxFile').addEventListener('change', function(){
      var inp = el('rxFile'), f = inp.files[0];
      if (!f) return;
      /* v31: ناخد نسخة من بايتات الصورة قبل ما نفضّي الحقل — بعض المتصفحات بتفضّي الملف
         بعد تفريغ الحقل، وده كان بيخلي القراءة تفشل أول مرة وتنجح من تاني */
      var fr = new FileReader();
      fr.onload = function(){
        inp.value = '';
        var blob = new Blob([fr.result], {type: f.type || 'image/png'});
        runOCR(new File([blob], f.name || 'rx.png', {type: blob.type}));
      };
      fr.onerror = function(){ inp.value = ''; runOCR(f); };
      fr.readAsArrayBuffer(f);
    });
    var m = /[?&]m=([a-z0-9-]+)/.exec(location.search);
    if (m && medById(m[1])) curMed = m[1];
    if (/[?&]cart=1/.test(location.search) && CART.items.length){
      setTimeout(function(){ if (CART.items.length) P.openCart(); }, 400);
    }
  },
  pick: function(id, noScroll){
    curMed = id; el('sug').innerHTML = ''; el('q').value = nmRaw(medById(id));
    try { history.replaceState(null, '', '?m=' + id + (LANG === 'en' ? '&lang=en' : '')); } catch(e){}
    PAGES.home.render();
    if (!noScroll) el('result').scrollIntoView({behavior:'smooth', block:'start'});
  },
  render: function(){
    var q = el('q').value, sug = el('sug');
    if (!q.trim() || curMed) sug.innerHTML = '';
    else {
      var res = search(q).slice(0, 6);
      if (!res.length){ sug.innerHTML = '<div class="nomatch"></div>'; sug.firstChild.textContent = t('no_match'); missLater(q); }
      else sug.innerHTML = res.map(function(m){ return '<button type="button" class="sg" data-id="'+esc(m.id)+'"><b>'+nm(m)+'</b><span>'+ingName(m)+' · '+fs(m)+'</span></button>'; }).join('');
    }
    var chipBox = el('chips'); if (chipBox) chipBox.innerHTML = '';   /* no suggestion chips under the search box */
    el('story').style.display = curMed ? 'none' : '';
    PAGES.home.result();
    paintCart();
  },
  result: function(){
    var box = el('result');
    if (!curMed || !medById(curMed)){ box.innerHTML = ''; return; }
    var m = medById(curMed), city = el('city').value, st = stats(m.id, city), avail = st.in + st.low;
    var cityName = city ? nmRaw(CITY[city] || {en:city, ar:city}) : '';
    var cityOut = !!city && (st.in + st.low) === 0;
    var badCity = cityOut && st.total === 0;
    var cls = st.in > 0 ? 'ok' : (st.low > 0 ? 'warn' : 'bad');
    var qtyCity = totalQty(m.id, city);
    var sumTxt = sumLine(st.in > 0 ? 'ok' : (st.low > 0 ? 'low' : 'bad'), st.in > 0 ? (st.in + st.low) : st.low, st.total, qtyCity);
    if (cityOut){
      var cw = citiesWith(m.id);
      sumTxt = t(badCity ? 'out_city' : 'out_city2', {c:cityName}) + (cw.length ? ' · ' + t('out_city_where', {c:cw.slice(0, 3).join('، ')}) : '');
    }
    var mpi = minPriceInfo(m.id, city), mp = mpi.v;
    var priceBox = (mp === null) ? '-' : num(mp)+' <small>'+t('egp')+'</small>' + (mpi.src === 'cat' ? '<i class="catsrc">'+t('cat_short')+'</i>' : '');
    var h = '<div class="card med rv in"><div class="medhead"><div><h2>'+nm(m)+'</h2><p class="muted">'+t('active')+': <b>'+ingName(m)+'</b></p></div>'+
      '<div class="price">'+priceBox+'<em>'+t('price')+'</em></div></div>'+
      '<div class="facts"><span>'+t('strength')+': <b>'+fs(m)+'</b></span><span>'+t('form')+': <b>'+formName(m)+'</b></span>'+(m.rx ? '<span class="rx">'+t('rx')+'. '+t('rx_hint')+'</span>' : '')+'</div>'+
      '<div class="banner '+cls+'"><b>'+sumTxt+'</b></div></div>';
    var ph = phList(city).filter(function(p){ return stockOf(p.id, m.id) !== 'na'; }).filter(function(p){
      if (FILT.avail && stockOf(p.id, m.id) === 'out') return false;
      var pr = priceAt(p.id, m.id);
      if (FILT.max && (pr === null || pr > FILT.max)) return false;
      if (FILT.near && USERLOC && phDist(p) === null) return false;
      return true;
    }).sort(function(a, b){
      var da = phDist(a), db = phDist(b), pa = priceAt(a.id, m.id), pb = priceAt(b.id, m.id), o = {in:0, low:1, out:2};
      if (FILT.sort === 'price') return (pa === null ? 1e9 : pa) - (pb === null ? 1e9 : pb) || (da === null ? 1e9 : da) - (db === null ? 1e9 : db);
      if (FILT.sort === 'name') return nmRaw(a).localeCompare(nmRaw(b), 'ar');
      return o[stockOf(a.id, m.id)] - o[stockOf(b.id, m.id)] || (da === null ? 1e9 : da) - (db === null ? 1e9 : db) || agoMin(a.id, m.id) - agoMin(b.id, m.id);
    });
    var near = null; if (USERLOC) ph.forEach(function(p){ var sd = staleDays(p.id, m.id); if (!near && !(sd !== null && sd > 30) && stockOf(p.id, m.id) !== 'out' && priceAt(p.id, m.id) !== null && phDist(p) !== null && dlvCheck(p.id).ok) near = p; });
    var nb = near ? '<div class="nearest"><div><b>'+t('near_h')+'</b><div>'+nm(near)+' · '+nm(near,'area')+' · '+kmText(phDist(near))+'</div><div class="small">'+(dlvCheck(near.id).ok ? t('eta_t', {a:num(etaOf(phDist(near)).a), b:num(etaOf(phDist(near)).b)}) : t('rad_out'))+'</div><div class="muted small">'+t('eta_note')+'</div></div><button type="button" class="btn small" data-order="'+esc(near.id)+'">'+t('order_btn')+'</button></div>' : '';
    var lb = USERLOC ? '<p class="muted small">'+t('loc_on')+' '+t('loc_note')+'</p>' : '<p><button type="button" class="btn small ghost" data-locate="1">'+t('loc_btn')+'</button> <span class="muted small">'+t('loc_note')+'</span></p>';
    var fb = '<div class="fbar">'+
      '<button type="button" class="chip'+(FILT.avail?' on':'')+'" data-ff="avail">'+t('filt_avail')+'</button>'+
      '<button type="button" class="chip'+(FILT.near?' on':'')+'" data-ff="near">'+t('filt_near')+'</button>'+
      '<label class="fmax">'+t('filt_max')+' <input id="fMax" type="number" min="0" step="5" value="'+(FILT.max === '' || FILT.max === null ? '' : FILT.max)+'"></label>'+
      '<label class="fsort">'+t('sort_by')+' <select id="fSort">'+[['dist','sort_dist'],['price','sort_price'],['name','sort_name']].map(function(x){ return '<option value="'+x[0]+'"'+(FILT.sort===x[0]?' selected':'')+'>'+t(x[1])+'</option>'; }).join('')+'</select></label>'+
      ((FILT.avail || FILT.near || FILT.max) ? '<button type="button" class="chip" data-ff="reset">'+t('filt_reset')+'</button>' : '')+
      '</div>';
    var hp = '<div class="card rv in"><h3>'+t('pharm_title')+'</h3>'+lb+nb+fb+'<div class="plist">' + (ph.length ? ph.map(function(p){
      var s = stockOf(p.id, m.id), pi = priceInfo(p.id, m.id), pr = pi.v, fe = dlvFee(p.id), rr = radiusOf(p.id);
      var meta = [nm(p,'area'), nm(CITY[p.city] || {en:'',ar:''}), t('dlv_tag') + ' · ' + t('pick_tag'), phHoursTxt(p), (pr !== null ? num(pr)+' '+t('egp')+(pi.src === 'cat' ? ' · '+t('cat_short') : '') : t('price_none')), (fe !== null ? t('dlv_fee_short', {n:num(fe)}) : ''), (rr !== null ? t('dlv_rad', {n:num(rr)}) : ''), (phDist(p) !== null ? kmText(phDist(p)) : '')].filter(function(x){ return !!x; }).join(' · ');
      var sdd = staleDays(p.id, m.id), isOld = sdd !== null && sdd > 30, isStale = sdd !== null && sdd > 7;
      return '<div class="prow '+s+'"><div><b>'+nm(p)+'</b>'+ratingBadge(p.id)+' '+phTags(p)+phRadTag(p)+phContact(p)+'<div class="muted">'+meta+mapLink(p.map)+(phDist(p) !== null && dlvCheck(p.id).ok ? ' · '+etaText(phDist(p)) : '')+'</div></div>'+
        '<div class="pr-r">'+pill(s)+'<div class="muted small">'+t('upd')+': '+agoText(agoMin(p.id, m.id))+(isStale ? ' <span class="tag off">'+t('stale_tag')+'</span>' : '')+'</div>'+
        (isOld ? '<div class="acts"><span class="muted small">'+t('stale_ord')+'</span><button type="button" class="btn small ghost" data-notify="'+esc(p.id)+'">'+t('notify_me')+'</button></div>' :
         (s !== 'out' && pr !== null ? '<div class="acts"><button type="button" class="btn small" data-order="'+esc(p.id)+'">'+t('order_btn')+'</button><button type="button" class="btn small ghost" data-cart="'+esc(p.id)+'" title="'+t('cart_add')+'" aria-label="'+t('cart_add')+'">+</button></div>' : (s === 'out' ? '<div class="acts"><button type="button" class="btn small ghost" data-notify="'+esc(p.id)+'">'+t('notify_me')+'</button></div>' : '')))+'</div></div>';
    }).join('') : '<p class="muted">'+(cityOut ? t(badCity ? 'out_city' : 'out_city2', {c:cityName}) : t(avail ? 'filt_none' : 'sum_bad'))+'</p>') + '</div><p class="muted small">'+t('confirm')+'</p></div>';
    var sub = substitutes(m, city);
    var hs = '<div class="card subs rv in"><h3>'+t('sub_title')+'</h3><h4>'+t('sub_exact')+'</h4>';
    if (sub.exact.length){
      hs += '<table class="tbl"><thead><tr><th>'+t('col_name')+'</th><th>'+t('col_spec')+'</th><th>'+t('col_price')+'</th><th>'+t('col_diff')+'</th><th>'+t('col_stock')+'</th><th></th></tr></thead><tbody>' + sub.exact.map(function(x){
        var n = availCount(x.id, city), px = minPrice(x.id, city), d = (px !== null && mp !== null) ? px - mp : null;
        var diff = d === null ? '-' : d < 0 ? t('cheaper', {n:num(-d)}) : d > 0 ? t('pricier', {n:num(d)}) : t('same_price');
        return '<tr class="'+(n?'':'dim')+'"><td data-l="'+t('col_name')+'"><b>'+nm(x)+'</b></td><td data-l="'+t('col_spec')+'">'+fs(x)+' · '+formName(x)+'</td><td data-l="'+t('col_price')+'">'+(px === null ? '-' : num(px)+' '+t('egp'))+'</td>'+
          '<td data-l="'+t('col_diff')+'" class="'+(d !== null && d<0?'good':'')+'">'+diff+'</td><td data-l="'+t('col_stock')+'">'+(n ? '<span class="pill in">'+availN(n)+'</span>' : '<span class="pill out">'+t('not_avail')+'</span>')+'</td>'+
          '<td><button type="button" class="btn small" data-id="'+esc(x.id)+'">'+t('view')+'</button></td></tr>';
      }).join('') + '</tbody></table>';
    } else hs += '<p class="muted">'+t('sub_none')+'</p>';
    if (sub.diff.length){
      hs += '<h4>'+t('sub_diff')+'</h4><div class="ask">' + sub.diff.map(function(x){ return '<span class="askchip">'+nm(x)+' · '+fs(x)+' · '+formName(x)+'</span>'; }).join('') + '</div><p class="askline">'+t('sub_diff_ask')+'</p>';
    }
    hs += '<p class="note">'+t('sub_note')+'</p></div>';
    box.innerHTML = h + (avail === 0 ? hs + hp : hp + hs);
  },
  linePriceAt: function(pid, mid){
    var pr = priceAt(pid, mid);
    if (pr === null || pr === undefined){ var m = medById(mid); pr = (m && m.price !== null && m.price !== undefined) ? m.price : 0; }
    return pr;
  },
  isDlv: function(){
    var pid = PAGES.home.pharm;
    if (!pid || !deliveryOn(pid)) return false;
    if (!dlvCheck(pid).ok) return false;
    var r = document.querySelector('input[name=odFul]:checked');
    return !r || r.value !== 'pickup';
  },
  sum: function(){
    var pid = PAGES.home.pharm, tot = 0, dl = PAGES.home.isDlv();
    PAGES.home.lines.forEach(function(x){ tot += PAGES.home.linePriceAt(pid, x.m) * x.q; });
    var fe = dl ? dlvFeeFinal(pid) : 0;
    if (el('odSum')) el('odSum').textContent = dl ? t('od_sum_fee', {n:num(tot + fe), f:num(fe)}) : t('od_sum_pick', {n:num(tot)});
  },
  paintLines: function(){
    var pid = PAGES.home.pharm;
    el('odItems').innerHTML = PAGES.home.lines.map(function(x){
      var m = medById(x.m) || {en:'?', ar:'?', strength:''}, pr = PAGES.home.linePriceAt(pid, x.m), pi = priceInfo(pid, x.m), cap = maxQty(pid, x.m);
      return '<div class="odline"><div class="oln"><b>'+nm(m)+'</b> <span class="muted small">'+esc(m.strength || '')+'</span>'+(pi.src === 'cat' ? ' <small class="catsrc">'+t('cat_short')+'</small>' : '')+
        (cap < MAXQ ? '<div class="qtynote">'+t('qty_avail', {n:packTxt(cap)})+'</div>' : '')+'</div>'+
        '<input type="number" min="1" max="'+Math.max(1, cap)+'" value="'+x.q+'" data-lq="'+esc(x.m)+'" aria-label="'+t('od_qty')+'">'+
        '<span class="lp">'+num(pr * x.q)+' '+t('egp')+'</span>'+
        (PAGES.home.lines.length > 1 ? '<button type="button" class="btn small ghost" data-lrm="'+esc(x.m)+'" aria-label="'+t('od_rm')+'">×</button>' : '')+'</div>';
    }).join('');
  },
  addrToggle: function(){
    var dl = PAGES.home.isDlv();
    el('odAddrBox').style.display = dl ? '' : 'none';
    el('odPick').style.display = dl ? 'none' : '';
    if (el('odH') && PAGES.home.pharm) el('odH').textContent = dl ? t('od_h') : t('pickup');
    PAGES.home.sum();
  },
  openOrder: function(pid){
    var u = user(), m = medById(curMed), p = phById(pid);
    if (!m || !p) return;
    PAGES.home.mode = 'single'; PAGES.home.pharm = pid; PAGES.home.lines = [{m:m.id, q:1}];
    PAGES.home.show(pid, nmRaw(m) + ' · ' + nmRaw(p));
  },
  openCart: function(){
    if (!CART.ph || !CART.items.length){ toast(t('cart_empty')); return; }
    var p = phById(CART.ph); if (!p){ cartClear(); return; }
    PAGES.home.mode = 'cart'; PAGES.home.pharm = CART.ph;
    PAGES.home.lines = CART.items.map(function(x){ return {m:x.m, q:x.q}; });
    PAGES.home.show(CART.ph, t('cart') + ' · ' + nmRaw(p));
  },
  show: function(pid, title){
    var u = user(), p = phById(pid);
    el('odBox').style.display = 'flex';
    if (!u || u.role !== 'patient'){
      el('odForm').style.display = 'none'; el('odNeed').style.display = '';
      el('odSign').setAttribute('href', 'login.html?next=' + encodeURIComponent('finder.html?m=' + (curMed || '')));
      return;
    }
    el('odNeed').style.display = 'none'; el('odForm').style.display = '';
    el('odTitle').textContent = title;
    var m0 = medById(PAGES.home.lines[0].m) || {};
    el('odRx').style.display = m0.rx ? '' : 'none';
    el('odFile').value = ''; el('odErr').textContent = ''; el('odGo').disabled = false; el('odRef').value = '';
    document.querySelector('input[name=odPay][value=cod]').checked = true; el('odTr').style.display = 'none';
    el('odTrBox').innerHTML = '<p class="muted small">...</p>';
    loadPay(pid).then(function(pn){
      var list = VIAS.filter(function(v){ return pn[v[0]]; });
      var rad = document.querySelector('input[name=odPay][value=transfer]'); rad.disabled = !list.length;
      el('odTrBox').innerHTML = list.length ? list.map(function(v, i){ return '<label class="chk"><input type="radio" name="odVia" value="'+v[0]+'"'+(i === 0 ? ' checked' : '')+'> <span>'+t(v[1])+': <b dir="ltr">'+esc(pn[v[0]])+'</b></span></label>'; }).join('') + '<p class="muted small">'+t('od_pay_tr_h')+'</p>' : '<p class="muted small">'+t('od_pay_tr_none')+'</p>';
    });
    var dc = dlvCheck(pid), dl = deliveryOn(pid) && dc.ok, e = dl ? etaOf(phDist(p)) : null;
    if (el('odH')) el('odH').textContent = dl ? t('od_h') : t('pickup');
    el('odFulfilBox').style.display = dl ? '' : 'none';
    var rd = document.querySelector('input[name=odFul][value=delivery]'); if (rd) rd.checked = true;
    if (el('odPick')) el('odPick').textContent = !deliveryOn(pid) ? t('pickup_note') : (!dc.ok ? t('radius_no', {d:num(dc.km.toFixed(1)), r:num(dc.r)}) : t('pickup_plain'));
    var la = jget('ty_addr', {}) || {};
    var abox = el('odAddrBox');
    if (abox){
      var naddr = el('odAddrNote');
      if (!naddr){ naddr = document.createElement('p'); naddr.id = 'odAddrNote'; naddr.className = 'muted small'; abox.appendChild(naddr); }
      naddr.textContent = la.st ? t('addr_saved') : '';
      naddr.style.display = la.st ? '' : 'none';
    }
    if (el('odStreet')) el('odStreet').value = la.st || '';
    if (el('odArea')) el('odArea').value = la.ar || '';
    if (el('odBldg')) el('odBldg').value = la.bl || '';
    if (el('odLand')) el('odLand').value = la.ld || '';
    if (el('odNotes')) el('odNotes').value = '';
    var fee = dlvFeeFinal(pid), feeNote = dl ? '<br><small class="muted">' + t('dlv_fee_short', {n:num(fee)}) + (dlvFee(pid) === null ? ' · ' + t('dlv_fee_ask') : '') + '</small>' : '';
    var radNote = (dl && dc.r !== null) ? '<br><small class="muted">' + t('radius_ask', {r:num(dc.r)}) + '</small>' : '';
    el('odEta').innerHTML = dl ? ((e ? t('eta_t', {a:num(e.a), b:num(e.b)}) + '<br><small class="muted">' + t('eta_note') + '</small>' : '') + feeNote + radNote) : '';
    PAGES.home.paintLines();
    PAGES.home.addrToggle();
    PAGES.home.safety();
    if (CART.items.length) { /* مفيش حاجة */ }
  },
  safety: function(){
    var box = el('odSafe'), pid = PAGES.home.pharm, lines = PAGES.home.lines || [];
    if (!box || !pid) return;
    var sd = 0;
    lines.forEach(function(x){ var d = staleDays(pid, x.m); if (d !== null && d > sd) sd = d; });
    var h = '';
    if (sd > 30) h = '<div class="safety old"><b>' + t('stale_ord') + '</b><p class="small">' + t('stale_old') + '</p></div>';
    else if (sd > 7) h = '<p class="stale">' + t('stale_tag') + ' · ' + t('upd_lbl') + ' ' + agoText(agoMin(pid, lines[0].m)) + '</p>';
    box.innerHTML = h + safetyHtml(lines);
    if (el('odGo')) el('odGo').style.display = (sd > 30) ? 'none' : '';
    var pc = el('odPh'), p = phById(pid);
    if (pc) pc.innerHTML = p ? '<span class="muted small">' + nm(p) + ': </span>' + (phContact(p) || '<span class="muted small">' + t('ph_nophone') + '</span>') : '';
  }
};

PAGES.short = {
  filt: 'all', q: '', page: 0, PER: 20,
  init: function(){
    var P = PAGES.short;
    el('city').addEventListener('change', function(){ P.page = 0; P.render(); });
    var box = el('shQ');
    if (box) box.addEventListener('input', function(){ P.q = this.value; P.page = 0; P.render(); });
    document.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('[data-f],[data-pg]') : null; if (!b) return;
      if (b.hasAttribute('data-f')){ P.filt = b.getAttribute('data-f'); P.page = 0; }
      else { P.page = Math.max(0, P.page + parseInt(b.getAttribute('data-pg'), 10)); }
      P.render();
    });
  },
  render: function(){
    var P = PAGES.short, city = el('city').value, f = P.filt, q = norm(P.q || ''), rows = [];
    MEDS.forEach(function(m){
      var n = availCount(m.id, city), q2 = totalQty(m.id, city), st = q2 === 0 ? 'out' : (q2 <= LOWTOT ? 'low' : null);
      if (!st) return;
      if (q && norm(m.en + ' ' + m.ar + ' ' + (m.ingLabel || '') + ' ' + ingName(m)).indexOf(q) < 0) return;
      var alts = substitutes(m, city).exact.filter(function(x){ return availCount(x.id, city) > 0; }).length;
      rows.push({m:m, n:n, q:q2, st:st, alts:alts});
    });
    rows.sort(function(a, b){ return (a.st === 'out' ? 0 : 1) - (b.st === 'out' ? 0 : 1) || a.q - b.q; });
    if (f !== 'all') rows = rows.filter(function(r){ return r.st === f; });
    el('shFilters').innerHTML = [['all','f_all'],['out','f_out'],['low','f_low']].map(function(x){ return '<button type="button" class="chip'+(f===x[0]?' on':'')+'" data-f="'+x[0]+'">'+t(x[1])+'</button>'; }).join('');
    var pages = Math.max(1, Math.ceil(rows.length / P.PER));
    if (P.page > pages - 1) P.page = pages - 1;
    var slice = rows.slice(P.page * P.PER, P.page * P.PER + P.PER);
    el('shBody').innerHTML = slice.length ? slice.map(function(r){
      return '<tr><td data-l="'+t('col_name')+'"><b>'+nm(r.m)+'</b><div class="muted small">'+ingName(r.m)+' · '+fs(r.m)+'</div></td><td data-l="'+t('col_stock')+'">'+pill(r.st)+'<div class="muted small">'+(r.q === 0 ? t('sum_bad') : t('short_qty_ph', {q:packPhrase(r.q), p:phWord(r.n)}))+'</div></td>'+
        '<td data-l="'+t('col_pharm')+'">'+num(r.n)+'</td><td data-l="'+t('col_alt')+'"><span class="pill '+(r.alts?'in':'out')+'">'+num(r.alts)+'</span></td>'+
        '<td><a class="btn small" href="finder.html?m='+esc(r.m.id)+(LANG==='en'?'&lang=en':'')+'">'+t('view')+'</a></td></tr>';
    }).join('') : '<tr><td colspan="5" class="muted">'+t('sh_empty')+'</td></tr>';
    var pg = el('shPager');
    if (pg) pg.innerHTML = rows.length ? '<span class="muted small">'+t('sh_count', {n:num(rows.length)})+'</span><span class="pgbtns">'+
      '<button type="button" class="btn small ghost" data-pg="-1"'+(P.page <= 0 ? ' disabled' : '')+'>'+t('pg_prev')+'</button>'+
      '<span class="muted small">'+t('pg_of', {a:num(P.page + 1), b:num(pages)})+'</span>'+
      '<button type="button" class="btn small ghost" data-pg="1"'+(P.page >= pages - 1 ? ' disabled' : '')+'>'+t('pg_next')+'</button></span>' : '';
  }
};

PAGES.about = {};

PAGES.contact = {
  init: function(){
    el('ctForm').addEventListener('submit', function(e){
      e.preventDefault();
      var txt = el('ctMsg').value.trim(); if (!txt){ el('ctMsg').focus(); toast(t('ct_need')); return; }
      var btn = el('ctForm').querySelector('button[type=submit]'); btn.disabled = true;
      rest('messages', '', {method:'POST', prefer:'return=minimal', body:{name:cleanStr(el('ctName').value, 60) || '-', reach:cleanStr(el('ctReach').value, 80), text:txt.slice(0, 1000)}}).then(function(){ btn.disabled = false; el('ctOk').style.display = ''; }).catch(function(e){ btn.disabled = false; syncErr(e); });
      el('ctForm').reset();
    });
  }
};

/* ---- the single sign-in page (index.html) ---- */
PAGES.auth = {
  mode: 'in',
  init: function(){
    document.addEventListener('click', function(e){ var b = e.target.closest ? e.target.closest('[data-mode]') : null; if (b){ PAGES.auth.mode = b.getAttribute('data-mode'); PAGES.auth.render(); } });
    el('auForm').addEventListener('submit', function(e){
      e.preventDefault();
      var up = PAGES.auth.mode === 'up', err = el('auErr'), btn = el('auSubmit'), p = el('auPass').value, raw = el('auUser').value.trim().toLowerCase(), u = cleanUser(raw.replace(/@teryaq\.app$/, ''));
      if (!up && /^[^@\s]+@[^@\s]+$/.test(raw)) u = u || raw;
      err.textContent = '';
      function go(){
        var nx = /[?&]next=([^&]+)/.exec(location.search), cu = user();
        var dest = (nx && cu.role === 'patient') ? decodeURIComponent(nx[1]) : homeFor(cu);
        if (!/^[a-z]+\.html/.test(dest)) dest = homeFor(cu);
        location.href = dest;
      }
      function fail(e){
        btn.disabled = false;
        var m = String((e && e.message) || '').toLowerCase();
        if (/invalid login|invalid credentials/.test(m)) err.textContent = t('au_bad');
        else if (/already|registered|exists/.test(m)) err.textContent = t('au_taken');
        else if (/password/.test(m) && /least|short|weak/.test(m)) err.textContent = t('au_short');
        else if (/not confirmed|confirm/.test(m)) err.textContent = t('au_confirm');
        else if (/مستخدم بالفعل|23505/.test(m)) err.textContent = t('au_ph_taken');
        else if (/failed to fetch|network/.test(m)) err.textContent = t('au_net');
        else err.textContent = t('au_err') + ' ' + (e && e.message ? e.message : '');
      }
      var ph = '', conds = [];
      if (up){
        document.querySelectorAll('#auHealthRow [name=cond]:checked').forEach(function(x){ conds.push(x.value); });
        if (conds.length && !el('auConsent').checked){ err.textContent = t('au_h_need'); return; }
        ph = String(el('auPhone').value || '').replace(/[\u0660-\u0669]/g, function(c){ return c.charCodeAt(0) - 1632; }).replace(/[\s-]/g, '').replace(/^(\+?20|0020)/, '0');
        if (!/^01[0125][0-9]{8}$/.test(ph)){ err.textContent = t('au_phone_bad'); return; }
      }
      if (!u){ err.textContent = up ? t('au_user_fmt') : t('au_bad'); return; }
      if (up && (u.length < 3 || p.length < 6 || u === 'admin')){ err.textContent = u === 'admin' ? t('au_taken') : t('au_short'); return; }
      btn.disabled = true;
      var em = (!up && /@/.test(raw) && !/@teryaq\.app$/.test(raw)) ? raw : emailFor(u);
      var call = up ? authCall('/signup', {email:em, password:p, data:{phone:ph}}) : authCall('/token?grant_type=password', {email:em, password:p});
      call.then(function(j){
        if (!j || !j.access_token) throw new Error('confirm');
        saveSession(j);
        return loadProfile();
      }).then(function(){
        if (up && conds.length){ var sj = sess(); return rest('health', 'on_conflict=owner', {method:'POST', prefer:'resolution=merge-duplicates,return=minimal', body:{owner:sj.uid, conditions:conds}}).catch(function(){}); }
      }).then(go).catch(function(e){ localStorage.removeItem('ty_sess'); localStorage.removeItem('ty_user'); fail(e); });
    });
  },
  render: function(){
    var up = PAGES.auth.mode === 'up';
    el('auTabs').innerHTML = [['in','au_in'],['up','au_up']].map(function(x){ return '<button type="button" class="rolebtn'+(PAGES.auth.mode===x[0]?' on':'')+'" data-mode="'+x[0]+'"><b>'+t(x[1])+'</b></button>'; }).join('');
    el('auHealthRow').style.display = up ? '' : 'none'; el('auPhoneRow').style.display = up ? '' : 'none'; el('auPhone').required = up;
    el('auSubmit').textContent = t(up ? 'au_go_up' : 'au_go_in');
    el('auPass').setAttribute('autocomplete', up ? 'new-password' : 'current-password');
    el('auErr').textContent = '';
  }
};


/* ---- health page: chronic conditions and refill reminders (private, own rows only) ---- */
var HEALTH = {conds:[], rem:[]};
function loadHealth(){
  var s = sess(); if (!s) return Promise.resolve();
  return Promise.all([rest('health', 'select=conditions&owner=eq.' + s.uid), rest('reminders', 'select=id,med_name,days_supply,last_refill&order=created_at')]).then(function(r){
    HEALTH.conds = (r[0] && r[0][0] && r[0][0].conditions) || []; HEALTH.rem = r[1] || [];
  });
}
function daysLeft(r){
  var d = new Date(r.last_refill + 'T00:00:00'), n = new Date(); n.setHours(0,0,0,0);
  return Math.round((d.getTime() + r.days_supply * 86400000 - n.getTime()) / 86400000);
}
function leftText(n){ return n < 0 ? t('hl_over') : n === 0 ? t('hl_today') : t('hl_in', {n:num(n)}); }
function todayStr(){ var d = new Date(); return d.getFullYear() + '-' + ('0'+(d.getMonth()+1)).slice(-2) + '-' + ('0'+d.getDate()).slice(-2); }
function showHealthBanner(){
  var box = el('hbanner'); if (!box) return;
  var due = HEALTH.rem.filter(function(r){ return daysLeft(r) <= 3; });
  box.innerHTML = due.length ? '<div class="card hbn"><b>'+t('hb_title')+'</b><ul>'+due.map(function(r){ return '<li>'+esc(r.med_name)+' · '+leftText(daysLeft(r))+'</li>'; }).join('')+'</ul><a class="btn small" href="health.html">'+t('hb_go')+'</a></div>' : '';
}
PAGES.health = {
  init: function(){
    var P = PAGES.health;
    document.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('[data-hact]') : null; if (!b) return;
      var a = b.getAttribute('data-hact'), id = b.getAttribute('data-id');
      if (a === 'save'){
        var cs = []; document.querySelectorAll('#hBody [name=cond]:checked').forEach(function(x){ cs.push(x.value); });
        if (cs.length && !el('hConsent').checked){ toast(t('au_h_need')); return; }
        rest('health', 'on_conflict=owner', {method:'POST', prefer:'resolution=merge-duplicates,return=minimal', body:{owner:sess().uid, conditions:cs, updated_at:new Date().toISOString()}}).then(function(){ HEALTH.conds = cs; toast(t('hl_saved')); }).catch(syncErr);
      } else if (a === 'add'){
        var nmv = cleanStr(el('hName').value, 80), dv = parseInt(el('hDays').value, 10), lv = el('hLast').value;
        if (!nmv || !(dv >= 1 && dv <= 365) || !/^\d{4}-\d{2}-\d{2}$/.test(lv)){ toast(t('hl_bad')); return; }
        rest('reminders', '', {method:'POST', prefer:'return=minimal', body:{med_name:nmv, days_supply:dv, last_refill:lv}}).then(loadHealth).then(P.render).catch(syncErr);
      } else if (a === 'refill'){
        rest('reminders', 'id=eq.' + encodeURIComponent(id), {method:'PATCH', prefer:'return=minimal', body:{last_refill:todayStr()}}).then(loadHealth).then(P.render).catch(syncErr);
      } else if (a === 'rm'){
        rest('reminders', 'id=eq.' + encodeURIComponent(id), {method:'DELETE'}).then(loadHealth).then(P.render).catch(syncErr);
      } else if (a === 'wipe'){
        if (!confirm(t('hl_del_q'))) return;
        rest('reminders', 'owner=eq.' + sess().uid, {method:'DELETE'}).then(function(){ return rest('health', 'owner=eq.' + sess().uid, {method:'DELETE'}); }).then(loadHealth).then(function(){ toast(t('hl_del_ok')); P.render(); }).catch(syncErr);
      }
    });
    if (hasRole(['patient'])) loadHealth().then(P.render).catch(syncErr);
  },
  render: function(){
    if (!gate(['patient'])) return;
    el('hTitle').textContent = t('hl_h'); el('hSub').textContent = t('hl_sub');
    var C = [['diabetes','c_dia'],['hypertension','c_hyp'],['asthma','c_asth'],['other','c_oth']];
    var h = '<div class="card"><h3>'+t('hl_cond')+'</h3><div class="hchecks">'+C.map(function(c){ return '<label class="chk"><input type="checkbox" name="cond" value="'+c[0]+'"'+(HEALTH.conds.indexOf(c[0]) > -1 ? ' checked' : '')+'><span>'+t(c[1])+'</span></label>'; }).join('')+'</div>'+
      '<label class="chk"><input type="checkbox" id="hConsent"'+(HEALTH.conds.length ? ' checked' : '')+'><span>'+t('au_h_consent')+'</span></label><p class="muted small">'+t('au_h_note')+'</p>'+
      '<div class="acts"><button type="button" class="btn" data-hact="save">'+t('hl_save')+'</button> <button type="button" class="btn ghost" data-hact="wipe">'+t('hl_del')+'</button></div></div>';
    h += '<div class="card"><h3>'+t('hl_meds')+'</h3><div class="fgrid"><label><span>'+t('hl_med_name')+'</span><input id="hName"></label><label><span>'+t('hl_days')+'</span><input id="hDays" type="number" min="1" max="365" value="30"></label><label><span>'+t('hl_last')+'</span><input id="hLast" type="date" value="'+todayStr()+'"></label></div><div class="acts"><button type="button" class="btn" data-hact="add">'+t('hl_add')+'</button></div>';
    h += HEALTH.rem.length ? HEALTH.rem.map(function(r){
      var n = daysLeft(r);
      return '<div class="phrow"><div class="pn"><b>'+esc(r.med_name)+'</b><div class="muted small">'+t('hl_next')+' '+esc(new Date(new Date(r.last_refill+'T00:00:00').getTime() + r.days_supply*86400000).toLocaleDateString(LANG === 'ar' ? 'ar-EG' : 'en-GB'))+'</div></div><span class="pill '+(n <= 0 ? 'out' : n <= 3 ? 'low' : 'in')+'">'+leftText(n)+'</span><button type="button" class="btn small" data-hact="refill" data-id="'+esc(r.id)+'">'+t('hl_refill')+'</button><button type="button" class="btn small ghost" data-hact="rm" data-id="'+esc(r.id)+'">'+t('hl_rm')+'</button></div>';
    }).join('') : '<p class="muted">'+t('hl_none')+'</p>';
    h += '</div><p class="note">'+t('hl_note')+'</p>';
    el('hBody').innerHTML = h;
  }
};

PAGES.orders = {
  init: function(){
    document.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('[data-adv]') : null;
      if (b){ advanceOrder(b.getAttribute('data-adv')).then(function(){ PAGES.orders.render(); }); }
      var c = e.target.closest ? e.target.closest('[data-cancel]') : null;
      if (c) cancelOrder(c.getAttribute('data-cancel'));
      var rb = e.target.closest ? e.target.closest('[data-re]') : null;
      if (rb){ var ro = findOrder(rb.getAttribute('data-re')); if (ro) reorder(ro); return; }
      var st = e.target.closest ? e.target.closest('[data-star]') : null;
      if (st){ pickStar(st.getAttribute('data-rid'), +st.getAttribute('data-star')); return; }
      var sb = e.target.closest ? e.target.closest('[data-rsend]') : null;
      if (sb){ sendRating(sb.getAttribute('data-rsend')); return; }
    });
  },
  render: function(){
    if (!gate(['patient'])) return;
    var u = user(), list = orders().filter(function(o){ return o.who === u.name; });
    var nw = /[?&]new=(TY-\d+)/.exec(location.search);
    el('orTitle').textContent = t('or_h');
    el('orNew').style.display = nw ? '' : 'none';
    el('orList').innerHTML = list.length ? list.map(function(o){ return orderCard(o, false); }).join('') : '<p class="muted">'+t('or_none')+'</p>';
    focusOrderCard(0);
  }
};

PAGES.receipt = {
  render: function(){
    if (!gate(['patient','pharmacist','admin'])) return;
    var m = /[?&]o=(TY-\d+)/.exec(location.search), o = null;
    orders().forEach(function(x){ if (m && x.id === m[1]) o = x; });
    var u = user();
    if (!o || (u.role === 'patient' && o.who !== u.name) || (u.role === 'pharmacist' && o.ph !== u.ph)){ el('rcBody').innerHTML = '<p>'+t('rc_none')+'</p>'; return; }
    var p = ordPh(o), lines = ordLines(o);
    el('rcBody').innerHTML = '<div class="paper"><div class="paper-top"><img src="logo.png" alt="'+t('brand')+'"><div><h2>'+t('rc_h')+'</h2><b>'+esc(o.id)+'</b></div></div>'+
      '<dl><dt>'+t('od_date')+'</dt><dd>'+fmtDate(o.t)+'</dd><dt>'+t('od_patient')+'</dt><dd>'+esc(o.who)+'</dd><dt>'+t('od_pharm')+'</dt><dd>'+nm(p)+' · '+nm(p,'area')+'</dd><dt>'+t('od_status')+'</dt><dd>'+t('os'+o.status)+'</dd><dt>'+t('or_pay')+'</dt><dd>'+t('pay_' + (o.pay || 'cod'))+'</dd><dt>'+t('fulfil_h')+'</dt><dd>'+t(orderPickup(o) ? 'fulfil_pick' : 'fulfil_dlv')+(orderPickup(o) ? '' : ': '+esc(o.addr || ''))+'</dd></dl>'+
      '<table class="rtbl"><tr><th>'+t('od_item')+'</th><th>'+t('col_price')+'</th><th>×</th><th></th></tr>'+
      lines.map(function(x){ var lm = lineName(x, o), pi = priceInfo(o.ph, x.m); return '<tr><td>'+nm(lm)+' ('+fs(lm)+')'+(pi.src === 'cat' ? ' <small class="catsrc">'+t('cat_short')+'</small>' : '')+'</td><td>'+num(linePrice(x, o))+'</td><td>'+num(x.q)+'</td><td>'+num(linePrice(x, o) * x.q)+'</td></tr>'; }).join('')+
      (orderPickup(o) ? '<tr><td colspan="3">'+t('pickup_fee')+'</td><td>'+num(0)+'</td></tr>' : '<tr><td colspan="3">'+t('od_fee')+'</td><td>'+num(orderFee(o))+'</td></tr>')+'<tr class="tot"><td colspan="3">'+t('od_total')+' ('+t('egp')+')</td><td>'+num(orderTotal(o))+'</td></tr></table>'+
      '<p class="muted small">'+t('rc_demo')+'</p><p class="safe small">'+t('safety')+'</p></div>'+
      '<div class="noprint acts"><button type="button" class="btn" onclick="window.print()">'+t('rc_print')+'</button> <a class="btn ghost" href="'+(u.role === 'patient' ? 'orders.html' : homeFor(u))+'">'+t('back')+'</a></div>';
  }
};

PAGES.pharm = {
  tab: 'stock', pending: null,
  init: function(){
    var P = PAGES.pharm;
    if (/^#orders/.test(location.hash || '')) P.tab = 'orders';
    el('phFilter').addEventListener('input', P.render);
    el('addForm').addEventListener('submit', function(e){
      e.preventDefault();
      var u = user(), name = cleanStr(el('fName').value, 80); if (!name){ el('fName').focus(); return; }
      var id = upsertMed({name:name, ing:el('fIng').value, strength:el('fStr').value, form:el('fForm').value, price:toNum(el('fPrice').value)});
      var q = Math.max(0, Math.round(toNum(el('fQty').value) || 0));
      setRec(u.ph, id, {q:q, p:toNum(el('fPrice').value), t:Date.now()});
      el('addForm').reset(); loadData(); P.render(); toast(t('ph_saved'));
    });
    document.addEventListener('change', function(e){
      var u = user(); if (!u || u.role !== 'pharmacist') return;
      var qi = e.target.getAttribute && e.target.getAttribute('data-q'), pi = e.target.getAttribute && e.target.getAttribute('data-p');
      if (qi || pi){
        var id = qi || pi, r = recOf(u.ph, id) || {q:0, p:null, t:0};
        if (qi) r.q = Math.max(0, Math.round(toNum(e.target.value) || 0)); else r.p = toNum(e.target.value);
        r.t = Date.now(); setRec(u.ph, id, r); P.render(); toast(t('ph_saved'));
      }
    });
    document.addEventListener('click', function(e){
      var u = user(); if (!u) return;
      var T = function(sel){ return e.target.closest ? e.target.closest(sel) : null; }, b;
      if ((b = T('[data-tab]'))){ P.tab = b.getAttribute('data-tab'); P.render(); }
      if ((b = T('[data-adv]'))){ advanceOrder(b.getAttribute('data-adv')).then(function(){ P.render(); }); }
      if ((b = T('[data-rm]'))){ setRec(u.ph, b.getAttribute('data-rm'), null); P.render(); toast(t('ph_saved')); }
      if (T('#pnSave')){
        var v = {vodafone:cleanWallet(el('pnVf').value), orange:cleanWallet(el('pnOr').value), we:cleanWallet(el('pnWe').value), bank:cleanStr(el('pnBk').value, 60)}, er = el('pnErr');
        er.textContent = '';
        if (!walletOk(v.vodafone) || !walletOk(v.orange) || !walletOk(v.we) || (v.bank && v.bank.length < 3)){ er.textContent = t('pn_bad'); return; }
        rest('pharmacy_pay', 'on_conflict=pharmacy_id', {method:'POST', prefer:'resolution=merge-duplicates,return=minimal', body:{pharmacy_id:u.ph, vodafone:v.vodafone || null, orange:v.orange || null, we:v.we || null, bank:v.bank || null, updated_at:new Date().toISOString()}}).then(function(){ delete PAYNUM[u.ph]; toast(t('pn_saved')); }).catch(syncErr);
      }
      if (T('#dlvBtn')){
        var nv = !deliveryOn(u.ph);
        rpc('set_my_pharmacy', {p_delivery:nv}).then(function(){
          var pp = phById(u.ph); if (pp) pp.delivery = nv; PAGES.pharm.render(); toast(t('del_saved'));
        }).catch(saveErr);
      }
      if (T('#setSave')){
        var er2 = el('setErr'), phv = cleanStr(el('setPhone').value, 20).replace(/[\u0660-\u0669]/g, function(c){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }), op = cleanStr(el('setOpen').value, 5), cl = cleanStr(el('setClose').value, 5), fv = String(el('setFee').value || '').trim(), rv = String(el('setRadius').value || '').trim(), h24 = el('setH24').checked;
        er2.textContent = '';
        if ((op && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(op)) || (cl && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(cl))){ er2.textContent = t('set_bad_time'); return; }
        if ((fv !== '' && !(toNum(fv) >= 0)) || (rv !== '' && !(toNum(rv) >= 0))){ er2.textContent = t('set_bad_num'); return; }
        if (phv && !/^0\d{9,10}$/.test(phv)){ er2.textContent = t('set_bad_phone'); return; }
        var days = []; document.querySelectorAll('#setDays input[name=setday]:checked').forEach(function(x){ days.push(+x.value); });
        var body = {p_phone: phv || null, p_open: op || null, p_close: cl || null, p_closed: days.length ? days.join(',') : '', p_h24: h24, p_fee: fv === '' ? null : toNum(fv), p_radius: rv === '' ? null : toNum(rv)};
        rpc('set_my_pharmacy', body).then(function(){
          var q2 = phById(u.ph); if (q2){ q2.phone = phv; q2.open = op; q2.close = cl; q2.closed = days; q2.h24 = h24; q2.fee = fv === '' ? null : toNum(fv); q2.radius = rv === '' ? null : toNum(rv); }
          PAGES.pharm.render(); toast(t('set_saved'));
        }).catch(saveErr);
      }
      if (T('#locSave')){
        var raw = cleanStr(el('locIn').value, 400), er = el('locErr'), isUrl = /^https?:\/\//i.test(raw);
        er.textContent = '';
        var co = raw ? coordsFrom(isUrl ? raw : null, isUrl ? null : raw) : null;
        if (!co || co === 'bad'){ er.textContent = t('loc_bad'); return; }
        rpc('set_my_pharmacy', {p_lat:co.lat, p_lng:co.lng, p_map:(isUrl ? raw : null)}).then(function(){
          var pp = phById(u.ph); if (pp){ pp.lat = co.lat; pp.lng = co.lng; if (isUrl) pp.map = raw; }
          el('locIn').value = ''; PAGES.pharm.render(); toast(t('loc_ok'));
        }).catch(saveErr);
      }
      if (T('#tplBtn')) download('teryaq-template.csv', '\uFEFFname,active ingredient,strength,form,price,quantity\r\nParacetamol 500,Paracetamol,500 mg,Tablets,30,40\r\nIbuprofen 400,Ibuprofen,400 mg,Tablets,45,0\r\n', 'text/csv');
      if (T('#csvBtn')) download('my-medicines.csv', myItemsCsv(u.ph), 'text/csv');
      if (T('#imCancel')){ P.pending = null; P.render(); }
      if (T('#imGo') && P.pending){
        var rep = el('imReplace').checked, goBtn = el('imGo'); goBtn.disabled = true; toast(t('im_wait'));
        importItems(u.ph, P.pending, rep).then(function(res){ P.pending = null; loadData(); P.tab = 'stock'; P.render(); toast(t('im_done', {n:num(res.count)})); }).catch(function(err){ goBtn.disabled = false; syncErr(err); });
      }
    });
    el('imFile').addEventListener('change', function(){
      var f = el('imFile').files[0]; if (!f) return;
      var lab = el('imFileName'); if (lab) lab.textContent = f.name;
      var msg = el('imMsg'); msg.textContent = '';
      readFileRows(f).then(function(rows){
        var r = rowsToItems(rows);
        if (!r.items.length){ msg.textContent = t('im_none'); P.pending = null; P.render(); return; }
        P.pending = r.items; P.warn = r.warn; P.render();
      }).catch(function(err){ msg.textContent = (err && err.message === 'format') ? t('im_err_fmt') : t('im_err'); P.pending = null; });
      el('imFile').value = '';
    });
  },
  render: function(){
    if (!gate(['pharmacist'])) return;
    var u = user(), P = PAGES.pharm, p = phById(u.ph);
    if (!p){ el('phName').textContent = '?'; return; }
    el('phName').textContent = nmRaw(p) + ' · ' + nmRaw(p, 'area');
    el('phTabs').innerHTML = [['stock','ph_stock'],['import','im_h'],['orders','ph_orders'],['pay','ph_pay_tab'],['settings','set_h']].map(function(x){ return '<button type="button" class="chip'+(P.tab===x[0]?' on':'')+'" data-tab="'+x[0]+'">'+t(x[1])+'</button>'; }).join('');
    el('phStock').style.display = P.tab === 'stock' ? '' : 'none';
    el('phImport').style.display = P.tab === 'import' ? '' : 'none';
    el('phOrders').style.display = P.tab === 'orders' ? '' : 'none';
    el('phPay').style.display = P.tab === 'pay' ? '' : 'none';
    el('phSet').style.display = P.tab === 'settings' ? '' : 'none';
    if (P.tab === 'settings'){
      var dl = deliveryOn(u.ph), pp = p || {};
      el('dlvBtn').textContent = dl ? t('del_state_on') : t('del_state_off');
      el('dlvBtn').className = 'btn' + (dl ? '' : ' ghost');
      el('locErr').textContent = '';
      var has = typeof pp.lat === 'number' && typeof pp.lng === 'number';
      el('setPhone').value = pp.phone || '';
      el('setOpen').value = pp.open || '';
      el('setClose').value = pp.close || '';
      el('setFee').value = (pp.fee === null || pp.fee === undefined) ? '' : pp.fee;
      el('setRadius').value = (pp.radius === null || pp.radius === undefined) ? '' : pp.radius;
      el('setH24').checked = !!pp.h24;
      el('setErr').textContent = '';
      el('setDays').innerHTML = DAYS.map(function(d){ return '<label class="chk"><input type="checkbox" name="setday" value="'+d+'"'+((pp.closed || []).indexOf(d) > -1 ? ' checked' : '')+'> <span>'+t('d'+d)+'</span></label>'; }).join('');
      el('locCur').innerHTML = has ? t('loc_cur') + ' <b dir="ltr">' + esc(pp.lat) + ', ' + esc(pp.lng) + '</b> <a class="maplink" href="' + esc(pp.map || ('https://www.google.com/maps?q=' + pp.lat + ',' + pp.lng)) + '" target="_blank" rel="noopener">' + t('map_open') + '</a>' : t('loc_none');
    }
    if (P.tab === 'pay' && !P.payLoaded){ P.payLoaded = true; delete PAYNUM[u.ph]; loadPay(u.ph).then(function(pn){ el('pnVf').value = pn.vodafone || ''; el('pnOr').value = pn.orange || ''; el('pnWe').value = pn.we || ''; el('pnBk').value = pn.bank || ''; }); }
    var f = norm(el('phFilter').value), mine = [];
    var o = getOv()[u.ph] || {};
    MEDS.forEach(function(m){ if (o[m.id]) mine.push(m); });
    mine = mine.filter(function(m){ return !f || norm(m.en + ' ' + m.ar + ' ' + (m.ingLabel || '')).indexOf(f) > -1; });
    el('phRows').innerHTML = mine.length ? mine.map(function(m){
      var r = o[m.id], s = qStatus(r.q);
      return '<div class="phrow"><div class="pn"><b>'+nm(m)+'</b><div class="muted small">'+ingName(m)+' · '+fs(m)+'</div></div>'+
        '<label class="mini">'+t('f_price')+'<input type="number" min="0" step="0.5" value="'+(r.p === null || r.p === undefined ? '' : r.p)+'" data-p="'+esc(m.id)+'"></label>'+
        '<label class="mini">'+t('f_qty')+'<input type="number" min="0" step="1" value="'+r.q+'" data-q="'+esc(m.id)+'"></label>'+
        pill(s)+'<button type="button" class="btn small ghost" data-rm="'+esc(m.id)+'">'+t('ph_remove')+'</button></div>';
    }).join('') : '<p class="muted">'+t('ph_empty')+'</p>';
    el('phLow').textContent = t('ph_low_note', {n:num(LOWQ)});
    var pv = el('imPreview');
    if (P.pending){
      var items = P.pending, w = (P.warn || []).map(function(x){ return x === 'noqty' ? t('im_noqty') : x === 'cut' ? t('im_cut') : t('im_skip', {n:num(x.split(':')[1])}); });
      pv.style.display = '';
      pv.innerHTML = '<h4>'+t('im_prev')+'</h4><p><b>'+t('im_rows', {n:num(items.length)})+'</b></p>'+(w.length ? '<p class="askline">'+w.join(' ')+'</p>' : '')+
        '<div class="scrollx"><table class="tbl"><thead><tr><th>'+t('f_name')+'</th><th>'+t('f_ing')+'</th><th>'+t('f_strength')+'</th><th>'+t('f_form')+'</th><th>'+t('f_price')+'</th><th>'+t('f_qty')+'</th></tr></thead><tbody>' +
        items.slice(0, 8).map(function(x){ return '<tr><td>'+esc(x.name)+'</td><td>'+esc(x.ing)+'</td><td>'+esc(x.strength)+'</td><td>'+esc(x.form)+'</td><td>'+(x.price === null ? '-' : num(x.price))+'</td><td>'+num(x.qty)+'</td></tr>'; }).join('') + '</tbody></table></div>'+
        '<label class="chk"><input type="checkbox" id="imReplace"> '+t('im_replace')+'</label><div class="acts"><button type="button" class="btn" id="imGo">'+t('im_go')+'</button><button type="button" class="btn ghost" id="imCancel">'+t('im_cancel')+'</button></div>';
    } else { pv.style.display = 'none'; pv.innerHTML = ''; }
    var mineOrders = orders().filter(function(x){ return x.ph === u.ph; });
    el('phOrdList').innerHTML = mineOrders.length ? mineOrders.map(function(x){ return orderCard(x, true); }).join('') : '<p class="muted">'+t('ph_no_orders')+'</p>';
    focusOrderCard(0);
  }
};

PAGES.admin = {
  init: function(){
    var A = PAGES.admin;
    function reload(){ return Promise.all([loadPublic(), loadPrivate()]).then(function(){ loadData(); A.render(); }); }
    document.addEventListener('click', function(e){
      var T = function(sel){ return e.target.closest ? e.target.closest(sel) : null; }, b;
      if ((b = T('[data-del]'))){ rest('messages', 'id=eq.' + encodeURIComponent(b.getAttribute('data-del')), {method:'DELETE'}).then(reload).catch(syncErr); }
      if ((b = T('[data-adv]'))){ advanceOrder(b.getAttribute('data-adv')).then(function(){ A.render(); }); }
      if (T('#rsGo')){
        var sel = el('rsAcct'), pw = el('rsPass').value || '', er3 = el('rsErr');
        er3.textContent = '';
        if (!sel.value){ er3.textContent = t('ad_none'); return; }
        if (pw.length < 6){ er3.textContent = t('au_short'); return; }
        var goB = el('rsGo'); goB.disabled = true;
        edgeCall('admin-reset', {user_id:sel.value, new_password:pw}).then(function(r){
          goB.disabled = false;
          if (r && r.ok){ el('rsPass').value = ''; toast(t('ad_reset_ok')); }
          else { er3.textContent = t('ad_reset_fail') + (r && r.error ? ' (' + r.error + ')' : ''); }
        }).catch(function(e){ goB.disabled = false; er3.textContent = t('ad_reset_fail') + (e && e.message ? ' (' + e.message + ')' : ''); });
        return;
      }
      if ((b = T('[data-delacct]'))){
        if (!window.confirm(t('ad_confirm_del'))) return;
        rpc('delete_pharmacist', {p_user:b.getAttribute('data-delacct')}).then(reload).catch(syncErr);
      }
    });
    el('pmForm').addEventListener('submit', function(e){
      e.preventDefault();
      var name = cleanStr(el('pmName').value, 80), city = cleanStr(el('pmCity').value, 60), area = cleanStr(el('pmArea').value, 60), u = cleanUser(el('pmUser').value), p = el('pmPass').value, er = el('pmErr'), btn = el('pmBtn'), mp = cleanStr(el('pmMap').value, 400), ll = cleanStr(el('pmLL').value, 60), co = coordsFrom(mp, ll), pn = {vodafone:cleanWallet(el('pmVf').value), orange:cleanWallet(el('pmOr').value), we:cleanWallet(el('pmWe').value), bank:cleanStr(el('pmBk').value, 60)};
      er.textContent = ''; el('pmOut').style.display = 'none';
      if (!name || !city || !u || p.length < 6){ er.textContent = t('ad_fill'); return; }
      if (u === 'admin'){ er.textContent = t('ad_exists'); return; }
      if (mp && !/^https:\/\/\S+$/.test(mp)){ er.textContent = t('ad_map_bad'); return; }
      if (co === 'bad'){ er.textContent = t('ad_ll_bad'); return; }
      if (!walletOk(pn.vodafone) || !walletOk(pn.orange) || !walletOk(pn.we) || (pn.bank && pn.bank.length < 3)){ er.textContent = t('pn_bad'); return; }
      var anyPay = !!(pn.vodafone || pn.orange || pn.we || pn.bank);
      btn.disabled = true;
      authCall('/signup', {email:emailFor(u), password:p}).then(function(j){
        var id = j && (j.user ? j.user.id : j.id);
        if (!id) throw new Error(t('ad_exists'));
        return (anyPay ? rpc('create_pharmacist_pay', {p_user:id, p_name:name, p_city:city, p_area:area, p_vodafone:pn.vodafone || null, p_orange:pn.orange || null, p_we:pn.we || null, p_bank:pn.bank || null}) : rpc('create_pharmacist', {p_user:id, p_name:name, p_city:city, p_area:area})).then(function(){ var pb = {}; if (mp) pb.map_url = mp; if (co){ pb.lat = co.lat; pb.lng = co.lng; } if (mp || co) return rest('pharmacies', 'owner=eq.' + id, {method:'PATCH', prefer:'return=minimal', body:pb}); });
      }).then(function(){
        btn.disabled = false; el('pmForm').reset();
        el('pmOut').style.display = ''; el('pmCreds').textContent = u;
        return reload();
      }).catch(function(e){
        btn.disabled = false;
        er.textContent = /already|registered/i.test(e.message || '') ? t('ad_exists') : (e.message || t('au_err'));
      });
    });
  },
  render: function(){
    if (!gate(['admin'])) return;
    var msgs = DBC.msgs, ords = orders(), out = 0, o = getOv();
    MEDS.forEach(function(m){ if (availCount(m.id) === 0) out++; });
    el('adStats').innerHTML = '<div><b>'+num(ords.length)+'</b><span>'+t('st_orders')+'</span></div><div><b>'+num(msgs.length)+'</b><span>'+t('st_msgs')+'</span></div><div class="r"><b>'+num(out)+'</b><span>'+t('st_out')+'</span></div>';
    var rs = el('rsAcct');
    if (rs) rs.innerHTML = DBC.accts.length ? DBC.accts.map(function(a){ var p2 = phById(a.pharmacy_id); return '<option value="'+esc(a.id)+'">'+esc(a.username)+(p2 ? ' · '+nm(p2) : '')+'</option>'; }).join('') : '<option value="">'+t('ad_none')+'</option>';
    el('adAccts').innerHTML = DBC.accts.length ? DBC.accts.map(function(a){
      var p = phById(a.pharmacy_id), n = o[a.pharmacy_id] ? Object.keys(o[a.pharmacy_id]).length : 0;
      return '<div class="msg"><div><b>'+esc(a.username)+'</b> <span class="muted small">'+(p ? nm(p)+' · '+nm(p,'area') : '')+' · '+t('ad_items', {n:num(n)})+'</span></div><button type="button" class="btn small ghost" data-delacct="'+esc(a.id)+'">'+t('ad_del')+'</button></div>';
    }).join('') : '<p class="muted">'+t('ad_none')+'</p>';
    el('adMsgs').innerHTML = msgs.length ? msgs.map(function(m){
      return '<div class="msg"><div><b>'+esc(m.name)+'</b> <span class="muted small">'+esc(m.reach || '')+' · '+fmtDate(Date.parse(m.created_at))+'</span><p>'+esc(m.text)+'</p></div><button type="button" class="btn small ghost" data-del="'+esc(m.id)+'">'+t('ad_del')+'</button></div>';
    }).join('') : '<p class="muted">'+t('ad_none')+'</p>';
    el('adOrds').innerHTML = ords.length ? ords.map(function(x){ return orderCard(x, true); }).join('') : '<p class="muted">'+t('ad_none')+'</p>';
    if (el('fcBox')) el('fcBox').innerHTML = fcHtml();
  }
};

/* ---- map of every pharmacy (Leaflet) ---- */
PAGES.map = {
  init: function(){
    document.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('[data-locate]') : null;
      if (!b) return;
      if (!navigator.geolocation){ toast(t('loc_deny')); return; }
      toast(t('loc_wait'));
      navigator.geolocation.getCurrentPosition(function(pos){
        USERLOC = {lat:Math.round(pos.coords.latitude * 1000) / 1000, lng:Math.round(pos.coords.longitude * 1000) / 1000};
        jset('ty_loc', USERLOC); PAGES.map.render();
      }, function(){ toast(t('loc_deny')); }, {timeout:10000, maximumAge:600000});
    });
  },
  render: function(){
    var box = el('mapBox'); if (!box) return;
    var all = PHARMACIES.slice();
    var withLoc = all.filter(function(p){ return typeof p.lat === 'number' && typeof p.lng === 'number'; });
    var noLoc = all.filter(function(p){ return !(typeof p.lat === 'number' && typeof p.lng === 'number'); });
    withLoc.sort(function(a, b){ var da = phDist(a), db = phDist(b); return (da === null ? 1e9 : da) - (db === null ? 1e9 : db); });
    el('mapList').innerHTML = withLoc.length ? withLoc.map(function(p){
      var km = phDist(p), n = 0;
      MEDS.forEach(function(m){ if (stockOf(p.id, m.id) !== 'na') n++; });
      return '<div class="prow in"><div><b>'+nm(p)+'</b><div class="muted small">'+nm(p,'area')+' · '+nm(CITY[p.city] || {en:'',ar:''})+(km !== null ? ' · '+kmText(km) : '')+' · '+t('ad_items', {n:num(n)})+'</div></div>'+
        '<div class="pr-r"><a class="btn small ghost" href="'+esc(p.map || ('https://www.google.com/maps?q=' + p.lat + ',' + p.lng))+'" target="_blank" rel="noopener">'+t('map_go')+'</a>'+
        '<a class="btn small" href="finder.html">'+t('view')+'</a></div></div>';
    }).join('') : '<p class="muted">'+t('map_none')+'</p>';
    el('mapNoLoc').innerHTML = noLoc.length ? '<h4>'+t('map_noloc')+'</h4>' + noLoc.map(function(p){
      return '<div class="prow"><div><b>'+nm(p)+'</b> <span class="muted small">'+nm(p,'area')+' · '+nm(CITY[p.city] || {en:'',ar:''})+'</span></div><div class="pr-r"><a class="btn small" href="finder.html">'+t('view')+'</a></div></div>';
    }).join('') : '';
    if (!window.L){ el('mapNote').textContent = t('pwa_off'); return; }
    el('mapNote').textContent = '';
    var map = PAGES.map.m;
    if (!map){
      var c = USERLOC || {lat:31.2001, lng:29.9187};
      map = PAGES.map.m = L.map('mapBox').setView([c.lat, c.lng], USERLOC ? 13 : 11);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19, attribution:'&copy; OpenStreetMap'}).addTo(map);
    }
    if (PAGES.map.layer) map.removeLayer(PAGES.map.layer);
    PAGES.map.layer = L.layerGroup().addTo(map);
    withLoc.forEach(function(p){
      var km = phDist(p);
      var extra = [phHoursTxt(p), (p.phone ? '<a href="tel:'+esc(p.phone)+'">'+esc(p.phone)+'</a>' : '')].filter(function(x){ return !!x; }).join(' · ');
      L.marker([p.lat, p.lng]).addTo(PAGES.map.layer).bindPopup('<b>'+nm(p)+'</b>'+ratingBadge(p.id)+'<br>'+nm(p,'area')+(km !== null ? ' · '+kmText(km) : '')+(extra ? '<br>'+extra : '')+
        '<br><a href="'+esc(p.map || ('https://www.google.com/maps?q=' + p.lat + ',' + p.lng))+'" target="_blank" rel="noopener">'+t('map_go')+'</a>');
    });
    if (USERLOC){
      L.circleMarker([USERLOC.lat, USERLOC.lng], {radius:8, color:'#14a09c', weight:3, fillColor:'#14a09c', fillOpacity:.85}).addTo(PAGES.map.layer).bindPopup(t('map_you'));
      map.setView([USERLOC.lat, USERLOC.lng], 13);
    }
    setTimeout(function(){ map.invalidateSize(); }, 60);
  }
};

document.addEventListener('DOMContentLoaded', function(){
  var page = document.body.getAttribute('data-page'), P = PAGES[page];
  document.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('[data-eye]') : null; if (!b) return;
    var inp = el(b.getAttribute('data-eye')); if (!inp) return;
    var show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    b.setAttribute('aria-label', t(show ? 'eye_hide' : 'eye_show'));
    b.classList.toggle('on', show);
  });
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  }
  boot().then(function(){
    loadData();
    if (page === 'auth' && user() && sess() && !/[?&]stay/.test(location.search)){ location.replace(homeFor(user())); return; }
    if (P && P.init) P.init();
    applyLang();
    if (window.BOOT_ERR) toast(t('au_net'));
    if (page === 'home' && curMed) PAGES.home.pick(curMed, true);
    if (user() && sess()){
      notifScan(); setInterval(notifScan, 30000);
      if (/^(orders|pharm)$/.test(page)) setInterval(function(){ var a = document.activeElement; if (document.hidden || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return; loadPrivate().then(ordersRerender).catch(function(){}); }, 30000);
    }
    if (page === 'home' && hasRole(['patient'])) loadHealth().then(showHealthBanner).catch(function(){});
  });
});
