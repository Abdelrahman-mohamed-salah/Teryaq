/* DEMO DATA ONLY. Medicine brand names, pharmacies, stock and prices are all made up.
   Only the active ingredient names are real generic names. Not a drug database. */

var ING = {
  paracetamol:   {en:'Paracetamol',        ar:'باراسيتامول'},
  ibuprofen:     {en:'Ibuprofen',          ar:'إيبوبروفين'},
  diclofenac:    {en:'Diclofenac',         ar:'ديكلوفيناك'},
  amoxclav:      {en:'Amoxicillin + Clavulanic acid', ar:'أموكسيسيلين + حمض الكلافيولانيك'},
  amoxicillin:   {en:'Amoxicillin',        ar:'أموكسيسيلين'},
  nifuroxazide:  {en:'Nifuroxazide',       ar:'نيفوروكسازيد'},
  pantoprazole:  {en:'Pantoprazole',       ar:'بانتوبرازول'},
  esomeprazole:  {en:'Esomeprazole',       ar:'إيزوميبرازول'},
  metformin:     {en:'Metformin',          ar:'ميتفورمين'},
  bisoprolol:    {en:'Bisoprolol',         ar:'بيسوبرولول'},
  salbutamol:    {en:'Salbutamol',         ar:'سالبيوتامول'},
  cetirizine:    {en:'Cetirizine',         ar:'سيتريزين'},
  loratadine:    {en:'Loratadine',         ar:'لوراتادين'},
  fexofenadine:  {en:'Fexofenadine',       ar:'فيكسوفينادين'},
  levothyroxine: {en:'Levothyroxine',      ar:'ليفوثيروكسين'},
  atorvastatin:  {en:'Atorvastatin',       ar:'أتورفاستاتين'},
  aspirin:       {en:'Aspirin',            ar:'أسبرين'}
};

var FORMS = {
  tablet:  {en:'Tablets',    ar:'أقراص'},
  capsule: {en:'Capsules',   ar:'كبسولات'},
  inhaler: {en:'Inhaler',    ar:'بخاخ'},
  disp:    {en:'Dispersible tablets', ar:'أقراص ذائبة'},
  syrup:   {en:'Syrup',      ar:'شراب'},
  inj:     {en:'Injection',  ar:'حقن'},
  cream:   {en:'Cream / gel',ar:'كريم / جل'},
  drops:   {en:'Drops',      ar:'نقط'},
  other:   {en:'Other',      ar:'أخرى'}
};

/* id, English name, Arabic name, ingredient key, strength, form key, demo price (EGP), usually-prescription */
var SAMPLE_MEDS = [
  ['dolcet','Dolcet','دولسيت','paracetamol','500 mg','tablet',45,0],
  ['remol','Remol','ريمول','paracetamol','500 mg','tablet',32,0],
  ['fevra','Fevra','فيفرا','paracetamol','500 mg','tablet',28,0],
  ['algimol','Algimol','ألجيمول','paracetamol','500 mg','tablet',30,0],
  ['brufix400','Brufix 400','بروفيكس 400','ibuprofen','400 mg','tablet',55,0],
  ['brufix600','Brufix 600','بروفيكس 600','ibuprofen','600 mg','tablet',70,0],
  ['diclorapid','Diclorapid 50','ديكلورابيد 50','diclofenac','50 mg','tablet',68,0],
  ['flexan','Flexan 50','فليكسان 50','diclofenac','50 mg','tablet',52,0],
  ['clavira','Clavira 1 g','كلافيرا 1 جم','amoxclav','1 g','tablet',190,1],
  ['moxiclav','Moxiclav 1 g','موكسيكلاف 1 جم','amoxclav','1 g','tablet',140,1],
  ['amoclar','Amoclar 1 g','أموكلار 1 جم','amoxclav','1 g','tablet',165,1],
  ['amoxa','Amoxa 500','أموكسا 500','amoxicillin','500 mg','capsule',60,1],
  ['moxitab','Moxitab 500','موكسيتاب 500','amoxicillin','500 mg','disp',85,1],
  ['nifurex','Nifurex 200','نيفوريكس 200','nifuroxazide','200 mg','capsule',48,0],
  ['entrofur','Entrofur 200','إنتروفور 200','nifuroxazide','200 mg','capsule',58,0],
  ['pantora','Pantora 40','بانتورا 40','pantoprazole','40 mg','tablet',120,0],
  ['gastrix','Gastrix 40','جاستريكس 40','pantoprazole','40 mg','tablet',105,0],
  ['esomira','Esomira 40','إيزوميرا 40','esomeprazole','40 mg','tablet',210,0],
  ['metfora500','Metfora 500','ميتفورا 500','metformin','500 mg','tablet',42,1],
  ['glucomet','Glucomet 500','جلوكوميت 500','metformin','500 mg','tablet',25,1],
  ['metfora1000','Metfora 1000','ميتفورا 1000','metformin','1000 mg','tablet',65,1],
  ['bisora5','Bisora 5','بيسورا 5','bisoprolol','5 mg','tablet',88,1],
  ['bisora25','Bisora 2.5','بيسورا 2.5','bisoprolol','2.5 mg','tablet',72,1],
  ['ventix','Ventix','فنتيكس','salbutamol','100 mcg','inhaler',75,0],
  ['salbora','Salbora','سالبورا','salbutamol','100 mcg','inhaler',40,0],
  ['cetrazin','Cetrazin 10','سيترازين 10','cetirizine','10 mg','tablet',66,0],
  ['loratin','Loratin 10','لوراتين 10','loratadine','10 mg','tablet',58,0],
  ['fexora','Fexora 120','فيكسورا 120','fexofenadine','120 mg','tablet',98,0],
  ['thyrora','Thyrora 50 mcg','ثيرورا 50 مكجم','levothyroxine','50 mcg','tablet',52,1],
  ['levoxa','Levoxa 50 mcg','ليفوكسا 50 مكجم','levothyroxine','50 mcg','tablet',38,1],
  ['atorvaz','Atorvaz 20','أتورفاز 20','atorvastatin','20 mg','tablet',230,1],
  ['lipora','Lipora 20','ليبورا 20','atorvastatin','20 mg','tablet',150,1],
  ['asperix','Asperix 75','أسبريكس 75','aspirin','75 mg','tablet',22,0]
].map(function(r){
  return {id:r[0],en:r[1],ar:r[2],ing:r[3],ingLabel:'',strength:r[4],form:r[5],formLabel:'',price:r[6],rx:!!r[7]};
});

