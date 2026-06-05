/* Storefront kit — layout chrome (header, nav, footer, recurring blocks) */

function Header({ cartCount, onCart, onMenu, onLogo }) {
  return (
    <header className="dm-header">
      <img className="logo" src="../../assets/logo-dermomamma-rosa.png" alt="ديرمو ماما" onClick={onLogo} style={{cursor:"pointer"}} />
      <span className="spacer" />
      <button className="dm-iconbtn" onClick={onMenu} aria-label="بحث"><Icon name="search" size={22} /></button>
      <button className="dm-iconbtn" onClick={onCart} aria-label="السلة">
        <Icon name="shopping-bag" size={22} />
        {cartCount > 0 && <span className="dm-count">{cartCount}</span>}
      </button>
    </header>
  );
}

function Announce() {
  return <div className="dm-announce">توصيل سريع لكل مدن المملكة · الدفع عند الاستلام متاح</div>;
}

function BottomNav({ tab, onTab }) {
  const items = [
    { id: "home", label: "الرئيسية", icon: "home" },
    { id: "shop", label: "التسوّق", icon: "layout-grid" },
    { id: "fav", label: "المفضّلة", icon: "heart" },
    { id: "cart", label: "السلة", icon: "shopping-bag" },
  ];
  return (
    <nav className="dm-bottomnav">
      {items.map(it => (
        <button key={it.id} className={`dm-navitem ${tab === it.id ? "on" : ""}`} onClick={() => onTab(it.id)}>
          <Icon name={it.icon} size={22} />
          {it.label}
        </button>
      ))}
    </nav>
  );
}

function BenefitStrip() {
  const items = [
    { icon: "shield-check", h: "آمن أثناء الحمل والرضاعة", p: "اختيارات لطيفة ومدروسة لكل مرحلة." },
    { icon: "badge-check", h: "صُنع في إيطاليا", p: "مصداقية درموكوزمتيك إيطالية." },
    { icon: "leaf", h: "لطيف على البشرة الحساسة", p: "تركيبات نقية بمكوّنات واضحة." },
    { icon: "message-circle", h: "نحن هنا لمساعدتكِ", p: "استشارة سريعة عبر واتساب." },
  ];
  return (
    <div className="dm-benefits">
      {items.map((b, i) => (
        <div className="dm-benefit" key={i}>
          <div className="ring"><Icon name={b.icon} size={20} /></div>
          <h4>{b.h}</h4>
          <p>{b.p}</p>
        </div>
      ))}
    </div>
  );
}

function WhatsAppBlock() {
  return (
    <div className="dm-wa-block">
      <div className="dm-wa-icon"><Icon name="message-circle" size={26} /></div>
      <div style={{ flex: 1 }}>
        <h3>عندكِ سؤال؟</h3>
        <p>راسلينا على واتساب ونساعدكِ في اختيار المناسب لبشرتكِ ومرحلتكِ.</p>
      </div>
      <Button variant="wa" size="sm" icon="arrow-left">راسلينا</Button>
    </div>
  );
}

function Newsletter() {
  return (
    <div className="dm-news">
      <h3>انضمي إلى عائلة ديرمو ماما</h3>
      <p>نصائح لطيفة للعناية وعروض خاصة، تصلكِ أولًا.</p>
      <form className="dm-news-form" onSubmit={(e) => e.preventDefault()}>
        <input placeholder="بريدكِ الإلكتروني" />
        <button type="submit">اشتراك</button>
      </form>
    </div>
  );
}

function Footer() {
  return (
    <footer className="dm-footer">
      <div className="cols">
        <div>
          <h5>التسوّق</h5>
          <a>العناية بالجسم</a><a>العناية بالوجه</a><a>العناية بالصدر</a><a>الباقات المنسّقة</a>
        </div>
        <div>
          <h5>المساعدة</h5>
          <a>الشحن والتوصيل</a><a>الاستبدال والإرجاع</a><a>الأسئلة الشائعة</a><a>تواصلي معنا</a>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 18 }}>
        <div className="pays">
          <Icon name="truck" size={16} /> توصيل سريع
          <span style={{ color: "var(--clay)" }}>·</span>
          <Icon name="banknote" size={16} /> الدفع عند الاستلام
          <span style={{ color: "var(--clay)" }}>·</span>
          <Icon name="rotate-ccw" size={16} /> إرجاع سهل
        </div>
      </div>
      <div className="copy">© 2026 ديرمو ماما السعودية · صُنع في إيطاليا · جميع الحقوق محفوظة</div>
    </footer>
  );
}

Object.assign(window, { Header, Announce, BottomNav, BenefitStrip, WhatsAppBlock, Newsletter, Footer });
