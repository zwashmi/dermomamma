/* Storefront kit — screens */

// ============ HOME ============
function HomeScreen({ onOpen, onAdd, favs, onFav, onShopAll, onCategory }) {
  const cats = window.DM_CATEGORIES;
  const featured = window.DM_PRODUCTS.slice(0, 4);
  const bundles = window.DM_BUNDLES;
  return (
    <div className="dm-scroll">
      <section className="dm-hero">
        <img className="dm-hero-mark" src="../../assets/mark-dermomamma.png" alt="" />
        <div className="wash" />
        <div className="dm-hero-content">
          <span className="dm-kicker">عناية إيطالية · للأمهات</span>
          <h1>عناية لطيفة تواكب رحلتكِ</h1>
          <p>من الحمل إلى ما بعد الولادة — منتجات آمنة ومدروسة، مصمّمة للمرأة السعودية.</p>
          <Button variant="primary" size="lg" icon="arrow-left" onClick={onShopAll}>تسوّقي الآن</Button>
        </div>
      </section>

      <div className="dm-rail" style={{ marginTop: 18 }}>
        {cats.map(c => (
          <button key={c.id} className="dm-chip" onClick={() => onCategory(c.id)}>
            <Icon name={c.icon} size={17} /> {c.label}
          </button>
        ))}
      </div>

      <section className="dm-section">
        <SectionHeading kicker="مختارات لكِ" title="الأكثر طلبًا" action="عرض الكل" onAction={onShopAll} />
      </section>
      <div className="dm-grid">
        {featured.map(p => (
          <ProductCard key={p.id} p={p} onOpen={onOpen} onAdd={onAdd} fav={favs.includes(p.id)} onFav={onFav} />
        ))}
      </div>

      <section className="dm-section">
        <SectionHeading kicker="باقات منسّقة" title="روتين كامل لكل مرحلة" />
      </section>
      <div className="dm-bundle-rail">
        {bundles.map(b => <BundleCard key={b.id} b={b} onOpen={onShopAll} />)}
      </div>

      <section className="dm-section" style={{ paddingBottom: 0 }}>
        <SectionHeading kicker="لماذا ديرمو ماما" title="عناية تثقين بها" />
      </section>
      <BenefitStrip />

      <WhatsAppBlock />
      <Newsletter />
      <Footer />
    </div>
  );
}

// ============ CATEGORY / SHOP ============
function ShopScreen({ activeCat, setActiveCat, onOpen, onAdd, favs, onFav }) {
  const cats = window.DM_CATEGORIES;
  const all = [...window.DM_PRODUCTS];
  const list = activeCat === "all" || activeCat === "boxes"
    ? (activeCat === "boxes" ? [] : all)
    : all.filter(p => p.cat === activeCat);
  const bundles = activeCat === "boxes" ? window.DM_BUNDLES : [];
  const current = cats.find(c => c.id === activeCat);

  return (
    <div className="dm-scroll">
      <div className="dm-subhead">
        <h2>{activeCat === "all" ? "كل المنتجات" : current ? current.label : "التسوّق"}</h2>
        <span style={{ flex: 1 }} />
        <span style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--ink-3)" }}>
          {(bundles.length || list.length)} منتج
        </span>
      </div>

      <div className="dm-rail" style={{ paddingTop: 12 }}>
        <button className={`dm-chip ${activeCat === "all" ? "on" : ""}`} onClick={() => setActiveCat("all")}>الكل</button>
        {cats.map(c => (
          <button key={c.id} className={`dm-chip ${activeCat === c.id ? "on" : ""}`} onClick={() => setActiveCat(c.id)}>
            <Icon name={c.icon} size={17} /> {c.label}
          </button>
        ))}
      </div>

      {bundles.length > 0 ? (
        <div className="dm-grid" style={{ marginTop: 6 }}>
          {bundles.map(b => <BundleCardWide key={b.id} b={b} onOpen={onProductFromBundle} />)}
        </div>
      ) : (
        <div className="dm-grid" style={{ marginTop: 6 }}>
          {list.map(p => (
            <ProductCard key={p.id} p={p} onOpen={onOpen} onAdd={onAdd} fav={favs.includes(p.id)} onFav={onFav} />
          ))}
        </div>
      )}

      <div style={{ height: 28 }} />
      <WhatsAppBlock />
      <Footer />
    </div>
  );
  function onProductFromBundle() {}
}

function BundleCardWide({ b }) {
  return (
    <article className="dm-card" style={{ borderColor: b.accent + "55" }}>
      <div className="dm-prod-img" style={{ height: 150, background: `linear-gradient(150deg, ${b.accent}22, ${b.accent}08)` }}>
        <img className="dm-wm" src="../../assets/mark-dermomamma.png" alt="" />
        <span className="dm-corner" style={{ background: b.accent }}>{b.items} منتجات</span>
      </div>
      <div className="dm-card-body">
        <h3 className="dm-card-name">{b.name}</h3>
        <p className="dm-card-sub">{b.sub}</p>
        <div className="dm-card-foot">
          <div className="dm-price-wrap"><Money value={b.price} /><Money value={b.was} was /></div>
          <span className="dm-bundle-save">وفّري {b.was - b.price} ﷼</span>
        </div>
      </div>
    </article>
  );
}

Object.assign(window, { HomeScreen, ShopScreen, BundleCardWide });
