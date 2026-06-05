/* =====================================================================
   Dermomamma Saudi — shared chrome + render helpers
   Requires catalog.js (window.DM). Call DMSITE.mount({active:'products'}).
   ===================================================================== */
(function () {
  var DM = window.DM;
  var NAV = [
    { k:"home",        ar:"الرئيسية",   href: DM.HOME },
    { k:"story",       ar:"قصتنا",       href: "story.html" },
    { k:"products",    ar:"المنتجات",    href: "products.html" },
    { k:"routine",     ar:"الروتين",     href: "routine.html" },
    { k:"ingredients", ar:"المكوّنات",   href: "ingredients.html" },
    { k:"blog",        ar:"المدوّنة",     href: "blog.html" },
    { k:"reviews",     ar:"التقييمات",   href: "reviews.html" },
    { k:"faq",         ar:"تواصلي معنا", href: "faq.html" },
  ];

  function cartCount(){ return parseInt(localStorage.getItem("dm_cart") || "0", 10); }
  function setCart(n){ localStorage.setItem("dm_cart", n); paintCart(); }
  function paintCart(){
    var n = cartCount();
    document.querySelectorAll("[data-cart-count]").forEach(function(el){
      el.textContent = n; el.style.display = n > 0 ? "flex" : "none";
    });
  }

  function header(active){
    var links = NAV.map(function(n){
      return '<a href="'+n.href+'"'+(n.k===active?' class="active"':'')+'>'+n.ar+'</a>';
    }).join("");
    var dlinks = NAV.map(function(n){ return '<a href="'+n.href+'">'+n.ar+'</a>'; }).join("");
    return ''
    + '<header class="nav"><div class="wrap nav-in">'
    +   '<a href="'+DM.HOME+'" aria-label="الرئيسية"><img class="logo" src="assets/logo-dermomamma-rosa.png" alt="ديرمو ماما"></a>'
    +   '<nav class="nav-links">'+links+'</nav>'
    +   '<a class="btn primary sm nav-cta" href="'+DM.SHOP+'"><i data-lucide="shopping-bag"></i> تسوّقي الآن'
    +     '<span data-cart-count class="cart-pip" style="display:none"></span></a>'
    +   '<button class="nav-burger" aria-label="القائمة" onclick="DMSITE.openDrawer()"><i data-lucide="menu"></i></button>'
    + '</div></header>'
    + '<div class="drawer" id="dm-drawer"><div class="drawer-scrim" onclick="DMSITE.closeDrawer()"></div>'
    +   '<div class="drawer-panel">'
    +     '<div class="drawer-top"><img src="assets/logo-dermomamma-rosa.png" alt="ديرمو ماما">'
    +       '<button class="drawer-close" aria-label="إغلاق" onclick="DMSITE.closeDrawer()"><i data-lucide="x"></i></button></div>'
    +     dlinks
    +     '<a class="btn primary block" href="'+DM.SHOP+'"><i data-lucide="shopping-bag"></i> تسوّقي الآن</a>'
    +     '<a class="btn wa block" style="margin-top:10px" href="'+DM.WA+'" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> واتساب</a>'
    +   '</div></div>';
  }

  function footer(){
    return ''
    + '<footer class="footer"><div class="wrap">'
    + '<div class="footer-grid">'
    +   '<div><img class="logo-f" src="assets/logo-dermomamma-rosa.png" alt="ديرمو ماما">'
    +     '<p class="about">عناية إيطالية لطيفة للأمهات — مصمّمة للمرأة السعودية. من الحمل إلى ما بعد الولادة، عناية تطمئنّين لها.</p></div>'
    +   '<div><h5>التسوّق</h5>'
    +     '<a class="fl" href="products.html">كل الأقسام</a>'
    +     '<a class="fl" href="listing.html?cat=body">عناية الجسم</a>'
    +     '<a class="fl" href="listing.html?cat=face">عناية الوجه</a>'
    +     '<a class="fl" href="listing.html?cat=box">البوكسات والروتينات</a></div>'
    +   '<div><h5>ديرمو ماما</h5>'
    +     '<a class="fl" href="story.html">قصتنا</a>'
    +     '<a class="fl" href="ingredients.html">المكوّنات</a>'
    +     '<a class="fl" href="blog.html">المدوّنة</a>'
    +     '<a class="fl" href="reviews.html">التقييمات</a></div>'
    +   '<div><h5>المساعدة</h5>'
    +     '<a class="fl" href="routine.html">اختاري روتينك</a>'
    +     '<a class="fl" href="faq.html">الأسئلة الشائعة</a>'
    +     '<a class="fl" href="faq.html#shipping">الشحن والإرجاع</a>'
    +     '<a class="fl" href="'+DM.WA+'" target="_blank" rel="noopener">واتساب</a></div>'
    + '</div>'
    + '<div class="strip">'
    +   '<span class="item"><i data-lucide="badge-check"></i> صُنع في إيطاليا</span>'
    +   '<span class="item"><i data-lucide="truck"></i> توصيل لكل مدن المملكة</span>'
    +   '<span class="item"><i data-lucide="banknote"></i> الدفع عند الاستلام</span>'
    +   '<span class="end">© 2026 ديرمو ماما السعودية</span>'
    + '</div></div></footer>';
  }

  function sticky(){
    return '<div class="sticky-cta">'
    + '<a class="btn primary" href="'+DM.SHOP+'"><i data-lucide="shopping-bag"></i> تسوّقي الآن'
    +   '<span data-cart-count class="cart-pip" style="display:none"></span></a>'
    + '<a class="btn wa wa-mini" href="'+DM.WA+'" target="_blank" rel="noopener" aria-label="واتساب"><i data-lucide="message-circle"></i></a>'
    + '</div>'
    + '<div class="toast" id="dm-toast"><i data-lucide="check-circle"></i><span id="dm-toast-t"></span></div>';
  }

  // ----- card renderers -----
  function needTags(p){
    return (p.needs||[]).slice(0,2).map(function(n){ return '<span class="ptag">'+DM.NEED[n]+'</span>'; }).join("");
  }
  function productCard(p){
    var badge = (p.needs && (p.needs.indexOf("pregnancy")>=0 || p.needs.indexOf("nursing")>=0))
      ? '<span class="prod-badge"><i data-lucide="shield-check"></i> مناسب للحمل والرضاعة</span>' : '';
    return '<article class="card prod" data-needs="'+(p.needs||[]).join(" ")+'" data-cat="'+p.cat+'">'
      + '<a href="product.html?id='+p.id+'" class="ph-img" style="background:linear-gradient(150deg,'+p.g[0]+','+p.g[1]+')">'
      +   '<img class="wm" src="assets/mark-dermomamma.png" alt="'+p.ar+'">'+badge+'</a>'
      + '<button class="prod-fav" aria-label="حفظ"><i data-lucide="heart"></i></button>'
      + '<div class="prod-body">'
      +   '<a href="product.html?id='+p.id+'"><h3 class="prod-name">'+p.ar+'</h3></a>'
      +   '<div class="prod-o en">'+p.o+'</div>'
      +   '<p class="prod-desc">'+p.benefit+'</p>'
      +   '<div class="prod-tags">'+needTags(p)+'</div>'
      +   '<div class="prod-foot">'
      +     '<div class="price">'+p.price+' <span class="cur">﷼</span>'+(p.size?' <span class="size">· '+p.size+'</span>':'')+'</div>'
      +     '<button class="add-btn" aria-label="أضيفي للسلة" onclick="DMSITE.addToCart(\''+p.id+'\')"><i data-lucide="plus"></i></button>'
      +   '</div>'
      + '</div></article>';
  }
  function catCard(c){
    return '<a class="card cat-card" href="listing.html?cat='+c.id+'">'
      + '<div class="ph-img" style="background:linear-gradient(150deg,'+c.g[0]+','+c.g[1]+')">'
      +   '<img class="wm" src="assets/mark-dermomamma.png" alt="">'
      +   '<span class="cat-ic"><i data-lucide="'+c.ic+'"></i></span></div>'
      + '<div class="cat-body"><h3>'+c.ar+'</h3><span class="en">'+c.en+'</span>'
      +   '<p>'+c.tagline+'</p>'
      +   '<span class="cat-link">استكشفي المنتجات <i data-lucide="arrow-left"></i></span></div></a>';
  }
  function articleCard(a){
    return '<a class="card article" href="blog.html#'+a.id+'">'
      + '<div class="ph-img" style="background:linear-gradient(150deg,'+a.g[0]+','+a.g[1]+')">'
      +   '<img class="wm" src="assets/mark-dermomamma.png" alt=""><span class="a-tag">'+a.cat+'</span></div>'
      + '<div class="a-body"><h3>'+a.ar+'</h3><p>'+a.excerpt+'</p>'
      +   '<span class="a-link">اقرئي المقال <i data-lucide="arrow-left"></i></span></div></a>';
  }
  function ingredientCard(g){
    return '<div class="card ing"><div class="ing-top"><span class="ring"><i data-lucide="'+g.ic+'"></i></span>'
      + '<div><h3>'+g.ar+'</h3><span class="en">'+g.o+(g.note?' · '+g.note:'')+'</span></div></div>'
      + '<p>'+g.desc+'</p>'
      + '<span class="where"><i data-lucide="map-pin"></i> '+g.where+'</span></div>';
  }
  function stars(n){
    n = n || 5; var s = "";
    for (var i=0;i<n;i++) s += '<span class="tp-star"><i data-lucide="star"></i></span>';
    return '<div class="rs">'+s+'</div>';
  }
  function reviewCard(r){
    return '<div class="card review">'+stars(5)+'<p>'+r.t+'</p><div class="who">'+r.who+'</div></div>';
  }

  function addToCart(id){
    setCart(cartCount()+1);
    var p = DM.P.filter(function(x){return x.id===id;})[0];
    toast((p?p.ar:"المنتج")+" أُضيف إلى السلة");
  }
  var toastTimer;
  function toast(msg){
    var t = document.getElementById("dm-toast"); if(!t) return;
    document.getElementById("dm-toast-t").textContent = msg;
    t.classList.add("show"); clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2200);
  }
  function openDrawer(){ document.getElementById("dm-drawer").classList.add("open"); document.body.style.overflow="hidden"; }
  function closeDrawer(){ document.getElementById("dm-drawer").classList.remove("open"); document.body.style.overflow=""; }

  function icons(){ if (window.lucide) lucide.createIcons(); }

  function mount(opts){
    opts = opts || {};
    var h = document.getElementById("site-header");
    if (h) h.innerHTML = header(opts.active);
    var f = document.getElementById("site-footer");
    if (f) f.innerHTML = footer() + sticky();
    paintCart(); icons();
  }

  window.DMSITE = {
    mount: mount, header: header, footer: footer, sticky: sticky,
    productCard: productCard, catCard: catCard, articleCard: articleCard,
    ingredientCard: ingredientCard, reviewCard: reviewCard, stars: stars,
    addToCart: addToCart, toast: toast, icons: icons,
    openDrawer: openDrawer, closeDrawer: closeDrawer,
    qs: function(k){ return new URLSearchParams(location.search).get(k); }
  };
})();
