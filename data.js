/* Teryaq front-end constants.
   The medicine catalogue, pharmacies and stock all come from the Supabase database
   (see loadPublic() in app.js). Nothing is invented here. */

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
  supp:    {en:'Suppositories', ar:'لبوس'},
  lotion:  {en:'Lotion / wash', ar:'غسول'},
  powder:  {en:'Sachets / powder', ar:'أكياس / مسحوق'},
  other:   {en:'Other',      ar:'أخرى'}
};

/* Filled from the pharmacies table, so the city filter only ever lists real cities. */
var CITIES = {};

/* Shared database (Supabase). The publishable key is meant to be public; the secret key must never be put here. */
var SUPABASE_URL = 'https://gkrlfphhkwivpdesdlgo.supabase.co';
var SUPABASE_KEY = 'sb_publishable_Vog0nBoFBwNsaw_xExd9RQ_VXQXPdaN';

/* Online card payment. Keep card:false until a payment provider is connected (see README). Nothing is ever charged while this is false. */
window.PAYMENT = {card:false};

/* Web Push (إشعارات "بلغني"). المفتاح ده عام، والخاص محفوظ في قاعدة البيانات ومش في الموقع. */
window.VAPID_PUBLIC = 'BOQGPw54OKVuA5yxCM5lfz_21bJUJdMLcHLGkNSnQnr_N43zM6bOCxpWpBUJbwOZS-TvZ4YHAd-EFVklItCbWRM';
window.EDGE = SUPABASE_URL + '/functions/v1';