var CITIES = {
  alex:  {en:'Alexandria', ar:'الإسكندرية'},
  cairo: {en:'Cairo',      ar:'القاهرة'},
  giza:  {en:'Giza',       ar:'الجيزة'}
};

/* Fictional pharmacies. out = out of stock, low = almost out, ago = minutes since last update */
var SAMPLE_PH = [
  {id:'p1',city:'alex', en:'Al Nour Pharmacy',   ar:'صيدلية النور',   areaEn:'Smouha',        areaAr:'سموحة',        h24:false,ago:12, out:['remol','bisora5','nifurex'],        low:['diclorapid','ventix']},
  {id:'p2',city:'alex', en:'Al Amal Pharmacy',   ar:'صيدلية الأمل',   areaEn:'Sidi Gaber',    areaAr:'سيدي جابر',    h24:false,ago:45, out:['fevra','esomira','levoxa'],           low:['brufix400','amoclar']},
  {id:'p3',city:'alex', en:'City Pharmacy',      ar:'صيدلية سيتي',    areaEn:'Stanley',       areaAr:'ستانلي',       h24:true, ago:5,  out:['moxiclav','glucomet','lipora'],     low:['algimol']},
  {id:'p4',city:'cairo',en:'Al Hayah Pharmacy',  ar:'صيدلية الحياة',  areaEn:'Heliopolis',    areaAr:'مصر الجديدة',  h24:false,ago:130,out:['flexan','loratin'],                 low:['metfora500','entrofur']},
  {id:'p5',city:'cairo',en:'Al Madina Pharmacy', ar:'صيدلية المدينة', areaEn:'Maadi',         areaAr:'المعادي',      h24:false,ago:20, out:['amoclar','atorvaz','ventix'],       low:['remol']},
  {id:'p6',city:'giza', en:'Al Nada Pharmacy',   ar:'صيدلية الندى',   areaEn:'Dokki',         areaAr:'الدقي',        h24:false,ago:75, out:['brufix400','bisora5','pantora'],  low:['gastrix','cetrazin']},
  {id:'p7',city:'alex', en:'Al Rahma Pharmacy',  ar:'صيدلية الرحمة',  areaEn:'Sidi Bishr',    areaAr:'سيدي بشر',     h24:true, ago:30, out:['moxitab','salbora','fexora'],    low:['amoxa','asperix']},
  {id:'p8',city:'cairo',en:'Al Waha Pharmacy',   ar:'صيدلية الواحة',  areaEn:'Nasr City',     areaAr:'مدينة نصر',    h24:false,ago:9,  out:['moxiclav','esomira','asperix'],      low:['fevra','metfora1000']}
];

/* Medicines that are out everywhere in the demo (so the substitute finder has something to show) */
var ALL_OUT = ['dolcet','clavira','thyrora'];
/* Almost out everywhere: only this pharmacy still has a little */
var SCARCE = {diclorapid:'p1'};

/* Shared database (Supabase). The publishable key is meant to be public; the secret key must never be put here. */
var SUPABASE_URL = 'https://gkrlfphhkwivpdesdlgo.supabase.co';
var SUPABASE_KEY = 'sb_publishable_Vog0nBoFBwNsaw_xExd9RQ_VXQXPdaN';

/* Online card payment. Keep card:false until a payment provider is connected (see README). Nothing is ever charged while this is false. */
window.PAYMENT = {card:false};
