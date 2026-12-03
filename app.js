/* Teryaq - plain JavaScript, no build step, no server. Data is kept in this browser (localStorage). */

/* ============ texts: key: [arabic, english] ============ */
var TX = {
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
ph_search:['اكتب اسم الدواء… مثال: دولسيت أو باراسيتامول','Type a medicine… e.g. Dolcet or paracetamol'], city_all:['كل المدن','All cities'], popular:['جرّب:','Try:'],
no_match:['مالقيناش دواء بالاسم ده في بيانات العرض. جرّب اسم تاني أو المادة الفعالة.','Nothing with that name in the demo data. Try another name or the active ingredient.'],
how_h:['إزاي بنشتغل','How it works'],
how1t:['تبحث','You search'], how1d:['بالعربي أو الإنجليزي. حتى لو كتبت الاسم غلط شوية.','Arabic or English. Small typos are fine.'],
how2t:['تشوف الصورة كاملة','You see the full picture'], how2d:['كل صيدلية: عندها الدوا ولا لأ، وآخر تحديث امتى. ولو ناقص تظهر المواد المشابهة.','Every pharmacy: in stock or not, and when it was updated. If it is missing, same-ingredient options appear.'],
how3t:['تطلب لحد بيتك','You order to your door'], how3d:['اختار الصيدلية وتابع الطلب لحد ما المندوب يوصل، وخد إيصال.','Pick a pharmacy, follow the order until the rider arrives, and print a receipt.'],
quote:['"الأسوأ إنك تلف على أربع صيدليات وتكتشف إن الدوا ناقص في كلهم."','"The worst part is walking to four pharmacies and finding it missing in all of them."'],
active:['المادة الفعالة','Active ingredient'], strength:['التركيز','Strength'], form:['الشكل','Form'], price:['السعر التجريبي','Demo price'], egp:['جنيه','EGP'],
rx:['غالبًا بتحتاج روشتة','Usually needs a prescription'], rx_hint:['اعرض الروشتة على الصيدلي.','Show the prescription to the pharmacist.'],
sum_ok:['متوفر في {n} من {t} صيدليات','In stock at {n} of {t} pharmacies'], sum_low:['على وشك النفاد: كمية قليلة في {n} من {t}','Almost out: small quantity at {n} of {t}'], sum_bad:['غير متوفر حاليًا في أي صيدلية','Out of stock at every pharmacy right now'],
s_in:['متوفر','In stock'], s_low:['على وشك النفاد','Almost out'], s_out:['غير متوفر','Out of stock'], upd:['آخر تحديث','Updated'],
ago_now:['الآن','just now'], ago_min:['منذ {n} دقيقة','{n} min ago'], ago_h:['منذ {n} ساعة','{n} h ago'], ago_d:['منذ {n} يوم','{n} d ago'],
h24:['24 ساعة','24h'], confirm:['اتصل بالصيدلية للتأكيد قبل ما تروح.','Call the pharmacy to confirm before you go.'], pharm_title:['الصيدليات','Pharmacies'],
order_btn:['اطلب توصيل','Order delivery'],
au_phone:['رقم الموبايل (علشان المندوب يكلمك)','Mobile number (so the courier can call you)'], au_phone_bad:['اكتب رقم موبايل مصري صحيح، زي 01012345678.','Enter a valid Egyptian mobile number, like 01012345678.'], od_phone:['موبايل','Mobile'],
no_order_sample:['صيدلية مثال: الطلب بيشتغل مع الصيدليات الحقيقية بس.','Sample pharmacy: ordering works with real pharmacies only.'],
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
si_h1:['تسجيل الدخول','Sign in'], si_sub:['اختار نوع الحساب. دي حسابات تجريبية.','Pick an account type. These are demo accounts.'],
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
ad_reset:['إرجاع كل بيانات العرض','Reset all demo data'], ad_reset_ok:['اترجعت بيانات العرض.','Demo data restored.'],
st_orders:['طلب','orders'], st_msgs:['رسالة','messages'], st_out:['دواء ناقص','medicines out']
};
var LANG = localStorage.getItem('ty_lang') || 'ar';
var lp = /[?&]lang=(ar|en)/.exec(location.search); if (lp) LANG = lp[1];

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
sample:['مثال','Sample'], ftr_sample:['الأدوية والصيدليات اللي عليها علامة "مثال" للتجربة فقط.','Entries marked "Sample" are for trying the site only.'],
au_h1:['أهلًا بيك في ترياق','Welcome to Teryaq'], au_sub:['سجّل دخولك، أو اعمل حساب جديد لو أنت عميل.','Sign in, or create an account if you are a customer.'],
au_in:['دخول','Sign in'], au_up:['حساب جديد','Create account'], au_go_in:['دخول','Sign in'], au_go_up:['إنشاء الحساب','Create account'],
au_user:['اسم المستخدم','Username'], au_pass:['كلمة المرور','Password'],
au_bad:['اسم المستخدم أو كلمة المرور غلط.','Wrong username or password.'], au_short:['اسم المستخدم حرفين على الأقل وكلمة المرور 6 على الأقل.','Username needs 2+ characters and password 6+.'], au_taken:['الاسم ده مستخدم قبل كده.','That username is taken.'],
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
ad_sample_off:['شيل الأمثلة','Remove sample data'], ad_sample_on:['رجّع الأمثلة','Restore sample data'], ad_reset:['مسح كل بيانات المتصفح ده','Clear all data in this browser'], ad_reset_ok:['اتمسحت.','Cleared.'],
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
pn_h:['أرقام الدفع بتاعتي','My payment numbers'], pn_note:['اكتب الأرقام اللي عايز العملاء يحولوا عليها. كلها اختيارية. أنت بس اللي تقدر تغيرها، والأدمن مش بيقدر. العملاء بيشوفوها وقت الدفع.','Enter the numbers you want customers to pay to. All optional. Only you can change them, the admin cannot. Customers see them when paying.'], pn_vf:['فودافون كاش','Vodafone Cash'], pn_or:['أورانج كاش','Orange Cash'], pn_we:['WE Pay','WE Pay'], pn_bk:['إنستاباي / حساب بنكي','InstaPay / bank account'], pn_bk_ph:['مثال: name@instapay أو رقم الحساب','e.g. name@instapay or account number'], pn_save:['حفظ الأرقام','Save numbers'], pn_saved:['اتحفظت.','Saved.'], pn_bad:['أرقام المحافظ لازم تكون 11 رقم وتبدأ بـ 01.','Wallet numbers must be 11 digits starting with 01.'], ph_pay_tab:['أرقام الدفع','Payment numbers'],
ad_pm_pay:['أرقام الدفع (اختياري، ممكن تسيبها فاضية)','Payment numbers (optional, can be left empty)'], ad_pm_pay_h:['بعد الإنشاء الصيدلي بس هو اللي يقدر يعدلها من صفحته.','After creating the account only the pharmacist can edit these, from his own page.'],
od_pay_tr:['تحويل على محفظة / إنستاباي الصيدلية','Transfer to the pharmacy wallet / InstaPay'], od_pay_tr_none:['الصيدلية دي لسه ما سجلتش أرقام دفع.','This pharmacy has not added payment numbers yet.'], od_pay_tr_h:['حوّل الإجمالي على الرقم من تطبيق المحفظة بتاعك، واكتب هنا رقم عملية التحويل أو الرقم اللي حولت منه. الصيدلي بيتأكد إن الفلوس وصلت قبل التجهيز. ترياق مش بيمسك فلوسك ومش بيتأكد من التحويل.','Send the total to the number from your wallet app, then write the transfer reference or the number you sent from. The pharmacist checks the money arrived before preparing. Teryaq does not hold your money and does not verify the transfer.'], od_ref:['رقم التحويل أو الرقم اللي حولت منه','Transfer reference or the number you sent from'], od_ref_need:['اكتب رقم التحويل.','Enter the transfer reference.'], pay_transfer:['تحويل على المحفظة','Wallet transfer'], via_vodafone:['فودافون كاش','Vodafone Cash'], via_orange:['أورانج كاش','Orange Cash'], via_we:['WE Pay','WE Pay'], via_bank:['إنستاباي / بنك','InstaPay / bank'],
pay_wait:['في انتظار تأكيد الصيدلي إن الفلوس وصلت','Waiting for the pharmacist to confirm the money arrived'], pay_ok:['الصيدلي أكد وصول الفلوس','Pharmacist confirmed the money arrived'], pay_ref_l:['رقم التحويل','Reference'], pay_confirm:['أكد وصول الفلوس','Confirm money received'], pay_confirm_first:['أكد وصول الفلوس الأول','Confirm the money first']
});
Object.assign(TX, {
loc_btn:['استخدم موقعي لأقرب صيدلية','Use my location to find the nearest'], loc_on:['مرتبة من الأقرب ليك.','Sorted from nearest to you.'], loc_deny:['مقدرناش نعرف موقعك. اسمح للمتصفح بالموقع وجرب تاني.','Could not get your location. Allow location in the browser and try again.'], loc_note:['موقعك بيفضل على جهازك ومش بيتسجل.','Your location stays on your device and is not saved.'],
near_h:['أقرب صيدلية عندها الدوا','Nearest pharmacy that has it'], km:['{n} كم','{n} km'], eta_t:['التوصيل المتوقع حوالي {a} إلى {b} دقيقة','Expected delivery about {a} to {b} min'], eta_note:['تقدير تقريبي حسب المسافة. الصيدلية بتأكد الميعاد.','A rough estimate from distance. The pharmacy confirms the time.'], eta_short:['حوالي {a} إلى {b} دقيقة','about {a} to {b} min'],
ad_pm_ll:['إحداثيات الصيدلية (اختياري)','Pharmacy coordinates (optional)'], ad_pm_ll_h:['علشان ميزة "الأقرب" تشتغل: في خرائط جوجل اضغط بزر الماوس اليمين على مكان الصيدلية، واضغط على الأرقام اللي فوق عشان تتنسخ، وألصقها هنا. مثال: 31.2001, 29.9187. لو رابط الخريطة طويل وفيه الإحداثيات بناخدها منه لوحدنا.','To make "nearest" work: in Google Maps right-click the pharmacy spot, click the numbers at the top to copy them, and paste here. Example: 31.2001, 29.9187. If the map link is a long one with coordinates in it, we read them from it.'], ad_ll_bad:['الإحداثيات مش مفهومة. اكتبها كده: 31.2001, 29.9187','Coordinates not understood. Write them like: 31.2001, 29.9187'],
od_file:['صورة الروشتة (اختياري)','Prescription photo (optional)'], od_file_h:['لو دواك محتاج روشتة ارفع صورة واضحة JPG أو PNG. بتتحفظ بشكل خاص، والصيدلية اللي بتطلب منها بس هي اللي تشوفها، والصيدلي بيراجعها بنفسه. الموقع مش بيقرا الصورة لوحده.','If your medicine needs a prescription, attach a clear JPG or PNG photo. It is stored privately, only the pharmacy you order from can see it, and the pharmacist reviews it by hand. The site does not read the image itself.'], od_file_bad:['مقدرناش نقرأ الصورة. استخدم JPG أو PNG.','Could not read the image. Use JPG or PNG.'], od_file_up:['فشل رفع الصورة. الطلب ماتسجلش، جرب تاني.','Photo upload failed. The order was not placed, try again.'],
od_pay:['طريقة الدفع','Payment method'], pay_cod:['كاش عند الاستلام','Cash on delivery'], pay_card:['كارت','Card'], od_pay_card:['كارت (قريبًا)','Card (coming soon)'], od_pay_card_h:['الدفع بالكارت محتاج حساب تاجر عند مزود دفع (زي Paymob أو Fawry) ومفاتيح سرية على سيرفر. لسه مش متوصل، فمفيش أي خصم بيحصل دلوقتي.','Card payment needs a merchant account with a payment provider (such as Paymob or Fawry) and secret keys on a server. It is not connected yet, so nothing is ever charged now.'], od_sum:['الإجمالي: {n} جنيه (شامل التوصيل)','Total: {n} EGP (delivery included)'],
or_eta:['التوصيل المتوقع: خلال حوالي {n} دقيقة من وقت الطلب','Expected delivery: within about {n} min of ordering'], or_pay:['الدفع','Payment'],
rx_h:['الروشتة','Prescription'], rx_view:['عرض الصورة','View photo'], rx_s_pending:['في انتظار مراجعة الصيدلي','Waiting for the pharmacist'], rx_s_approved:['الصيدلي وافق عليها','Pharmacist approved it'], rx_s_rejected:['الصيدلي رفضها','Pharmacist rejected it'], rx_ok:['قبول الروشتة','Approve'], rx_no:['رفض','Reject'], rx_reason:['سبب الرفض (هيظهر للعميل):','Reason for rejecting (the customer will see it):'], rx_review_first:['راجع الروشتة الأول','Review the prescription first'], rx_rej_stop:['الروشتة مرفوضة. اتصل بالعميل.','Prescription rejected. Call the customer.'], rx_loadfail:['مقدرناش نفتح الصورة.','Could not open the photo.'],
ch_h:['اسأل الصيدلي','Ask the pharmacist'], ch_h_ph:['رسائل العميل','Customer messages'], ch_ph:['اكتب سؤالك...','Type your question...'], ch_send:['إرسال','Send'], ch_you:['أنت','You'], ch_pharm:['الصيدلي','Pharmacist'], ch_cust:['العميل','Customer'], ch_none:['مفيش رسايل لسه.','No messages yet.'], ch_note:['للاستفسار عن الطلب بس. مش للحالات الطارئة ولا للنصايح الطبية، اتصل بالإسعاف أو دكتور.','About this order only. Not for emergencies or medical advice: call emergency services or a doctor.'],
nt_h:['الإشعارات','Notifications'], nt_none:['مفيش جديد.','Nothing new.'], nt_clear:['علّم الكل كمقروء','Mark all as read'], nt_status:['طلب {id}: {s}','Order {id}: {s}'], nt_rx:['طلب {id}: {s}','Order {id}: {s}'], nt_msg:['رسالة جديدة في طلب {id}','New message on order {id}'], nt_new:['طلب جديد {id}','New order {id}'], nt_newrx:['طلب جديد {id} ومعاه روشتة','New order {id} with a prescription'], nt_note:['الإشعارات بتظهر هنا وانت فاتح الموقع وبتتحدث كل نص دقيقة. مفيش رسايل على الموبايل.','Notifications show here while the site is open and refresh every 30 seconds. No phone messages.']
});
function t(k, v){
  var a = TX[k]; var s = a ? a[LANG === 'ar' ? 0 : 1] : k;
  if (v) for (var x in v) s = s.split('{'+x+'}').join(v[x]);
  return s;
}
function nmRaw(o, f){ var a = LANG === 'ar'; var v = f ? o[f + (a ? 'Ar' : 'En')] : (a ? o.ar : o.en); return v === undefined || v === null ? '' : String(v); }
function nm(o, f){ return esc(nmRaw(o, f)); }
function num(n){ return LANG === 'ar' ? String(n).replace(/\d/g, function(d){return '٠١٢٣٤٥٦٧٨٩'[d];}) : String(n); }
function fs(x){
  var s = String(x.strength || '');
  if (LANG === 'ar') s = s.replace('mcg','مكجم').replace('mg','مجم').replace(/(\d) g$/,'$1 جم');
  return esc(s.replace(/\d/g, function(d){ return num(d); }));
}
function el(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function medById(id){ for (var i=0;i<MEDS.length;i++) if (MEDS[i].id===id) return MEDS[i]; return null; }
function phById(id){ for (var i=0;i<PHARMACIES.length;i++) if (PHARMACIES[i].id===id) return PHARMACIES[i]; return null; }
function formName(m){ return FORMS[m.form] && m.form !== 'other' ? nm(FORMS[m.form]) : esc(m.formLabel || (FORMS[m.form] ? nmRaw(FORMS[m.form]) : '')); }
function ingName(m){ return ING[m.ing] ? nm(ING[m.ing]) : esc(m.ingLabel || '-'); }
function jget(k, d){ try { var v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch(e){ return d; } }
function jset(k, v){ localStorage.setItem(k, JSON.stringify(v)); }

/* ============ data layer: sample data + data entered by pharmacists ============ */
var LOWQ = 5, MEDS = [], PHARMACIES = [], CITY = {};
function copy(o){ var r = {}; for (var k in o) r[k] = o[k]; return r; }
function sampleOn(){ return DBC.sample !== false; }
function loadData(){
  var so = sampleOn();
  MEDS = (so ? SAMPLE_MEDS.map(function(m){ var c = copy(m); c.sample = true; return c; }) : []).concat(DBC.meds);
  PHARMACIES = (so ? SAMPLE_PH.map(function(p){ var c = copy(p); c.sample = true; return c; }) : []).concat(DBC.phs);
  CITY = copy(CITIES);
  DBC.phs.forEach(function(p){ if (!CITY[p.city]) CITY[p.city] = {en: p.cityLabel || p.city, ar: p.cityLabel || p.city}; });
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
  var p = phById(pid), m = medById(mid);
  if (p && m && p.sample && m.sample){
    if (ALL_OUT.indexOf(mid) > -1) return 'out';
    if (SCARCE[mid]) return SCARCE[mid] === pid ? 'low' : 'out';
    if (p.out.indexOf(mid) > -1) return 'out';
    if (p.low.indexOf(mid) > -1) return 'low';
    return 'in';
  }
  return 'na';
}
function priceAt(pid, mid){
  var r = recOf(pid, mid);
  if (r && r.p !== null && r.p !== undefined && r.p !== '' && !isNaN(r.p)) return +r.p;
  var m = medById(mid);
  return (m && m.price !== null && m.price !== undefined && !isNaN(m.price) && m.price !== '') ? +m.price : null;
}
function minPrice(mid, city){
  var best = null;
  phList(city).forEach(function(p){
    var s = stockOf(p.id, mid); if (s === 'na' || s === 'out') return;
    var x = priceAt(p.id, mid); if (x !== null && (best === null || x < best)) best = x;
  });
  if (best === null){ var m = medById(mid); if (m && m.price !== null && m.price !== undefined && !isNaN(m.price)) best = +m.price; }
  return best;
}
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

/* ============ accounts (browser-only: not real security) ============ */
/* ============ Supabase connection (shared database + accounts) ============ */
var DBC = {meds:[], phs:[], stock:{}, sample:true, orders:[], msgs:[], accts:[]};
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
function loadPublic(){
  return Promise.all([
    rest('settings', 'select=key,value'),
    restAll('pharmacies', 'select=id,owner,name,city,area,map_url,lat,lng&order=created_at'),
    restAll('meds', 'select=id,name,ingredient,strength,form_label,price&order=created_at'),
    restAll('stock', 'select=pharmacy_id,med_id,qty,price,updated_at')
  ]).then(function(r){
    DBC.sample = true;
    (r[0] || []).forEach(function(x){ if (x.key === 'sample') DBC.sample = x.value !== 'off'; });
    DBC.phs = r[1].map(function(p){ return {id:p.id, owner:p.owner, en:p.name, ar:p.name, areaEn:p.area || '', areaAr:p.area || '', city:cityKeyFor(p.city), cityLabel:p.city, map:p.map_url || '', lat:(p.lat === null || p.lat === undefined ? null : +p.lat), lng:(p.lng === null || p.lng === undefined ? null : +p.lng), h24:false, ago:0}; });
    DBC.meds = r[2].map(medObj);
    DBC.stock = {};
    r[3].forEach(function(x){ DBC.stock[x.pharmacy_id] = DBC.stock[x.pharmacy_id] || {}; DBC.stock[x.pharmacy_id][x.med_id] = {q:x.qty, p:(x.price === null ? null : +x.price), t:Date.parse(x.updated_at)}; });
  });
}
function rowToOrder(r){
  return {id:r.id, med:r.med_id, ph:r.pharmacy_id, qty:r.qty, addr:r.address, who:r.customer_name, phone:r.customer_phone || '', price:(r.unit_price === null ? null : +r.unit_price),
    mn:{en:r.med_name, ar:r.med_name_ar || r.med_name, strength:r.med_strength || ''}, pn:{en:r.pharmacy_name, ar:r.pharmacy_name_ar || r.pharmacy_name, areaEn:r.pharmacy_area || '', areaAr:r.pharmacy_area_ar || r.pharmacy_area || ''},
    status:r.status, times:r.times || [], t:Date.parse(r.created_at), pay:r.payment || 'cod', eta:(r.eta_min === null || r.eta_min === undefined ? null : r.eta_min), rx:r.rx_path || '', rxs:r.rx_status || '', rxn:r.rx_note || '', via:r.pay_via || '', ref:r.pay_ref || '', paid:!!r.paid};
}
function loadPrivate(){
  var u = user(), jobs = [restAll('orders', 'select=*&order=created_at.desc').then(function(rows){ DBC.orders = rows.map(rowToOrder); })];
  if (u && (u.role === 'patient' || u.role === 'pharmacist')) jobs.push(restAll('order_msgs', 'select=order_id,side,body,created_at&order=created_at').then(function(rows){ DBC.chat = {}; rows.forEach(function(m){ (DBC.chat[m.order_id] = DBC.chat[m.order_id] || []).push(m); }); }).catch(function(){ DBC.chat = {}; }));
  if (u && u.role === 'admin'){
    jobs.push(restAll('messages', 'select=*&order=created_at.desc').then(function(rows){ DBC.msgs = rows; }));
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
  if (g){ g.style.display = ok ? 'none' : ''; g.innerHTML = '<p>'+t('need_in')+'</p><a class="btn" href="index.html?stay=1">'+t('need_go')+'</a>'; }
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
  if ((b = T('#bell'))){ var p = el('bellP'); if (p) p.classList.toggle('open'); }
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
  var c = NOTIF.items.length, u = user(), href = u && u.role === 'pharmacist' ? 'pharmacist.html#orders' : 'orders.html';
  n.style.display = c ? '' : 'none'; n.textContent = num(c);
  p.innerHTML = '<b>'+t('nt_h')+'</b>' + (c ? NOTIF.items.map(function(it){ return '<a href="'+href+'">'+esc(notifText(it))+'</a>'; }).join('') + '<button type="button" class="btn small ghost" id="bellClear">'+t('nt_clear')+'</button>' : '<p class="muted small">'+t('nt_none')+'</p>') + '<p class="muted small">'+t('nt_note')+'</p>';
}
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
function createOrder(mid, pid, qty, addr, opt){
  opt = opt || {};
  var u = user(), m = medById(mid), p = phById(pid), s = sess();
  var id = 'TY-' + (100000 + Math.floor(Math.random() * 899999)), price = priceAt(pid, mid), now = Date.now();
  var e = etaOf(phDist(p));
  var row = {id:id, customer:s.uid, customer_name:u.name, customer_phone:u.phone || null, pharmacy_id:pid, med_id:mid, qty:qty, address:addr, unit_price:price,
    med_name:m.en, med_name_ar:m.ar, med_strength:m.strength || '', pharmacy_name:p.en, pharmacy_name_ar:p.ar, pharmacy_area:p.areaEn || '', pharmacy_area_ar:p.areaAr || '', status:0, times:[now],
    payment:opt.pay === 'transfer' ? 'transfer' : 'cod', eta_min:e ? e.b : null};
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
function advanceOrder(id){
  DBC.orders.forEach(function(o){
    if (o.id === id && o.status < STEPS - 1 && o.rxs !== 'pending' && o.rxs !== 'rejected' && !(o.pay === 'transfer' && !o.paid)){
      o.status++; o.times[o.status] = Date.now();
      rest('orders', 'id=eq.' + encodeURIComponent(id), {method:'PATCH', prefer:'return=minimal', body:{status:o.status, times:o.times}}).catch(syncErr);
    }
  });
}

function ordMed(o){ return o.mn || medById(o.med) || {en:'?', ar:'?', strength:''}; }
function mapLink(u){ return (u && /^https:\/\//.test(u)) ? ' <a class="maplink" href="'+esc(u)+'" target="_blank" rel="noopener"><svg width="13" height="15" viewBox="0 0 13 15" aria-hidden="true"><path d="M6.5 0A5.5 5.5 0 0 0 1 5.5C1 9.4 6.5 15 6.5 15S12 9.4 12 5.5A5.5 5.5 0 0 0 6.5 0zm0 7.6a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2z" fill="currentColor"/></svg> '+t('map_open')+'</a>' : ''; }
function ordPh(o){ return o.pn || phById(o.ph) || {en:'?', ar:'?', areaEn:'', areaAr:''}; }
function unitPrice(o){ var m = medById(o.med); return (o.price !== null && o.price !== undefined) ? o.price : (m && m.price ? m.price : 0); }
function orderTotal(o){ return unitPrice(o) * o.qty + FEE; }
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
  var m = ordMed(o), p = ordPh(o), role = (user() || {}).role, blocked = o.rxs === 'pending' || o.rxs === 'rejected', unpaid = o.pay === 'transfer' && !o.paid;
  var h = '<div class="card ord"><div class="ord-top"><div><b>'+nm(m)+' × '+num(o.qty)+'</b><div class="muted small">'+nm(p)+' · '+nm(p,'area')+mapLink((phById(o.ph) || {}).map)+'</div></div>'+
    '<div class="ord-r"><span class="muted small">'+t('od_id')+'</span> <b>'+esc(o.id)+'</b><div class="muted small">'+esc(o.who)+'</div>'+(o.phone ? '<div class="small"><a href="tel:'+esc(o.phone)+'" dir="ltr"><b>'+esc(o.phone)+'</b></a></div>' : '')+'</div></div>'+timeline(o)+
    (o.eta && o.status < STEPS - 1 ? '<p class="muted small">'+t('or_eta', {n:num(o.eta)})+'</p>' : '')+
    '<p class="muted small">'+t('or_pay')+': '+t('pay_' + (o.pay || 'cod'))+(o.pay === 'transfer' ? ' ('+t('via_' + o.via)+(o.ref ? ', '+t('pay_ref_l')+': <b dir="ltr">'+esc(o.ref)+'</b>' : '')+') · <b>'+t(o.paid ? 'pay_ok' : 'pay_wait')+'</b>' : '')+(unpaid && role === 'pharmacist' ? ' <button type="button" class="btn small" data-paid="'+esc(o.id)+'">'+t('pay_confirm')+'</button>' : '')+'</p>'+rxBlock(o, role)+
    '<div class="ord-foot"><span>'+t('od_total')+': <b>'+num(orderTotal(o))+' '+t('egp')+'</b></span><span class="acts">';
  if (withAdvance){
    h += blocked ? '<span class="muted small">'+t(o.rxs === 'pending' ? 'rx_review_first' : 'rx_rej_stop')+'</span>' : unpaid ? '<span class="muted small">'+t('pay_confirm_first')+'</span>' : o.status < STEPS - 1 ? '<button type="button" class="btn small" data-adv="'+esc(o.id)+'">'+t('next_step', {s:t('os'+(o.status+1))})+'</button>' : '<span class="pill in">'+t('done')+'</span>';
  }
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

/* ============ layout ============ */
function renderChrome(){
  var page = document.body.getAttribute('data-page'), u = user();
  var links = [['home','finder.html','nav_find'],['short','shortages.html','nav_short'],['contact','contact.html','nav_contact']];
  if (u && u.role === 'patient') links.push(['orders','orders.html','nav_orders'], ['health','health.html','nav_health']);
  if (u && u.role === 'pharmacist') links.push(['pharm','pharmacist.html','nav_ph']);
  if (u && u.role === 'admin') links.push(['admin','admin.html','nav_admin']);
  if (page === 'auth') links = [];
  var nav = links.map(function(l){ return '<a href="'+l[1]+'"'+(l[0]===page?' class="on"':'')+'>'+t(l[2])+'</a>'; }).join('');
  var auth = u ? '<span class="who">'+esc(u.name)+' <em>'+t('role_'+u.role)+'</em></span><button type="button" class="lang" id="outBtn">'+t('signout')+'</button>'
               : '<a class="lang solid" href="index.html?stay=1">'+t('signin')+'</a>';
  var bell = (u && (u.role === 'patient' || u.role === 'pharmacist')) ? '<span class="bellw"><button type="button" class="bellb" id="bell" aria-label="'+t('nt_h')+'"><svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M9 20a2.2 2.2 0 0 0 2.2-2.2H6.8A2.2 2.2 0 0 0 9 20zm7-6V9a7 7 0 0 0-5.2-6.8V1.5a1.8 1.8 0 0 0-3.6 0v.7A7 7 0 0 0 2 9v5L0 16v1h18v-1z" fill="currentColor"/></svg><b id="bellN" style="display:none"></b></button><div class="bellp" id="bellP"></div></span>' : '';
  el('hdr').innerHTML = '<header class="top"><div class="wrap bar">'+
    '<a class="brand" href="finder.html" aria-label="'+t('brand')+'"><img class="logo" src="logo.png" alt="'+t('brand')+'"></a>'+
    '<button type="button" class="burger" id="burger" aria-label="'+t('menu')+'" aria-expanded="false"><span></span><span></span><span></span></button>'+
    '<div class="panel" id="panel"><nav>'+nav+'</nav><div class="tools">'+bell+auth+'<button class="lang" id="langBtn" type="button">'+t('lang')+'</button></div></div></div></header>';
  el('ftr').innerHTML = '<footer><div class="wrap"><img class="flogo" src="logo.png" alt=""><p class="safe">'+t('safety')+'</p>'+(sampleOn() ? '<p class="small">'+t('ftr_sample')+'</p>' : '')+'<p class="small"><a class="flink" href="about.html">'+t('nav_about')+'</a></p></div></footer>';
  el('langBtn').onclick = function(){ LANG = LANG === 'ar' ? 'en' : 'ar'; localStorage.setItem('ty_lang', LANG); applyLang(); };
  var ob = el('outBtn'); if (ob) ob.onclick = function(){ signOut(); location.href = 'index.html?stay=1'; };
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
      if (e.target.closest && e.target.closest('[data-locate]')){
        if (!navigator.geolocation){ toast(t('loc_deny')); return; }
        navigator.geolocation.getCurrentPosition(function(pos){ USERLOC = {lat:Math.round(pos.coords.latitude * 1000) / 1000, lng:Math.round(pos.coords.longitude * 1000) / 1000}; jset('ty_loc', USERLOC); PAGES.home.render(); }, function(){ toast(t('loc_deny')); }, {timeout:10000, maximumAge:600000});
      }
      if (e.target.id === 'odCancel' || e.target.id === 'odBack' || e.target.id === 'odBox') el('odBox').style.display = 'none';
    });
    document.addEventListener('change', function(e){ if (e.target.name === 'odPay') el('odTr').style.display = e.target.value === 'transfer' ? '' : 'none'; });
    el('odQty').addEventListener('change', function(){ var up = priceAt(el('odForm').getAttribute('data-ph'), el('odForm').getAttribute('data-med')); el('odSum').textContent = up !== null ? t('od_sum', {n:num(up * parseInt(el('odQty').value, 10) + FEE)}) : ''; });
    el('odForm').addEventListener('submit', function(e){
      e.preventDefault();
      var f = el('odForm'), addr = el('odAddr').value.trim(), file = el('odFile').files[0], btn = el('odGo'), er = el('odErr');
      er.textContent = '';
      if (!addr){ el('odAddr').focus(); return; }
      btn.disabled = true;
      var pay = document.querySelector('input[name=odPay]:checked').value, viaEl = document.querySelector('input[name=odVia]:checked'), ref = el('odRef').value.trim();
      if (pay === 'transfer' && (!viaEl || !ref)){ btn.disabled = false; er.textContent = t('od_ref_need'); el('odRef').focus(); return; }
      createOrder(f.getAttribute('data-med'), f.getAttribute('data-ph'), parseInt(el('odQty').value, 10), addr.slice(0, 200), {file:file, pay:pay, via:viaEl ? viaEl.value : '', ref:ref}).then(function(id){ location.href = 'orders.html?new=' + id; }).catch(function(err){ btn.disabled = false; er.textContent = (err && err.message) || t('sync_err'); });
    });
    var m = /[?&]m=([a-z0-9]+)/.exec(location.search);
    if (m && medById(m[1])) curMed = m[1];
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
      if (!res.length){ sug.innerHTML = '<div class="nomatch"></div>'; sug.firstChild.textContent = t('no_match'); }
      else sug.innerHTML = res.map(function(m){ return '<button type="button" class="sg" data-id="'+esc(m.id)+'"><b>'+nm(m)+'</b><span>'+ingName(m)+' · '+fs(m)+'</span></button>'; }).join('');
    }
    var pop = ['dolcet','clavira','diclorapid','thyrora','ventix'].filter(function(id){ return medById(id); });
    el('chips').innerHTML = pop.length ? '<span>'+t('popular')+'</span>' + pop.map(function(id){ return '<button type="button" class="chip" data-id="'+id+'">'+nm(medById(id))+'</button>'; }).join('') : '';
    el('story').style.display = curMed ? 'none' : '';
    PAGES.home.result();
  },
  result: function(){
    var box = el('result');
    if (!curMed || !medById(curMed)){ box.innerHTML = ''; return; }
    var m = medById(curMed), city = el('city').value, st = stats(m.id, city), avail = st.in + st.low;
    var cls = st.in > 0 ? 'ok' : (st.low > 0 ? 'warn' : 'bad');
    var sumTxt = st.in > 0 ? t('sum_ok', {n:num(st.in), t:num(st.total)}) : (st.low > 0 ? t('sum_low', {n:num(st.low), t:num(st.total)}) : t('sum_bad'));
    var mp = minPrice(m.id, city);
    var h = '<div class="card med rv in"><div class="medhead"><div><h2>'+nm(m)+(m.sample?' <span class="tag">'+t('sample')+'</span>':'')+'</h2><p class="muted">'+t('active')+': <b>'+ingName(m)+'</b></p></div>'+
      '<div class="price">'+(mp === null ? '-' : num(mp)+' <small>'+t('egp')+'</small>')+'<em>'+t('price')+'</em></div></div>'+
      '<div class="facts"><span>'+t('strength')+': <b>'+fs(m)+'</b></span><span>'+t('form')+': <b>'+formName(m)+'</b></span>'+(m.rx ? '<span class="rx">'+t('rx')+'. '+t('rx_hint')+'</span>' : '')+'</div>'+
      '<div class="banner '+cls+'"><b>'+sumTxt+'</b></div></div>';
    var ph = phList(city).filter(function(p){ return stockOf(p.id, m.id) !== 'na'; }).sort(function(a, b){ var o = {in:0, low:1, out:2}, da = phDist(a), db = phDist(b); return o[stockOf(a.id, m.id)] - o[stockOf(b.id, m.id)] || (da === null ? 1e9 : da) - (db === null ? 1e9 : db) || agoMin(a.id, m.id) - agoMin(b.id, m.id); });
    var near = null; if (USERLOC) ph.forEach(function(p){ if (!near && !p.sample && stockOf(p.id, m.id) !== 'out' && priceAt(p.id, m.id) !== null && phDist(p) !== null) near = p; });
    var nb = near ? '<div class="nearest"><div><b>'+t('near_h')+'</b><div>'+nm(near)+' · '+nm(near,'area')+' · '+kmText(phDist(near))+'</div><div class="small">'+t('eta_t', {a:num(etaOf(phDist(near)).a), b:num(etaOf(phDist(near)).b)})+'</div><div class="muted small">'+t('eta_note')+'</div></div><button type="button" class="btn small" data-order="'+esc(near.id)+'">'+t('order_btn')+'</button></div>' : '';
    var lb = USERLOC ? '<p class="muted small">'+t('loc_on')+' '+t('loc_note')+'</p>' : '<p><button type="button" class="btn small ghost" data-locate="1">'+t('loc_btn')+'</button> <span class="muted small">'+t('loc_note')+'</span></p>';
    var hp = '<div class="card rv in"><h3>'+t('pharm_title')+'</h3>'+lb+nb+'<div class="plist">' + (ph.length ? ph.map(function(p){
      var s = stockOf(p.id, m.id), pr = priceAt(p.id, m.id);
      return '<div class="prow '+s+'"><div><b>'+nm(p)+'</b> '+(p.h24?'<span class="tag">'+t('h24')+'</span>':'')+(p.sample?'<span class="tag soft">'+t('sample')+'</span>':'')+'<div class="muted">'+nm(p,'area')+' · '+nm(CITY[p.city] || {en:'',ar:''})+mapLink(p.map)+(pr !== null ? ' · '+num(pr)+' '+t('egp') : '')+(phDist(p) !== null ? ' · '+kmText(phDist(p))+' · '+etaText(phDist(p)) : '')+'</div></div>'+
        '<div class="pr-r">'+pill(s)+'<div class="muted small">'+t('upd')+': '+agoText(agoMin(p.id, m.id))+'</div>'+(s !== 'out' && pr !== null ? (p.sample ? '<div class="muted small">'+t('no_order_sample')+'</div>' : '<button type="button" class="btn small" data-order="'+esc(p.id)+'">'+t('order_btn')+'</button>') : '')+'</div></div>';
    }).join('') : '<p class="muted">'+t('sum_bad')+'</p>') + '</div><p class="muted small">'+t('confirm')+'</p></div>';
    var sub = substitutes(m, city);
    var hs = '<div class="card subs rv in"><h3>'+t('sub_title')+'</h3><h4>'+t('sub_exact')+'</h4>';
    if (sub.exact.length){
      hs += '<table class="tbl"><thead><tr><th>'+t('col_name')+'</th><th>'+t('col_spec')+'</th><th>'+t('col_price')+'</th><th>'+t('col_diff')+'</th><th>'+t('col_stock')+'</th><th></th></tr></thead><tbody>' + sub.exact.map(function(x){
        var n = availCount(x.id, city), px = minPrice(x.id, city), d = (px !== null && mp !== null) ? px - mp : null;
        var diff = d === null ? '-' : d < 0 ? t('cheaper', {n:num(-d)}) : d > 0 ? t('pricier', {n:num(d)}) : t('same_price');
        return '<tr class="'+(n?'':'dim')+'"><td data-l="'+t('col_name')+'"><b>'+nm(x)+'</b></td><td data-l="'+t('col_spec')+'">'+fs(x)+' · '+formName(x)+'</td><td data-l="'+t('col_price')+'">'+(px === null ? '-' : num(px)+' '+t('egp'))+'</td>'+
          '<td data-l="'+t('col_diff')+'" class="'+(d !== null && d<0?'good':'')+'">'+diff+'</td><td data-l="'+t('col_stock')+'">'+(n ? '<span class="pill in">'+t('avail_n', {n:num(n)})+'</span>' : '<span class="pill out">'+t('not_avail')+'</span>')+'</td>'+
          '<td><button type="button" class="btn small" data-id="'+esc(x.id)+'">'+t('view')+'</button></td></tr>';
      }).join('') + '</tbody></table>';
    } else hs += '<p class="muted">'+t('sub_none')+'</p>';
    if (sub.diff.length){
      hs += '<h4>'+t('sub_diff')+'</h4><div class="ask">' + sub.diff.map(function(x){ return '<span class="askchip">'+nm(x)+' · '+fs(x)+' · '+formName(x)+'</span>'; }).join('') + '</div><p class="askline">'+t('sub_diff_ask')+'</p>';
    }
    hs += '<p class="note">'+t('sub_note')+'</p></div>';
    box.innerHTML = h + (avail === 0 ? hs + hp : hp + hs);
  },
  openOrder: function(pid){
    var u = user(), m = medById(curMed), p = phById(pid);
    if (p && p.sample) return;
    el('odBox').style.display = 'flex';
    if (!u || u.role !== 'patient'){
      el('odForm').style.display = 'none'; el('odNeed').style.display = '';
      el('odSign').setAttribute('href', 'index.html?stay=1&next=' + encodeURIComponent('finder.html?m=' + m.id));
      return;
    }
    el('odNeed').style.display = 'none'; el('odForm').style.display = '';
    el('odForm').setAttribute('data-med', m.id); el('odForm').setAttribute('data-ph', pid);
    el('odTitle').textContent = nmRaw(m) + ' · ' + nmRaw(p);
    el('odRx').style.display = m.rx ? '' : 'none';
    el('odFile').value = ''; el('odErr').textContent = ''; el('odGo').disabled = false; el('odRef').value = '';
    document.querySelector('input[name=odPay][value=cod]').checked = true; el('odTr').style.display = 'none';
    el('odTrBox').innerHTML = '<p class="muted small">...</p>';
    loadPay(pid).then(function(pn){
      var list = VIAS.filter(function(v){ return pn[v[0]]; });
      var rad = document.querySelector('input[name=odPay][value=transfer]'); rad.disabled = !list.length;
      el('odTrBox').innerHTML = list.length ? list.map(function(v, i){ return '<label class="chk"><input type="radio" name="odVia" value="'+v[0]+'"'+(i === 0 ? ' checked' : '')+'> <span>'+t(v[1])+': <b dir="ltr">'+esc(pn[v[0]])+'</b></span></label>'; }).join('') + '<p class="muted small">'+t('od_pay_tr_h')+'</p>' : '<p class="muted small">'+t('od_pay_tr_none')+'</p>';
    });
    var e = etaOf(phDist(p)), up = priceAt(pid, m.id);
    el('odEta').innerHTML = e ? t('eta_t', {a:num(e.a), b:num(e.b)}) + '<br><small class="muted">' + t('eta_note') + '</small>' : '';
    el('odSum').textContent = up !== null ? t('od_sum', {n:num(up * parseInt(el('odQty').value, 10) + FEE)}) : '';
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
        '<td><a class="btn small" href="finder.html?m='+esc(r.m.id)+(LANG==='en'?'&lang=en':'')+'">'+t('view')+'</a></td></tr>';
    }).join('') : '<tr><td colspan="5" class="muted">'+t('sh_empty')+'</td></tr>';
  }
};

