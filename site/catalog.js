/* =====================================================================
   Dermomamma Saudi — shared catalog data
   Sourced from dermomamma.it (real product names, sizes, ingredient
   actives, formula claims). Prices are SAR PLACEHOLDERS for the Saudi
   store — swap in real pricing before production.
   ===================================================================== */
window.DM = (function () {
  // gradient pairs for placeholder product imagery
  var G = {
    rose:  ["#F7DDE2", "#EADFCF"],
    blush: ["#FBEDEF", "#F7DDE2"],
    sage:  ["#E4E8D8", "#EFF1E6"],
    sand:  ["#F2E6CD", "#F7EFDD"],
    clay:  ["#EADFCF", "#DEC4B0"],
    cream: ["#F7DDE2", "#FBF7F2"],
  };

  // need-tags used for filter chips + product targeting
  var NEED = {
    pregnancy:  "أثناء الحمل",
    nursing:    "خلال الرضاعة",
    postpartum: "بعد الولادة",
    sensitive:  "بشرة حساسة",
    hydration:  "ترطيب",
    sun:        "حماية من الشمس",
    hair:       "عناية الشعر",
  };

  var CATS = [
    { id:"body",  ar:"عناية الجسم",  en:"Body Care",   ic:"sparkles", g:G.rose,
      tagline:"ترطيبٌ عميق ومرونةٌ للبشرة خلال تغيّرات الجسم",
      need:"بشرتكِ تتمدّد وتجفّ وتصبح أكثر حساسية في الحمل — هذه العناية تليّنها وتمنحها راحة." },
    { id:"face",  ar:"عناية الوجه",  en:"Face Care",   ic:"smile", g:G.blush,
      tagline:"لطفٌ يومي يراعي بشرتكِ الحساسة والمتغيّرة",
      need:"روتين وجهٍ بسيط: تنظيف، ترطيب، إشراق — بتركيبات لطيفة مناسبة للحمل والرضاعة." },
    { id:"breast",ar:"عناية الثدي",  en:"Breast Care", ic:"heart", g:G.cream,
      tagline:"راحةٌ وحمايةٌ لطيفة طوال فترة الرضاعة",
      need:"الجلد حول الثدي يحتاج عنايةً مكثّفة ولطيفة خلال الرضاعة." },
    { id:"hair",  ar:"عناية الشعر",  en:"Hair Care",   ic:"wind", g:G.sage,
      tagline:"عنايةٌ لطيفة تواكب شعركِ بعد الولادة",
      need:"تساقط ما بعد الولادة شائع — روتين شعرٍ لطيف ومقوٍّ يرافق هذه المرحلة." },
    { id:"sun",   ar:"الحماية من الشمس", en:"Sun Care", ic:"sun", g:G.sand,
      tagline:"حمايةٌ يومية بقوامٍ خفيف لا يثقل بشرتكِ",
      need:"البشرة في الحمل أكثر عرضة للتصبّغ — حماية SPF يومية تساعد على وقايتها." },
    { id:"box",   ar:"البوكسات والروتينات", en:"Boxes & Routines", ic:"gift", g:G.clay,
      tagline:"باقاتٌ جاهزة ومنسّقة لكل مرحلة من رحلتكِ",
      need:"اختاري روتيناً كاملاً منسّقاً بدل اختيار كل منتج على حدة." },
  ];

  // brand-wide formula claims (documented on dermomamma.it)
  var FORMULA = ["Vegan & Green", "بدون بارابين", "بدون سيليكون", "بدون كحول", "بدون ألوان صناعية"];
  var SAFE = "مناسب أثناء الحمل والرضاعة";

  // products — name (ar), original (it/en), category, size, SAR placeholder price,
  // short benefit, need-tags, gradient
  var P = [
    // BODY
    { id:"detergente-corpo", ar:"غسول الجسم", o:"Detergente Corpo", cat:"body", size:"400ml", price:69,
      benefit:"غسولٌ لطيف ينظّف دون أن يجفّف البشرة الحساسة.", needs:["pregnancy","sensitive","hydration"], g:G.rose },
    { id:"crema-corpo", ar:"كريم الجسم", o:"Crema Corpo", cat:"body", size:"200ml", price:69, hero:true,
      benefit:"ترطيبٌ يومي يليّن البشرة ويمنحها مرونة خلال تمدّدها.", needs:["pregnancy","hydration","postpartum"], g:G.rose },
    { id:"olio-corpo", ar:"زيت الجسم", o:"Olio Corpo", cat:"body", size:"100ml", price:79, hero:true,
      benefit:"زيتٌ يغذّي البشرة بعمق ويمنحها إحساساً بالراحة.", needs:["pregnancy","hydration"], g:G.clay },
    { id:"crema-gambe", ar:"كريم الساقين والأرداف", o:"Crema Gambe e Glutei", cat:"body", size:"200ml", price:85,
      benefit:"قوامٌ منعش يمنح الساقين خفّةً وراحة.", needs:["pregnancy","hydration"], g:G.sage },
    { id:"deo-rollon", ar:"مزيل عرق رول-أون", o:"Deodorante Roll-on", cat:"body", size:"50ml", price:45,
      benefit:"حمايةٌ يومية لطيفة بتركيبة مدروسة.", needs:["pregnancy","nursing","sensitive"], g:G.blush },
    { id:"deo-spray", ar:"مزيل عرق سبراي", o:"Deodorante Spray", cat:"body", size:"100ml", price:49,
      benefit:"إحساسٌ بالانتعاش يدوم خلال اليوم.", needs:["pregnancy","nursing","sensitive"], g:G.blush },
    { id:"scrub", ar:"مقشّر ناعم للوجه والجسم", o:"Scrub Vellutante Viso-Corpo", cat:"body", size:"100ml", price:69,
      benefit:"تقشيرٌ لطيف يمنح البشرة نعومة وإشراقاً.", needs:["postpartum","hydration"], g:G.sand },

    // FACE
    { id:"mousse-viso", ar:"موس منظّف للوجه", o:"Mousse Detergente Viso", cat:"face", size:"150ml", price:105,
      benefit:"رغوةٌ لطيفة تنظّف الوجه برفق دون شدّ.", needs:["sensitive","pregnancy"], g:G.blush },
    { id:"crema-viso", ar:"كريم الوجه", o:"Crema Viso", cat:"face", size:"50ml", price:99, hero:true,
      benefit:"يرطّب، يوحّد إشراق البشرة، ويمنحها انتعاشاً — لكل أنواع البشرة.", needs:["sensitive","hydration","pregnancy"], g:G.blush },
    { id:"siero-viso", ar:"سيروم الوجه", o:"Siero Viso", cat:"face", size:"30ml", price:169,
      benefit:"تركيزٌ مكثّف للترطيب والإشراق اليومي.", needs:["hydration","postpartum"], g:G.rose },
    { id:"contorno-occhi", ar:"كريم محيط العين", o:"Contorno Occhi", cat:"face", size:"15ml", price:109, hero:true,
      benefit:"يمنح محيط العين ملمساً أملس وإحساساً بالراحة من التعب.", needs:["postpartum","sensitive"], g:G.cream },
    { id:"crema-viso-spf", ar:"كريم وجه واقٍ SPF 50+", o:"Crema Viso SPF 50+", cat:"face", size:"50ml", price:99, hero:true,
      benefit:"ترطيبٌ يومي مع حماية SPF 50+ تساعد على وقاية البشرة من التصبّغ.", needs:["sun","pregnancy","sensitive"], g:G.sand },

    // BREAST
    { id:"crema-seno", ar:"كريم الصدر المكثّف", o:"Crema Intensiva Seno", cat:"breast", size:"100ml", price:95,
      benefit:"عنايةٌ مكثّفة تليّن الجلد وتمنحه مرونة.", needs:["pregnancy","postpartum","hydration"], g:G.cream },
    { id:"crema-ragadi", ar:"كريم تشقّقات الصدر", o:"Crema Ragadi Seno", cat:"breast", size:"50ml", price:65,
      benefit:"يمنح راحةً لطيفة للجلد الحسّاس خلال الرضاعة.", needs:["nursing","sensitive"], g:G.blush },

    // HAIR
    { id:"shampoo-delicato", ar:"شامبو لطيف", o:"Shampoo Delicato", cat:"hair", size:"250ml", price:69,
      benefit:"تنظيفٌ يومي لطيف يناسب فروة الرأس الحساسة.", needs:["postpartum","sensitive","hair"], g:G.sage },
    { id:"shampoo-rinforzante", ar:"شامبو مقوٍّ ضد التساقط", o:"Shampoo Rinforzante Anticaduta", cat:"hair", size:"250ml", price:75, hero:true,
      benefit:"يدعم كثافة الشعر ومظهره خلال مرحلة ما بعد الولادة.", needs:["postpartum","hair"], g:G.sage },
    { id:"balsamo", ar:"بلسم مُعيد للبنية", o:"Balsamo Ristrutturante", cat:"hair", size:"250ml", price:72,
      benefit:"يرطّب الشعر ويسهّل تسريحه ويمنحه نعومة.", needs:["postpartum","hair"], g:G.sand },
    { id:"integratore", ar:"مكمّل غذائي للشعر", o:"Integratore per Capelli", cat:"hair", size:"", price:85,
      benefit:"مكمّلٌ يدعم العناية بالشعر من الداخل.", needs:["postpartum","hair"], g:G.clay },

    // SUN
    { id:"spray-solare", ar:"بخّاخ واقٍ للجسم SPF 50+", o:"Spray Solare Corpo SPF 50+", cat:"sun", size:"150ml", price:115, hero:true,
      benefit:"حمايةٌ عالية للجسم بقوامٍ خفيف سهل التوزيع.", needs:["sun","pregnancy"], g:G.sand },

    // BOXES
    { id:"beauty-box", ar:"بوكس الأم الكامل", o:"Beauty Mamma Box", cat:"box", size:"7 منتجات", price:549, hero:true,
      benefit:"روتين وجهٍ وجسم كامل: موس + محيط العين + سيروم + كريم وجه + غسول + كريم وزيت جسم.", needs:["pregnancy","hydration","sensitive"], g:G.clay },
    { id:"set-viso", ar:"سِت العناية بالوجه", o:"Set Viso", cat:"box", size:"4 منتجات", price:339,
      benefit:"موس منظّف + سيروم + كريم وجه + محيط العين.", needs:["sensitive","hydration"], g:G.blush },
    { id:"duo-viso", ar:"ديو الوجه", o:"Duo Viso", cat:"box", size:"منتجان", price:169,
      benefit:"موس منظّف + كريم وجه — أساس روتين الوجه.", needs:["sensitive"], g:G.blush },
    { id:"trio-corpo", ar:"تريو الجسم", o:"Trio Corpo", cat:"box", size:"3 منتجات", price:199,
      benefit:"غسول + كريم + زيت للجسم — ترطيب متكامل.", needs:["pregnancy","hydration"], g:G.rose },
    { id:"duo-corpo", ar:"ديو الجسم", o:"Duo Corpo", cat:"box", size:"منتجان", price:149,
      benefit:"كريم + زيت للجسم لترطيبٍ مضاعف.", needs:["pregnancy","hydration"], g:G.rose },
    { id:"box-capelli", ar:"بوكس الشعر", o:"Box Capelli", cat:"box", size:"3 منتجات", price:189,
      benefit:"شامبو لطيف + شامبو مقوٍّ + بلسم.", needs:["postpartum","hair"], g:G.sage },
    { id:"box-capelli-plus", ar:"بوكس الشعر بلس", o:"Box Capelli Plus", cat:"box", size:"4 منتجات", price:269,
      benefit:"روتين الشعر الكامل مع المكمّل الغذائي.", needs:["postpartum","hair"], g:G.sage },
    { id:"box-solari", ar:"بوكس الحماية من الشمس", o:"Box Solari", cat:"sun", size:"طبعة محدودة", price:215,
      benefit:"كريم وجه SPF 50+ مع واقٍ للجسم — حماية كاملة للصيف.", needs:["sun","pregnancy"], g:G.sand },
  ];

  var INGREDIENTS = [
    { ar:"حمض الهيالورونيك", o:"Hyaluronic Acid", note:"بثلاثة أوزان جزيئية",
      desc:"يرطّب طبقات البشرة المختلفة ويمنحها نعومة وإحساساً بالامتلاء.", where:"السيروم، كريم الوجه، محيط العين", ic:"droplets" },
    { ar:"فيتامين E", o:"Vitamin E", note:"مضاد أكسدة",
      desc:"يساعد على حماية ملمس البشرة من العوامل اليومية.", where:"كريمات الوجه ومحيط العين", ic:"shield" },
    { ar:"إيلاستين متحلّل", o:"Hydrolyzed Elastin", note:"",
      desc:"يدعم نعومة ومرونة ملمس البشرة.", where:"كريمات الوجه ومحيط العين", ic:"waves" },
    { ar:"الكولاجين", o:"Collagen", note:"",
      desc:"يمنح البشرة ملمساً ممتلئاً وأملس.", where:"محيط العين وتركيبات الوجه", ic:"layers" },
    { ar:"جينكو بيلوبا", o:"Ginkgo Biloba", note:"خلاصة نباتية",
      desc:"يمنح محيط العين إحساساً بالحيوية والانتعاش.", where:"كريم محيط العين", ic:"leaf" },
    { ar:"زبدة المانجو", o:"Mango Butter", note:"",
      desc:"تغذّي البشرة الجافة وتمنحها نعومة ولين.", where:"كريمات الجسم", ic:"nut" },
    { ar:"زيت دوّار الشمس", o:"Sunflower Oil", note:"",
      desc:"يغذّي البشرة ويعزّز إحساسها بالليونة.", where:"زيوت وكريمات الجسم", ic:"sun" },
    { ar:"دم التنين", o:"Dragon's Blood", note:"راتنج نباتي",
      desc:"يمنح البشرة طبقةً لطيفة وإحساساً بالراحة.", where:"تركيبات مختارة", ic:"sparkles" },
    { ar:"مركّب البشرة الحساسة", o:"Sensitive Skin Complex®", note:"",
      desc:"مركّبٌ لطيف موجّه للبشرة المتفاعلة وسريعة التهيّج.", where:"منتجات البشرة الحساسة", ic:"heart-handshake" },
    { ar:"مركّب ناتورسنسِتيف", o:"Natursensitive®", note:"",
      desc:"يساعد على تهدئة البشرة الحساسة والمعرّضة للاحمرار.", where:"تركيبات الوجه والجسم اللطيفة", ic:"flower-2" },
    { ar:"بيوفيتوسيبوم", o:"Biophytosebum®", note:"",
      desc:"يساعد على دعم توازن ترطيب البشرة.", where:"العناية اليومية", ic:"droplet" },
    { ar:"مستحلب زيت الزيتون", o:"Olivoil Emulsifier®", note:"مشتق من الزيتون",
      desc:"أساسٌ لطيف ومتوافق مع البشرة لتركيبات الكريمات.", where:"الكريمات", ic:"sprout" },
  ];

  var ARTICLES = [
    { id:"pregnancy-skin", cat:"الحمل", ar:"تغيّرات البشرة أثناء الحمل", g:G.blush,
      excerpt:"لماذا تتغيّر بشرتكِ في الحمل، وكيف تختارين عناية لطيفة تريحكِ خلال الأشهر التسعة." },
    { id:"postpartum-skin", cat:"بعد الولادة", ar:"البشرة بعد الولادة", g:G.sand,
      excerpt:"ما الذي يحدث لبشرتكِ بعد الولادة، وكيف تعتنين بها بلطف في مرحلة الأمومة الجديدة." },
    { id:"melasma", cat:"التصبّغات", ar:"التصبّغات والكلف أثناء الحمل", g:G.rose,
      excerpt:"الكلف (melasma) شائع في الحمل — لماذا يحدث وكيف تساعد الحماية اليومية من الشمس." },
    { id:"breast-care", cat:"الرضاعة", ar:"العناية بالثدي خلال الرضاعة", g:G.cream,
      excerpt:"كيف تمنحين الجلد الحسّاس راحةً ولطفاً خلال فترة الرضاعة." },
    { id:"hair-postpartum", cat:"الشعر", ar:"العناية بالشعر بعد الولادة", g:G.sage,
      excerpt:"تساقط ما بعد الولادة طبيعي — كيف تبنين روتين شعرٍ لطيفاً يرافق هذه المرحلة." },
    { id:"gentle-routine", cat:"روتين", ar:"بناء روتين لطيف للأم", g:G.clay,
      excerpt:"خطواتٌ بسيطة وواضحة لروتين عنايةٍ يناسب يومكِ المزدحم كأم." },
  ];

  // representative (illustrative) review themes — NOT exact Trustpilot quotes
  var REVIEWS = [
    { t:"ملمس خفيف ومريح، وامتصاص سريع دون أثر دهني. شعرت بالراحة من أول استخدام.", who:"تجربة عميلة · توضيحية" },
    { t:"عناية لطيفة وروائح هادئة جدًا. مناسبة لبشرتي الحساسة خلال هذه الفترة.", who:"تجربة عميلة · توضيحية" },
    { t:"أحببت بساطة الروتين ووضوح الخطوات، وتغليف أنيق ومريح.", who:"تجربة عميلة · توضيحية" },
    { t:"اخترت بوكس الجسم وكان ترطيبه ممتازاً طوال الحمل.", who:"تجربة عميلة · توضيحية" },
    { t:"كريم الوجه خفيف ومناسب تحت المكياج، ولا يسبّب أي تهيّج.", who:"تجربة عميلة · توضيحية" },
    { t:"خدمة واتساب ساعدتني أختار المنتج المناسب لمرحلتي بسرعة.", who:"تجربة عميلة · توضيحية" },
  ];

  return { G:G, NEED:NEED, CATS:CATS, P:P, FORMULA:FORMULA, SAFE:SAFE,
           INGREDIENTS:INGREDIENTS, ARTICLES:ARTICLES, REVIEWS:REVIEWS,
           WA:"https://wa.me/966533022577?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%B9%D9%86%D8%AF%D9%8A%20%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA%20%D8%AF%D9%8A%D8%B1%D9%85%D9%88%20%D9%85%D8%A7%D9%85%D8%A7",
           SHOP:"ui_kits/storefront/index.html", HOME:"Dermomamma%20Landing%20Page.html" };
})();