PAGES.about = {};

PAGES.contact = {
  init: function(){
    el('ctForm').addEventListener('submit', function(e){
      e.preventDefault();
      var txt = el('ctMsg').value.trim(); if (!txt){ el('ctMsg').focus(); return; }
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
    document.addEventListener('click', function(e){ var b = e.target.closest ? e.target.closest('[data-adv]') : null; if (b){ advanceOrder(b.getAttribute('data-adv')); PAGES.orders.render(); } });
  },
  render: function(){
    if (!gate(['patient'])) return;
    var u = user(), list = orders().filter(function(o){ return o.who === u.name; });
    var nw = /[?&]new=(TY-\d+)/.exec(location.search);
    el('orTitle').textContent = t('or_h');
    el('orNew').style.display = nw ? '' : 'none';
    el('orList').innerHTML = list.length ? list.map(function(o){ return orderCard(o, false); }).join('') : '<p class="muted">'+t('or_none')+'</p>';
  }
};

PAGES.receipt = {
  render: function(){
    if (!gate(['patient','pharmacist','admin'])) return;
    var m = /[?&]o=(TY-\d+)/.exec(location.search), o = null;
    orders().forEach(function(x){ if (m && x.id === m[1]) o = x; });
    var u = user();
    if (!o || (u.role === 'patient' && o.who !== u.name) || (u.role === 'pharmacist' && o.ph !== u.ph)){ el('rcBody').innerHTML = '<p>'+t('rc_none')+'</p>'; return; }
    var med = ordMed(o), p = ordPh(o), up = unitPrice(o);
    el('rcBody').innerHTML = '<div class="paper"><div class="paper-top"><img src="logo.png" alt="'+t('brand')+'"><div><h2>'+t('rc_h')+'</h2><b>'+esc(o.id)+'</b></div></div>'+
      '<dl><dt>'+t('od_date')+'</dt><dd>'+fmtDate(o.t)+'</dd><dt>'+t('od_patient')+'</dt><dd>'+esc(o.who)+'</dd><dt>'+t('od_pharm')+'</dt><dd>'+nm(p)+' · '+nm(p,'area')+'</dd><dt>'+t('od_status')+'</dt><dd>'+t('os'+o.status)+'</dd><dt>'+t('or_pay')+'</dt><dd>'+t('pay_' + (o.pay || 'cod'))+'</dd></dl>'+
      '<table class="rtbl"><tr><th>'+t('od_item')+'</th><th>'+t('col_price')+'</th><th>×</th><th></th></tr><tr><td>'+nm(med)+' ('+fs(med)+')</td><td>'+num(up)+'</td><td>'+num(o.qty)+'</td><td>'+num(up*o.qty)+'</td></tr>'+
      '<tr><td colspan="3">'+t('od_fee')+'</td><td>'+num(FEE)+'</td></tr><tr class="tot"><td colspan="3">'+t('od_total')+' ('+t('egp')+')</td><td>'+num(orderTotal(o))+'</td></tr></table>'+
      '<p class="muted small">'+t('rc_demo')+'</p><p class="safe small">'+t('safety')+'</p></div>'+
      '<div class="noprint acts"><button type="button" class="btn" onclick="window.print()">'+t('rc_print')+'</button> <a class="btn ghost" href="'+(u.role === 'patient' ? 'orders.html' : homeFor(u))+'">'+t('back')+'</a></div>';
  }
};

PAGES.pharm = {
  tab: 'stock', pending: null,
  init: function(){
    var P = PAGES.pharm;
    if (location.hash === '#orders') P.tab = 'orders';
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
      if ((b = T('[data-adv]'))){ advanceOrder(b.getAttribute('data-adv')); P.render(); }
      if ((b = T('[data-rm]'))){ setRec(u.ph, b.getAttribute('data-rm'), null); P.render(); toast(t('ph_saved')); }
      if (T('#pnSave')){
        var v = {vodafone:cleanWallet(el('pnVf').value), orange:cleanWallet(el('pnOr').value), we:cleanWallet(el('pnWe').value), bank:cleanStr(el('pnBk').value, 60)}, er = el('pnErr');
        er.textContent = '';
        if (!walletOk(v.vodafone) || !walletOk(v.orange) || !walletOk(v.we) || (v.bank && v.bank.length < 3)){ er.textContent = t('pn_bad'); return; }
        rest('pharmacy_pay', 'on_conflict=pharmacy_id', {method:'POST', prefer:'resolution=merge-duplicates,return=minimal', body:{pharmacy_id:u.ph, vodafone:v.vodafone || null, orange:v.orange || null, we:v.we || null, bank:v.bank || null, updated_at:new Date().toISOString()}}).then(function(){ delete PAYNUM[u.ph]; toast(t('pn_saved')); }).catch(syncErr);
      }
      if (T('#tplBtn')) download('teryaq-template.csv', '\uFEFFname,active ingredient,strength,form,price,quantity\r\nExample medicine A,Paracetamol,500 mg,Tablets,30,40\r\nExample medicine B,Ibuprofen,400 mg,Tablets,45,0\r\n', 'text/csv');
      if (T('#csvBtn')) download('my-medicines.csv', myItemsCsv(u.ph), 'text/csv');
      if (T('#imCancel')){ P.pending = null; P.render(); }
      if (T('#imGo') && P.pending){
        var rep = el('imReplace').checked, goBtn = el('imGo'); goBtn.disabled = true; toast(t('im_wait'));
        importItems(u.ph, P.pending, rep).then(function(res){ P.pending = null; loadData(); P.tab = 'stock'; P.render(); toast(t('im_done', {n:num(res.count)})); }).catch(function(err){ goBtn.disabled = false; syncErr(err); });
      }
    });
    el('imFile').addEventListener('change', function(){
      var f = el('imFile').files[0]; if (!f) return;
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
    el('phTabs').innerHTML = [['stock','ph_stock'],['import','im_h'],['orders','ph_orders'],['pay','ph_pay_tab']].map(function(x){ return '<button type="button" class="chip'+(P.tab===x[0]?' on':'')+'" data-tab="'+x[0]+'">'+t(x[1])+'</button>'; }).join('');
    el('phStock').style.display = P.tab === 'stock' ? '' : 'none';
    el('phImport').style.display = P.tab === 'import' ? '' : 'none';
    el('phOrders').style.display = P.tab === 'orders' ? '' : 'none';
    el('phPay').style.display = P.tab === 'pay' ? '' : 'none';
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
  }
};

PAGES.admin = {
  init: function(){
    var A = PAGES.admin;
    function reload(){ return Promise.all([loadPublic(), loadPrivate()]).then(function(){ loadData(); A.render(); }); }
    document.addEventListener('click', function(e){
      var T = function(sel){ return e.target.closest ? e.target.closest(sel) : null; }, b;
      if ((b = T('[data-del]'))){ rest('messages', 'id=eq.' + encodeURIComponent(b.getAttribute('data-del')), {method:'DELETE'}).then(reload).catch(syncErr); }
      if ((b = T('[data-adv]'))){ advanceOrder(b.getAttribute('data-adv')); A.render(); }
      if ((b = T('[data-delacct]'))){
        if (!window.confirm(t('ad_confirm_del'))) return;
        rpc('delete_pharmacist', {p_user:b.getAttribute('data-delacct')}).then(reload).catch(syncErr);
      }
      if (T('#adSample')){ rest('settings', 'on_conflict=key', {method:'POST', prefer:'resolution=merge-duplicates,return=minimal', body:{key:'sample', value:sampleOn() ? 'off' : 'on'}}).then(reload).catch(syncErr); }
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
    el('adAccts').innerHTML = DBC.accts.length ? DBC.accts.map(function(a){
      var p = phById(a.pharmacy_id), n = o[a.pharmacy_id] ? Object.keys(o[a.pharmacy_id]).length : 0;
      return '<div class="msg"><div><b>'+esc(a.username)+'</b> <span class="muted small">'+(p ? nm(p)+' · '+nm(p,'area') : '')+' · '+t('ad_items', {n:num(n)})+'</span></div><button type="button" class="btn small ghost" data-delacct="'+esc(a.id)+'">'+t('ad_del')+'</button></div>';
    }).join('') : '<p class="muted">'+t('ad_none')+'</p>';
    el('adMsgs').innerHTML = msgs.length ? msgs.map(function(m){
      return '<div class="msg"><div><b>'+esc(m.name)+'</b> <span class="muted small">'+esc(m.reach || '')+' · '+fmtDate(Date.parse(m.created_at))+'</span><p>'+esc(m.text)+'</p></div><button type="button" class="btn small ghost" data-del="'+esc(m.id)+'">'+t('ad_del')+'</button></div>';
    }).join('') : '<p class="muted">'+t('ad_none')+'</p>';
    el('adOrds').innerHTML = ords.length ? ords.map(function(x){ return orderCard(x, true); }).join('') : '<p class="muted">'+t('ad_none')+'</p>';
    el('adSample').textContent = t(sampleOn() ? 'ad_sample_off' : 'ad_sample_on');
  }
};

document.addEventListener('DOMContentLoaded', function(){
  var page = document.body.getAttribute('data-page'), P = PAGES[page];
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
